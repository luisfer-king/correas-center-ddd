import{readFileSync}from'node:fs'
import{parseEnv}from'node:util'
import{randomUUID}from'node:crypto'
import{crearClienteIam}from'../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
const id=process.argv[2]
if(!id||!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(id))throw Error('Indica el UUID del evento de prueba autorizado')
if(process.env.NODE_ENV==='production')throw Error('Solo ensayo de desarrollo')
const env=parseEnv(readFileSync('.env.operativo.local','utf8')),mail=parseEnv(readFileSync('.env.contactos.local','utf8'))
if(mail.CONTACT_MAIL_DISPATCH_ENABLED!=='0')throw Error('Mantener apagado el despachador general durante esta prueba única')
if(!mail.CONTACT_EDGE_DISPATCH_KEY||mail.CONTACT_EDGE_DISPATCH_KEY.length<40)throw Error('Falta clave privada')
const esperado=JSON.parse(readFileSync('backup/fase6/prueba-autorizada.json','utf8')) as Record<string,unknown>
const para=JSON.parse(readFileSync('backup/fase6/secrets-panel/CONTACT_TEST_TO_JSON.txt','utf8')) as unknown[]
if(para.length!==1||para[0]!==esperado.email)throw Error('Destinatario de prueba no coincide con autorización privada')
Object.assign(process.env,env,{NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo'})
const db=crearClienteIam(env.DATABASE_URL),lease=randomUUID()
let reclamado=false
try{
 const r=await db.$queryRaw<{datos:Record<string,unknown>;estado:string;intentos:number}[]>`SELECT datos,estado,intentos FROM cc_crm.contacto_correos WHERE id=${id}::uuid`
 if(r.length!==1||['nombre','empresaDeclarada','telefono','email','mensaje'].some(k=>r[0].datos[k]!==esperado[k]))throw Error('El evento no corresponde exactamente al mensaje autorizado')
 if(r[0].estado==='aceptado'){console.log('El evento ya fue aceptado; no se vuelve a enviar. Recepción pendiente de confirmación.')}else{
  if(r[0].estado!=='pendiente'||r[0].intentos!==0)throw Error('Evento ya intentado: revisar antes de repetir')
  const n=await db.$executeRaw`UPDATE cc_crm.contacto_correos SET estado='procesando',intentos=1,lease_id=${lease}::uuid,lease_hasta=now()+interval '5 minutes',actualizado_en=now() WHERE id=${id}::uuid AND estado='pendiente' AND intentos=0 AND datos=${JSON.stringify(r[0].datos)}::jsonb`
  if(n!==1)throw Error('No se obtuvo el evento de forma exclusiva')
  reclamado=true
  const respuesta=await fetch('https://waeagbxknzkygvhpijcq.supabase.co/functions/v1/send-contact-email',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+mail.CONTACT_EDGE_DISPATCH_KEY,'X-Contact-Test-Only':'1'},body:JSON.stringify({eventoId:id,leaseId:lease}),signal:AbortSignal.timeout(30000)})
  if(!respuesta.ok)throw Error('Función no confirmó el resultado')
  const estado=(await db.$queryRaw<{estado:string}[]>`SELECT estado FROM cc_crm.contacto_correos WHERE id=${id}::uuid`)[0].estado
  console.log(JSON.stringify({evento:id,estado,recepcion:'pendiente de confirmación del propietario'}))
  if(estado!=='aceptado')process.exitCode=1
 }
}catch{
 if(reclamado)await db.$executeRaw`UPDATE cc_crm.contacto_correos SET estado=CASE WHEN estado='enviando' THEN 'ambiguo' ELSE 'bloqueado' END,error_codigo='prueba_resultado_no_confirmado',actualizado_en=now() WHERE id=${id}::uuid AND lease_id=${lease}::uuid AND estado IN ('procesando','enviando')`
 console.error('Prueba no confirmada. No repetir automáticamente: revisar estado y configuración sin exponer secretos.');process.exitCode=1
}finally{await db.$disconnect()}
