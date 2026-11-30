import {existsSync,readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {parseEnv} from 'node:util'
import {randomUUID} from 'node:crypto'
import {conexiones45} from './operativo-entorno.js'
import {crearClienteIam} from '../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
import {PrismaLeads} from '../src/backend/contexts/commercial/infrastructure/prisma-leads.js'
import {PrismaRecepcionSuscripcionesPublicas} from '../src/backend/contexts/commercial/infrastructure/prisma-recepcion-suscripciones-publicas.js'
import {Email} from '../src/backend/shared/domain/value-objects.js'
import {abrirTokens} from '../supabase/functions/send-crm-email/crypto.ts'
const file='backup/fase7/plan-envio.json'
if(existsSync(file))throw Error('Plan E7 ya preparado; no duplicar fixtures ni envíos')
const env=parseEnv(readFileSync('.env.operativo.local','utf8')),mail=parseEnv(readFileSync('.env.contactos.local','utf8'))
if(mail.CRM_MAIL_DISPATCH_ENABLED!=='0'||mail.CONTACT_MAIL_DISPATCH_ENABLED!=='0')throw Error('El despacho general debe permanecer apagado')
Object.assign(process.env,env,{NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo',CRM_TOKEN_KEY:mail.CRM_TOKEN_KEY})
const {remote:admin}=conexiones45(),db=crearClienteIam(env.DATABASE_URL),perfil=randomUUID()
try{
 await admin.connect()
 const actor=(await db.perfil.findFirstOrThrow({where:{estado:'activo',eliminadoEn:null,relUsuarioRol:{some:{estado:'activo',rol:{slug:'super_admin',estado:'activo',eliminadoEn:null}}}},select:{id:true}})).id
 const empresa=await db.empresa.create({data:{nombre:'[PRUEBA E7] Ensayo de notificaciones'}})
 // Registrar la propiedad de cada fixture antes de seguir: permite revisar/retirar solo lo creado aquí.
 mkdirSync('backup/fase7',{recursive:true});writeFileSync('backup/fase7/fixture-envio.json',JSON.stringify({empresaId:String(empresa.id),perfilId:perfil},null,2),{mode:0o600})
 await admin.query('INSERT INTO cc_iam.cuentas(id,email) VALUES($1,$2)',[perfil,'responsable-'+perfil+'@example.invalid'])
 await admin.query('INSERT INTO cc_iam.perfiles(id,nombre_completo) VALUES($1,$2)',[perfil,'[PRUEBA E7] Responsable sintético'])
 const contacto=await db.contactoEntrante.create({data:{empresaId:empresa.id,nombre:'[PRUEBA E7] Contacto sintético',email:'contacto-'+perfil+'@example.invalid',telefono:'000000000',mensaje:'Verificación técnica E7; no requiere atención comercial'}})
 const lead=await new PrismaLeads(db).crear({empresaId:empresa.id,contactoId:contacto.id,responsableId:perfil},actor)
 const email='suscriptor-'+perfil+'@example.invalid'
 await new PrismaRecepcionSuscripcionesPublicas(db).recibir(empresa.id,Email.create(email))
 const eventos=(await admin.query("SELECT c.id,c.tipo,c.secreto,c.datos,c.suscriptor_id FROM cc_crm.crm_correos c LEFT JOIN cc_crm.leads l ON l.id=c.lead_id LEFT JOIN cc_crm.suscriptores s ON s.id=c.suscriptor_id WHERE l.empresa_id=$1 OR s.empresa_id=$1 ORDER BY c.creado_en",[String(empresa.id)])).rows
 if(eventos.length!==2||eventos.some(e=>e.datos.esPrueba!==true))throw Error('Plan de prueba inconsistente')
 const s=eventos.find(e=>e.tipo==='suscripcion_confirmar')!,tokens=await abrirTokens(mail.CRM_TOKEN_KEY,s.secreto)
 writeFileSync(file,JSON.stringify({preparadoEn:new Date().toISOString(),autorizacion:'Usuario autorizó exactamente2correos E7 a su buzón de prueba; sin destinatarios comerciales',empresaId:String(empresa.id),perfilId:perfil,contactoId:String(contacto.id),leadId:lead.id,suscriptorId:String(s.suscriptor_id),eventos:eventos.map(e=>({id:e.id,tipo:e.tipo})),enlaces:{confirmar:'http://localhost:4175/suscripcion#accion=confirmar&token='+tokens.confirmar,baja:'http://localhost:4175/suscripcion#accion=baja&token='+tokens.baja}},null,2),{mode:0o600})
 console.log('Preparadas exactamente2fixtures de correo E7; plan y enlaces solo privados. No se envió correo.')
}catch{console.error('Preparación no confirmada; revisar marcador privado antes de repetir.');process.exitCode=1}finally{await admin.end();await db.$disconnect()}
