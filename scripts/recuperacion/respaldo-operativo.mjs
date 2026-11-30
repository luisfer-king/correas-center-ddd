/** Lectura del ensayo autorizado. SQL y objetos privados fuera de Git y de release. */
import { mkdir, mkdtemp, readFile, copyFile } from 'node:fs/promises'
import { join } from 'node:path'
import { createClient } from '@supabase/supabase-js'
import { configuracion, root, esquemas, identificador as qi, privado, sha, ejecutar, huellasTablas, objetos } from './comun.mjs'

let db, carpeta, etapa='configuracion'
try {
 const c=await configuracion()
 const base=join(root,'backup','validacion-tecnica');await mkdir(base,{recursive:true,mode:0o700})
 carpeta=await mkdtemp(join(base,'corte-'+new Date().toISOString().slice(0,10).replaceAll('-','')+'-'));await mkdir(join(carpeta,'objetos'),{mode:0o700})
 db=c.cliente();await db.connect();await db.query("begin isolation level repeatable read read only; set local timezone='UTC'; set local datestyle='ISO, MDY'")
 const inicio=(await db.query('select transaction_timestamp() as fecha, pg_export_snapshot() as snapshot, current_setting(\'server_version\') as version')).rows[0]
 const version=await ejecutar(c.herramienta('pg_dump'),['--version'],c.env)
 if(Number(version.match(/\b(\d+)\./)?.[1])<Number(inicio.version.split('.')[0]))throw Error('pg_dump debe ser compatible con la versión del servidor')
 etapa='inventario'
 const tablas=await huellasTablas(db),antes=await objetos(db)
 const buckets=(await db.query('select * from storage.buckets order by id')).rows
 const roles=(await db.query("select rolname,rolsuper,rolinherit,rolcreaterole,rolcreatedb,rolreplication,rolbypassrls from pg_roles where rolname !~ '^pg_' order by rolname")).rows
 const miembros=(await db.query('select r.rolname as rol,m.rolname as miembro,a.admin_option from pg_auth_members a join pg_roles r on r.oid=a.roleid join pg_roles m on m.oid=a.member order by 1,2')).rows
 const seguridad=(await db.query(`select n.nspname as esquema,c.relname as tabla,c.relrowsecurity as rls,c.relforcerowsecurity as forzar_rls,c.relacl::text as acl from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname=any($1) and c.relkind in ('r','p') order by 1,2`,[esquemas])).rows
 const politicas=(await db.query('select schemaname,tablename,policyname,permissive,roles,cmd,qual,with_check from pg_policies where schemaname=any($1) order by 1,2,3',[esquemas])).rows
 const secuencias=[]
 for(const s of (await db.query('select schemaname,sequencename from pg_sequences where schemaname=any($1) order by 1,2',[esquemas])).rows){const estado=(await db.query(`select last_value::text,is_called from ${qi(s.schemaname)}.${qi(s.sequencename)}`)).rows[0];secuencias.push({...s,...estado})}
 const referencias=[]
 for(const t of tablas.filter(t=>['cc_catalogo','cc_cms','cc_crm','cc_iam'].includes(t.table_schema))){const cols=(await db.query("select column_name from information_schema.columns where table_schema=$1 and table_name=$2 and data_type in ('character varying','text','jsonb','json')",[t.table_schema,t.table_name])).rows
  for(const {column_name:col} of cols){const filas=(await db.query(`select ctid::text as posicion,${qi(col)}::text as valor from ${qi(t.table_schema)}.${qi(t.table_name)} where ${qi(col)}::text like '%/storage/v1/object/%' ${t.table_schema==='cc_iam'&&col==='avatar_url'?`or ${qi(col)} is not null`:''}`)).rows
   for(const fila of filas)referencias.push({esquema:t.table_schema,tabla:t.table_name,columna:col,...fila})
  }
 }
 await privado(join(carpeta,'roles.sql'),roles.map(r=>`CREATE ROLE ${qi(r.rolname)} NOLOGIN ${r.rolsuper?'SUPERUSER':'NOSUPERUSER'} ${r.rolinherit?'INHERIT':'NOINHERIT'} ${r.rolcreaterole?'CREATEROLE':'NOCREATEROLE'} ${r.rolcreatedb?'CREATEDB':'NOCREATEDB'} ${r.rolreplication?'REPLICATION':'NOREPLICATION'} ${r.rolbypassrls?'BYPASSRLS':'NOBYPASSRLS'};`).join('\n')+'\n'+miembros.map(m=>`GRANT ${qi(m.rol)} TO ${qi(m.miembro)}${m.admin_option?' WITH ADMIN OPTION':''};`).join('\n')+'\n')
 // Extensiones estándar disponibles en PostgreSQL local; no se simula Vault ni servicios Supabase.
 await privado(join(carpeta,'extensiones.sql'),'CREATE SCHEMA IF NOT EXISTS extensions AUTHORIZATION postgres;\nCREATE EXTENSION IF NOT EXISTS "uuid-ossp" WITH SCHEMA extensions;\nCREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;\n')
 etapa='dump_sql'
 await ejecutar(c.herramienta('pg_dump'),['--no-password','--format=plain','--snapshot='+inicio.snapshot,...esquemas.flatMap(s=>['--schema',s]),'--file',join(carpeta,'base_datos.sql')],c.env,join(carpeta,'dump.log'))
 await db.query('commit')
 etapa='storage_descarga'
 const sdk=createClient(c.operativo.SUPABASE_URL,c.operativo.SUPABASE_SECRET_KEY,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(url,init)=>fetch(url,{...init,signal:AbortSignal.timeout(45000)})}})
 const objetosCopiados=[]
 for(const obj of antes){const {data,error}=await sdk.storage.from(obj.bucket_id).download(obj.name);if(error||!data)throw Error('No se pudo descargar un objeto; no se considera respaldo completo')
  const bytes=Buffer.from(await data.arrayBuffer()),archivo=sha(obj.bucket_id+'/'+obj.name)+'.bin'
  if(typeof obj.metadata?.size==='number'&&obj.metadata.size!==bytes.length)throw Error('Tamaño de objeto no coincide con el corte')
  await privado(join(carpeta,'objetos',archivo),bytes)
  objetosCopiados.push({...obj,archivo,bytes:bytes.length,sha256:sha(bytes)})
 }
 const despues=await objetos(db)
 if(JSON.stringify(antes)!==JSON.stringify(despues))throw Error('Storage cambió durante la captura; conservar lote como incompleto y repetir con corte coordinado')
 await privado(join(carpeta,'referencias.json'),referencias)
 await privado(join(carpeta,'seguridad.json'),{roles,miembros,seguridad,politicas,secuencias})
 await privado(join(carpeta,'storage.json'),{buckets,objetos:objetosCopiados})
 await copyFile(join(root,'scripts/sql/restauracion/00-validar-destino.sql'),join(carpeta,'00-validar-destino.sql'))
 await copyFile(join(root,'scripts/sql/restauracion/90-validar-restauracion.sql'),join(carpeta,'90-validar-restauracion.sql'))
 await privado(join(carpeta,'restaurar.sql'),'\\set ON_ERROR_STOP on\n\\ir 00-validar-destino.sql\nDROP SCHEMA public; -- Solo esquema vacío de la nueva BD ya validada; sin CASCADE.\n\\ir roles.sql\n\\ir extensiones.sql\n\\ir base_datos.sql\n\\ir 90-validar-restauracion.sql\n')
 const archivos={};for(const nombre of ['base_datos.sql','roles.sql','extensiones.sql','restaurar.sql','00-validar-destino.sql','90-validar-restauracion.sql','referencias.json','seguridad.json','storage.json']){const b=await readFile(join(carpeta,nombre));archivos[nombre]={bytes:b.length,sha256:sha(b)}}
 await privado(join(carpeta,'manifiesto.json'),{version:1,proyecto:'waeagbxknzkygvhpijcq',inicioUTC:inicio.fecha,finUTC:new Date().toISOString(),versionServidor:inicio.version,herramienta:version.trim(),esquemas,tablas,archivos,objetos:objetosCopiados.length,bytesStorage:objetosCopiados.reduce((s,o)=>s+o.bytes,0),referencias:referencias.length,completo:true,restaurado:false,limites:'Roles sin contraseñas y NOLOGIN en destino. No incluye Vault, configuración/Secrets ni servicios gestionados. No respaldo definitivo del corte productivo.'})
 console.log(JSON.stringify({carpeta,sql:true,tablas:tablas.length,objetos:objetosCopiados.length,bytesStorage:objetosCopiados.reduce((s,o)=>s+o.bytes,0),completo:true}))
}catch{if(carpeta)await privado(join(carpeta,'incompleto.json'),{etapa,fechaUTC:new Date().toISOString()}).catch(()=>{});console.error('Respaldo no completado en '+etapa+'; conservar evidencia privada, sin restaurar el ensayo activo');process.exitCode=1}
finally{await db?.query('rollback').catch(()=>{});await db?.end().catch(()=>{})}
