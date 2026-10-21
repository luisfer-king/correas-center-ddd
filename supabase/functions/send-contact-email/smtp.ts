export interface SocketSmtp {read(b:Uint8Array):Promise<number|null>;write(b:Uint8Array):Promise<number>;close():void}
export interface ConfigSmtp {host:string;port:465;usuario:string;clave:string;from:string;to:string[]}
export interface ConsultaCorreo {nombre:string;email:string;telefono:string;empresaDeclarada?:string|null;mensaje:string;contactoId:string;leadId:string}
export class ErrorSmtp extends Error {constructor(public codigo:string,public ambiguo=false,public reintentar=false){super(codigo)}}
const email=(s:string)=>s.length<=254&&/^[A-Za-z0-9.!#$%&'*+/=?^_`{|}~-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/.test(s)
export function validarConfig(c:ConfigSmtp){if(!/^[a-z0-9.-]+$/i.test(c.host)||c.port!==465||!c.usuario||!c.clave||!email(c.from)||!c.to.length||c.to.length>10||c.to.some(s=>!email(s)))throw new ErrorSmtp('configuracion')}
const b64=(s:string)=>btoa(Array.from(new TextEncoder().encode(s),n=>String.fromCharCode(n)).join(''))
const escaparHtml=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!))
const cabeceraUtf8=(s:string)=>{
 const partes:string[]=[];let bloque=''
 for(const c of s){if(new TextEncoder().encode(bloque+c).length>42){partes.push('=?UTF-8?B?'+b64(bloque)+'?=');bloque=''}bloque+=c}
 if(bloque)partes.push('=?UTF-8?B?'+b64(bloque)+'?=')
 return partes.join('\r\n ')
}
export function contenidoCorreo(d:ConsultaCorreo){
 const empresa=d.empresaDeclarada?.trim()||'No especificada',telefono=d.telefono?.trim()||'No especificado'
 const campos=[['Nombre',d.nombre],['Empresa',empresa],['Teléfono',telefono],['Email',d.email]]
 const texto='Nuevo mensaje desde el sitio web\n\n'+campos.map(([k,v])=>k+': '+v).join('\n')+'\n\nMensaje:\n'+d.mensaje
 const html='<h1>Nuevo mensaje desde el sitio web</h1><dl>'+campos.map(([k,v])=>'<dt>'+k+'</dt><dd>'+escaparHtml(v)+'</dd>').join('')+'</dl><h2>Mensaje</h2><p>'+escaparHtml(d.mensaje).replace(/\r?\n/g,'<br>')+'</p>'
 return {texto,html}
}
export function mensajeSmtp(c:ConfigSmtp,d:ConsultaCorreo,id:string,prueba:boolean){
 validarConfig(c)
 if(!/^[0-9a-f-]{36}$/.test(id)||!email(d.email)||d.mensaje.length>5000||d.nombre.length>120)throw new ErrorSmtp('datos_invalidos')
 const asunto=prueba?'[PRUEBA E6] Contacto desde Inicio — no es una consulta comercial':'Nuevo Mensaje de Contacto: '+d.nombre
 const {texto,html}=contenidoCorreo(d),limite='cc_contacto_'+id
 const base64Lineas=(s:string)=>b64(s).match(/.{1,76}/g)!.join('\r\n')
 const parte=(tipo:string,cuerpo:string)=>['--'+limite,'Content-Type: '+tipo+'; charset=UTF-8','Content-Transfer-Encoding: base64','',base64Lineas(cuerpo)].join('\r\n')
 return ['From: "Correas Center Web" <'+c.from+'>','To: '+c.to.join(', '),'Reply-To: '+d.email,'Subject: '+cabeceraUtf8(asunto),'Message-ID: <'+id+'@'+c.from.split('@')[1]+'>','MIME-Version: 1.0','Content-Type: multipart/alternative; boundary="'+limite+'"','',parte('text/plain',texto),parte('text/html',html),'--'+limite+'--',''].join('\r\n')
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
