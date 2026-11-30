import assert from 'node:assert/strict'
import {test} from 'node:test'
import Fastify from 'fastify'
import {SupabaseIdentidades} from '../src/backend/contexts/identity-access-management/infrastructure/supabase-identidades.js'
import {revisionClaveAuth} from '../src/backend/contexts/identity-access-management/infrastructure/claves-iam.js'
import {registrarErroresIam} from '../src/backend/contexts/identity-access-management/presentation/errores-http.js'

test('SDK Auth: altas y cambios usan password en HTTPS al proveedor, sin importar ni almacenar hash (HTTP doble)',async()=>{
 const original=globalThis.fetch,id='11111111-1111-4111-8111-111111111111';let existe=false,fallo=false,conflicto=false;const envios:Record<string,unknown>[]=[]
 globalThis.fetch=async(input,init)=>{
  const u=new URL(String(input));assert.equal(u.origin,'https://waeagbxknzkygvhpijcq.supabase.co')
  if(init?.method==='POST'||init?.method==='PUT'){const d=JSON.parse(String(init.body));envios.push(d);assert.equal(d.password_hash,undefined);assert.equal(d.password,'ClaveSinteticaLarga123!');if(fallo)return new Response(JSON.stringify({msg:'detalle_privado_sintetico',code:'unexpected_failure'}),{status:500});existe=true;return new Response(JSON.stringify({id,email:d.email,app_metadata:{cc_iam_usuario_id:id}}),{status:200})}
  return existe?new Response(JSON.stringify({id,email:'qa@example.invalid',app_metadata:{}}),{status:200}):new Response(JSON.stringify({code:'user_not_found',msg:'User not found'}),{status:404})
 }
 const sdk=new SupabaseIdentidades({url:'https://waeagbxknzkygvhpijcq.supabase.co',key:'clave_ficticia_de_prueba_no_real',databaseUrl:'postgresql://fixture:fixture@127.0.0.1:1/fixture',ca:'ficticia'},'http://localhost:4175')
 const poolOriginal=(sdk as unknown as {pool:{end:()=>Promise<void>}}).pool
 Object.defineProperty(sdk,'pool',{value:{query:async(sql:string)=>({rows:sql.startsWith('SELECT auth_user_id')?[{auth_user_id:existe&&!conflicto?id:null}]:[]})}})
 try{
  const d={id,email:'qa@example.invalid',password:'ClaveSinteticaLarga123!',activo:true,verificado:true};await sdk.sincronizar(d);assert.equal(envios.length,1);assert.equal(envios[0].id,id);assert.equal(envios[0].email_confirm,true)
  await sdk.sincronizar(d);assert.equal(envios.length,2)
  fallo=true;await assert.rejects(sdk.sincronizar(d),e=>e instanceof Error&&e.message==='No se pudo sincronizar la identidad'&&!e.message.includes('detalle_privado'))
  conflicto=true;await assert.rejects(sdk.sincronizar(d),/Correspondencia de identidad en conflicto/)
 }finally{globalThis.fetch=original;await poolOriginal.end()}
})

test('límite real del proveedor no trunca UTF-8; se devuelve validación útil, no error interno',async()=>{
 assert.doesNotThrow(()=>revisionClaveAuth('ñ'.repeat(36)));assert.throws(()=>revisionClaveAuth('ñ'.repeat(37)),/72 bytes/)
 const app=Fastify();registrarErroresIam(app);app.post('/validar',async()=>revisionClaveAuth('ñ'.repeat(37)))
 try{const r=await app.inject({method:'POST',url:'/validar'});assert.equal(r.statusCode,400);assert.match(r.json().error,/72 bytes/)}finally{await app.close()}
})
