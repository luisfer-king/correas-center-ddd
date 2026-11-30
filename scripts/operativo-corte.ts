import{readFileSync}from'node:fs'
import{spawn}from'node:child_process'
import{createHash}from'node:crypto'
import{parseEnv}from'node:util'
import{conexiones45,guardarPrivado45,carpeta45}from'./operativo-entorno.js'
const {local}=conexiones45()
const qi=(v:string)=>'"'+v.replaceAll('"','""')+'"'
try{await local.connect();await local.query('BEGIN ISOLATION LEVEL REPEATABLE READ READ ONLY');await local.query("SET TIME ZONE 'UTC'")
 const cut=(await local.query('select pg_export_snapshot() snapshot,transaction_timestamp()::text fecha')).rows[0]
 const tables=(await local.query(`select table_schema,table_name from information_schema.tables where table_schema in ('public','auth') and table_type='BASE TABLE' and table_name<>'_prisma_migrations' order by 1,2`)).rows
 const data=[]
 for(const t of tables){const name=qi(t.table_schema)+'.'+qi(t.table_name);const columns=(await local.query('select column_name from information_schema.columns where table_schema=$1 and table_name=$2 order by ordinal_position',[t.table_schema,t.table_name])).rows.map(x=>x.column_name)
 const rows=(await local.query('select ARRAY['+columns.map(c=>qi(c)+'::text').join(',')+'] values from '+name)).rows.map(x=>x.values)
 data.push({...t,columns,rows})}
 guardarPrivado45('corte.json',{...cut,data})
 const settings=parseEnv(readFileSync('.env','utf8'));const u=new URL((await import('./entorno-migracion.js')).entornoMigracion().MIGRATION_DATABASE_URL!)
 const env={...process.env,PGHOST:u.hostname,PGPORT:u.port||'5432',PGDATABASE:u.pathname.slice(1),PGUSER:decodeURIComponent(u.username),PGPASSWORD:decodeURIComponent(u.password),PGCONNECT_TIMEOUT:'15'}
 await new Promise<void>((ok,bad)=>{const p=spawn(settings.PG_DUMP_PATH,['--schema-only','--no-owner','--no-acl','--schema=public','--schema=auth','--exclude-table=public._prisma_migrations','--exclude-table=public.iam_identidades_auth','--snapshot='+cut.snapshot,'--file='+carpeta45+'/estructura.sql'],{env,stdio:['ignore','ignore','pipe']});p.stderr.resume();p.once('error',()=>bad(Error('pg_dump no iniciado')));p.once('close',c=>c===0?ok():bad(Error('pg_dump falló')))})
 const sequences=(await local.query(`select schemaname,sequencename from pg_sequences where schemaname='public'`)).rows
 for(const s of sequences){Object.assign(s,(await local.query('select last_value::text,is_called from '+qi(s.schemaname)+'.'+qi(s.sequencename))).rows[0]);s.owner=(await local.query(`select c.relname tabla,a.attname columna from pg_class c join pg_attribute a on a.attrelid=c.oid join pg_depend d on d.refobjid=c.oid and d.refobjsubid=a.attnum where d.objid=$1::regclass and d.deptype in ('a','i')`,[s.schemaname+'.'+s.sequencename])).rows[0]}
 guardarPrivado45('secuencias.json',sequences)
 await local.query('COMMIT')
 const bytes=readFileSync(carpeta45+'/corte.json');guardarPrivado45('huella.json',{fecha:cut.fecha,sha256:createHash('sha256').update(bytes).digest('hex'),tablas:data.length,filas:data.reduce((n,t)=>n+t.rows.length,0)})
 console.log(JSON.stringify({corte:cut.fecha,tablas:data.length,filas:data.reduce((n,t)=>n+t.rows.length,0),tiposSentencias:[...new Set(readFileSync(carpeta45+'/estructura.sql','utf8').split('\n').filter(x=>/^(CREATE|ALTER|COMMENT|SET|SELECT)/.test(x)).map(x=>x.split(' ').slice(0,3).join(' ')))].slice(0,18)}))
}catch{await local.query('ROLLBACK').catch(()=>{});console.error('Corte no completado; no se modificó el origen.');process.exitCode=1}finally{await local.end()}
