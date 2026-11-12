import {crearMimeCorreo,enviarMimeSmtp,ErrorSmtp,validarConfig,type ConfigSmtp,type SocketSmtp} from '../send-contact-email/smtp.ts'
interface BaseCorreo {query(sql:string,params:unknown[]):Promise<{rows:Record<string,unknown>[];rowCount:number|null}>;end():Promise<void>}
interface EntornoCorreo {get(k:string):string|undefined}
import {contenidoCorreoCrm} from './contenido.ts'
import {abrirTokens} from './crypto.ts'
const json=(status:number,body:unknown)=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}})
const uuid=(s:unknown):s is string=>typeof s==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s)
async function igual(a:string,b:string){const digest=async(s:string)=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));const x=await digest(a),y=await digest(b);let d=0;for(let i=0;i<x.length;i++)d|=x[i]^y[i];return d===0}
export function crearHandlerCrm(env:EntornoCorreo,conectar:()=>Promise<BaseCorreo>,tls:(host:string,port:465)=>Promise<SocketSmtp>){return async(req:Request)=>{
 if(req.method!=='POST')return json(405,{error:'Método no disponible'})
 const auth=req.headers.get('authorization')??'',key=env.get('CONTACT_EDGE_DISPATCH_KEY')
 if(!auth.startsWith('Bearer ')||auth.length>256)return json(401,{error:'Invocación no autorizada'})
 if(!key||key.length<40)return json(503,{error:'Función no configurada'})
 if(!await igual(auth.slice(7),key))return json(401,{error:'Invocación no autorizada'})
 let body:{eventoId:string;leaseId:string}
 try{const texto=await req.text();if(texto.length>1024)throw Error();body=JSON.parse(texto);if(Object.keys(body).sort().join(',')!=='eventoId,leaseId'||!uuid(body.eventoId)||!uuid(body.leaseId))throw Error()}catch{return json(400,{error:'Solicitud inválida'})}
 let db:BaseCorreo|undefined,reclamado=false,transporteIniciado=false
 try{
  const modo=env.get('CONTACT_MAIL_MODE')
  if(!['prueba','operativo'].includes(modo??''))return json(503,{error:'Modo de correo no configurado'})
  if(req.headers.get('x-contact-test-only')==='1'&&modo!=='prueba')return json(503,{error:'Prueba requiere modo de prueba'})
  db=await conectar()
  const r=await db.query("UPDATE cc_crm.crm_correos SET estado='enviando',actualizado_en=now() WHERE id=$1::uuid AND lease_id=$2::uuid AND estado='procesando' AND lease_hasta>now() RETURNING tipo,datos,secreto,destinatario",[body.eventoId,body.leaseId])
  if(r.rowCount!==1)return json(409,{error:'Evento no disponible para esta invocación'})
  reclamado=true
  const fila=r.rows[0],d=fila.datos as Record<string,unknown>
  if(!d||typeof d!=='object'||!['lead_asignado','suscripcion_confirmar'].includes(String(fila.tipo)))throw new ErrorSmtp('datos_invalidos')
  if(modo==='prueba'&&d.esPrueba!==true){await db.query("UPDATE cc_crm.crm_correos SET estado='bloqueado',error_codigo='ensayo_solo_pruebas',actualizado_en=now() WHERE id=$1::uuid AND lease_id=$2::uuid",[body.eventoId,body.leaseId]);return json(200,{estado:'bloqueado'})}
  let to:string[]
  if(modo==='prueba'){const a:unknown=JSON.parse(env.get('CONTACT_TEST_TO_JSON')??'null');if(!Array.isArray(a)||a.length!==1||typeof a[0]!=='string')throw new ErrorSmtp('configuracion');to=a}
  else{if(typeof fila.destinatario!=='string')throw new ErrorSmtp('datos_invalidos');to=[fila.destinatario]}
  const c:ConfigSmtp={host:env.get('CONTACT_SMTP_HOST')??'',port:465,usuario:env.get('CONTACT_SMTP_USER')??'',clave:env.get('CONTACT_SMTP_PASSWORD')??'',from:env.get('CONTACT_MAIL_FROM')??'',to}
  validarConfig(c)
  const base=env.get('CRM_PUBLIC_URL')??(modo==='prueba'?'http://localhost:4175':'')
  if(modo==='operativo'&&base!=='https://www.correascenter.com')throw new ErrorSmtp('configuracion')
  let enlaces:{portal?:string;confirmar?:string;baja?:string}
  if(fila.tipo==='lead_asignado'){if(!uuid(d.leadId))throw new ErrorSmtp('datos_invalidos');enlaces={portal:base+'/portal/crm/leads/'+d.leadId}}
  else{const t=await abrirTokens(env.get('CRM_TOKEN_KEY'),fila.secreto);enlaces={confirmar:base+'/suscripcion#accion=confirmar&token='+t.confirmar,baja:base+'/suscripcion#accion=baja&token='+t.baja}}
  const contenido=contenidoCorreoCrm(fila.tipo as 'lead_asignado'|'suscripcion_confirmar',d,enlaces)
  if(modo==='prueba')contenido.asunto='[PRUEBA E7] '+contenido.asunto
  const mime=crearMimeCorreo(c,contenido,body.eventoId)
  transporteIniciado=true;await enviarMimeSmtp(c,mime,tls)
  const fin=await db.query("UPDATE cc_crm.crm_correos SET estado='aceptado',error_codigo=NULL,aceptado_en=now(),actualizado_en=now() WHERE id=$1::uuid AND lease_id=$2::uuid AND estado IN ('enviando','ambiguo')",[body.eventoId,body.leaseId])
  if(fin.rowCount!==1)throw Error('Estado no confirmado')
  return json(200,{estado:'aceptado'})
 }catch(e){
  if(db&&reclamado){const error=e instanceof ErrorSmtp?e:!transporteIniciado?new ErrorSmtp('datos_o_cifrado_invalidos'):new ErrorSmtp('resultado_ambiguo',true)
   const estado=error.ambiguo?'ambiguo':['configuracion','credencial_rechazada'].includes(error.codigo)?'bloqueado':error.reintentar?'reintentar':'fallido'
   try{await db.query("UPDATE cc_crm.crm_correos SET estado=CASE WHEN $3='reintentar' AND intentos>=3 THEN 'fallido' ELSE $3 END,error_codigo=$4,disponible_en=now()+interval '5 minutes',actualizado_en=now() WHERE id=$1::uuid AND lease_id=$2::uuid AND estado IN ('enviando','ambiguo')",[body.eventoId,body.leaseId,estado,error.codigo]);return json(200,{estado})}catch{/* Resultado indeterminado; no exponer excepciones. */}
  }
  return json(503,{error:'Resultado no confirmado'})
 }finally{try{await db?.end()}catch{/* Sin datos privados en logs. */}}
}}
