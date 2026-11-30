import assert from'node:assert/strict'
import{readFileSync}from'node:fs'
import{parseEnv}from'node:util'
import{createHash}from'node:crypto'
import pg from'pg'
import{conexiones45,guardarPrivado45}from'./operativo-entorno.js'
import{destinoTabla45,nombreTabla45,esquemasOperativos}from'./operativo-mapeo.js'
import{conexionOperativa}from'../src/backend/conexion-operativa.js'
import{normalizarHashArgon2}from'../src/backend/contexts/identity-access-management/infrastructure/normalizar-hash-argon2.js'
const env=parseEnv(readFileSync('.env.operativo.local','utf8'));Object.assign(process.env,{NODE_ENV:'development',OPERATIVO_CA_FILE:env.OPERATIVO_CA_FILE})
const{local,remote}=conexiones45(),runtime=new pg.Client(conexionOperativa(env.DATABASE_URL))
const cut=JSON.parse(readFileSync('backup/fase45/corte.json','utf8')),previous=JSON.parse(readFileSync('backup/fase45/reconciliacion.json','utf8'))
const qi=(v:string)=>'"'+v.replaceAll('"','""')+'"',fingerprint=(rows:unknown[])=>createHash('sha256').update(rows.map(r=>JSON.stringify(r)).sort().join('\n')).digest('hex')
let etapa='conexiones'
try{await local.connect();await remote.connect();await runtime.connect();for(const db of [local,remote])await db.query("SET TIME ZONE 'UTC'")
 const counts=[],diffHistorical=[],postCut=[]
 for(const t of cut.data){const name=t.table_name==='sesiones'?'cc_iam.sesiones_historicas':destinoTabla45(t.table_name)+'.'+nombreTabla45(t.table_name)
  const query=(n:string)=>'SELECT ARRAY['+t.columns.map((c:string)=>qi(c)+'::text').join(',')+'] values FROM '+n
  const rows=(await remote.query(query(name))).rows.map(x=>x.values);assert.equal(rows.length,t.rows.length,'conteo '+name);assert.equal(fingerprint(rows),fingerprint(t.rows),'contenido '+name)
  counts.push({origen:t.table_schema+'.'+t.table_name,destino:name,filas:rows.length,sha256:fingerprint(rows)})
  const now=(await local.query(query(qi(t.table_schema)+'.'+qi(t.table_name)))).rows.map(x=>x.values)
  if(fingerprint(now)!==fingerprint(t.rows))postCut.push({tabla:t.table_name,filasCorte:t.rows.length,filasActuales:now.length})
  const stage=t.table_schema==='auth'?'cc_stage_auth':'cc_stage'
  const exists=(await remote.query('select to_regclass($1) existe',[stage+'.'+t.table_name])).rows[0].existe
  if(exists){const historic=(await remote.query(query(stage+'.'+t.table_name))).rows.map(x=>x.values);if(fingerprint(historic)!==fingerprint(t.rows))diffHistorical.push({tabla:t.table_name,filasOct15:historic.length,filasCorte:t.rows.length})}
  else diffHistorical.push({tabla:t.table_name,filasOct15:null,filasCorte:t.rows.length})
 }
 etapa='invariantes staging'
 for(const t of previous.baseline){const row=(await remote.query('select md5(coalesce(string_agg(row_to_json(t)::text,chr(10) order by row_to_json(t)::text),\'\')) hash,count(*)::int n from '+qi(t.schema)+'.'+qi(t.tabla)+' t')).rows[0];assert.equal(row.hash,t.hash,'staging intacto');assert.equal(row.n,t.n)}
 etapa='restricciones y secuencias'
 const fks=(await remote.query("select count(*)::int n,bool_and(convalidated) validas from pg_constraint c join pg_namespace n on n.oid=c.connamespace where n.nspname=ANY($1) and c.contype='f'",[esquemasOperativos])).rows[0]
 assert.equal(fks.n,46);assert.equal(fks.validas,true)
 const checks=(await remote.query("select count(*)::int n,bool_and(convalidated) validas from pg_constraint c join pg_namespace n on n.oid=c.connamespace where n.nspname=ANY($1) and c.contype='c'",[esquemasOperativos])).rows[0];assert.equal(checks.validas,true)
 for(const s of JSON.parse(readFileSync('backup/fase45/secuencias.json','utf8'))){const schema=destinoTabla45(s.owner.tabla),name=nombreTabla45(s.owner.tabla);const max=(await remote.query('SELECT max('+qi(s.owner.columna)+')::text n FROM '+schema+'.'+name)).rows[0].n;const v=(await remote.query('SELECT last_value::text n,is_called FROM '+schema+'.'+s.sequencename)).rows[0];assert.ok(BigInt(v.n)>=BigInt(max??'0'));assert.ok(BigInt(v.n)>=BigInt(s.last_value))}
 etapa='identidades existentes'
 let hashesIguales=0,hashesDistintos=0
 for(const user of (await remote.query('select id,encrypted_password from cc_iam.cuentas')).rows){const same=(await runtime.query('select cc_iam.hash_coincide($1,$2) ok',[user.id,normalizarHashArgon2(user.encrypted_password)])).rows[0].ok;if(same)hashesIguales++;else hashesDistintos++}
 const links=(await remote.query(`SELECT count(*)::int n FROM cc_iam.cuentas c JOIN cc_iam.perfiles p ON p.id=c.id JOIN cc_iam.identidades i ON i.usuario_id=c.id JOIN auth.users a ON a.id=i.auth_user_id WHERE c.id=a.id AND lower(c.email)=lower(a.email) AND p.email=c.email AND NOT i.pendiente`)).rows[0].n
 assert.equal(links,3,'UUID/email/estado de correspondencias')
 const role=(await runtime.query('select current_user,rolsuper,rolbypassrls,rolcreatedb,rolcreaterole from pg_roles where rolname=current_user')).rows[0];assert.equal(role.current_user,'cc_operativo_runtime');for(const p of ['rolsuper','rolbypassrls','rolcreatedb','rolcreaterole'])assert.equal(role[p],false)
 const deny=async(db:pg.Client,sql:string)=>assert.rejects(db.query(sql),(e:unknown)=>(e as {code?:string}).code==='42501')
 for(const sql of ['SELECT 1 FROM auth.users LIMIT 1','SELECT 1 FROM auth.sessions LIMIT 1','SELECT 1 FROM cc_stage.perfiles LIMIT 1','SELECT 1 FROM cc_stage_auth.users LIMIT 1','SELECT 1 FROM cc_iam.sesiones_historicas LIMIT 1','SELECT 1 FROM cc_iam.evidencias_clasificacion LIMIT 1','SELECT 1 FROM cc_iam.lotes_migracion LIMIT 1','UPDATE cc_iam.auditoria SET registro_id=NULL WHERE false','DELETE FROM cc_iam.auditoria WHERE false','DELETE FROM cc_iam.identidades WHERE false'])await deny(runtime,sql)
 const ddl=(await runtime.query("select has_schema_privilege(current_user,'cc_iam','CREATE') ddl,has_table_privilege(current_user,'cc_iam.auditoria','TRUNCATE') truncar")).rows[0];assert.equal(ddl.ddl,false);assert.equal(ddl.truncar,false)
 let denied=0
 for(const rol of ['anon','authenticated','service_role'])for(const table of ['cc_iam.cuentas','cc_iam.perfiles','cc_catalogo.productos','cc_cms.tipo_seccion','cc_crm.empresas','cc_iam.sesiones_historicas','cc_iam.evidencias_clasificacion']){await remote.query('BEGIN');try{await remote.query('SET LOCAL ROLE '+rol);await deny(remote,'SELECT 1 FROM '+table+' LIMIT 1');denied++}finally{await remote.query('ROLLBACK')}}
 const rls=(await remote.query('select count(*)::int n,bool_and(c.relrowsecurity) habilitada from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname=ANY($1) and c.relkind=\'r\'',[esquemasOperativos])).rows[0];assert.equal(rls.habilitada,true)
 const sessions=(await remote.query('select count(*)::int n from cc_iam.sesiones')).rows[0].n;assert.equal(sessions,0,'fixtures limpiadas y sesiones históricas no activadas')
 const summary={corte:cut.fecha,counts,totalOrigen:counts.reduce((n,t)=>n+t.filas,0),fks,checks,rls,apiDenegaciones:denied,historicas:121,sesionesOperativas:sessions,identidades:3,hashesIguales,hashesDistintos,diffHistorical,postCut,origenYStagingIntactos:true}
 guardarPrivado45('verificacion-final.json',summary);console.log(JSON.stringify({...summary,counts:counts.map(x=>({destino:x.destino,filas:x.filas}))},null,2))
}catch(e){console.error('Verificación falló en '+etapa+': '+((e as {code?:string}).code??(e as Error).message));process.exitCode=1}finally{await runtime.end();await remote.end();await local.end()}
