import{existsSync,writeFileSync}from'node:fs'
import{randomBytes}from'node:crypto'
import{conexiones45}from'./operativo-entorno.js'
const{remote,auth,env}=conexiones45()
try{if(existsSync('.env.operativo.local'))throw Error('Configuración operativa existente; no reprovisionar')
 await remote.connect();const role=(await remote.query("select rolsuper,rolbypassrls,rolcreatedb,rolcreaterole from pg_roles where rolname='cc_operativo_runtime'")).rows[0]
 if(!role||Object.values(role).some(x=>x!==false))throw Error('Rol operativo no limitado')
 const password=randomBytes(36).toString('base64url'),u=new URL(auth.SUPABASE_AUTH_DATABASE_URL!)
 u.username=u.hostname.endsWith('.pooler.supabase.com')?'cc_operativo_runtime.waeagbxknzkygvhpijcq':'cc_operativo_runtime';u.password=password
 const config={DATABASE_URL:u.toString(),OPERATIVO_CA_FILE:auth.SUPABASE_AUTH_CA_FILE!,IAM_DATABASE_TARGET:'operativo',IAM_AUTH_PROVIDER:'supabase',API_PORT:'3003',PORTAL_ORIGIN:'http://localhost:4175',SUPABASE_URL:auth.SUPABASE_URL!,SUPABASE_SECRET_KEY:auth.SUPABASE_SECRET_KEY!,SUPABASE_AUTH_DATABASE_URL:auth.SUPABASE_AUTH_DATABASE_URL!,SUPABASE_AUTH_CA_FILE:auth.SUPABASE_AUTH_CA_FILE!,PUBLIC_EMPRESA_ID:env.PUBLIC_EMPRESA_ID!}
 const content=Object.entries(config).map(([k,v])=>{if(!v||/['\r\n]/.test(v))throw Error('Configuración incompleta');return k+"='"+v+"'"}).join('\n')+'\n'
 writeFileSync('.env.operativo.local',content,{flag:'wx',mode:0o600})
 const ddl=(await remote.query("select format('ALTER ROLE cc_operativo_runtime LOGIN PASSWORD %L',$1::text) ddl",[password])).rows[0].ddl
 await remote.query(ddl)
 console.log('Credencial runtime y entorno operativo privados preparados. DATABASE_URL local sin cambios.')
}catch{console.error('Provisión operativa no completada; conservar registro y revisar sin reprovisionar ciegamente.');process.exitCode=1}finally{await remote.end()}
