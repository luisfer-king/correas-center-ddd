import assert from 'node:assert/strict'
import {test} from 'node:test'
import {mkdtempSync,writeFileSync,rmSync} from 'node:fs'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {rootCertificates} from 'node:tls'
import {validarProduccion,validarConexionProduccion,ErrorConfiguracionProduccion} from '../src/backend/configuracion-produccion.js'
import {configurarAuth} from '../src/backend/contexts/identity-access-management/infrastructure/configuracion-auth.js'
import {conexionOperativa} from '../src/backend/conexion-operativa.js'
const ref='waeagbxknzkygvhpijcq'
const url=(rol:string)=>`postgresql://${rol}:clave-sintetica@db.${ref}.supabase.co:5432/postgres?sslmode=verify-full`
const base={NODE_ENV:'production',IAM_DATABASE_TARGET:'operativo',IAM_AUTH_PROVIDER:'supabase',PORTAL_ORIGIN:'https://portal.example.test',TRUSTED_PROXY_CIDRS:'127.0.0.1/32',CONTACT_MAIL_MODE:'prueba',CONTACT_MAIL_DISPATCH_ENABLED:'0',CRM_MAIL_DISPATCH_ENABLED:'0',PUBLIC_EMPRESA_ID:'1',DATABASE_URL:url('cc_operativo_runtime'),SUPABASE_AUTH_DATABASE_URL:url('cc_auth_backend'),SUPABASE_URL:`https://${ref}.supabase.co`,SUPABASE_SECRET_KEY:'sb_secret_'+ 'a'.repeat(40)}
test('producción explícita: válida y configuración incompleta/insegura rechazada sin valores',()=>{
 assert.doesNotThrow(()=>validarProduccion(base))
 for(const [k,v]of Object.entries({IAM_AUTH_PROVIDER:'local',IAM_DATABASE_TARGET:'local',PORTAL_ORIGIN:'http://localhost:4175',TRUSTED_PROXY_CIDRS:'0.0.0.0/0',CONTACT_MAIL_MODE:'comercial',CONTACT_MAIL_DISPATCH_ENABLED:'1',CRM_MAIL_DISPATCH_ENABLED:undefined,PUBLIC_EMPRESA_ID:'0',NODE_TLS_REJECT_UNAUTHORIZED:'0',NODE_OPTIONS:'--tls-min-v1.0'}))assert.throws(()=>validarProduccion({...base,[k]:v}),ErrorConfiguracionProduccion)
 assert.throws(()=>validarProduccion({...base,SUPABASE_AUTH_DATABASE_URL:base.DATABASE_URL}),/independientes/)
 for (const origin of ['https://[2001:db8::1]','https://localhost.','https://*.example.test']) assert.throws(()=>validarProduccion({...base,PORTAL_ORIGIN:origin}),ErrorConfiguracionProduccion)
 assert.doesNotThrow(()=>validarProduccion({NODE_ENV:'development'}))
})
test('indexación es explícita y exclusiva del origen final; nunca habilita un ensayo',()=>{
 assert.doesNotThrow(()=>validarProduccion({...base,PORTAL_ORIGIN:'https://correascenter.com',WEB_PUBLIC_URL:'https://correascenter.com',WEB_INDEXABLE:'0'}))
 assert.throws(()=>validarProduccion({...base,WEB_INDEXABLE:'1'}),/Indexación/)
 assert.throws(()=>validarProduccion({...base,WEB_PUBLIC_URL:'https://correascenter.netlify.app'}),/dominio público final/)
 assert.throws(()=>validarProduccion({...base,WEB_INDEXABLE:'true'}),/0 o 1/)
 assert.doesNotThrow(()=>validarProduccion({...base,PORTAL_ORIGIN:'https://correascenter.com',WEB_PUBLIC_URL:'https://correascenter.com',WEB_PUBLIC_DIR:'public',WEB_INDEXABLE:'1'}))
 assert.doesNotThrow(()=>validarProduccion({...base,PORTAL_ORIGIN:'https://www.correascenter.com',WEB_PUBLIC_URL:'https://www.correascenter.com',WEB_PUBLIC_DIR:'public',WEB_INDEXABLE:'1'}))
 assert.throws(()=>validarProduccion({...base,PORTAL_ORIGIN:'https://www.correascenter.com',WEB_PUBLIC_URL:'https://correascenter.com'}),/coincidir/)
})
test('conexiones limitadas y TLS: directo/session admitidos; overrides y roles administrativos rechazados',()=>{
 for(const rol of['cc_operativo_runtime','cc_auth_backend']){
  assert.doesNotThrow(()=>validarConexionProduccion(new URL(url(rol)),rol,ref))
  assert.doesNotThrow(()=>validarConexionProduccion(new URL(`postgresql://${rol}.${ref}:sintetica@aws-0-us-east-1.pooler.supabase.com:5432/postgres?sslmode=verify-full`),rol,ref))
  for(const invalido of[url('postgres'),url(rol).replace('verify-full','require'),url(rol)+'&host=otra.example',url(rol)+'&sslmode=disable',url(rol)+'&options=-crole=postgres',url(rol).replace('/postgres?','/otra?'),url(rol).replace('5432','6543')])assert.throws(()=>validarConexionProduccion(new URL(invalido),rol,ref))
 }
})
test('Auth/runtime: CA real parseada, certificados/clave publicable rechazados y separación conservada',()=>{
 const dir=mkdtempSync(join(tmpdir(),'cc-config-'));const ca=join(dir,'ca.pem');writeFileSync(ca,rootCertificates[0]);
 const previo=process.env.NODE_ENV;process.env.NODE_ENV='production'
 try{
  const env={...base,SUPABASE_AUTH_CA_FILE:ca};const auth=configurarAuth(env)!
  assert.equal(new URL(auth.databaseUrl).username,'cc_auth_backend');assert.ok(!auth.databaseUrl.includes('sslmode'))
  const pool=conexionOperativa(base.DATABASE_URL,ca);assert.equal(pool.ssl.rejectUnauthorized,true);assert.equal(pool.max,5);assert.ok(!pool.connectionString.includes('sslmode'))
  assert.throws(()=>configurarAuth({...env,SUPABASE_SECRET_KEY:'sb_publishable_sintetica'}),/privada/)
  assert.throws(()=>configurarAuth({...env,SUPABASE_AUTH_DATABASE_URL:url('postgres')}),/cc_auth_backend/)
  assert.throws(()=>configurarAuth({...env,SUPABASE_AUTH_CA_FILE:join(dir,'ausente')}),/CA/)
  writeFileSync(ca,'no es certificado');assert.throws(()=>configurarAuth(env),/CA/)
 }finally{rmSync(dir,{recursive:true});if(previo===undefined)delete process.env.NODE_ENV;else process.env.NODE_ENV=previo}
})

test('producción habilita únicamente correo explícito con clave y corte; configuración parcial rechazada',()=>{
 const operativo={...base,PORTAL_ORIGIN:'https://www.correascenter.com',WEB_PUBLIC_URL:'https://www.correascenter.com',CONTACT_MAIL_MODE:'operativo',CONTACT_MAIL_DISPATCH_ENABLED:'1',CRM_MAIL_DISPATCH_ENABLED:'1',CONTACT_EDGE_DISPATCH_KEY:'solo-sintetica-'.repeat(5),MAIL_DISPATCH_FROM:'2026-11-12T14:00:00.000Z'}
 assert.doesNotThrow(()=>validarProduccion(operativo))
 assert.throws(()=>validarProduccion({...operativo,CONTACT_EDGE_DISPATCH_KEY:undefined}),/clave/)
 assert.throws(()=>validarProduccion({...operativo,MAIL_DISPATCH_FROM:undefined}),/MAIL_DISPATCH_FROM/)
 assert.throws(()=>validarProduccion({...operativo,CONTACT_MAIL_MODE:'prueba'}),/operativo/)
})
