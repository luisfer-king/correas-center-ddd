/** Lecturas HTTP reales; las URLs firmadas nunca se escriben ni se imprimen. */
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {parseEnv} from 'node:util'
import {join} from 'node:path'
import {createClient} from '@supabase/supabase-js'
import {configuracion,root,privado} from './comun.mjs'
const c=await configuracion(),db=c.cliente(),res={fecha:new Date().toISOString(),privados:[],publico:null,dataApi:null,correcto:false}
try{
 await db.connect();await db.query('begin read only')
 const objetos=(await db.query("select bucket_id,name from storage.objects where bucket_id='cc-archivos-privados' or id=(select id from storage.objects where bucket_id='cc-imagenes-publicas' limit 1) order by bucket_id,name")).rows
 await db.query('rollback')
 const h1=parseEnv(await readFile(join(root,'.env.h1.local'),'utf8')),key=h1.H1_PUBLISHABLE_KEY
 assert.ok(key,'Falta clave publicable para comprobar petición anónima real')
 const fetchSeguro=(url,init)=>fetch(url,{...init,signal:AbortSignal.timeout(30000)})
 const sdk=createClient(c.operativo.SUPABASE_URL,c.operativo.SUPABASE_SECRET_KEY,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:fetchSeguro}})
 for(const obj of objetos){const path=obj.bucket_id+'/'+obj.name.split('/').map(encodeURIComponent).join('/')
  const anon=await fetchSeguro(c.operativo.SUPABASE_URL+'/storage/v1/object/public/'+path,{headers:{apikey:key}})
  if(obj.bucket_id==='cc-archivos-privados'){
   assert.ok([400,403,404].includes(anon.status));await anon.body?.cancel()
   const {data,error}=await sdk.storage.from(obj.bucket_id).createSignedUrl(obj.name,60);assert.equal(error,null);assert.ok(data?.signedUrl)
   const autorizado=await fetchSeguro(data.signedUrl);assert.equal(autorizado.status,200);assert.ok((await autorizado.arrayBuffer()).byteLength>0)
   res.privados.push({anonimo:anon.status,firmadoAutorizado:200})
  }else{assert.equal(anon.status,200);assert.ok((await anon.arrayBuffer()).byteLength>0);res.publico=200}
 }
 const raw=await fetchSeguro(c.operativo.SUPABASE_URL+'/rest/v1/perfiles?select=id&limit=1',{headers:{apikey:key,'accept-profile':'cc_iam'}})
 assert.ok([401,403,404,406].includes(raw.status));res.dataApi=raw.status;await raw.body?.cancel();res.correcto=true
}catch{process.exitCode=1}
finally{await db.end().catch(()=>{});await privado(join(root,'backup/validacion-tecnica/storage-http-'+Date.now()+'.json'),res);console.log(JSON.stringify(res))}
