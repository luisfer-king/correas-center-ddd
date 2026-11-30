import{despacharCrm}from'./contexts/commercial/infrastructure/despachar-crm.js'
import{PrismaRecepcionSuscripcionesPublicas}from'./contexts/commercial/infrastructure/prisma-recepcion-suscripciones-publicas.js'
import{CambiarSuscripcionPublica}from'./contexts/commercial/application/use-cases/publico/cambiar-suscripcion.js'
import{registrarEnlacesSuscripcion}from'./contexts/commercial/presentation/rutas-enlaces-suscripcion.js'
import {despacharContactos} from './contexts/commercial/infrastructure/despachar-contactos.js'
import { componerPublicacion, registrarPublicacion, type CasosPublicacion } from './composition/componer-publicacion.js'
import { componerGamas } from './contexts/catalog-management/infrastructure/componer-gamas.js'
import type { CasosGamas } from './contexts/catalog-management/presentation/http-gamas.js'
import { registrarRutasGamas } from './contexts/catalog-management/presentation/registrar-rutas-gamas.js'
import { componerCmsPublico, empresaPublicaDesdeEntorno } from './contexts/content-management-system/infrastructure/componer-cms-publico.js'
import { registrarRutasPublicasCms } from './contexts/content-management-system/presentation/registrar-rutas-publicas-cms.js'
import { componerCms, type CasosCms } from './contexts/content-management-system/infrastructure/componer-cms.js';
import { registrarRutasCms } from './contexts/content-management-system/presentation/registrar-rutas-cms.js';
import cookie from "@fastify/cookie";
import rateLimit from "@fastify/rate-limit";
import swagger from "@fastify/swagger";
import swaggerUi from "@fastify/swagger-ui";
import Fastify from "fastify";
import { componerCatalogo, type CasosCatalogo } from './contexts/catalog-management/infrastructure/componer-catalogo.js';
import { registrarRutasCatalogo } from './contexts/catalog-management/presentation/registrar-rutas-catalogo.js';
import { componerCrm, type CasosCrm } from './contexts/commercial/infrastructure/componer-crm.js';
import { registrarRutasCrm } from './contexts/commercial/presentation/registrar-rutas-crm.js';
import { componerIam, type CasosIam } from './contexts/identity-access-management/infrastructure/componer-iam.js';
import { crearClienteIam } from './contexts/identity-access-management/infrastructure/prisma-iam-client.js';
import { registrarRutasIam } from './contexts/identity-access-management/presentation/registrar-rutas-iam.js';
import type { SeguridadIam } from './contexts/identity-access-management/presentation/seguridad-http.js';
import { exigirOrigen, exigirSesion } from './contexts/identity-access-management/presentation/seguridad-http.js';
import { configurarAuth } from './contexts/identity-access-management/infrastructure/configuracion-auth.js';
import { SupabaseIdentidades } from './contexts/identity-access-management/infrastructure/supabase-identidades.js';
import { proxiesConfiables, solicitudParaLog, protegerHostProduccion } from './seguridad-despliegue.js';
import { sitioPublicoPrevisto } from '../shared/publico/metadatos.js';
import { registrarLecturasPorSolicitud } from './shared/infrastructure/lecturas-por-solicitud.js';
import { registrarInicioPortal } from './composition/inicio-portal.js';
import { registrarDiagnosticoHttp } from './diagnostico-http.js';
import { rechazarConfiguracion, validarProduccion } from './configuracion-produccion.js';
import {componerSeoPublico} from './composition/seo-publico.js';
import {registrarWebPublica} from './shared/presentation/web-publica.js';
import {registrarDerivadasPublicas} from './shared/imagenes/derivadas-publicas.js';

