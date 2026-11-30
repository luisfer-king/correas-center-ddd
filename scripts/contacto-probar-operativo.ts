import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {parseEnv} from 'node:util'
import {randomUUID} from 'node:crypto'
import pg from 'pg'
import {conexiones45} from './operativo-entorno.js'
import {crearClienteIam} from '../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
import {createApp} from '../src/backend/app.js'
import {PrismaRecepcionContactosPublicos} from '../src/backend/contexts/commercial/infrastructure/prisma-recepcion-contactos-publicos.js'
import {Email} from '../src/backend/shared/domain/value-objects.js'
import {despacharContactos} from '../src/backend/contexts/commercial/infrastructure/despachar-contactos.js'
const env=parseEnv(readFileSync('.env.operativo.local','utf8'))
Object.assign(process.env,env,{NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo',CONTACT_MAIL_DISPATCH_ENABLED:'0'})
const {remote:admin}=conexiones45(),db=crearClienteIam(env.DATABASE_URL)
let empresa:bigint|undefined,app:Awaited<ReturnType<typeof createApp>>|undefined,etapa='fixture'
const resultados:string[]=[]
try{
 await admin.connect();empresa=(await db.empresa.create({data:{nombre:'[PRUEBA E6] Fixture '+randomUUID()}})).id
 process.env.PUBLIC_EMPRESA_ID=String(empresa);app=await createApp();app.log.level='silent'
 const ruta='/api/publico/commercial/contactos',headers={origin:env.PORTAL_ORIGIN,'content-type':'application/json'}
 const solicitudId=randomUUID(),payload={solicitudId,nombre:'[PRUEBA E6] Fixture',email:'fixture-'+randomUUID()+'@example.invalid',telefono:'000000000',empresaDeclarada:'Ensayo',mensaje:'Consulta sintética sin envío real de correo.',consentimiento:true}
 const enviar=(p:unknown)=>app!.inject({method:'POST',url:ruta,headers,payload:p as Record<string,unknown>,remoteAddress:'127.0.0.'+(Math.floor(Math.random()*200)+1)})
 etapa='persistencia y duplicados'
 const ambos=await Promise.all([enviar(payload),enviar(payload)]);assert.deepEqual(ambos.map(x=>x.statusCode),[202,202])
 const contar=async()=>({contactos:await db.contactoEntrante.count({where:{empresaId:empresa}}),leads:await db.lead.count({where:{empresaId:empresa}}),correos:(await admin.query('select count(*)::int n from cc_crm.contacto_correos c join cc_crm.contactos p on p.id=c.contacto_id where p.empresa_id=$1',[String(empresa)])).rows[0].n})
 assert.deepEqual(await contar(),{contactos:1,leads:1,correos:1})
 assert.equal((await enviar({...payload,solicitudId:randomUUID()})).statusCode,202);assert.deepEqual(await contar(),{contactos:1,leads:1,correos:1})
 assert.equal((await enviar({...payload,mensaje:'Datos diferentes bajo la misma clave.'})).statusCode,400)
 // Fuera de la ventana de2min, la misma clave técnica sigue devolviendo la consulta original.
 await admin.query("update cc_crm.contactos set creado_en=now()-interval '3 minutes' where empresa_id=$1",[String(empresa)])
 assert.equal((await enviar(payload)).statusCode,202);assert.deepEqual(await contar(),{contactos:1,leads:1,correos:1})
 assert.equal((await enviar({...payload,solicitudId:randomUUID(),mensaje:'Otra consulta legítima del mismo correo.'})).statusCode,202)
 assert.deepEqual(await contar(),{contactos:2,leads:2,correos:2})
 resultados.push('REAL SQL/HTTPinject: contacto+lead+evento, doble clic concurrente y clave persistente; regla de2min conservada, mismo email con consulta distinta crea otro lead')
 etapa='validaciones'
 assert.equal((await enviar({...payload,solicitudId:randomUUID(),to:['otro@example.invalid']})).statusCode,400)
 assert.equal((await enviar({...payload,solicitudId:'no-uuid'})).statusCode,400)
 assert.equal((await enviar({...payload,email:'invalido'})).statusCode,400)
 assert.equal((await enviar({...payload,consentimiento:false})).statusCode,400)
 const trampa=await enviar({...payload,solicitudId:randomUUID(),sitioWeb:'robot'});assert.equal(trampa.statusCode,202);assert.deepEqual(await contar(),{contactos:2,leads:2,correos:2})
 resultados.push('REAL HTTPinject: manipulación destinatario, UUID/email/consentimiento inválidos rechazados; honeypot no persiste')
 etapa='rollback'
 const proxy=new Proxy(db,{get(target,k){if(k==='$transaction')return (fn:(tx:unknown)=>unknown)=>target.$transaction(tx=>fn(new Proxy(tx,{get(t,p){if(p==='$executeRaw')return()=>{throw Error('Fallo sintético de outbox')};const v=Reflect.get(t,p);return typeof v==='function'?v.bind(t):v}})));const v=Reflect.get(target,k);return typeof v==='function'?v.bind(target):v}})
 const receptor=new PrismaRecepcionContactosPublicos(proxy,true)
 await assert.rejects(receptor.recibir({empresaId:empresa,nombre:'[PRUEBA E6] Rollback',email:Email.create('rollback@example.invalid'),telefono:'000000000',empresaDeclarada:null,mensaje:'No debe persistir parcialmente.'}))
 assert.deepEqual(await contar(),{contactos:2,leads:2,correos:2})
 resultados.push('MIXTA: fallo de inserción de evento inyectado y rollback SQL real de consulta/lead')
 etapa='despacho sin SMTP'
 const workerEnv={...env,NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo',CONTACT_MAIL_DISPATCH_ENABLED:'1',CONTACT_EDGE_DISPATCH_KEY:'sintetica-para-transporte-simulado-'.repeat(2)}
 // No procesar eventos ajenos: las fixtures se sitúan primero y se verifica su ID en el transporte.
 await admin.query("update cc_crm.contacto_correos set creado_en='2000-01-01' where contacto_id in (select id from cc_crm.contactos where empresa_id=$1)",[String(empresa)])
 const eventos=(await admin.query('select c.id from cc_crm.contacto_correos c join cc_crm.contactos p on p.id=c.contacto_id where p.empresa_id=$1',[String(empresa)])).rows.map(r=>r.id)
 const fallo=(async(_u,init)=>{const b=JSON.parse(String(init?.body));assert.ok(eventos.includes(b.eventoId));throw Error('Transporte Edge simulado')}) as typeof fetch
 await despacharContactos(db,workerEnv,fallo)
 const retry=(await admin.query("select id from cc_crm.contacto_correos where id=ANY($1::uuid[]) and estado='reintentar'",[eventos])).rows;assert.equal(retry.length,1)
 await admin.query("update cc_crm.contacto_correos set estado='enviando',lease_hasta=now()-interval '1 second' where id=$1",[retry[0].id])
 await despacharContactos(db,workerEnv,fallo)
 assert.equal((await admin.query('select estado from cc_crm.contacto_correos where id=$1',[retry[0].id])).rows[0].estado,'ambiguo')
 resultados.push('MIXTA: transporte Edge fallido inyectado, cola real reintenta; lease de envío vencido pasa a ambiguo sin reenvío automático')
 etapa='privilegios'
 const se=parseEnv(readFileSync('backup/fase6/edge-secrets.env','utf8')),u=new URL(se.CONTACT_DATABASE_URL)
 for(const k of [...u.searchParams.keys()])if(k.startsWith('ssl'))u.searchParams.delete(k)
 const edge=new pg.Client({connectionString:u.toString(),ssl:{ca:se.CONTACT_DATABASE_CA.replaceAll('\\n','\n'),rejectUnauthorized:true}})
 try{await edge.connect();assert.equal((await edge.query('select current_user rol')).rows[0].rol,'cc_contact_mail');await assert.rejects(edge.query('select id from cc_iam.cuentas limit 1'));await assert.rejects(edge.query('select id from cc_crm.contactos limit 1'));await assert.rejects(edge.query('delete from cc_crm.contacto_correos where false'))}finally{await edge.end()}
 for(const role of ['anon','authenticated','service_role']){await admin.query('begin');try{await admin.query('set local role '+role);await assert.rejects(admin.query('select id from cc_crm.contacto_correos limit 1'))}finally{await admin.query('rollback')}}
 resultados.push('REAL SQL: rol Edge TLS limitado sin cuentas/contactos/DELETE; roles API sin acceso a outbox')
 writeFileSync('backup/fase6/pruebas-operativas.json',JSON.stringify({fecha:new Date().toISOString(),resultados},null,2),{mode:0o600});console.log(resultados.join('\n'))
}catch(e){const x=e as {code?:string;actual?:unknown;expected?:unknown};console.error(JSON.stringify({etapa,codigo:x.code??'servicio',actual:typeof x.actual==='number'?x.actual:undefined,esperado:typeof x.expected==='number'?x.expected:undefined}));process.exitCode=1}
finally{if(app)await app.close();if(empresa){await admin.query('delete from cc_crm.contacto_solicitudes where empresa_id=$1',[String(empresa)]);await admin.query('delete from cc_crm.contacto_correos where contacto_id in(select id from cc_crm.contactos where empresa_id=$1)',[String(empresa)]);await admin.query('delete from cc_crm.leads where empresa_id=$1',[String(empresa)]);await admin.query('delete from cc_crm.contactos where empresa_id=$1',[String(empresa)]);await db.empresa.delete({where:{id:empresa}})}await admin.end();await db.$disconnect();console.log('Fixtures propias E6 retiradas; ningún correo real enviado.')}
