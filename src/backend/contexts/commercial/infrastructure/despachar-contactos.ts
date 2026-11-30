import {validarDespacho} from './configuracion-correo.js'
import {randomUUID} from 'node:crypto'
import type {PrismaClient} from '../../../generated/prisma/client.js'
const funcion='https://waeagbxknzkygvhpijcq.supabase.co/functions/v1/send-contact-email'
/** Puerto de transporte interno: el navegador nunca recibe esta credencial ni escoge destinatarios. */
export async function despacharContactos(db:PrismaClient,env:Record<string,string|undefined>=process.env,solicitar:typeof fetch=fetch){

 const key=env.CONTACT_EDGE_DISPATCH_KEY
 if(env.CONTACT_MAIL_DISPATCH_ENABLED!=='1')return {procesados:0,habilitado:false}
 const desde=validarDespacho(env)
 if(!key||key.length<40)throw Error('Falta credencial privada de invocación Edge')
 let procesados=0
 for(let i=0;i<1;i++){
  const lease=randomUUID()
  const rows=await db.$transaction(async tx=>{
   await tx.$executeRaw`UPDATE cc_crm.contacto_correos SET estado='ambiguo',error_codigo='lease_vencido',actualizado_en=now() WHERE creado_en>=${desde} AND estado='enviando' AND lease_hasta<now()`
   await tx.$executeRaw`UPDATE cc_crm.contacto_correos SET estado='fallido',error_codigo='intentos_agotados',actualizado_en=now() WHERE creado_en>=${desde} AND estado='procesando' AND lease_hasta<now() AND intentos>=3`
   return tx.$queryRaw<{id:string}[]>`WITH candidato AS (SELECT id FROM cc_crm.contacto_correos WHERE creado_en>=${desde} AND intentos<3 AND ((estado IN ('pendiente','reintentar') AND disponible_en<=now()) OR (estado='procesando' AND lease_hasta<now())) ORDER BY creado_en FOR UPDATE SKIP LOCKED LIMIT 1) UPDATE cc_crm.contacto_correos c SET estado='procesando',intentos=c.intentos+1,lease_id=${lease}::uuid,lease_hasta=now()+interval '5 minutes',actualizado_en=now() FROM candidato p WHERE c.id=p.id RETURNING c.id`
  })
  if(!rows.length)break
  procesados++
  try{
   const r=await solicitar(funcion,{method:'POST',headers:{'Content-Type':'application/json',Authorization:'Bearer '+key},body:JSON.stringify({eventoId:rows[0].id,leaseId:lease}),signal:AbortSignal.timeout(30000)})
   if(!r.ok)throw Error('Función no confirmó resultado')
  }catch{
   // Si Edge ya comenzó el envío, no reenviar automáticamente: podría haberse aceptado DATA.
   await db.$executeRaw`UPDATE cc_crm.contacto_correos SET estado=CASE WHEN estado='enviando' THEN 'ambiguo' WHEN intentos>=3 THEN 'fallido' ELSE 'reintentar' END,error_codigo='respuesta_no_confirmada',disponible_en=now()+interval '5 minutes',actualizado_en=now() WHERE id=${rows[0].id}::uuid AND lease_id=${lease}::uuid AND estado IN ('procesando','enviando')`
  }
 }
 return {procesados,habilitado:true}
}
