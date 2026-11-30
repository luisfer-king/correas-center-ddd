import {test} from 'node:test'
import assert from 'node:assert/strict'
import {randomBytes} from 'node:crypto'
import {crearTokensSuscripcion,hashToken} from '../src/backend/contexts/commercial/infrastructure/tokens-suscripcion.js'
import {abrirTokens} from '../supabase/functions/send-crm-email/crypto.ts'
import {crearHandlerCrm} from '../supabase/functions/send-crm-email/handler.ts'
import {contenidoCorreoCrm} from '../supabase/functions/send-crm-email/contenido.ts'
import type {SocketSmtp} from '../supabase/functions/send-contact-email/smtp.ts'
import Fastify from 'fastify'
import rateLimit from '@fastify/rate-limit'
import {registrarEnlacesSuscripcion} from '../src/backend/contexts/commercial/presentation/rutas-enlaces-suscripcion.js'
import {CambiarSuscripcionPublica} from '../src/backend/contexts/commercial/application/use-cases/publico/cambiar-suscripcion.js'
import {EnlaceSuscripcionNoDisponible} from '../src/backend/contexts/commercial/application/ports/flujo-suscripciones-publicas.js'
import {PrismaRecepcionSuscripcionesPublicas} from '../src/backend/contexts/commercial/infrastructure/prisma-recepcion-suscripciones-publicas.js'
import type {PrismaClient} from '../src/backend/generated/prisma/client.js'
import {Email} from '../src/backend/shared/domain/value-objects.js'
const id='11111111-1111-4111-8111-111111111111',lease='22222222-2222-4222-8222-222222222222'
const datos={empresa:'[PRUEBA E7] Ensayo',leadId:id,responsable:'Responsable sintético',estadoLead:'nuevo',contacto:'Contacto sintético',mensaje:'<script>Texto</script>\nResumen',razon:'asignacion_inicial',esPrueba:true}
test('Tokens: aleatorios, hash y AES-GCM interoperable Node/WebCrypto; integridad y clave incorrecta',async()=>{
 const key=randomBytes(32).toString('base64url'),a=crearTokensSuscripcion(key),b=crearTokensSuscripcion(key)
 assert.notEqual(a.confirmarHash,b.confirmarHash)
 const t=await abrirTokens(key,a.secreto);assert.equal(hashToken(t.confirmar),a.confirmarHash);assert.equal(hashToken(t.baja),a.bajaHash);assert.notEqual(t.baja,t.confirmar)
 assert.ok(!JSON.stringify(a).includes(t.confirmar));assert.ok(!JSON.stringify(a).includes(t.baja))
 await assert.rejects(abrirTokens(randomBytes(32).toString('base64url'),a.secreto))
 await assert.rejects(abrirTokens(key,{...a.secreto,datos:'X'+a.secreto.datos.slice(1)}))
 assert.throws(()=>crearTokensSuscripcion(undefined))
})
test('Plantillas E7: asignación/cambio distintos, escape HTML, acciones privadas sin PII y texto alternativo',()=>{
 const a=contenidoCorreoCrm('lead_asignado',datos,{portal:'http://localhost:4175/portal/crm/leads/'+id})
 const b=contenidoCorreoCrm('lead_asignado',{...datos,razon:'cambio_responsable'},{portal:'http://localhost:4175/portal/crm/leads/'+id})
 assert.notEqual(a.asunto,b.asunto);assert.ok(a.html.includes('&lt;script&gt;'));assert.ok(!a.html.includes('<script>'));assert.ok(a.texto.includes('permisos'));assert.ok(a.html.includes('role="presentation"'))
 const s=contenidoCorreoCrm('suscripcion_confirmar',datos,{confirmar:'http://localhost:4175/suscripcion#accion=confirmar&token=abc',baja:'http://localhost:4175/suscripcion#accion=baja&token=def'})
 assert.ok(s.texto.includes('24 horas'));assert.ok(s.html.includes('Confirmar suscripción'));assert.ok(s.html.includes('Dar de baja'))
 assert.throws(()=>contenidoCorreoCrm('lead_asignado',{...datos,responsable:{}},{portal:'https://example.invalid'}))
 assert.throws(()=>contenidoCorreoCrm('lead_asignado',datos,{portal:'javascript:alert(1)'}))
})
test('Edge E7 con SQL/SMTP simulados: autorización, cuerpo cerrado, solo prueba, lease no reutilizable',async()=>{
 const key='sintetica-no-real-'.repeat(4),env:Record<string,string>={CONTACT_EDGE_DISPATCH_KEY:key,CONTACT_MAIL_MODE:'prueba',CONTACT_SMTP_HOST:'smtp.example.invalid',CONTACT_SMTP_USER:'fixture',CONTACT_SMTP_PASSWORD:'sintetica',CONTACT_MAIL_FROM:'from@example.invalid',CONTACT_TEST_TO_JSON:'["test@example.invalid"]'}
 let reclamado=false,conexiones=0;const estados:string[]=[],escritos:string[]=[],lineas=['220 ok','250 ok','334 user','334 pass','235 ok','250 ok','250 ok','354 data','250 ok','221 bye']
 const h=crearHandlerCrm({get:k=>env[k]},async()=>({query:async(sql,p)=>{if(sql.includes('RETURNING tipo')){if(reclamado)return{rows:[],rowCount:0};reclamado=true;return{rows:[{tipo:'lead_asignado',datos,destinatario:'responsable@example.invalid'}],rowCount:1}}estados.push(String(p[2]??'aceptado'));return{rows:[],rowCount:1}},end:async()=>{}}),async()=>{conexiones++;return{read:async(b)=>{const s=lineas.shift();if(!s)return null;const a=new TextEncoder().encode(s+'\r\n');b.set(a);return a.length},write:async b=>{escritos.push(new TextDecoder().decode(b));return b.length},close:()=>{}} as SocketSmtp})
 const request=(p:unknown,auth='Bearer '+key)=>new Request('https://edge.invalid',{method:'POST',headers:{authorization:auth},body:JSON.stringify(p)})
 assert.equal((await h(request({eventoId:id,leaseId:lease},'Bearer otra'))).status,401)
 for(const campo of ['to','cc','bcc','from','tipo','datos'])assert.equal((await h(request({eventoId:id,leaseId:lease,[campo]:'arbitrario'}))).status,400)
 assert.equal((await h(request({eventoId:id,leaseId:lease}))).status,200)
 assert.equal((await h(request({eventoId:id,leaseId:lease}))).status,409)
 assert.equal(conexiones,1);assert.deepEqual(estados,['aceptado']);assert.deepEqual(escritos.filter(s=>s.startsWith('RCPT TO:')),['RCPT TO:<test@example.invalid>\r\n'])
 assert.ok(!escritos.some(s=>s.includes('RCPT TO:<responsable')))
})
test('Edge E7 simulado: evento no sintético bloqueado antes de SMTP, fallo cifrado saneado',async()=>{
 const env:Record<string,string>={CONTACT_EDGE_DISPATCH_KEY:'clave-sintetica-'.repeat(4),CONTACT_MAIL_MODE:'prueba',CONTACT_SMTP_HOST:'smtp.example.invalid',CONTACT_SMTP_USER:'fixture',CONTACT_SMTP_PASSWORD:'sintetica',CONTACT_MAIL_FROM:'from@example.invalid',CONTACT_TEST_TO_JSON:'["test@example.invalid"]'}
 let fase=0,conexiones=0;const estados:string[]=[]
 const h=crearHandlerCrm({get:k=>env[k]},async()=>({query:async(sql,p)=>{if(sql.includes('RETURNING tipo'))return{rows:[{tipo:'suscripcion_confirmar',datos:{...datos,esPrueba:fase===1},secreto:{},destinatario:'s@example.invalid'}],rowCount:1};estados.push(sql.includes("estado='bloqueado'")?'bloqueado':String(p[2]));return{rows:[],rowCount:1}},end:async()=>{}}),async()=>{conexiones++;throw Error('No conectar')})
 const request=()=>new Request('https://edge.invalid',{method:'POST',headers:{authorization:'Bearer '+env.CONTACT_EDGE_DISPATCH_KEY},body:JSON.stringify({eventoId:id,leaseId:lease})})
 assert.equal((await h(request())).status,200);fase=1;assert.equal((await h(request())).status,200)
 assert.deepEqual(estados,['bloqueado','fallido']);assert.equal(conexiones,0)
})
test('Rutas HTTP reales con caso simulado: origen, cuerpo cerrado, no-store y límite10/10min',async()=>{
 const app=Fastify({ajv:{customOptions:{removeAdditional:false}}}),origen='http://localhost:4175'
 await app.register(rateLimit,{global:true,max:300,timeWindow:'1 minute'})
 registrarEnlacesSuscripcion(app,new CambiarSuscripcionPublica({confirmar:async()=>{throw new EnlaceSuscripcionNoDisponible()},baja:async()=>{throw new EnlaceSuscripcionNoDisponible()}}),origen)
 try{
  const enviar=(payload:unknown,ip:string,origin=origen)=>app.inject({method:'POST',url:'/api/publico/commercial/suscripcion/confirmar',headers:{origin,'content-type':'application/json'},payload:payload as Record<string,unknown>,remoteAddress:ip})
  assert.equal((await enviar({token:'a'.repeat(43)},'127.0.0.2','https://otro.invalid')).statusCode,403)
  assert.equal((await enviar({token:'a'.repeat(43),to:'no-permitido'},'127.0.0.3')).statusCode,400)
  for(let i=0;i<10;i++){const r=await enviar({token:'a'.repeat(43)},'127.0.0.4');assert.equal(r.statusCode,410);assert.equal(r.headers['cache-control'],'no-store');assert.equal(r.headers['referrer-policy'],'no-referrer')}
  assert.equal((await enviar({token:'a'.repeat(43)},'127.0.0.4')).statusCode,429)
 }finally{await app.close()}
})
test('Adaptador local con repositorio simulado conserva inactivo sin consultar esquemas E7 ni necesitar clave',async()=>{
 const anterior=process.env.IAM_DATABASE_TARGET;process.env.IAM_DATABASE_TARGET='local'
 let existente=false,creados=0
 const tx={$queryRaw:async(sql:TemplateStringsArray)=>{assert.ok(!sql.join('').includes('cc_crm'));return[]},empresa:{findFirst:async()=>({nombre:'Empresa local'})},suscriptor:{findFirst:async()=>existente?{id:1n}:null,createMany:async({data}:{data:{estado:string;emailVerificadoEn:null}[]})=>{assert.equal(data[0].estado,'inactivo');assert.equal(data[0].emailVerificadoEn,null);existente=true;creados++;return{count:1}}}}
 const db={$transaction:async(fn:(t:typeof tx)=>unknown)=>fn(tx)} as unknown as PrismaClient
 try{const r=new PrismaRecepcionSuscripcionesPublicas(db);await r.recibir(1n,Email.create('local@example.invalid'));await r.recibir(1n,Email.create('local@example.invalid'));assert.equal(creados,1);await assert.rejects(r.confirmar('x'.repeat(43)),EnlaceSuscripcionNoDisponible)}finally{if(anterior===undefined)delete process.env.IAM_DATABASE_TARGET;else process.env.IAM_DATABASE_TARGET=anterior}
})