export async function createApp(pruebas?: { casos: CasosIam; config: SeguridadIam; crm?: CasosCrm; catalogo?: CasosCatalogo; cms?: CasosCms; gamas?: CasosGamas; publico?: CasosPublicacion; empresaPublicaId?: bigint }) {
  if (!pruebas) validarProduccion(process.env);
  const app = Fastify({ logger: { serializers: { req: solicitudParaLog }, redact: ['req.headers.cookie', 'req.headers.authorization',
    'req.body.imagenBase64', 'req.body.avatarBase64', 'req.body.password', 'req.body.actual', 'req.body.nueva', 'req.body.code', 'res.headers.set-cookie'] },
    trustProxy: proxiesConfiables(process.env.TRUSTED_PROXY_CIDRS),
    ajv: { customOptions: { removeAdditional: false } } });
  if (process.env.NODE_ENV === 'production') protegerHostProduccion(app, pruebas?.config.origen ?? process.env.PORTAL_ORIGIN!);
  registrarLecturasPorSolicitud(app);
  registrarDiagnosticoHttp(app);
  const origen = pruebas?.config.origen ?? process.env.PORTAL_ORIGIN ?? 'http://localhost:5173';
  const url = new URL(origen);
  if (url.origin !== origen || url.pathname !== '/' || url.search || url.hash ||
    (url.protocol !== 'https:' && !(url.protocol === 'http:' &&
      ['localhost', '127.0.0.1'].includes(url.hostname)))) {
    throw new Error('PORTAL_ORIGIN debe ser HTTPS o un origen HTTP local válido');
  }
  const secure = url.protocol === 'https:';
  if (process.env.NODE_ENV === 'production' && !secure) throw new Error('El portal de producción requiere HTTPS');
  const authConfig = pruebas ? null : configurarAuth();
  const config: SeguridadIam = pruebas?.config ?? { origen,
    cookie: authConfig ? ((secure ? '__Host-' : '') + (process.env.IAM_DATABASE_TARGET==='operativo' ? 'cc_portal_operativo_dev' : 'cc_portal_supabase_dev'))
      : secure ? '__Host-cc_portal' : 'cc_portal_local', secure };
  const db = pruebas ? null : crearClienteIam(process.env.DATABASE_URL ?? '');
  if (process.env.IAM_DATABASE_TARGET==='operativo' && !authConfig) throw new Error('Destino operativo requiere Supabase Auth')
  if (authConfig && process.env.IAM_DATABASE_TARGET!=='operativo' && !['localhost','127.0.0.1','[::1]'].includes(new URL(process.env.DATABASE_URL ?? '').hostname)) {
    throw new Error('Entregable 3 requiere base de aplicación local en desarrollo');
  }
  if(db && process.env.IAM_DATABASE_TARGET==='operativo') {
    try {
    const roles=await db.$queryRaw<{rolname:string;rolsuper:boolean;rolbypassrls:boolean;rolcreatedb:boolean;rolcreaterole:boolean}[]>`SELECT rolname,rolsuper,rolbypassrls,rolcreatedb,rolcreaterole FROM pg_roles WHERE rolname=current_user`
    const role=roles[0]
    if(!role || role.rolname!=='cc_operativo_runtime' || role.rolsuper || role.rolbypassrls || role.rolcreatedb || role.rolcreaterole){await db.$disconnect();throw new Error('El backend operativo requiere su rol runtime limitado')}
    if (process.env.NODE_ENV === 'production') {
      const [comprobacion] = await db.$queryRaw<{seguro:boolean}[]>`SELECT NOT EXISTS (
        SELECT 1 FROM pg_roles r WHERE (r.rolsuper OR r.rolbypassrls OR r.rolcreatedb OR r.rolcreaterole OR r.rolreplication)
        AND pg_has_role(current_user,r.oid,'MEMBER')) AS seguro`
      if (comprobacion?.seguro !== true) { await db.$disconnect(); throw new Error('Runtime no admite pertenencia a roles administrativos') }
    }
    } catch (error) {
      await db.$disconnect();
      if (process.env.NODE_ENV === 'production') rechazarConfiguracion('No se pudo verificar DATABASE_URL, OPERATIVO_CA_FILE y el rol runtime limitado');
      throw error;
    }
  }
  if(db && process.env.IAM_DATABASE_TARGET==='operativo' && (process.env.CONTACT_MAIL_DISPATCH_ENABLED==='1'||process.env.CRM_MAIL_DISPATCH_ENABLED==='1')){
    let tarea:Promise<void>|undefined
    let activo=false,detenido=false,temporizador:ReturnType<typeof setInterval>|undefined
    const trabajar=async()=>{if(activo||detenido)return;activo=true;try{await despacharContactos(db);await despacharCrm(db)}catch{app.log.error('No se pudo procesar correo pendiente de contacto')}finally{activo=false}}
    if(!process.env.CONTACT_EDGE_DISPATCH_KEY||process.env.CONTACT_EDGE_DISPATCH_KEY.length<40)throw Error('Falta clave privada para habilitar despacho de contacto')
    const iniciar=()=>{if(!activo&&!detenido)tarea=trabajar()}
    app.addHook('onReady',async()=>{temporizador=setInterval(iniciar,15000);temporizador.unref();iniciar()})
    app.addHook('onClose',async()=>{detenido=true;if(temporizador)clearInterval(temporizador);await tarea})
  }
  const auth = authConfig ? new SupabaseIdentidades(authConfig, origen) : undefined;
  if (auth && process.env.NODE_ENV === 'production') {
    try { await auth.verificarRolProduccion(); }
    catch { await auth.dispose(); await db?.$disconnect(); rechazarConfiguracion('No se pudo verificar el rol limitado de Auth con TLS; revisa conexión, CA y grants privados existentes'); }
  }
  if (auth) app.addHook('onClose', async () => { await auth.dispose(); });
  const casos = pruebas?.casos ?? componerIam(db!, process.env.IAM_JWT_SECRET_B64 ?? '',
    process.env.IAM_JWT_ISSUER ?? '', process.env.IAM_JWT_AUDIENCE ?? '', auth);
  if (db) app.addHook('onClose', async () => { await db.$disconnect(); });
  await app.register(swagger, {
    openapi: {
      openapi: "3.0.3",
      info: { title: "Correas Center API", version: "0.3.0", description: "IAM, CRM y Catálogo del portal; cookie HttpOnly y Origin obligatorio en escrituras" },
      components: { securitySchemes: { cookieAuth: { type: 'apiKey', in: 'cookie', name: config.cookie } } },
    },
  });
  if (process.env.NODE_ENV !== 'production') await app.register(swaggerUi, {
    routePrefix: "/api/docs",
    uiConfig: {
      requestInterceptor: function (request) {
        // Swagger UI se ejecuta en el navegador. Añadir el encabezado solo a nuestra API.
        const destino = new URL(request.url, window.location.href);
        if (destino.origin === window.location.origin && destino.pathname.startsWith('/api/') &&
          /^(POST|PUT|PATCH|DELETE)$/i.test(request.method ?? '')) {
          request.headers ??= {};
          request.headers['X-Portal-Request'] = '1';
        }
        return request;
      },
    },
  });
  await app.register(cookie);
  await app.register(rateLimit, { global: true, max: 300, timeWindow: '1 minute' });
  registrarDerivadasPublicas(app);
  if(db)registrarEnlacesSuscripcion(app,new CambiarSuscripcionPublica(new PrismaRecepcionSuscripcionesPublicas(db)),origen)
  const sesionPortal = exigirSesion(casos, config);
  const origenPortal = exigirOrigen(config);
  app.addHook('onRequest', async (req, reply) => {
    if (process.env.NODE_ENV === 'production' && req.protocol !== 'https') {
      return reply.code(403).send({ error: 'Se requiere HTTPS mediante el proxy autorizado' });
    }
    if (req.url.startsWith('/api/portal/')) {
      if (req.headers.origin && req.headers.origin !== config.origen) return reply.code(403).send({ error: 'Origen de solicitud no autorizado' });
      if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
        await origenPortal(req, reply);
        if (reply.sent) return reply;
      }
      await sesionPortal(req, reply);
      if (reply.sent) return reply;
    }
  });
  app.addHook('onSend', async (req, reply) => {
    reply.header('X-Content-Type-Options', 'nosniff').header('Referrer-Policy', 'no-referrer').header('X-Frame-Options', 'DENY');
    if (req.url.startsWith('/api/portal/') || req.url.startsWith('/api/iam/')) reply.header('Cache-Control', 'no-store');
    if (process.env.NODE_ENV === 'production' && req.protocol === 'https') reply.header('Strict-Transport-Security', 'max-age=15552000');
  });
  app.setErrorHandler((error, req, reply) => {
    const e = error as { statusCode?: number; validation?: unknown };
    const status = e.validation ? 400 : [400, 413, 415, 429].includes(e.statusCode ?? 0) ? e.statusCode! : 500;
    if (status === 500) req.log.error({ evento: 'error_api' }, 'Fallo interno');
    return reply.code(status).send({ error: status === 500 ? 'Error interno' : 'Solicitud rechazada' });
  });
  await app.register(async (scope) => registrarRutasIam(scope, casos, config));
  const crm = pruebas?.crm ?? (db ? componerCrm(db) : undefined);
  const catalogo = pruebas?.catalogo ?? (db ? componerCatalogo(db) : undefined);
  const cms = pruebas?.cms ?? (db ? componerCms(db) : undefined);
  if (crm) await app.register(async (scope) => registrarRutasCrm(scope, crm, casos, config));
  if (catalogo) await app.register(async (scope) => registrarRutasCatalogo(scope, catalogo, casos, config));

  if (db || pruebas?.gamas) await app.register(async (scope) =>
    registrarRutasGamas(scope, pruebas?.gamas ?? componerGamas(db!), casos, config));

  // CMS: registro integrado por entrega 4
  if (cms) await app.register(async (scope) => registrarRutasCms(scope, cms, casos, config));
  registrarInicioPortal(app, { iam: casos, crm, catalogo, cms }, config);

  app.get("/api/health", {
    schema: {
      tags: ["Sistema"],
      summary: "Comprueba que el proceso de la API está activo",
      response: {
        200: {
          type: "object",
          required: ["status"],
          properties: { status: { type: "string", enum: ["ok"] } },
        },
      },
    },
  }, async () => ({ status: "ok" }));

  // CMS público: vista inicial v1
  if (db) registrarRutasPublicasCms(app, componerCmsPublico(db), empresaPublicaDesdeEntorno());
// Fase 4, entrega 1: consultas públicas por contexto, sin sesión IAM.
  const publicacion=pruebas?.publico ?? (db ? componerPublicacion(db) : undefined);
  if(publicacion){
    const empresaId=pruebas?.empresaPublicaId ?? empresaPublicaDesdeEntorno();
    await app.register(async scope=>registrarPublicacion(scope,publicacion,empresaId,config.origen));
    if(process.env.WEB_PUBLIC_DIR){
      const base=process.env.WEB_PUBLIC_URL ?? sitioPublicoPrevisto;
      const indexable=process.env.NODE_ENV==='production'&&process.env.WEB_INDEXABLE==='1';
      await registrarWebPublica(app,{directorio:process.env.WEB_PUBLIC_DIR,base,publicacion:indexable,seo:componerSeoPublico(publicacion,empresaId,base,indexable)});
    }
  }
  return app;
}
