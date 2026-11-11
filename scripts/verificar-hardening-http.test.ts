import assert from 'node:assert/strict'
import { test } from 'node:test'
import Fastify from 'fastify'
import { execFile } from 'node:child_process'
import type { CasosIam } from '../src/backend/contexts/identity-access-management/infrastructure/componer-iam.js'
import { createApp } from '../src/backend/app.js'
import { proxiesConfiables, solicitudParaLog } from '../src/backend/seguridad-despliegue.js'
import { registrarErroresIam } from '../src/backend/contexts/identity-access-management/presentation/errores-http.js'
import { registrarErroresCrm } from '../src/backend/contexts/commercial/presentation/errores-http-crm.js'
import { registrarErroresCms } from '../src/backend/contexts/content-management-system/presentation/errores-http-cms.js'
import { registrarErroresCatalogo } from '../src/backend/contexts/catalog-management/presentation/errores-http-catalogo.js'

const origen = 'http://localhost:4174'
test('inicio con URL inválida no imprime la credencial ni el objeto del driver', async()=>{
  const marker='credencial-ficticia-no-registrar'
  const result=await new Promise<{code:unknown;output:string}>(resolve=>{
    execFile(process.execPath,['--import','tsx','src/backend/main.ts'],{
      env:{...process.env,DATABASE_URL:`postgresql://usuario:${marker}@[invalido`,IAM_AUTH_PROVIDER:'local',PORTAL_ORIGIN:origen},timeout:30000,
    },(error,stdout,stderr)=>resolve({code:error?.code,output:stdout+stderr}))
  })
  assert.equal(result.code,1)
  assert.doesNotMatch(result.output,new RegExp(marker))
  assert.match(result.output,/No se pudo configurar la API/)
})
function casos() {
  const noop = { ejecutar: async () => {} }
  return { comprobar: { ejecutar: async (t: string) => {
    if (t !== 'vigente') throw new Error('Sesión inválida')
    return { usuarioId: 'f1af0afb-bce1-4446-a67b-7197c2231a01' }
  } }, activarRol: noop, inactivarRol: noop, eliminarRol: noop } as unknown as CasosIam
}

test('proxy: rechaza confianza universal y no registra query ni cabeceras', () => {
  assert.equal(proxiesConfiables(),false)
  assert.deepEqual(proxiesConfiables('127.0.0.1/32,::1/128'), ['127.0.0.1/32','::1/128'])
  for (const v of ['true','1','0.0.0.0/0','::/0','::ffff:0.0.0.0/96','0:0:0:0:0:ffff:0:0/96','127.0.0.1/33','example.com','127.0.0.1,']) assert.throws(()=>proxiesConfiables(v))
  assert.deepEqual(solicitudParaLog({ method:'GET',url:'/api/prueba?code=secreto',ip:'127.0.0.1' }), {method:'GET',url:'/api/prueba',remoteAddress:'127.0.0.1'})
})

