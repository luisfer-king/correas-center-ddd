import assert from 'node:assert/strict'
import {test} from 'node:test'
import {ObtenerCapacidadesCms} from '../src/backend/contexts/content-management-system/application/use-cases/autorizacion/obtener-capacidades-cms.js'
import {validarDespacho} from '../src/backend/contexts/commercial/infrastructure/configuracion-correo.js'
import {despacharCrm} from '../src/backend/contexts/commercial/infrastructure/despachar-crm.js'
import {despacharContactos} from '../src/backend/contexts/commercial/infrastructure/despachar-contactos.js'
import type {PrismaClient} from '../src/backend/generated/prisma/client.js'
import {mensajeSmtp} from '../supabase/functions/send-contact-email/smtp.ts'
const env={NODE_ENV:'production',IAM_DATABASE_TARGET:'operativo',CONTACT_MAIL_MODE:'operativo',CONTACT_MAIL_DISPATCH_ENABLED:'1',CRM_MAIL_DISPATCH_ENABLED:'1',CONTACT_EDGE_DISPATCH_KEY:'sintetica-'.repeat(8),WEB_PUBLIC_URL:'https://www.correascenter.com',PORTAL_ORIGIN:'https://www.correascenter.com',MAIL_DISPATCH_FROM:'2026-11-12T14:00:00.000Z'}
test('portal no interpreta falta de accesos CMS como fallo; endpoint CMS sigue denegando y errores reales propagan',async()=>{
 const auth={ejecutar:async()=>{},tienePermiso:async()=>false,tieneRolActivo:async()=>false}
 const caso=new ObtenerCapacidadesCms(auth)
 await assert.rejects(caso.ejecutar('11111111-1111-4111-8111-111111111111'),/denegado/)
 const c=await caso.ejecutar('11111111-1111-4111-8111-111111111111',true)
 assert.ok(Object.values(c.recursos).every(r=>!r.leer&&!r.gestionar))
 const roto=new ObtenerCapacidadesCms({...auth,tienePermiso:async()=>{throw Error('fallo simulado')}})
 await assert.rejects(roto.ejecutar('11111111-1111-4111-8111-111111111111',true),/simulado/)
})
test('configuración operativa exige fecha de corte, origen y modo explícitos',()=>{
 assert.equal(validarDespacho(env).toISOString(),env.MAIL_DISPATCH_FROM)
 for(const e of [{MAIL_DISPATCH_FROM:undefined},{MAIL_DISPATCH_FROM:'ayer'},{CONTACT_MAIL_MODE:'prueba'},{WEB_PUBLIC_URL:'http://localhost:4175'},{IAM_DATABASE_TARGET:'local'}])assert.throws(()=>validarDespacho({...env,...e}))
})
test('reclamos conservan corte histórico y CRM de producción limita al aviso de asignación',async()=>{
 const sqls:{sql:string;args:unknown[]}[]=[]
 const query=async(strings:TemplateStringsArray,...args:unknown[])=>{sqls.push({sql:strings.join('?'),args});return []}
 const tx={$executeRaw:query,$queryRaw:query}
 const db={$transaction:async(fn:(tx:unknown)=>Promise<unknown>)=>fn(tx)} as unknown as PrismaClient
 const noEnviar=async()=>{throw Error('No hay eventos: no llamar al proveedor')}
 await despacharContactos(db,env,noEnviar)
 await despacharCrm(db,env,noEnviar)
 assert.ok(sqls.length>=7)
 assert.ok(sqls.every(s=>s.sql.includes('creado_en>=')&&s.args.some(v=>v instanceof Date&&v.toISOString()===env.MAIL_DISPATCH_FROM)))
 assert.ok(sqls.filter(s=>s.sql.includes('crm_correos')).every(s=>s.sql.includes("tipo='lead_asignado'")&&s.args.includes(false)))
})
test('MIME de contacto sin email conserva teléfono y no inventa Reply-To; email válido sí lo usa',()=>{
 const c={host:'smtp.example.invalid',port:465 as const,usuario:'fixture',clave:'sintetica',from:'from@example.invalid',to:['to@example.invalid']}
 const d={nombre:'Contacto sintético',email:'',telefono:'00000000',mensaje:'Consulta sintética autorizada',contactoId:'1',leadId:'11111111-1111-4111-8111-111111111111'}
 assert.doesNotMatch(mensajeSmtp(c,d,d.leadId,false),/^Reply-To:/m)
 assert.match(mensajeSmtp(c,{...d,email:'visitante@example.invalid'},d.leadId,false),/^Reply-To: visitante@example.invalid/m)
 assert.throws(()=>mensajeSmtp(c,{...d,telefono:'1234567'},d.leadId,false))
})
import Fastify from 'fastify'
import cookie from '@fastify/cookie'
import {registrarInicioPortal} from '../src/backend/composition/inicio-portal.js'
test('HTTP portal conserva auditoría autorizada; ausencia CMS no intenta una lectura de módulo denegada',async()=>{
 let permiso=false,auditorias=0
 const noop={ejecutar:async()=>{}}
 const fuentes={iam:{comprobar:{ejecutar:async()=>({usuarioId:'11111111-1111-4111-8111-111111111111'})},miPerfil:{obtener:async()=>({id:'11111111-1111-4111-8111-111111111111',nombreCompleto:'Cuenta sintética',actualizadoEn:new Date()})},capacidadesRoles:{ejecutar:async()=>({})},registrarLectura:noop},crm:{capacidades:{ejecutar:async()=>({})},registrarLectura:noop},catalogo:{capacidades:{ejecutar:async()=>({})},registrarLectura:noop},cms:{capacidades:{ejecutar:async(_actor:string,vacio:boolean)=>{assert.equal(vacio,true);return {recursos:{menus:{leer:permiso,gestionar:false}}}}},registrarLectura:{ejecutar:async()=>{auditorias++;if(!permiso)throw Error('No se puede auditar acceso CMS inexistente')}}}} as unknown as Parameters<typeof registrarInicioPortal>[1]
 const app=Fastify();await app.register(cookie);registrarInicioPortal(app,fuentes,{cookie:'sesion',origen:'http://localhost:4175',secure:false})
 try{
  assert.equal((await app.inject('/api/portal/inicio')).statusCode,401)
  const a=await app.inject({url:'/api/portal/inicio',headers:{cookie:'sesion=sintetica'}});assert.equal(a.statusCode,200);assert.deepEqual(a.json().fallos,[]);assert.equal(auditorias,0)
  permiso=true;const b=await app.inject({url:'/api/portal/inicio',headers:{cookie:'sesion=sintetica'}});assert.deepEqual(b.json().fallos,[]);assert.equal(auditorias,1)
 }finally{await app.close()}
})
