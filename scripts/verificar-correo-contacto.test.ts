import {test} from 'node:test'
import assert from 'node:assert/strict'
import {enviarSmtp,ErrorSmtp,mensajeSmtp,contenidoCorreo,type ConfigSmtp,type SocketSmtp} from '../supabase/functions/send-contact-email/smtp.ts'
import {crearHandler} from '../supabase/functions/send-contact-email/handler.ts'
import {destinatariosContacto} from '../supabase/functions/send-contact-email/destinatarios.ts'
const config:ConfigSmtp={host:'smtp.example.invalid',port:465,usuario:'fixture',clave:'solo-sintetica',from:'from@example.invalid',to:['to@example.invalid']}
const datos={nombre:'[PRUEBA E6] Fixture',email:'reply@example.invalid',telefono:'000000000',empresaDeclarada:'Ensayo',mensaje:'Consulta sintética para pruebas sin envío real.',contactoId:'1',leadId:'11111111-1111-4111-8111-111111111111'}
const id='11111111-1111-4111-8111-111111111111',lease='22222222-2222-4222-8222-222222222222'
function socket(final:string|null='250 ok\r\n'){
 const lineas=['220 smtp\r\n','250 hello\r\n','334 user\r\n','334 pass\r\n','235 ok\r\n','250 ok\r\n','250 ok\r\n','354 data\r\n',final,'221 bye\r\n'],escritos:string[]=[]
 return{escritos,conn:{read:async(b:Uint8Array)=>{const s=lineas.shift();if(s===null||s===undefined)return null;const a=new TextEncoder().encode(s);b.set(a);return a.length},write:async(b:Uint8Array)=>{escritos.push(new TextDecoder().decode(b));return b.length},close:()=>{}} as SocketSmtp}
}
test('SMTP simulado: TLS465, plantilla fija/base64 y aceptación distinta de recepción',async()=>{
 const s=socket();assert.deepEqual(await enviarSmtp(config,datos,id,true,async(_h,p)=>{assert.equal(p,465);return s.conn}),{aceptado:true})
 assert.ok(s.escritos.includes('RCPT TO:<to@example.invalid>\r\n'))
 assert.ok(mensajeSmtp(config,{...datos,mensaje:'Hola\r\n.\r\nRCPT TO:<otro@example.invalid>'},id,true).includes('Content-Transfer-Encoding: base64'))
 await assert.rejects(enviarSmtp({...config,to:['x@example.invalid\r\nBcc: y@example.invalid']},datos,id,true,async()=>s.conn),ErrorSmtp)
})
test('SMTP simulado: EOF después de DATA ambiguo; rechazo explícito4xx reintentable',async()=>{
 await assert.rejects(enviarSmtp(config,datos,id,true,async()=>socket(null).conn),(e)=>e instanceof ErrorSmtp&&e.ambiguo&&!e.reintentar)
 await assert.rejects(enviarSmtp(config,datos,id,true,async()=>socket('450 retry\r\n').conn),(e)=>e instanceof ErrorSmtp&&!e.ambiguo&&e.reintentar)
 await assert.rejects(enviarSmtp(config,datos,id,true,async()=>{throw Error('conexion sintética')}),(e)=>e instanceof ErrorSmtp&&!e.ambiguo&&e.reintentar)
})
test('handler simulado: autorización privada, cuerpo cerrado y lease de un solo uso',async()=>{
 const key='sintetico-no-real-'.repeat(4),vars:Record<string,string>={CONTACT_EDGE_DISPATCH_KEY:key,CONTACT_MAIL_MODE:'prueba',CONTACT_SMTP_HOST:config.host,CONTACT_SMTP_USER:config.usuario,CONTACT_SMTP_PASSWORD:config.clave,CONTACT_MAIL_FROM:config.from,CONTACT_TEST_TO_JSON:JSON.stringify(config.to)}
 let reclamado=false,conexiones=0
 const smtp=socket()
 const handler=crearHandler({get:k=>vars[k]},async()=>({query:async(sql)=>{if(sql.includes('RETURNING datos')){if(reclamado)return{rows:[],rowCount:0};reclamado=true;return{rows:[{datos}],rowCount:1}}return{rows:[],rowCount:1}},end:async()=>{}}),async()=>{conexiones++;return smtp.conn})
 const request=(body:unknown,auth='Bearer '+key)=>new Request('https://edge.invalid',{method:'POST',headers:{authorization:auth},body:JSON.stringify(body)})
 assert.equal((await handler(request({eventoId:id,leaseId:lease},'Bearer equivocada'))).status,401)
 vars.CONTACT_MAIL_MODE='operativo';const pruebaSegura=request({eventoId:id,leaseId:lease});pruebaSegura.headers.set('x-contact-test-only','1');assert.equal((await handler(pruebaSegura)).status,503);vars.CONTACT_MAIL_MODE='prueba'
 for(const campo of ['to','cc','bcc','from'])assert.equal((await handler(request({eventoId:id,leaseId:lease,[campo]:['otro@example.invalid']}))).status,400)
 assert.equal((await handler(request({eventoId:id,leaseId:lease}))).status,200)
 assert.equal((await handler(request({eventoId:id,leaseId:lease}))).status,409)
 assert.equal(conexiones,1)
 assert.deepEqual(smtp.escritos.filter(s=>s.startsWith('RCPT TO:')),['RCPT TO:<to@example.invalid>\r\n'])
})

