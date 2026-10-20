import {test} from 'node:test'
import assert from 'node:assert/strict'
import {enviarSmtp,ErrorSmtp,mensajeSmtp,type ConfigSmtp,type SocketSmtp} from '../supabase/functions/send-contact-email/smtp.ts'
import {crearHandler} from '../supabase/functions/send-contact-email/handler.ts'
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
 const handler=crearHandler({get:k=>vars[k]},async()=>({query:async(sql)=>{if(sql.includes('RETURNING datos')){if(reclamado)return{rows:[],rowCount:0};reclamado=true;return{rows:[{datos}],rowCount:1}}return{rows:[],rowCount:1}},end:async()=>{}}),async()=>{conexiones++;return socket().conn})
 const request=(body:unknown,auth='Bearer '+key)=>new Request('https://edge.invalid',{method:'POST',headers:{authorization:auth},body:JSON.stringify(body)})
 assert.equal((await handler(request({eventoId:id,leaseId:lease},'Bearer equivocada'))).status,401)
 assert.equal((await handler(request({eventoId:id,leaseId:lease,to:['otro@example.invalid']}))).status,400)
 assert.equal((await handler(request({eventoId:id,leaseId:lease}))).status,200)
 assert.equal((await handler(request({eventoId:id,leaseId:lease}))).status,409)
 assert.equal(conexiones,1)
})

test('Configuración SQL Edge: admite pooler del proyecto y rechaza rol/destino/TLS incorrectos',async()=>{
 const {configurarConexion}=await import('../supabase/functions/send-contact-email/conexion.ts')
 const u='postgresql://cc_contact_mail.waeagbxknzkygvhpijcq:sintetica@aws-0-us-east-1.pooler.supabase.com:5432/postgres?sslmode=verify-full'
 const c=configurarConexion(u,'CA sintética');assert.equal(c.ssl.rejectUnauthorized,true);assert.equal(new URL(c.connectionString).username,'cc_contact_mail.waeagbxknzkygvhpijcq')
 for(const cambio of [u.replace('cc_contact_mail.','postgres.'),u.replace('waeagbxknzkygvhpijcq','qbanemsoqugelrgrynms'),u.replace(':5432',':6543'),u.replace('verify-full','require')])assert.throws(()=>configurarConexion(cambio,'CA sintética'))
 assert.throws(()=>configurarConexion(u,undefined))
})
