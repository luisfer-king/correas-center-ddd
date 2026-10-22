import assert from 'node:assert/strict'
import{test}from'node:test'
import Fastify from'fastify'
import{registrarErroresCatalogo}from'../src/backend/contexts/catalog-management/presentation/errores-http-catalogo.js'
import{registrarDiagnosticoHttp}from'../src/backend/diagnostico-http.js'
test('timeout de transacción da mensaje útil sin SQL; error inesperado permanece genérico',async()=>{
 const app=Fastify();registrarErroresCatalogo(app)
 app.get('/timeout',async()=>{throw Object.assign(Error('Transaction already closed: expired transaction, SQL y datos privados'),{code:'P2028'})})
 app.get('/otro',async()=>{throw Error('datos privados')})
 try{const r=await app.inject('/timeout');assert.equal(r.statusCode,503);assert.match(r.json().error,/Recarga y comprueba/);assert.ok(!r.body.includes('SQL'));assert.deepEqual((await app.inject('/otro')).json(),{error:'Error interno'})}finally{await app.close()}
})
test('diagnóstico HTTP opt-in conserva cuerpo, correlación y duración; desactivado en producción',async()=>{
 const env=process.env.NODE_ENV,flag=process.env.DIAGNOSTICO_RENDIMIENTO
 try{for(const entorno of ['development','production']){process.env.NODE_ENV=entorno;process.env.DIAGNOSTICO_RENDIMIENTO='1';const app=Fastify();registrarDiagnosticoHttp(app);app.get('/',async()=>({ok:true}));try{const r=await app.inject('/');assert.deepEqual(r.json(),{ok:true});if(entorno==='development'){assert.match(String(r.headers['server-timing']),/^app;dur=\d+\.\d$/);assert.match(String(r.headers['x-diagnostico-id']),/^[0-9a-f-]{36}$/)}else assert.equal(r.headers['server-timing'],undefined)}finally{await app.close()}}}finally{if(env===undefined)delete process.env.NODE_ENV;else process.env.NODE_ENV=env;if(flag===undefined)delete process.env.DIAGNOSTICO_RENDIMIENTO;else process.env.DIAGNOSTICO_RENDIMIENTO=flag}
})
