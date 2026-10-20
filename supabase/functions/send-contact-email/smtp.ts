export interface SocketSmtp {read(b:Uint8Array):Promise<number|null>;write(b:Uint8Array):Promise<number>;close():void}
export interface ConfigSmtp {host:string;port:465;usuario:string;clave:string;from:string;to:string[]}
export interface ConsultaCorreo {nombre:string;email:string;telefono:string;empresaDeclarada?:string|null;mensaje:string;contactoId:string;leadId:string}
export class ErrorSmtp extends Error {constructor(public codigo:string,public ambiguo=false,public reintentar=false){super(codigo)}}
const email=(s:string)=>s.length<=254&&/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(s)
export function validarConfig(c:ConfigSmtp){if(!/^[a-z0-9.-]+$/i.test(c.host)||c.port!==465||!c.usuario||!c.clave||!email(c.from)||!c.to.length||c.to.length>10||c.to.some(s=>!email(s)))throw new ErrorSmtp('configuracion')}
const b64=(s:string)=>btoa(Array.from(new TextEncoder().encode(s),n=>String.fromCharCode(n)).join(''))
export function mensajeSmtp(c:ConfigSmtp,d:ConsultaCorreo,id:string,prueba:boolean){
 validarConfig(c)
 if(!/^[0-9a-f-]{36}$/.test(id)||!email(d.email)||d.mensaje.length>5000||d.nombre.length>120)throw new ErrorSmtp('datos_invalidos')
 const asunto=prueba?'[PRUEBA E6] Contacto desde Inicio — no es una consulta comercial':'Nueva consulta desde Inicio - Correas Center'
 const cuerpo=`Consulta de contacto\nReferencia: ${id}\nContacto: ${d.contactoId}\nLead: ${d.leadId}\nNombre: ${d.nombre}\nEmpresa: ${d.empresaDeclarada??''}\nEmail: ${d.email}\nTeléfono: ${d.telefono}\n\n${d.mensaje}`
 return [`From: ${c.from}`,`To: ${c.to.join(', ')}`,`Reply-To: ${d.email}`,`Subject: =?UTF-8?B?${b64(asunto)}?=`,`Message-ID: <${id}@${c.from.split('@')[1]}>`,'MIME-Version: 1.0','Content-Type: text/plain; charset=UTF-8','Content-Transfer-Encoding: base64','',b64(cuerpo).match(/.{1,76}/g)!.join('\r\n'),''].join('\r\n')
}
/** TLS implícito solamente. No desactiva validación de certificados ni usa 25/587. */
export async function enviarSmtp(c:ConfigSmtp,d:ConsultaCorreo,id:string,prueba:boolean,conectar:(host:string,port:465)=>Promise<SocketSmtp>){
 const mensaje=mensajeSmtp(c,d,id,prueba)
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
