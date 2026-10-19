// Inventario real de rutas; solo peticiones SIN sesión que deben rechazarse antes del caso de uso.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
import { createApp } from '../src/backend/app.js'
const env=parseEnv(readFileSync('.env','utf8'))
if(!['localhost','127.0.0.1'].includes(new URL(env.DATABASE_URL).hostname))throw new Error('Requiere desarrollo local')
process.env.DATABASE_URL=env.DATABASE_URL;process.env.PUBLIC_EMPRESA_ID=env.PUBLIC_EMPRESA_ID
process.env.IAM_AUTH_PROVIDER='supabase';process.env.PORTAL_ORIGIN='http://localhost:4174'
const app=await createApp()
try {
  await app.ready()
  const spec=app.swagger() as {paths?:Record<string,Record<string,unknown>>}
  const grupos:Record<string,number>={}
  let numero=0
  for(const[path,ops]of Object.entries(spec.paths??{}))if(path.startsWith('/api/portal/')){
    for(const method of Object.keys(ops))if(['get','post','put','patch','delete'].includes(method)){
      const url=path.replace(/\{[^}]+\}/g,'1')
      const res=await app.inject({method:method.toUpperCase() as 'GET'|'POST'|'PUT'|'PATCH'|'DELETE',url,
        remoteAddress:`198.18.${Math.floor(numero/250)}.${numero%250+1}`,
        headers:{origin:'http://localhost:4174','x-portal-request':'1'}})
      assert.equal(res.statusCode,401,`${method} ${path}`)
      const grupo=path.split('/')[3];grupos[grupo]=(grupos[grupo]??0)+1;numero++
    }
  }
  assert.ok(numero>100)
  console.log(JSON.stringify({operacionesProtegidas:numero,porContexto:grupos,sinSesion:'todas 401; sin lecturas ni escrituras de negocio'}))
} catch {console.error('Falló inventario de fronteras HTTP');process.exitCode=1}
finally{await app.close()}
