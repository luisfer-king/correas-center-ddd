import {validarDespacho} from './configuracion-correo.js'
import {randomUUID} from 'node:crypto'
import type {PrismaClient} from '../../../generated/prisma/client.js'
const funcion='https://waeagbxknzkygvhpijcq.supabase.co/functions/v1/send-crm-email'
/** Puerto de transporte interno: el navegador nunca recibe esta credencial ni escoge destinatarios. */
export async function despacharCrm(db:PrismaClient,env:Record<string,string|undefined>=process.env,solicitar:typeof fetch=fetch,eventoId?:string){

 if(eventoId&&!/^[0-9a-f-]{36}$/.test(eventoId))throw Error('Evento CRM inválido')
 const key=env.CONTACT_EDGE_DISPATCH_KEY
 if(env.CRM_MAIL_DISPATCH_ENABLED!=='1')return {procesados:0,habilitado:false}
 const desde=validarDespacho(env)
 if(!key||key.length<40)throw Error('Falta credencial privada de invocación Edge')
 let procesados=0
 for(let i=0;i<1;i++){
  const lease=randomUUID()
  const rows=await db.$transaction(async tx=>{
   await tx.$executeRaw`UPDATE cc_crm.crm_correos SET estado='ambiguo',error_codigo='lease_vencido',actualizado_en=now() WHERE creado_en>=${desde} AND (tipo='lead_asignado' OR ${env.NODE_ENV!=='production'}) AND (${eventoId??null}::uuid IS NULL OR id=${eventoId??null}::uuid) AND estado='enviando' AND lease_hasta<now()`
   await tx.$executeRaw`UPDATE cc_crm.crm_correos SET estado='fallido',error_codigo='intentos_agotados',actualizado_en=now() WHERE creado_en>=${desde} AND (tipo='lead_asignado' OR ${env.NODE_ENV!=='production'}) AND (${eventoId??null}::uuid IS NULL OR id=${eventoId??null}::uuid) AND estado='procesando' AND lease_hasta<now() AND intentos>=3`
   await tx.$executeRaw`UPDATE cc_crm.crm_correos c SET estado='bloqueado',error_codigo='responsable_no_disponible',actualizado_en=now() WHERE c.creado_en>=${desde} AND (c.tipo='lead_asignado' OR ${env.NODE_ENV!=='production'}) AND (${eventoId??null}::uuid IS NULL OR c.id=${eventoId??null}::uuid) AND c.tipo='lead_asignado' AND c.estado IN ('pendiente','reintentar') AND NOT EXISTS(SELECT 1 FROM cc_crm.leads l JOIN cc_iam.perfiles p ON p.id=l.responsable_id JOIN cc_iam.cuentas u ON u.id=p.id WHERE l.id=c.lead_id AND l.eliminado_en IS NULL AND l.responsable_id=c.responsable_id AND p.estado='activo' AND p.eliminado_en IS NULL AND lower(u.email)=c.destinatario)`
   await tx.$executeRaw`UPDATE cc_crm.crm_correos c SET estado='cancelado',error_codigo='intento_no_disponible',actualizado_en=now() WHERE c.creado_en>=${desde} AND (c.tipo='lead_asignado' OR ${env.NODE_ENV!=='production'}) AND (${eventoId??null}::uuid IS NULL OR c.id=${eventoId??null}::uuid) AND c.tipo='suscripcion_confirmar' AND c.estado IN ('pendiente','reintentar','procesando') AND NOT EXISTS(SELECT 1 FROM cc_crm.suscripcion_intentos i JOIN cc_crm.suscriptores s ON s.id=i.suscriptor_id WHERE i.id::text=c.datos->>'intentoId' AND i.suscriptor_id=c.suscriptor_id AND i.confirmado_en IS NULL AND i.baja_en IS NULL AND i.invalidado_en IS NULL AND i.vence_en>now() AND s.actualizado_en=i.version_suscriptor AND s.eliminado_en IS NULL AND s.estado<>'activo')`
   return tx.$queryRaw<{id:string}[]>`WITH candidato AS (SELECT id FROM cc_crm.crm_correos WHERE creado_en>=${desde} AND (tipo='lead_asignado' OR ${env.NODE_ENV!=='production'}) AND (${eventoId??null}::uuid IS NULL OR id=${eventoId??null}::uuid) AND intentos<3 AND ((estado IN ('pendiente','reintentar') AND disponible_en<=now()) OR (estado='procesando' AND lease_hasta<now())) ORDER BY creado_en FOR UPDATE SKIP LOCKED LIMIT 1) UPDATE cc_crm.crm_correos c SET estado='procesando',intentos=c.intentos+1,lease_id=${lease}::uuid,lease_hasta=now()+interval '5 minutes',actualizado_en=now() FROM candidato p WHERE c.id=p.id RETURNING c.id`
  })
  if(!rows.length)break
  procesados++
  try{
   const r=await solicitar(funcion,{method:'POST',headers:{'Content-Type':'application/json',...(env.CONTACT_MAIL_MODE==='prueba'?{'x-contact-test-only':'1'}:{}),Authorization:'Bearer '+key},body:JSON.stringify({eventoId:rows[0].id,leaseId:lease}),signal:AbortSignal.timeout(30000)})
   if(!r.ok)throw Error('Función no confirmó resultado')
  }catch{
   // Si Edge ya comenzó el envío, no reenviar automáticamente: podría haberse aceptado DATA.
   await db.$executeRaw`UPDATE cc_crm.crm_correos SET estado=CASE WHEN estado='enviando' THEN 'ambiguo' WHEN intentos>=3 THEN 'fallido' ELSE 'reintentar' END,error_codigo='respuesta_no_confirmada',disponible_en=now()+interval '5 minutes',actualizado_en=now() WHERE id=${rows[0].id}::uuid AND lease_id=${lease}::uuid AND estado IN ('procesando','enviando')`
  }
 }
 return {procesados,habilitado:true}
}
