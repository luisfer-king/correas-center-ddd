import {existsSync} from 'node:fs'
import {readdir,readFile,stat,mkdir,writeFile} from 'node:fs/promises'
import {resolve,relative} from 'node:path'
import {createHash} from 'node:crypto'
import {conexiones45} from './operativo-entorno.js'
if(existsSync('backup/fase5/manifiesto.json'))throw Error('Existe un lote Storage: conserva su inventario para reanudar; no sobrescribir.')
const {remote,env}=conexiones45()
const hash=(b:Buffer|string)=>createHash('sha256').update(b).digest('hex')
const archivos:{origen:string;relativo:string;contexto:string;bytes:number;sha256:string;modificado:string}[]=[]
for(const [contexto,dir] of Object.entries({catalogo:env.CATALOGO_IMAGENES_DIR||'storage/catalogo',cms:env.CMS_IMAGENES_DIR||'storage/cms',crm:env.CRM_LOGOS_DIR||'storage/crm/logos'})){
 const root=resolve(dir)
 async function walk(d:string){for(const e of await readdir(d,{withFileTypes:true})){const p=resolve(d,e.name);if(e.isSymbolicLink())throw Error('No se admiten enlaces en inventario');if(e.isDirectory())await walk(p);else if(e.isFile()){const s=await stat(p);archivos.push({origen:p,relativo:relative(root,p).replaceAll('\\','/'),contexto,bytes:s.size,sha256:hash(await readFile(p)),modificado:s.mtime.toISOString()})}}}
 await walk(root)
}
try{await remote.connect();const tablas=(await remote.query(`select table_schema,table_name from information_schema.tables where table_schema in ('cc_catalogo','cc_cms','cc_crm') and table_type='BASE TABLE' order by 1,2`)).rows
 const referencias:{esquema:string;tabla:string;id:unknown;columna:string;valor:string}[]=[]
 for(const t of tablas){const rows=(await remote.query(`select * from "${t.table_schema}"."${t.table_name}"`)).rows;for(const r of rows)for(const [c,v]of Object.entries(r)){if(typeof v==='string'&&(/\/api\/public\/.+(imagenes|logos)\//.test(v)||/storage\/v1\/object\//.test(v)))referencias.push({esquema:t.table_schema,tabla:t.table_name,id:r.id,columna:c,valor:v})}}
 const buckets=(await remote.query('select id,public,file_size_limit,allowed_mime_types from storage.buckets')).rows
 const politicas=(await remote.query("select policyname,roles,cmd,qual,with_check from pg_policies where schemaname='storage'")).rows
 await mkdir('backup/fase5',{recursive:true});await writeFile('backup/fase5/inventario.json',JSON.stringify({fecha:new Date().toISOString(),archivos,referencias,buckets,politicas},null,2),{mode:0o600})
 console.log(JSON.stringify({archivos:archivos.length,contextos:Object.fromEntries(['catalogo','cms','crm'].map(c=>[c,archivos.filter(x=>x.contexto===c).length])),referencias:referencias.length,buckets:buckets.length,politicas:politicas.length,duplicadosPorHash:archivos.length-new Set(archivos.map(x=>x.sha256)).size}))
}catch{console.error('Inventario Storage incompleto; revisar conexión privada.');process.exitCode=1}finally{await remote.end()}
