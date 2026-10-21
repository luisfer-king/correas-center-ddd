import assert from 'node:assert/strict'
import {existsSync,readFileSync,writeFileSync} from 'node:fs'
import {parseEnv} from 'node:util'
import {randomUUID} from 'node:crypto'
import {conexiones45} from './operativo-entorno.js'
import {crearClienteIam} from '../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
import {despacharCrm} from '../src/backend/contexts/commercial/infrastructure/despachar-crm.js'
const marcador='backup/fase7/intento-envio.json',resultado='backup/fase7/resultado-envio.json'
if(existsSync(marcador)||existsSync(resultado))throw Error('La prueba ya fue intentada; revisar estado, no reenviar automáticamente')
const plan=JSON.parse(readFileSync('backup/fase7/plan-envio.json','utf8')) as {empresaId:string;eventos:{id:string;tipo:string}[]}
const env=parseEnv(readFileSync('.env.operativo.local','utf8')),mail=parseEnv(readFileSync('.env.contactos.local','utf8'))
assert.equal(mail.CONTACT_MAIL_DISPATCH_ENABLED,'0');assert.equal(mail.CRM_MAIL_DISPATCH_ENABLED,'0');assert.equal(plan.eventos.length,2)
Object.assign(process.env,env,{NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo'})
const {remote:admin}=conexiones45(),db=crearClienteIam(env.DATABASE_URL),funcion='https://waeagbxknzkygvhpijcq.supabase.co/functions/v1/send-crm-email'
try{
 await admin.connect()
 const headers={'Content-Type':'application/json','x-contact-test-only':'1',Authorization:'Bearer '+mail.CONTACT_EDGE_DISPATCH_KEY}
 // Negativas remotas previas al SMTP. Ningún evento reclamado, ningún destinatario enviado por el navegador.
 assert.equal((await fetch(funcion,{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'})).status,401)
 assert.equal((await fetch(funcion,{method:'POST',headers,body:JSON.stringify({eventoId:randomUUID(),leaseId:randomUUID(),to:'arbitrario@example.invalid'})})).status,400)
 assert.equal((await fetch(funcion,{method:'POST',headers,body:JSON.stringify({eventoId:randomUUID(),leaseId:randomUUID()})})).status,409)
 for(const e of plan.eventos){const row=(await admin.query('SELECT estado,intentos,datos FROM cc_crm.crm_correos WHERE id=$1',[e.id])).rows[0];assert.equal(row.estado,'pendiente');assert.equal(row.intentos,0);assert.equal(row.datos.esPrueba,true)}
 writeFileSync(marcador,JSON.stringify({fecha:new Date().toISOString(),eventos:plan.eventos,limite:2,despachoGeneral:0},null,2),{mode:0o600})
 const wenv={...env,NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo',CRM_MAIL_DISPATCH_ENABLED:'1',CONTACT_EDGE_DISPATCH_KEY:mail.CONTACT_EDGE_DISPATCH_KEY}
 const resultados=[]
 for(const e of plan.eventos){assert.equal((await despacharCrm(db,wenv,fetch,e.id)).procesados,1);const row=(await admin.query('SELECT estado,intentos,error_codigo,aceptado_en,lease_id FROM cc_crm.crm_correos WHERE id=$1',[e.id])).rows[0];resultados.push({tipo:e.tipo,...row});writeFileSync(resultado,JSON.stringify({fecha:new Date().toISOString(),resultados,recepcion:'pendiente de confirmación del propietario'},null,2),{mode:0o600});assert.equal(row.estado,'aceptado');assert.equal(row.intentos,1);assert.equal((await fetch(funcion,{method:'POST',headers,body:JSON.stringify({eventoId:e.id,leaseId:row.lease_id})})).status,409)}
 console.log('REAL: exactamente2eventos aceptados por SMTP,1intento cada uno; lease reutilizado409. Recepción y diseño pendientes del propietario. Despacho general sigue0.')
}catch{console.error('Prueba no confirmada completamente: revisar marcadores y estados privados. No repetir para evitar duplicados.');process.exitCode=1}finally{await admin.end();await db.$disconnect()}
