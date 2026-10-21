import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {parseEnv} from 'node:util'
import {randomUUID} from 'node:crypto'
import {conexiones45} from './operativo-entorno.js'
import {crearClienteIam} from '../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
import {PrismaLeads} from '../src/backend/contexts/commercial/infrastructure/prisma-leads.js'
import {PrismaRecepcionSuscripcionesPublicas} from '../src/backend/contexts/commercial/infrastructure/prisma-recepcion-suscripciones-publicas.js'
import {despacharCrm} from '../src/backend/contexts/commercial/infrastructure/despachar-crm.js'
import {abrirTokens} from '../supabase/functions/send-crm-email/crypto.ts'
import {Email} from '../src/backend/shared/domain/value-objects.js'
const env=parseEnv(readFileSync('.env.operativo.local','utf8')),mail=parseEnv(readFileSync('.env.contactos.local','utf8'))
Object.assign(process.env,env,{NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo',CRM_TOKEN_KEY:mail.CRM_TOKEN_KEY})
const {remote:admin}=conexiones45(),db=crearClienteIam(env.DATABASE_URL),leads=new PrismaLeads(db),receptor=new PrismaRecepcionSuscripcionesPublicas(db),id=randomUUID(),slug='prueba_e7_'+randomUUID().replaceAll('-','')
let empresa:bigint|undefined,rol:bigint|undefined,etapa='fixture';const resultados:string[]=[]
try{
 await admin.connect();empresa=(await db.empresa.create({data:{nombre:'[PRUEBA E7] Recuperación '+randomUUID()}})).id
 const actor=(await db.perfil.findFirstOrThrow({where:{estado:'activo',eliminadoEn:null,relUsuarioRol:{some:{estado:'activo',rol:{slug:'super_admin',estado:'activo',eliminadoEn:null}}}},select:{id:true}})).id
 await admin.query('INSERT INTO cc_iam.cuentas(id,email) VALUES($1,$2)',[id,'fixture-'+id+'@example.invalid']);await admin.query('INSERT INTO cc_iam.perfiles(id,nombre_completo) VALUES($1,$2)',[id,'[PRUEBA E7] Gestor sintético'])
 rol=BigInt((await admin.query('INSERT INTO cc_iam.roles(nombre,slug) VALUES($1,$1) RETURNING id',[slug])).rows[0].id)
 await admin.query("INSERT INTO cc_iam.rol_permiso(rol_id,permiso_id) SELECT $1,id FROM cc_iam.permisos WHERE slug='crm.leads.manage'",[String(rol)])
 await admin.query('INSERT INTO cc_iam.usuario_rol(usuario_id,rol_id) VALUES($1,$2)',[id,String(rol)])
 etapa='superadmin'
 const lead=await leads.crear({empresaId:empresa,contactoId:null,responsableId:id},actor),version=lead.actualizadoEn
 lead.asignarResponsable(actor,new Date(version.getTime()+1));await assert.rejects(leads.guardar(lead,version,id),/Acceso denegado/)
 assert.equal((await db.lead.findUniqueOrThrow({where:{id:lead.id}})).responsableId,id)
 resultados.push('REAL SQL: gestor con crm.leads.manage pero sin super_admin no puede asignar responsable superadministrador; lead intacto')
 etapa='reintentos'
 const evento=(await admin.query('SELECT id FROM cc_crm.crm_correos WHERE lead_id=$1',[lead.id])).rows[0].id
 const wenv={...env,NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo',CRM_MAIL_DISPATCH_ENABLED:'1',CONTACT_EDGE_DISPATCH_KEY:'sintetica-'.repeat(6)}
 const fallo=(async()=>{throw Error('Fallo HTTP sintético')}) as typeof fetch
 await despacharCrm(db,wenv,fallo,evento)
 assert.equal((await admin.query('SELECT estado FROM cc_crm.crm_correos WHERE id=$1',[evento])).rows[0].estado,'reintentar')
 await admin.query("UPDATE cc_crm.crm_correos SET disponible_en=now() WHERE id=$1",[evento])
 const aceptadoSimulado=(async(_u,init)=>{const b=JSON.parse(String(init?.body));assert.equal(b.eventoId,evento);await admin.query("UPDATE cc_crm.crm_correos SET estado='aceptado',aceptado_en=now() WHERE id=$1 AND lease_id=$2",[b.eventoId,b.leaseId]);return new Response('{}',{status:200})}) as typeof fetch
 await despacharCrm(db,wenv,aceptadoSimulado,evento)
 assert.deepEqual((await admin.query('SELECT estado,intentos FROM cc_crm.crm_correos WHERE id=$1',[evento])).rows[0],{estado:'aceptado',intentos:2})
 assert.equal((await despacharCrm(db,wenv,fallo,evento)).procesados,0)
 const agotado=await leads.crear({empresaId:empresa,contactoId:null,responsableId:id},actor),eid=(await admin.query('SELECT id FROM cc_crm.crm_correos WHERE lead_id=$1',[agotado.id])).rows[0].id
 for(let i=0;i<3;i++){await admin.query('UPDATE cc_crm.crm_correos SET disponible_en=now() WHERE id=$1',[eid]);await despacharCrm(db,wenv,fallo,eid)}
 assert.deepEqual((await admin.query('SELECT estado,intentos FROM cc_crm.crm_correos WHERE id=$1',[eid])).rows[0],{estado:'fallido',intentos:3});assert.equal((await despacharCrm(db,wenv,fallo,eid)).procesados,0)
 resultados.push('MIXTA: SQL real; HTTP/aceptación sustituidos por dobles, vencimiento de espera inducido: reintento recuperado, aceptado no reenviado y máximo3intentos. No representa fallo real ni recepción SMTP')
 etapa='ciclo administrativo'
 const email='ciclo-'+id+'@example.invalid';await receptor.recibir(empresa,Email.create(email))
 const leer=async()=>{const r=(await admin.query("SELECT c.secreto FROM cc_crm.crm_correos c JOIN cc_crm.suscriptores s ON s.id=c.suscriptor_id WHERE s.email=$1 ORDER BY c.creado_en DESC LIMIT 1",[email])).rows[0];return abrirTokens(mail.CRM_TOKEN_KEY,r.secreto)}
 const anterior=await leer();await receptor.confirmar(anterior.confirmar)
 await admin.query("UPDATE cc_crm.suscriptores SET estado='desuscrito',actualizado_en=now() WHERE email=$1",[email])
 await receptor.recibir(empresa,Email.create(email));const nuevo=await leer();await receptor.confirmar(nuevo.confirmar)
 await assert.rejects(receptor.baja(anterior.baja));assert.equal((await db.suscriptor.findUniqueOrThrow({where:{email}})).estado,'activo');await receptor.baja(nuevo.baja)
 resultados.push('REAL SQL: después de baja administrativa y nueva confirmación, el token de baja del ciclo anterior queda invalidado; solo funciona el ciclo vigente')
 writeFileSync('backup/fase7/pruebas-recuperacion.json',JSON.stringify({fecha:new Date().toISOString(),resultados},null,2),{mode:0o600});console.log(resultados.join('\n'))
}catch(e){console.error('Verificación no confirmada en etapa: '+etapa);writeFileSync('backup/fase7/error-recuperacion.json',JSON.stringify({etapa,codigo:(e as {code?:string}).code},null,2),{mode:0o600});process.exitCode=1}
finally{
 if(empresa){await admin.query('DELETE FROM cc_crm.crm_correos WHERE lead_id IN(SELECT id FROM cc_crm.leads WHERE empresa_id=$1) OR suscriptor_id IN(SELECT id FROM cc_crm.suscriptores WHERE empresa_id=$1)',[String(empresa)]);await admin.query('DELETE FROM cc_crm.suscripcion_intentos WHERE suscriptor_id IN(SELECT id FROM cc_crm.suscriptores WHERE empresa_id=$1)',[String(empresa)]);await admin.query('DELETE FROM cc_crm.leads WHERE empresa_id=$1',[String(empresa)]);await admin.query('DELETE FROM cc_crm.suscriptores WHERE empresa_id=$1',[String(empresa)]);await db.empresa.delete({where:{id:empresa}})}
 if(rol){await admin.query('DELETE FROM cc_iam.usuario_rol WHERE rol_id=$1',[String(rol)]);await admin.query('DELETE FROM cc_iam.rol_permiso WHERE rol_id=$1',[String(rol)]);await admin.query('DELETE FROM cc_iam.roles WHERE id=$1',[String(rol)])}
 await admin.query('DELETE FROM cc_iam.perfiles WHERE id=$1',[id]);await admin.query('DELETE FROM cc_iam.cuentas WHERE id=$1',[id]);await admin.end();await db.$disconnect();console.log('Fixtures propias retiradas, auditoría conservada; ningún correo enviado.')
}
