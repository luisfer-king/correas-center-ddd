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
import { configurarAuth } from './contexts/identity-access-management/infrastructure/configuracion-auth.js';
import { SupabaseIdentidades } from './contexts/identity-access-management/infrastructure/supabase-identidades.js';

export async function createApp(pruebas?: { casos: CasosIam; config: SeguridadIam; crm?: CasosCrm; catalogo?: CasosCatalogo; cms?: CasosCms; gamas?: CasosGamas; publico?: CasosPublicacion; empresaPublicaId?: bigint }) {
  const app = Fastify({ logger: { redact: ['req.headers.cookie', 'req.headers.authorization',
    'req.body.password', 'req.body.actual', 'req.body.nueva', 'req.body.code', 'res.headers.set-cookie'] }, trustProxy: false });
  const origen = process.env.PORTAL_ORIGIN ?? 'http://localhost:5173';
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
    cookie: authConfig ? (secure ? '__Host-cc_portal_supabase_dev' : 'cc_portal_supabase_dev')
      : secure ? '__Host-cc_portal' : 'cc_portal_local', secure };
  const db = pruebas ? null : crearClienteIam(process.env.DATABASE_URL ?? '');
  if (authConfig && !['localhost','127.0.0.1','[::1]'].includes(new URL(process.env.DATABASE_URL ?? '').hostname)) {
    throw new Error('Entregable 3 requiere base de aplicación local en desarrollo');
  }
  const auth = authConfig ? new SupabaseIdentidades(authConfig, origen) : undefined;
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
  await app.register(swaggerUi, {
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
  await app.register(rateLimit, { global: false });
  await app.register(async (scope) => registrarRutasIam(scope, casos, config));
  if (db || pruebas?.crm) await app.register(async (scope) =>
    registrarRutasCrm(scope, pruebas?.crm ?? componerCrm(db!), casos, config));
  if (db || pruebas?.catalogo) await app.register(async (scope) =>
    registrarRutasCatalogo(scope, pruebas?.catalogo ?? componerCatalogo(db!), casos, config));

  if (db || pruebas?.gamas) await app.register(async (scope) =>
    registrarRutasGamas(scope, pruebas?.gamas ?? componerGamas(db!), casos, config));

  // CMS: registro integrado por entrega 4
  if (db || pruebas?.cms) await app.register(async (scope) =>
    registrarRutasCms(scope, pruebas?.cms ?? componerCms(db!), casos, config));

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
  if (db || pruebas?.publico) await app.register(async scope => registrarPublicacion(scope,
    pruebas?.publico ?? componerPublicacion(db!), pruebas?.empresaPublicaId ?? empresaPublicaDesdeEntorno(), config.origen));
  return app;
}
