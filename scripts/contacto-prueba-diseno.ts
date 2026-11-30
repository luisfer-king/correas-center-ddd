import{readFileSync,writeFileSync,existsSync}from'node:fs'
import{parseEnv}from'node:util'
import{randomUUID}from'node:crypto'
import{crearClienteIam}from'../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
const base='backup/fase6/',marker=base+'intento-correo-diseno.json'
if(existsSync(marker))throw Error('El único intento de diseño ya fue preparado; revisar resultado sin repetir')
if(process.env.NODE_ENV==='production')throw Error('Solo ensayo de desarrollo')
const env=parseEnv(readFileSync('.env.operativo.local','utf8')),mail=parseEnv(readFileSync('.env.contactos.local','utf8'))
if(mail.CONTACT_MAIL_DISPATCH_ENABLED!=='0'||!mail.CONTACT_EDGE_DISPATCH_KEY||mail.CONTACT_EDGE_DISPATCH_KEY.length<40)throw Error('Requiere cola general apagada y credencial privada')
const previo=JSON.parse(readFileSync(base+'resultado-envio.json','utf8')),plan=JSON.parse(readFileSync(base+'prueba-autorizada.json','utf8')),to=JSON.parse(readFileSync(base+'secrets-panel/CONTACT_TEST_TO_JSON.txt','utf8'))
if(!previo.recepcionConfirmada||to.length!==1||to[0]!==plan.email)throw Error('Requiere primera recepción confirmada y destinatario único autorizado')
Object.assign(process.env,env,{NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo'})
const db=crearClienteIam(env.DATABASE_URL),id=previo.evento,lease=randomUUID();let reclamado=false
try{
 const [r]=await db.$queryRaw<{datos:Record<string,unknown>;estado:string;intentos:number;aceptado_en:Date}[]>`SELECT datos,estado,intentos,aceptado_en FROM cc_crm.contacto_correos WHERE id=${id}::uuid`
 if(!r||r.estado!=='aceptado'||r.intentos!==1||r.datos.pruebaDiseno||['nombre','empresaDeclarada','telefono','email','mensaje'].some(k=>r.datos[k]!==plan[k]))throw Error('Evento no coincide con autorización adicional')
 writeFileSync(base+'correo-diseno-anterior.json',JSON.stringify(r,null,2),{flag:'wx',mode:0o600})
 writeFileSync(marker,JSON.stringify({evento:id,fecha:new Date().toISOString(),autorizacion:'un único correo adicional de diseño por el propietario'}),{flag:'wx',mode:0o600})
 const n=await db.$executeRaw`UPDATE cc_crm.contacto_correos SET datos=datos||jsonb_build_object('pruebaDiseno',jsonb_build_object('revision','e6-diseno-2','primeraEntrega',jsonb_build_object('estado',estado,'intentos',intentos,'aceptadoEn',aceptado_en,'recepcionConfirmada',true),'autorizacion','propietario: un único correo adicional de diseño','creadoEn',now())),estado='procesando',intentos=2,aceptado_en=NULL,error_codigo=NULL,lease_id=${lease}::uuid,lease_hasta=now()+interval '5 minutes',actualizado_en=now() WHERE id=${id}::uuid AND estado='aceptado' AND intentos=1 AND NOT(datos ? 'pruebaDiseno') AND datos=${JSON.stringify(r.datos)}::jsonb`
 if(n!==1)throw Error('No se obtuvo el evento de forma exclusiva')
 reclamado=true
 const res=await fetch('https://waeagbxknzkygvhpijcq.supabase.co/functions/v1/send-contact-email',{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+mail.CONTACT_EDGE_DISPATCH_KEY,'X-Contact-Test-Only':'1'},body:JSON.stringify({eventoId:id,leaseId:lease}),signal:AbortSignal.timeout(30000)})
 if(!res.ok)throw Error('Función no confirmó envío')
 const [fin]=await db.$queryRaw<{estado:string;intentos:number;aceptado_en:Date;datos:Record<string,unknown>}[]>`SELECT estado,intentos,aceptado_en,datos FROM cc_crm.contacto_correos WHERE id=${id}::uuid`
 if(fin.estado!=='aceptado'||fin.intentos!==2||!fin.datos.pruebaDiseno)throw Error('No se confirmó aceptación de diseño')
 const resultado={fecha:new Date().toISOString(),evento:id,estado:fin.estado,intentosTotales:fin.intentos,enviosAdicionales:1,aceptadoEn:fin.aceptado_en,recepcionDisenoConfirmada:false,contactoLeadReutilizados:true,primeraEntregaConservada:true}
 writeFileSync(base+'resultado-correo-diseno.json',JSON.stringify(resultado,null,2),{flag:'wx',mode:0o600});console.log(JSON.stringify(resultado))
}catch{
 if(reclamado)await db.$executeRaw`UPDATE cc_crm.contacto_correos SET estado=CASE WHEN estado='enviando' THEN 'ambiguo' ELSE 'bloqueado' END,error_codigo='prueba_diseno_no_confirmada',actualizado_en=now() WHERE id=${id}::uuid AND lease_id=${lease}::uuid AND estado IN ('procesando','enviando')`
 console.error('Resultado de diseño no confirmado; no repetir automáticamente ni crear otra consulta.');process.exitCode=1
}finally{await db.$disconnect()}