test('Reglas confirmadas: dos To comerciales separados de prueba, MIME escapado y cabeceras seguras',()=>{
 assert.deepEqual(destinatariosContacto('operativo'),['ventas@correascenter.com','luis.gallegos@correascenter.com'])
 assert.deepEqual(destinatariosContacto('prueba','["to@example.invalid"]'),['to@example.invalid']);assert.throws(()=>destinatariosContacto(undefined))
 assert.throws(()=>destinatariosContacto('prueba'));assert.throws(()=>destinatariosContacto('prueba','["a@example.invalid","b@example.invalid"]'))
 const d={...datos,nombre:'<img src=x onerror="alert(1)">',empresaDeclarada:'',telefono:'',mensaje:'<script>alert(1)</script>\nSegunda línea & texto'}
 const {texto,html}=contenidoCorreo(d)
 assert.ok(texto.includes('Nuevo mensaje desde el sitio web'));assert.ok(texto.includes('No especificada'));assert.ok(texto.includes('No especificado'))
 assert.ok(html.includes('&lt;script&gt;'));assert.ok(html.includes('&quot;'));assert.ok(!html.includes('<script>'));assert.ok(!html.includes('<img'))
 const mime=mensajeSmtp({...config,to:destinatariosContacto('operativo')},d,id,false)
 assert.ok(mime.startsWith('From: "Correas Center Web" <from@example.invalid>\r\nTo: ventas@correascenter.com, luis.gallegos@correascenter.com\r\n'))
 assert.ok(mime.includes('Reply-To: reply@example.invalid\r\n'));assert.ok(mime.includes('multipart/alternative'));assert.ok(!/^(CC|BCC):/mi.test(mime))
 const subject=mime.match(/^Subject: ([\s\S]*?)\r\n(?=Message-ID:)/m)![1]
 const decodificado=[...subject.matchAll(/=\?UTF-8\?B\?([^?]+)\?=/g)].map(m=>Buffer.from(m[1],'base64').toString('utf8')).join('')
 assert.equal(decodificado,'Nuevo Mensaje de Contacto: '+d.nombre)
 for(const linea of subject.split('\r\n'))assert.ok(linea.length<78)
 assert.throws(()=>mensajeSmtp(config,{...datos,email:'victima@example.invalid\r\nBcc: otro@example.invalid'},id,false),ErrorSmtp)
})

test('Configuración SQL Edge: admite pooler del proyecto y rechaza rol/destino/TLS incorrectos',async()=>{
 const {configurarConexion}=await import('../supabase/functions/send-contact-email/conexion.ts')
 const u='postgresql://cc_contact_mail.waeagbxknzkygvhpijcq:sintetica@aws-0-us-east-1.pooler.supabase.com:5432/postgres?sslmode=verify-full'
 const c=configurarConexion(u,'CA sintética');assert.equal(c.ssl.rejectUnauthorized,true);assert.equal(new URL(c.connectionString).username,'cc_contact_mail.waeagbxknzkygvhpijcq')
 for(const cambio of [u.replace('cc_contact_mail.','postgres.'),u.replace('waeagbxknzkygvhpijcq','qbanemsoqugelrgrynms'),u.replace(':5432',':6543'),u.replace('verify-full','require')])assert.throws(()=>configurarConexion(cambio,'CA sintética'))
 assert.throws(()=>configurarConexion(u,undefined))
})

test('Diseño de correo y Message-ID de revisión: seguro, identificable y estable',()=>{
 const html=contenidoCorreo({...datos,mensaje:'Texto <b>del visitante</b>\nSiguiente línea'}).html
 assert.ok(html.includes('Correas <span'));assert.ok(html.includes('Nueva consulta desde el sitio web'));assert.ok(html.includes('Mensaje del visitante'));assert.ok(html.includes('formulario web de Correas Center'))
 assert.ok(html.includes('role="presentation"'));assert.ok(html.includes('max-width:640px'));assert.ok(html.includes('style="'))
 assert.ok(html.includes('&lt;b&gt;del visitante&lt;/b&gt;<br>'));assert.ok(!/<script|<iframe|<form|<link|<img|<style/i.test(html))
 const revision={...datos,pruebaDiseno:{revision:'e6-diseno-2'}}
 const original=mensajeSmtp(config,datos,id,true),nuevo=mensajeSmtp(config,revision,id,true)
 assert.ok(original.includes('Message-ID: <'+id+'@example.invalid>'))
 assert.ok(nuevo.includes('Message-ID: <'+id+'.e6-diseno-2@example.invalid>'))
 assert.equal(nuevo.match(/Message-ID: [^\r]+/)![0],mensajeSmtp(config,revision,id,true).match(/Message-ID: [^\r]+/)![0])
 assert.ok(mensajeSmtp(config,revision,id,false).includes('Message-ID: <'+id+'@example.invalid>'))
 assert.ok(nuevo.includes('Content-Type: text/plain'));assert.ok(nuevo.includes('Content-Type: text/html'))
})
