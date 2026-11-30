/** Lecturas reales del ensayo: sin login, fixtures, correos ni cambios de permisos. */
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {parseEnv} from 'node:util'
import {join} from 'node:path'
import pg from 'pg'
import {configuracion,root,privado} from './recuperacion/comun.mjs'
import {conexionOperativa} from '../src/backend/conexion-operativa.js'
import {configurarAuth} from '../src/backend/contexts/identity-access-management/infrastructure/configuracion-auth.js'
import {createApp} from '../src/backend/app.js'

const env=parseEnv(readFileSync('.env.operativo.local','utf8'))
Object.assign(process.env,env,{NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo',IAM_AUTH_PROVIDER:'supabase',CONTACT_MAIL_MODE:'prueba',CONTACT_MAIL_DISPATCH_ENABLED:'0',CRM_MAIL_DISPATCH_ENABLED:'0'})
const c=await configuracion(),admin=c.cliente(),runtime=new pg.Client(conexionOperativa(env.DATABASE_URL,env.OPERATIVO_CA_FILE))
const authCfg=configurarAuth(process.env)!,auth=new pg.Client({connectionString:authCfg.databaseUrl,ssl:{ca:authCfg.ca,rejectUnauthorized:true}})
let app:Awaited<ReturnType<typeof createApp>>|undefined
const resultado:{fecha:string; comprobaciones:string[]; operaciones?:number; limites:string[];correcto?:boolean}={fecha:new Date().toISOString(),comprobaciones:[],limites:['Sin JWT authenticated real por HTTP; sin cambios de permisos/revocaciones ni identidades reales.','Cookies, CSRF, límites y fallos de proveedor complementados con dobles; HTTPS/Plesk y recuperación completa pendientes.']}
try{
 await admin.connect();await runtime.connect();await auth.connect()
 for(const [db,rol] of [[runtime,'cc_operativo_runtime'],[auth,'cc_auth_backend']] as const){
  await db.query('begin read only')
  const r=(await db.query(`select current_user,rolsuper,rolbypassrls,rolcreatedb,rolcreaterole,rolreplication from pg_roles where rolname=current_user`)).rows[0]
  assert.equal(r.current_user,rol);for(const campo of ['rolsuper','rolbypassrls','rolcreatedb','rolcreaterole','rolreplication'])assert.equal(r[campo],false)
  const adminHeredado=(await db.query(`select exists(select 1 from pg_roles r where (r.rolsuper or r.rolbypassrls or r.rolcreatedb or r.rolcreaterole) and pg_has_role(current_user,r.oid,'MEMBER')) as existe`)).rows[0].existe
  assert.equal(adminHeredado,false)
  for(const sql of ['select 1 from auth.users limit 1','select 1 from auth.sessions limit 1','select 1 from cc_stage.perfiles limit 1','select 1 from cc_stage_auth.users limit 1']){
   await db.query('savepoint permiso');await assert.rejects(db.query(sql),(e:unknown)=>(e as {code:string}).code==='42501');await db.query('rollback to savepoint permiso')
  }
  await db.query('rollback');resultado.comprobaciones.push(rol+': TLS verificado, sin administración heredada ni lectura de Auth crudo/staging')
 }
 await admin.query('begin read only')
 const tablas=(await admin.query(`select c.oid,n.nspname,c.relname from pg_class c join pg_namespace n on n.oid=c.relnamespace where c.relkind='r' and n.nspname in ('cc_iam','cc_catalogo','cc_cms','cc_crm','cc_comun','cc_stage','cc_stage_auth')`)).rows
 for(const rol of ['anon','authenticated'])for(const t of tablas){const r=(await admin.query('select has_table_privilege($1,$2::oid,\'SELECT\') as leer,has_table_privilege($1,$2::oid,\'INSERT\') as insertar,has_table_privilege($1,$2::oid,\'UPDATE\') as editar,has_table_privilege($1,$2::oid,\'DELETE\') as borrar',[rol,t.oid])).rows[0];assert.deepEqual(Object.values(r),[false,false,false,false])}
 for(const t of tablas.filter(t=>t.relname==='auditoria')){const r=(await admin.query('select has_table_privilege($1,$2::oid,\'UPDATE\') as editar,has_table_privilege($1,$2::oid,\'DELETE\') as borrar',['cc_operativo_runtime',t.oid])).rows[0];assert.equal(r.editar,false);assert.equal(r.borrar,false)}
 resultado.comprobaciones.push('anon/authenticated sin CRUD directo en '+tablas.length+' tablas de aplicación/staging; auditoría sin UPDATE/DELETE runtime')
 const funcs=(await admin.query(`select p.oid,p.oid::regprocedure::text as firma from pg_proc p join pg_namespace n on n.oid=p.pronamespace where n.nspname='cc_h1' or (n.nspname='public' and p.proname like '%h1%')`)).rows
 for(const f of funcs)for(const rol of ['anon','authenticated'])assert.equal((await admin.query('select has_function_privilege($1,$2::oid,\'EXECUTE\') as ejecutar',[rol,f.oid])).rows[0].ejecutar,false)
 resultado.comprobaciones.push('Funciones H1 inspeccionadas sin ejecución pública efectiva: '+funcs.length)
 const bucket=(await admin.query("select public from storage.buckets where id='cc-archivos-privados'")).rows[0];assert.equal(bucket.public,false)
 await admin.query('rollback')
 app=await createApp();app.log.level='silent';await app.ready()
 const spec=app.swagger() as {paths?:Record<string,Record<string,unknown>>};let numero=0
 for(const [path,ops] of Object.entries(spec.paths??{}))if(path.startsWith('/api/portal/'))for(const method of Object.keys(ops))if(['get','post','put','patch','delete'].includes(method)){
  const res=await app.inject({method:method.toUpperCase() as 'GET',url:path.replace(/\{[^}]+\}/g,'1'),remoteAddress:`198.18.${Math.floor(numero/250)}.${numero%250+1}`,headers:{origin:env.PORTAL_ORIGIN,'x-portal-request':'1'}})
  assert.equal(res.statusCode,401,method+' '+path);numero++
 }
 assert.ok(numero>100);resultado.operaciones=numero;resultado.comprobaciones.push('API real compuesta, sin sesión: todas las operaciones inventariadas /api/portal rechazan antes del caso de uso')
 resultado.correcto=true
}catch{resultado.correcto=false;process.exitCode=1}
finally{await app?.close();for(const db of [admin,runtime,auth])await db.end().catch(()=>{});await privado(join(root,'backup/validacion-tecnica/seguridad-'+Date.now()+'.json'),resultado);console.log(JSON.stringify(resultado))}
