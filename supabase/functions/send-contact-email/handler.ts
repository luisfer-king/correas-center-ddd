import {enviarSmtp,ErrorSmtp,validarConfig,type ConfigSmtp,type ConsultaCorreo,type SocketSmtp} from './smtp.ts'
import {destinatariosContacto} from './destinatarios.ts'
export interface BaseCorreo {query(sql:string,params:unknown[]):Promise<{rows:Record<string,unknown>[];rowCount:number|null}>;end():Promise<void>}
export interface EntornoCorreo {get(k:string):string|undefined}
const json=(status:number,body:unknown)=>new Response(JSON.stringify(body),{status,headers:{'Content-Type':'application/json','Cache-Control':'no-store'}})
async function igual(a:string,b:string){const digest=async(s:string)=>new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(s)));const x=await digest(a),y=await digest(b);let d=0;for(let i=0;i<x.length;i++)d|=x[i]^y[i];return d===0}
export function crearHandler(env:EntornoCorreo,conectar:()=>Promise<BaseCorreo>,tls:(host:string,port:465)=>Promise<SocketSmtp>){return async(req:Request)=>{
 if(req.method!=='POST')return json(405,{error:'Método no disponible'})
 const auth=req.headers.get('authorization')??'',key=env.get('CONTACT_EDGE_DISPATCH_KEY')
 if(!auth.startsWith('Bearer ')||auth.length>256)return json(401,{error:'Invocación no autorizada'})
 if(!key||key.length<40)return json(503,{error:'Función no configurada'})
 if(!await igual(auth.slice(7),key))return json(401,{error:'Invocación no autorizada'})
 let body:{eventoId:string;leaseId:string}
 try{const texto=await req.text();if(texto.length>1024)throw Error();body=JSON.parse(texto);if(Object.keys(body).sort().join(',')!=='eventoId,leaseId'||![body.eventoId,body.leaseId].every(s=>typeof s==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(s)))throw Error()}catch{return json(400,{error:'Solicitud inválida'})}
 let db:BaseCorreo|undefined,reclamado=false
 try{
  const modo=env.get('CONTACT_MAIL_MODE')
  if(!['prueba','operativo'].includes(modo??''))return json(503,{error:'Modo de correo no configurado'})
  if(req.headers.get('x-contact-test-only')==='1'&&modo!=='prueba')return json(503,{error:'Prueba requiere modo de prueba'})
  const c:ConfigSmtp={host:env.get('CONTACT_SMTP_HOST')??'',port:465,usuario:env.get('CONTACT_SMTP_USER')??'',clave:env.get('CONTACT_SMTP_PASSWORD')??'',from:env.get('CONTACT_MAIL_FROM')??'',to:destinatariosContacto(modo,env.get('CONTACT_TEST_TO_JSON'))}
  validarConfig(c)
  db=await conectar()
  const r=await db.query("UPDATE cc_crm.contacto_correos SET estado='enviando',actualizado_en=now() WHERE id=$1::uuid AND lease_id=$2::uuid AND estado='procesando' AND lease_hasta>now() RETURNING datos",[body.eventoId,body.leaseId])
  if(!r.rowCount)return json(409,{error:'Evento no disponible para esta invocación'})
  reclamado=true;const datos=r.rows[0].datos as unknown as ConsultaCorreo
  if(modo==='prueba'&&!(/^(\[PRUEBA E6\]|Prueba E6\b)/).test(datos.nombre)){await db.query("UPDATE cc_crm.contacto_correos SET estado='bloqueado',error_codigo='ensayo_solo_pruebas',actualizado_en=now() WHERE id=$1::uuid AND lease_id=$2::uuid",[body.eventoId,body.leaseId]);return json(200,{estado:'bloqueado'})}
  await enviarSmtp(c,datos,body.eventoId,modo==='prueba',tls)
  const fin=await db.query("UPDATE cc_crm.contacto_correos SET estado='aceptado',error_codigo=NULL,aceptado_en=now(),actualizado_en=now() WHERE id=$1::uuid AND lease_id=$2::uuid AND estado IN ('enviando','ambiguo')",[body.eventoId,body.leaseId])
  if(fin.rowCount!==1)throw Error('Estado no confirmado')
  return json(200,{estado:'aceptado'})
 }catch(e){
  if(db&&reclamado&&e instanceof ErrorSmtp){const estado=e.ambiguo?'ambiguo':e.codigo==='configuracion'||e.codigo==='credencial_rechazada'?'bloqueado':e.reintentar?'reintentar':'fallido';try{await db.query("UPDATE cc_crm.contacto_correos SET estado=CASE WHEN $3='reintentar' AND intentos>=3 THEN 'fallido' ELSE $3 END,error_codigo=$4,disponible_en=now()+interval '5 minutes',actualizado_en=now() WHERE id=$1::uuid AND lease_id=$2::uuid AND estado IN ('enviando','ambiguo')",[body.eventoId,body.leaseId,estado,e.codigo]);return json(200,{estado})}catch{return json(503,{error:'Resultado no confirmado'})}}
  // No imprimir excepciones: podrían contener URL SQL, credenciales o respuesta del proveedor.
  return json(503,{error:'Resultado no confirmado'})
 }finally{try{await db?.end()}catch{/* No divulgar configuración SQL. */}}
}}