test('frontera portal: sesión y origen antes de procesar; JSON extra se rechaza, acceso válido se conserva', async t => {
  const app = await createApp({ casos: casos(), config: { origen, cookie:'test',secure:false } })
  t.after(()=>app.close())
  app.post('/api/portal/prueba', {schema:{body:{type:'object',additionalProperties:false,properties:{nombre:{type:'string'}},required:['nombre']}}}, async()=>({ok:true}))
  app.get('/api/portal/prueba', async req=>({ip:req.ip}))
  app.get('/api/portal/limite', {config:{rateLimit:{max:2,timeWindow:'1 minute'}}}, async()=>({ok:true}))
  for (const cookie of [undefined,'test=vencida','test=revocada','test=inactiva']) {
    const r=await app.inject({url:'/api/portal/prueba',headers:cookie?{cookie}:{}})
    assert.equal(r.statusCode,401)
  }
  const h={cookie:'test=vigente',origin:origen,'x-portal-request':'1'}
  assert.equal((await app.inject({method:'POST',url:'/api/portal/prueba',headers:{...h,origin:'https://ajeno.example'},payload:{nombre:'válido'}})).statusCode,403)
  assert.equal((await app.inject({method:'POST',url:'/api/portal/prueba',headers:{cookie:h.cookie,origin:origen},payload:{nombre:'válido'}})).statusCode,403)
  assert.equal((await app.inject({method:'POST',url:'/api/portal/prueba',headers:h,payload:{nombre:'válido',rol:'super_admin'}})).statusCode,400)
  const ok=await app.inject({method:'POST',url:'/api/portal/prueba',headers:h,payload:{nombre:'válido'}})
  assert.equal(ok.statusCode,200);assert.equal(ok.headers['cache-control'],'no-store');assert.equal(ok.headers['x-content-type-options'],'nosniff')
  assert.equal(ok.headers['access-control-allow-origin'],undefined)
  const ip=await app.inject({url:'/api/portal/prueba',headers:{cookie:h.cookie,'x-forwarded-for':'203.0.113.99'}})
  assert.notEqual(ip.json().ip,'203.0.113.99')
  for (const esperado of [200,200,429]) {
    const r=await app.inject({url:'/api/portal/limite',headers:{cookie:h.cookie}})
    assert.equal(r.statusCode,esperado)
    if(esperado===429)assert.ok(r.headers['retry-after'])
  }
})

test('HTTPS/proxy configurado: origen no confiable no falsifica protocolo; cookie segura y docs cerradas', async () => {
  const old={node:process.env.NODE_ENV,proxy:process.env.TRUSTED_PROXY_CIDRS}
  process.env.NODE_ENV='production';process.env.TRUSTED_PROXY_CIDRS='127.0.0.1/32'
  const c=casos();c.iniciar={ejecutar:async()=>'ficticio'} as CasosIam['iniciar']
  const app=await createApp({casos:c,config:{origen:'https://portal.example',cookie:'__Host-test',secure:true}})
  try {
    assert.equal((await app.inject({url:'/api/health',remoteAddress:'198.51.100.9',headers:{host:'portal.example','x-forwarded-proto':'https'}})).statusCode,403)
    const h={host:'portal.example','x-forwarded-proto':'https',origin:'https://portal.example','x-portal-request':'1'}
    const r=await app.inject({method:'POST',url:'/api/iam/sesion',remoteAddress:'127.0.0.1',headers:h,payload:{email:'prueba@example.com',password:'ficticia'}})
    assert.equal(r.statusCode,200);const cookie=String(r.headers['set-cookie']);assert.match(cookie,/Secure/);assert.match(cookie,/HttpOnly/);assert.match(cookie,/SameSite=Strict/i);assert.match(cookie,/Path=\//);assert.doesNotMatch(cookie,/Domain=/)
    assert.equal((await app.inject({url:'/api/docs/',remoteAddress:'127.0.0.1',headers:h})).statusCode,404)
  } finally {
    await app.close()
    if(old.node===undefined)delete process.env.NODE_ENV;else process.env.NODE_ENV=old.node
    if(old.proxy===undefined)delete process.env.TRUSTED_PROXY_CIDRS;else process.env.TRUSTED_PROXY_CIDRS=old.proxy
  }
})

for (const [nombre,registrar] of [['IAM',registrarErroresIam],['CRM',registrarErroresCrm],['CMS',registrarErroresCms],['Catálogo',registrarErroresCatalogo]] as const) test(`${nombre}: fallo interno no expone secretos en respuesta ni log`, async t=>{
  const app=Fastify();t.after(()=>app.close());registrar(app)
  const logs:unknown[]=[]
  app.addHook('onRequest',async req=>{req.log.error=(...args:unknown[])=>{logs.push(args)}})
  app.get('/fallo',async()=>{throw new Error('credencial-ficticia-no-registrar')})
  const r=await app.inject('/fallo')
  assert.equal(r.statusCode,500);assert.doesNotMatch(r.body+JSON.stringify(logs),/credencial-ficticia-no-registrar/)
})
