/** Ensayo exclusivamente en un cluster PostgreSQL NUEVO bajo backup/restauracion. */
import {spawn} from 'node:child_process'
import {readFile,mkdir,mkdtemp,writeFile,readdir,stat} from 'node:fs/promises'
import {dirname,join,resolve} from 'node:path'
import {parseEnv} from 'node:util'
import {randomBytes,createHash} from 'node:crypto'
import {createServer} from 'node:net'
import pg from 'pg'
const root=resolve(import.meta.dirname,'..')
const settings={...parseEnv(await readFile(join(root,'.env'),'utf8')),...process.env}
if(!settings.PG_DUMP_PATH)throw new Error('Configura PG_DUMP_PATH localmente')
const bin=dirname(settings.PG_DUMP_PATH),base=join(root,'backup','restauracion')
await mkdir(base,{recursive:true})
const folder=await mkdtemp(join(base,'ensayo-')),data=join(folder,'data'),password=randomBytes(32).toString('base64url')
const passfile=join(folder,'password.local'),log=join(folder,'postgres.log')
await writeFile(passfile,password,{mode:0o600,flag:'wx'})
const port=await new Promise((yes,no)=>{const s=createServer();s.once('error',no);s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>yes(p))})})
const env={...process.env,PGHOST:'127.0.0.1',PGPORT:String(port),PGUSER:'cc_restore_owner',PGPASSWORD:password,PGDATABASE:'postgres',PGCONNECT_TIMEOUT:'10',PGSSLMODE:'disable',PGAPPNAME:'cc-restauracion-aislada',PGTZ:'UTC'}
// Evitar que parámetros libpq heredados redirijan las herramientas fuera del ensayo.
for(const key of ['PGSERVICE','PGSERVICEFILE','PGHOSTADDR','PGOPTIONS'])delete env[key]
const results=[]
let running=false
async function run(tool,args,extra={},stage=tool){return await new Promise((yes,no)=>{const c=spawn(join(bin,tool+'.exe'),args,{env:{...env,...extra},shell:false,windowsHide:true,stdio:tool==='pg_ctl'?'ignore':['ignore','pipe','pipe']});let out='',err='';c.stdout?.on('data',b=>{out+=b});c.stderr?.on('data',b=>{err+=b});c.once('error',()=>no(new Error('No se pudo iniciar '+stage)));c.once('close',async code=>{await writeFile(join(folder,stage.replace(/[^a-z0-9_-]/gi,'_')+'.log'),err,{mode:0o600});if(code!==0)no(new Error('Falló '+stage+'; diagnóstico privado conservado'));else yes(out)})})}
const quote=v=>'"'+v.replaceAll('"','""')+'"'
try{
 await run('initdb',['-D',data,'-U','cc_restore_owner','--encoding=UTF8','--locale=C','--auth=scram-sha-256','--pwfile='+passfile],{},'inicializacion')
 await run('pg_ctl',['-D',data,'-l',log,'-o',`-h 127.0.0.1 -p ${port}`,'-w','start'],{},'arranque');running=true
 const admin=new pg.Client({host:'127.0.0.1',port,user:env.PGUSER,password,database:'postgres'})
 try{await admin.connect();for(const role of ['anon','authenticated','service_role','authenticator','supabase_admin','supabase_auth_admin','supabase_storage_admin','supabase_realtime_admin','dashboard_user','pgbouncer'])await admin.query('CREATE ROLE '+quote(role)+' NOLOGIN');await admin.query('CREATE DATABASE cc_local_restore');await admin.query('CREATE DATABASE cc_supabase_restore')}finally{await admin.end()}
 for(const target of ['local','supabase']){
  const sourceDir=join(root,'backup',target),files=(await readdir(sourceDir)).filter(f=>f.endsWith('.dump'))
  const sorted=await Promise.all(files.map(async f=>({f,mtime:(await stat(join(sourceDir,f))).mtimeMs})));sorted.sort((a,b)=>b.mtime-a.mtime)
  if(!sorted.length)throw new Error('Falta respaldo '+target)
  const archive=join(sourceDir,sorted[0].f),bytes=await readFile(archive),sha=createHash('sha256').update(bytes).digest('hex')
  const manifest=JSON.parse(await readFile(archive+'.json','utf8')),sidecar=(await readFile(archive+'.sha256','utf8')).trim().split(/\s+/)[0]
  if(sha!==manifest.sha256||sha!==sidecar||bytes.length!==manifest.bytes)throw new Error('Integridad de respaldo no coincide')
  const dbname='cc_'+target+'_restore'
  const client=new pg.Client({host:'127.0.0.1',port,user:env.PGUSER,password,database:dbname})
  await client.connect()
  try{
   if(target==='supabase'){await client.query('CREATE SCHEMA extensions');await client.query('CREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA extensions');await client.query('CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions')}
   // public ya existe vacío en una base nueva: omitir solo su CREATE SCHEMA.
   const toc=await run('pg_restore',['--list',archive],{},'indice_'+target)
   const listFile=join(folder,'indice_'+target+'.list')
   await writeFile(listFile,toc.split(/\r?\n/).map(line=>/^\d+; \d+ \d+ SCHEMA - public /.test(line)?'; '+line:line).join('\n'),{mode:0o600})
   await run('pg_restore',['--no-owner','--no-acl','--exit-on-error','--single-transaction','--use-list='+listFile,'--host=127.0.0.1','--port='+port,'--username=cc_restore_owner','--dbname='+dbname,archive],{},'restaurar_'+target)
   const sql=await run('pg_restore',['--no-owner','--no-acl','--file=-',archive],{},'leer_'+target)
   const expected=[];let table
   for(const line of sql.split(/\r?\n/)){const m=/^COPY ([a-z_]+)\.([a-z_]+) \(.*\) FROM stdin;$/.exec(line);if(m){table={schema:m[1],name:m[2],rows:0};expected.push(table)}else if(line==='\\.')table=undefined;else if(table)table.rows++}
   if(!expected.length)throw new Error('No se pudieron contar bloques COPY')
   for(const t of expected){const actual=await client.query('SELECT count(*)::int AS n FROM '+quote(t.schema)+'.'+quote(t.name));if(actual.rows[0].n!==t.rows)throw new Error('Conteo restaurado no coincide')}
   const fk=await client.query("SELECT count(*)::int AS total,count(*) FILTER(WHERE NOT convalidated)::int AS no_validadas FROM pg_constraint WHERE contype='f'")
   const result={origen:target,archivo:sorted[0].f,sha256:sha,bytes:bytes.length,restauracion:'COMPLETA',tablasConDatosCOPY:expected.length,filas:expected.reduce((n,t)=>n+t.rows,0),clavesForaneas:fk.rows[0],tablas:expected.map(t=>({esquema:t.schema,tabla:t.name,filas:t.rows}))}
   results.push(result);console.log(JSON.stringify({...result,tablas:undefined}))
  }finally{await client.end()}
 }
}catch(error){console.error(error.message);process.exitCode=1}
finally{
 if(running){try{await run('pg_ctl',['-D',data,'-m','fast','-w','stop'],{},'detencion');console.log('Instancia aislada detenida; no se tocó el servidor activo.')}catch{console.error('No se pudo confirmar parada de instancia aislada; consultar manifiesto');process.exitCode=1}}
 await writeFile(join(folder,'resultado.json'),JSON.stringify({fechaUTC:new Date().toISOString(),port,instancia:data,localSolamente:true,resultados:results,correcto:!process.exitCode},null,2),{mode:0o600})
 console.log('Evidencia privada: '+folder)
}
