import assert from 'node:assert/strict'
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {parseEnv} from 'node:util'
import {randomUUID} from 'node:crypto'
import pg from 'pg'
import {conexiones45} from './operativo-entorno.js'
import {crearClienteIam} from '../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
import {PrismaRecepcionSuscripcionesPublicas} from '../src/backend/contexts/commercial/infrastructure/prisma-recepcion-suscripciones-publicas.js'
import {PrismaLeads} from '../src/backend/contexts/commercial/infrastructure/prisma-leads.js'
import {despacharCrm} from '../src/backend/contexts/commercial/infrastructure/despachar-crm.js'
import {abrirTokens} from '../supabase/functions/send-crm-email/crypto.ts'
import {Email} from '../src/backend/shared/domain/value-objects.js'
import {createApp} from '../src/backend/app.js'
const env=parseEnv(readFileSync('.env.operativo.local','utf8')),mail=parseEnv(readFileSync('.env.contactos.local','utf8'))
Object.assign(process.env,env,{NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo',CONTACT_MAIL_DISPATCH_ENABLED:'0',CRM_MAIL_DISPATCH_ENABLED:'0',CRM_TOKEN_KEY:mail.CRM_TOKEN_KEY})
const {remote:admin}=conexiones45(),db=crearClienteIam(env.DATABASE_URL),receptor=new PrismaRecepcionSuscripcionesPublicas(db),leads=new PrismaLeads(db)
const perfiles=[randomUUID(),randomUUID(),randomUUID()],resultados:string[]=[]
let empresa:bigint|undefined,app:Awaited<ReturnType<typeof createApp>>|undefined,etapa='fixture'
try{
 await admin.connect();empresa=(await db.empresa.create({data:{nombre:'[PRUEBA E7] Integración '+randomUUID()}})).id
 // Actor autorizado existente solo se consulta; no se altera su cuenta ni roles. La auditoría conserva su identidad.
 const actor=(await db.perfil.findFirstOrThrow({where:{estado:'activo',eliminadoEn:null,relUsuarioRol:{some:{estado:'activo',rol:{slug:'super_admin',estado:'activo',eliminadoEn:null}}}},select:{id:true}})).id
 for(let i=0;i<perfiles.length;i++){await admin.query('INSERT INTO cc_iam.cuentas(id,email) VALUES($1,$2)',[perfiles[i],i===2?null:'fixture-'+randomUUID()+'@example.invalid']);await admin.query('INSERT INTO cc_iam.perfiles(id,nombre_completo) VALUES($1,$2)',[perfiles[i],'[PRUEBA E7] Responsable '+i])}
 const eventos=async(leadId:string)=>(await admin.query('SELECT id,estado,error_codigo,datos FROM cc_crm.crm_correos WHERE lead_id=$1 ORDER BY creado_en',[leadId])).rows
 etapa='asignaciones'
 const lead=await leads.crear({empresaId:empresa,contactoId:null,responsableId:perfiles[0]},actor)
 assert.equal((await eventos(lead.id)).length,1);assert.equal((await eventos(lead.id))[0].datos.razon,'asignacion_inicial')
 let version=lead.actualizadoEn;lead.asignarResponsable(perfiles[0],new Date(version.getTime()+1));await leads.guardar(lead,version,actor);assert.equal((await eventos(lead.id)).length,1)
 version=lead.actualizadoEn;lead.asignarResponsable(perfiles[1],new Date(version.getTime()+1));await leads.guardar(lead,version,actor)
 let ev=await eventos(lead.id);assert.deepEqual(ev.map(r=>r.estado),['cancelado','pendiente']);assert.equal(ev[1].datos.razon,'cambio_responsable')
 await assert.rejects(leads.crear({empresaId:empresa,contactoId:null,responsableId:perfiles[0]},perfiles[0]),/Acceso denegado/)
 const sinCorreo=await leads.crear({empresaId:empresa,contactoId:null,responsableId:perfiles[2]},actor);assert.equal((await eventos(sinCorreo.id))[0].estado,'bloqueado')
 resultados.push('REAL SQL/runtime: asignación inicial, mismo responsable sin correo nuevo, cambio cancela aviso anterior; perfil sin permiso rechazado y correo ausente bloqueado sin alternativa')
 etapa='rollback'
 const proxy=new Proxy(db,{get(target,k){if(k==='$transaction')return(fn:(tx:unknown)=>unknown,opts:unknown)=>target.$transaction(tx=>fn(new Proxy(tx,{get(t,p){if(p==='$executeRaw')return()=>{throw Error('Fallo sintético de outbox')};const v=Reflect.get(t,p);return typeof v==='function'?v.bind(t):v}})),opts as never);const v=Reflect.get(target,k);return typeof v==='function'?v.bind(target):v}})
 const total=await db.lead.count({where:{empresaId:empresa}})
 await assert.rejects(new PrismaLeads(proxy).crear({empresaId:empresa,contactoId:null,responsableId:perfiles[0]},actor));assert.equal(await db.lead.count({where:{empresaId:empresa}}),total)
 resultados.push('MIXTA: fallo outbox inyectado, rollback SQL real de creación/asignación y auditoría')
 etapa='worker'
 const workerEnv={...env,NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo',CRM_MAIL_DISPATCH_ENABLED:'1',CONTACT_EDGE_DISPATCH_KEY:'sintetica-'.repeat(6)}
 const fallo=(async()=>{throw Error('Transporte HTTP simulado')}) as typeof fetch
 assert.deepEqual(await despacharCrm(db,{...workerEnv,CRM_MAIL_DISPATCH_ENABLED:'0'},fallo,ev[1].id),{procesados:0,habilitado:false})
 await despacharCrm(db,workerEnv,fallo,ev[1].id);ev=await eventos(lead.id);assert.equal(ev[1].estado,'reintentar');assert.equal((await db.lead.findUniqueOrThrow({where:{id:lead.id}})).responsableId,perfiles[1])
 await admin.query("UPDATE cc_crm.crm_correos SET estado='enviando',lease_hasta=now()-interval '1 second' WHERE id=$1",[ev[1].id]);await despacharCrm(db,workerEnv,fallo,ev[1].id);assert.equal((await eventos(lead.id))[1].estado,'ambiguo')
 resultados.push('MIXTA: SQL real, HTTP fallido simulado conserva asignación y programa reintento; lease envejecido artificialmente pasa a ambiguo sin reenvío; flag apagado no procesa')
 etapa='suscripciones'
 const email='suscripcion-'+randomUUID()+'@example.invalid'
 const tokenActual=async()=>{const r=(await admin.query('SELECT c.secreto,c.id,c.estado,i.id intento FROM cc_crm.crm_correos c JOIN cc_crm.suscripcion_intentos i ON i.id::text=c.datos->>\'intentoId\' JOIN cc_crm.suscriptores s ON s.id=i.suscriptor_id WHERE s.email=$1 ORDER BY i.creado_en DESC LIMIT 1',[email])).rows[0];return{...r,...await abrirTokens(mail.CRM_TOKEN_KEY,r.secreto)}}
 await Promise.all([receptor.recibir(empresa,Email.create(email)),receptor.recibir(empresa,Email.create(email))])
 let t=await tokenActual(),s=await db.suscriptor.findUniqueOrThrow({where:{email}});assert.equal(s.estado,'inactivo');assert.equal(s.emailVerificadoEn,null)
 assert.equal((await admin.query('SELECT count(*)::int n FROM cc_crm.suscripcion_intentos WHERE suscriptor_id=$1',[String(s.id)])).rows[0].n,1)
 await assert.rejects(receptor.confirmar(t.baja));await assert.rejects(receptor.confirmar('x'.repeat(43)))
 await receptor.confirmar(t.confirmar);assert.equal((await db.suscriptor.findUniqueOrThrow({where:{id:s.id}})).estado,'activo');await assert.rejects(receptor.confirmar(t.confirmar))
 await receptor.baja(t.baja);assert.equal((await db.suscriptor.findUniqueOrThrow({where:{id:s.id}})).estado,'desuscrito');await assert.rejects(receptor.baja(t.baja))
 await receptor.recibir(empresa,Email.create(email));s=await db.suscriptor.findUniqueOrThrow({where:{id:s.id}});assert.equal(s.estado,'desuscrito');await assert.rejects(receptor.confirmar(t.confirmar));await assert.rejects(receptor.baja(t.baja))
 t=await tokenActual();await receptor.confirmar(t.confirmar);assert.equal((await db.suscriptor.findUniqueOrThrow({where:{id:s.id}})).estado,'activo')
 resultados.push('REAL SQL: solicitud concurrente y cooldown un único intento/correo, token propósito equivocado/aleatorio/reutilizado rechazado, confirmación activa+verifica, baja terminal del ciclo y nueva confirmación obligatoria tras baja')
 // Un cambio administrativo invalida la versión de la confirmación pendiente, incluso si el estado sigue inactivo.
 await receptor.baja(t.baja);await receptor.recibir(empresa,Email.create(email));t=await tokenActual()
 await admin.query("UPDATE cc_crm.suscriptores SET estado='inactivo',actualizado_en=now() WHERE id=$1",[String(s.id)])
 await assert.rejects(receptor.confirmar(t.confirmar));await receptor.recibir(empresa,Email.create(email));assert.equal((await tokenActual()).intento,t.intento)
 const historico=await db.suscriptor.create({data:{empresaId:empresa,email:'historico-'+randomUUID()+'@example.invalid',estado:'inactivo'}})
 await receptor.recibir(empresa,Email.create(historico.email));assert.equal((await admin.query('SELECT count(*)::int n FROM cc_crm.suscripcion_intentos WHERE suscriptor_id=$1',[String(historico.id)])).rows[0].n,0)
 const eliminado=await db.suscriptor.create({data:{empresaId:empresa,email:'eliminado-'+randomUUID()+'@example.invalid',estado:'desuscrito',eliminadoEn:new Date()}})
 await receptor.recibir(empresa,Email.create(eliminado.email));assert.equal((await admin.query('SELECT count(*)::int n FROM cc_crm.suscripcion_intentos WHERE suscriptor_id=$1',[String(eliminado.id)])).rows[0].n,0)
 resultados.push('REAL SQL: históricos inactivos, pausados administrativamente y eliminados no se reactivan ni reciben intento nuevo')
 // Caducidad inducida sobre fixture: no es espera real de24h.
 const vencidoEmail='vencido-'+randomUUID()+'@example.invalid';await receptor.recibir(empresa,Email.create(vencidoEmail))
 const vencido=(await admin.query("SELECT c.id,c.secreto,i.id intento FROM cc_crm.crm_correos c JOIN cc_crm.suscripcion_intentos i ON i.id::text=c.datos->>'intentoId' JOIN cc_crm.suscriptores s ON s.id=i.suscriptor_id WHERE s.email=$1",[vencidoEmail])).rows[0]
 const vt=await abrirTokens(mail.CRM_TOKEN_KEY,vencido.secreto);await admin.query("UPDATE cc_crm.suscripcion_intentos SET vence_en=now()-interval '1 second' WHERE id=$1",[vencido.intento]);await assert.rejects(receptor.confirmar(vt.confirmar));assert.equal((await despacharCrm(db,workerEnv,fallo,vencido.id)).procesados,0)
 assert.equal((await admin.query('SELECT estado FROM cc_crm.crm_correos WHERE id=$1',[vencido.id])).rows[0].estado,'cancelado')
 resultados.push('MIXTA: reloj de fixture modificado simula caducidad; rechazo SQL real y cola cancela intento vencido antes de invocar transporte')
 etapa='HTTP'
 process.env.PUBLIC_EMPRESA_ID=String(empresa);app=await createApp();app.log.level='silent'
 const ruta='/api/publico/commercial/suscripcion/confirmar',headers={origin:env.PORTAL_ORIGIN,'content-type':'application/json'}
 assert.equal((await app.inject({method:'POST',url:ruta,headers,payload:{token:vt.confirmar}})).statusCode,410)
 assert.equal((await app.inject({method:'POST',url:ruta,headers,payload:{token:vt.confirmar,to:'arbitrario@example.invalid'}})).statusCode,400)
 assert.equal((await app.inject({method:'POST',url:ruta,headers:{...headers,origin:'https://otro.invalid'},payload:{token:vt.confirmar}})).statusCode,403)
 assert.equal((await app.inject({url:'/api/portal/crm/leads/'+lead.id})).statusCode,401)
 resultados.push('REAL HTTPinject: enlace vencido410, propiedades arbitrarias400, origen ajeno403, lead sin sesión401')
 etapa='privilegios'
 for(const role of ['anon','authenticated','service_role']){await admin.query('BEGIN');try{await admin.query('SET LOCAL ROLE '+role);await assert.rejects(admin.query('SELECT id FROM cc_crm.crm_correos LIMIT 1'))}finally{await admin.query('ROLLBACK')}}
 const se=parseEnv(readFileSync('backup/fase6/edge-secrets.env','utf8')),u=new URL(se.CONTACT_DATABASE_URL);for(const k of [...u.searchParams.keys()])if(k.startsWith('ssl'))u.searchParams.delete(k)
 const edge=new pg.Client({connectionString:u.toString(),ssl:{ca:se.CONTACT_DATABASE_CA.replaceAll('\\n','\n'),rejectUnauthorized:true}})
 try{await edge.connect();assert.equal((await edge.query('SELECT current_user rol')).rows[0].rol,'cc_contact_mail');await edge.query('SELECT id FROM cc_crm.crm_correos LIMIT 1');await assert.rejects(edge.query('SELECT id FROM cc_crm.suscripcion_intentos'));await assert.rejects(edge.query('SELECT id FROM cc_iam.cuentas'));await assert.rejects(edge.query('DELETE FROM cc_crm.crm_correos WHERE false'))}finally{await edge.end()}
 resultados.push('REAL SQL/TLS: rol Edge puede leer cola pero no tokens-hash/cuentas/borrar; roles API sin acceso. Runtime operó con grants/RLS reales')
 mkdirSync('backup/fase7',{recursive:true});writeFileSync('backup/fase7/pruebas-operativas.json',JSON.stringify({fecha:new Date().toISOString(),resultados},null,2),{mode:0o600});console.log(resultados.join('\n'))
}catch(e){const x=e as {code?:string;actual?:unknown;expected?:unknown;message?:string};console.error(JSON.stringify({etapa,codigo:x.code??'servicio',actual:typeof x.actual==='number'?x.actual:undefined,esperado:typeof x.expected==='number'?x.expected:undefined}));writeFileSync('backup/fase7/error-prueba.json',JSON.stringify({etapa,message:x.message,code:x.code},null,2),{mode:0o600});process.exitCode=1}
finally{
 if(app)await app.close()
 if(empresa){
  await admin.query('DELETE FROM cc_crm.crm_correos WHERE lead_id IN(SELECT id FROM cc_crm.leads WHERE empresa_id=$1) OR suscriptor_id IN(SELECT id FROM cc_crm.suscriptores WHERE empresa_id=$1)',[String(empresa)])
  await admin.query('DELETE FROM cc_crm.suscripcion_intentos WHERE suscriptor_id IN(SELECT id FROM cc_crm.suscriptores WHERE empresa_id=$1)',[String(empresa)])
  await admin.query('DELETE FROM cc_crm.leads WHERE empresa_id=$1',[String(empresa)]);await admin.query('DELETE FROM cc_crm.suscriptores WHERE empresa_id=$1',[String(empresa)]);await db.empresa.delete({where:{id:empresa}})
 }
 for(const id of perfiles){await admin.query('DELETE FROM cc_iam.perfiles WHERE id=$1',[id]);await admin.query('DELETE FROM cc_iam.cuentas WHERE id=$1',[id])}
 await admin.end();await db.$disconnect();console.log('Fixtures propias E7 retiradas; auditoría conservada; ningún correo real enviado.')
}
