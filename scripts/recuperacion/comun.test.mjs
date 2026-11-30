import {test} from 'node:test'
import assert from 'node:assert/strict'
import {resolve} from 'node:path'
import {mkdir,mkdtemp,writeFile,readdir} from 'node:fs/promises'
import {spawnSync} from 'node:child_process'
import {sha,dentroDe,validarOrigen,proyecto} from './comun.mjs'

test('el destino de archivos no puede salir de la carpeta privada',()=>{
 const base=resolve('backup/validacion-tecnica')
 assert.equal(dentroDe(base,resolve(base,'nuevo/a.sql')),resolve(base,'nuevo/a.sql'))
 for(const path of [base,resolve(base,'../otra.sql'),resolve(base,'../validacion-tecnica-otro/a')])assert.throws(()=>dentroDe(base,path))
})
test('origen exige proyecto autorizado y TLS completo; no acepta pool transaccional',()=>{
 const u=`postgresql://postgres:sintetica@db.${proyecto}.supabase.co:5432/postgres?sslmode=verify-full`
 assert.equal(validarOrigen(u).hostname,`db.${proyecto}.supabase.co`)
 for(const invalido of [u.replace(proyecto,'otro'),u.replace('verify-full','require'),u+'&host=otro',u.replace('5432','6543'),u.replace('/postgres?','/otra?')])assert.throws(()=>validarOrigen(invalido))
})
test('hash de contenido detecta archivo o SQL alterado',()=>{
 assert.equal(sha(Buffer.from('abc')),'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad')
 assert.notEqual(sha(Buffer.from('abc')),sha(Buffer.from('abcd')))
})

test('restaurador rechaza respaldo incompleto o SQL alterado antes de crear cluster',async()=>{
 const base=resolve('backup/validacion-tecnica');await mkdir(base,{recursive:true})
 const dir=await mkdtemp(resolve(base,'guard-tests-'))
 const antes=(await readdir(base)).filter(n=>n.startsWith('restaurado-')).sort()
 const ejecutar=()=>spawnSync(process.execPath,['scripts/recuperacion/restaurar-aislado.mjs',dir],{encoding:'utf8',timeout:15000,windowsHide:true})
 await writeFile(resolve(dir,'manifiesto.json'),JSON.stringify({version:1,proyecto,completo:true,tablas:[],archivos:{}}))
 const incompleto=ejecutar();assert.notEqual(incompleto.status,0);assert.match(incompleto.stderr,/Respaldo incompleto/)
 const nombres=['base_datos.sql','roles.sql','extensiones.sql','restaurar.sql','00-validar-destino.sql','90-validar-restauracion.sql','referencias.json','seguridad.json','storage.json'],archivos={}
 for(const n of nombres){await writeFile(resolve(dir,n),'sintetico');archivos[n]={bytes:9,sha256:sha('sintetico')}}
 await writeFile(resolve(dir,'base_datos.sql'),'ALTERADO')
 await writeFile(resolve(dir,'manifiesto.json'),JSON.stringify({version:1,proyecto,completo:true,tablas:[],archivos}))
 const alterado=ejecutar();assert.notEqual(alterado.status,0);assert.match(alterado.stderr,/Integridad SQL/)
 assert.deepEqual((await readdir(base)).filter(n=>n.startsWith('restaurado-')).sort(),antes)
})
