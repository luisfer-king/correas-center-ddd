export interface SocketSmtp {read(b:Uint8Array):Promise<number|null>;write(b:Uint8Array):Promise<number>;close():void}
export interface ConfigSmtp {host:string;port:465;usuario:string;clave:string;from:string;to:string[]}
export interface ConsultaCorreo {nombre:string;email:string;telefono:string;empresaDeclarada?:string|null;mensaje:string;contactoId:string;leadId:string;pruebaDiseno?:{revision:string}}
export class ErrorSmtp extends Error {constructor(public codigo:string,public ambiguo=false,public reintentar=false){super(codigo)}}
const email=(s:string)=>s.length<=254&&/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(s)
export function validarConfig(c:ConfigSmtp){if(!/^[a-z0-9.-]+$/i.test(c.host)||c.port!==465||!c.usuario||!c.clave||!email(c.from)||!c.to.length||c.to.length>10||c.to.some(s=>!email(s)))throw new ErrorSmtp('configuracion')}
const b64=(s:string)=>btoa(Array.from(new TextEncoder().encode(s),n=>String.fromCharCode(n)).join(''))
export const escaparHtml=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!))
const cabeceraUtf8=(s:string)=>{
 const partes:string[]=[];let bloque=''
 for(const c of s){if(new TextEncoder().encode(bloque+c).length>42){partes.push('=?UTF-8?B?'+b64(bloque)+'?=');bloque=''}bloque+=c}
 if(bloque)partes.push('=?UTF-8?B?'+b64(bloque)+'?=')
 return partes.join('\r\n ')
}
export function contenidoCorreo(d:ConsultaCorreo){
 const empresa=d.empresaDeclarada?.trim()||'No especificada',telefono=d.telefono?.trim()||'No especificado'
 const campos=[['Nombre',d.nombre],['Empresa',empresa],['Teléfono',telefono],['Email',d.email||'No especificado']]
 const texto='Nuevo mensaje desde el sitio web\n\n'+campos.map(([k,v])=>k+': '+v).join('\n')+'\n\nMensaje:\n'+d.mensaje
 const html=presentarCorreoMarca('Nueva consulta desde el sitio web',campos,d.mensaje)
 return {texto,html}
}
const enlaceSeguro=(url:string)=>{const u=new URL(url);if(u.protocol!=='https:'&&!(u.origin==='http://localhost:4175'))throw Error('Enlace de correo no permitido');return u.toString()}
export function presentarCorreoMarca(titulo:string,campos:readonly (readonly string[])[],mensaje:string,acciones:readonly {texto:string;url:string}[]=[],tituloMensaje='Mensaje del visitante',tituloDatos='Datos de contacto',pie='Este correo se generó desde el formulario web de Correas Center.'){
 const html=`<!doctype html>
<html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>Nueva consulta · Correas Center</title></head>
<body style="margin:0;padding:0;background-color:#f3f4f6;color:#111111;font-family:Arial,Helvetica,sans-serif;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;background-color:#f3f4f6;"><tr><td align="center" style="padding:24px 12px;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;max-width:640px;background-color:#ffffff;border:1px solid #e5e7eb;border-collapse:separate;">
<tr><td style="padding:28px 24px;background-color:#111111;border-top:6px solid #ea0a2a;"><p style="margin:0 0 12px;color:#ffffff;font-size:22px;line-height:28px;font-weight:700;">Correas <span style="color:#ff4962;">Center</span></p><h1 style="margin:0;color:#ffffff;font-size:24px;line-height:32px;font-weight:700;">`+escaparHtml(titulo)+`</h1></td></tr>
<tr><td style="padding:28px 24px 12px;"><h2 style="margin:0 0 20px;color:#111111;font-size:18px;line-height:26px;font-weight:700;">`+escaparHtml(tituloDatos)+`</h2>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;table-layout:fixed;">`+campos.map(([k,v])=>'<tr><td style="padding:0 0 20px;word-wrap:break-word;overflow-wrap:anywhere;"><p style="margin:0 0 6px;color:#6b7280;font-size:12px;line-height:18px;font-weight:700;text-transform:uppercase;letter-spacing:1px;">'+escaparHtml(k)+'</p><p style="margin:0;color:#111111;font-size:16px;line-height:24px;">'+escaparHtml(v)+'</p></td></tr>').join('')+`</table></td></tr>
<tr><td style="padding:0 24px 28px;"><table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="width:100%;table-layout:fixed;background-color:#f9fafb;border-left:4px solid #ea0a2a;"><tr><td style="padding:20px;word-wrap:break-word;overflow-wrap:anywhere;"><h2 style="margin:0 0 12px;color:#111111;font-size:18px;line-height:26px;font-weight:700;">`+escaparHtml(tituloMensaje)+`</h2><p style="margin:0;color:#111111;font-size:16px;line-height:26px;">`+escaparHtml(mensaje).replace(/\r?\n/g,'<br>')+`</p></td></tr></table></td></tr>
`+acciones.map(a=>'<tr><td style="padding:0 24px 20px;"><a href="'+escaparHtml(enlaceSeguro(a.url))+'" style="display:inline-block;background-color:#ea0a2a;color:#ffffff;text-decoration:none;font-size:16px;font-weight:700;padding:14px 18px;border-radius:4px;">'+escaparHtml(a.texto)+'</a></td></tr>').join('')+`<tr><td style="padding:20px 24px;border-top:1px solid #e5e7eb;"><p style="margin:0;color:#6b7280;font-size:12px;line-height:20px;">`+escaparHtml(pie)+`</p></td></tr>
</table></td></tr></table></body></html>`
 return html
}
export function mensajeSmtp(c:ConfigSmtp,d:ConsultaCorreo,id:string,prueba:boolean){
 validarConfig(c)
 if(!/^[0-9a-f-]{36}$/.test(id)||(d.email?!email(d.email):d.telefono.replace(/\D/g,'').length<8)||d.mensaje.length>5000||d.nombre.length>120)throw new ErrorSmtp('datos_invalidos')
 const asunto=prueba?'[PRUEBA E6] Contacto desde Inicio — no es una consulta comercial':'Nuevo Mensaje de Contacto: '+d.nombre
 const {texto,html}=contenidoCorreo(d)
 const revision=prueba&&d.pruebaDiseno?.revision==='e6-diseno-2'?'.e6-diseno-2':''
 return crearMimeCorreo(c,{asunto,texto,html,replyTo:d.email||undefined},id+revision)
}
export function crearMimeCorreo(c:ConfigSmtp,d:{asunto:string;texto:string;html:string;replyTo?:string},id:string){
 validarConfig(c);if(!/^[a-z0-9.-]{1,100}$/.test(id)||(d.replyTo&&!email(d.replyTo)))throw new ErrorSmtp('datos_invalidos')
 const limite='cc_contacto_'+id
 const base64Lineas=(s:string)=>b64(s).match(/.{1,76}/g)!.join('\r\n')
 const parte=(tipo:string,cuerpo:string)=>['--'+limite,'Content-Type: '+tipo+'; charset=UTF-8','Content-Transfer-Encoding: base64','',base64Lineas(cuerpo)].join('\r\n')
 return ['From: "Correas Center Web" <'+c.from+'>','To: '+c.to.join(', '),...(d.replyTo?['Reply-To: '+d.replyTo]:[]),'Subject: '+cabeceraUtf8(d.asunto),'Message-ID: <'+id+'@'+c.from.split('@')[1]+'>','MIME-Version: 1.0','Content-Type: multipart/alternative; boundary="'+limite+'"','',parte('text/plain',d.texto),parte('text/html',d.html),'--'+limite+'--',''].join('\r\n')
}
/** TLS implícito solamente. No desactiva validación de certificados ni usa 25/587. */
export async function enviarSmtp(c:ConfigSmtp,d:ConsultaCorreo,id:string,prueba:boolean,conectar:(host:string,port:465)=>Promise<SocketSmtp>){
 return enviarMimeSmtp(c,mensajeSmtp(c,d,id,prueba),conectar)
}
export async function enviarMimeSmtp(c:ConfigSmtp,mensaje:string,conectar:(host:string,port:465)=>Promise<SocketSmtp>){
 validarConfig(c)
 let socket:SocketSmtp|undefined,dotEnviado=false,aceptado=false,pendiente='',cerrando=false
 let timerConexion:ReturnType<typeof setTimeout>|undefined
 const timer=setTimeout(()=>{try{socket?.close()}catch{/* timeout */}},20000)
 try{
  socket=await Promise.race([conectar(c.host,c.port).then(s=>{if(cerrando){s.close();throw new ErrorSmtp('conexion_timeout',false,true)}return s}),new Promise<never>((_,reject)=>{timerConexion=setTimeout(()=>{cerrando=true;reject(new ErrorSmtp('conexion_timeout',false,true))},15000)})])
  const escribir=async(s:string)=>{const b=new TextEncoder().encode(s);let n=0;while(n<b.length){const k=await socket!.write(b.subarray(n));if(!k)throw Error('write');n+=k}}
  const linea=async()=>{for(;;){const i=pendiente.indexOf('\r\n');if(i>=0){const l=pendiente.slice(0,i);pendiente=pendiente.slice(i+2);return l}const b=new Uint8Array(2048),n=await socket!.read(b);if(!n)throw Error('read');pendiente+=new TextDecoder().decode(b.subarray(0,n));if(pendiente.length>16384)throw Error('response')}}
  const respuesta=async(esperado:number)=>{for(let i=0;i<100;i++){const l=await linea(),m=/^(\d{3})([ -])/.exec(l);if(!m)throw Error('protocol');const code=Number(m[1]);if(m[2]==='-')continue;if(code!==esperado){if(code>=400&&code<600)throw new ErrorSmtp(code===535?'credencial_rechazada':'smtp_'+Math.floor(code/100)+'xx',false,code<500);throw Error('protocol')}return}throw Error('lines')}
  const comando=async(s:string,code:number)=>{await escribir(s+'\r\n');await respuesta(code)}
  await respuesta(220);await comando('EHLO correascenter.com',250)
  await comando('AUTH LOGIN',334);await comando(b64(c.usuario),334);await comando(b64(c.clave),235)
  await comando('MAIL FROM:<'+c.from+'>',250);for(const to of c.to)await comando('RCPT TO:<'+to+'>',250)
  await comando('DATA',354)
  // El cuerpo base64 impide inyección SMTP y dot-stuffing ambiguo de texto del visitante.
  await escribir(mensaje+'\r\n');dotEnviado=true;await escribir('.\r\n');await respuesta(250);aceptado=true
  try{await comando('QUIT',221)}catch{/* El rechazo de QUIT no deshace la aceptación de DATA. */}
  return {aceptado:true as const}
 }catch(e){if(aceptado)return{aceptado:true as const};if(e instanceof ErrorSmtp)throw e;throw new ErrorSmtp(dotEnviado?'resultado_ambiguo':'conexion_smtp',dotEnviado,!dotEnviado)}
 finally{cerrando=true;clearTimeout(timer);if(timerConexion)clearTimeout(timerConexion);try{socket?.close()}catch{/* Sin logs de la conversación SMTP. */}}
}
