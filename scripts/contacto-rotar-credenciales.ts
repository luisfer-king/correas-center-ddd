import{readFileSync,writeFileSync,existsSync,renameSync}from'node:fs'
import{parseEnv}from'node:util'
import{randomBytes}from'node:crypto'
import pg from'pg'
import{conexiones45}from'./operativo-entorno.js'
const base='backup/fase6/',pendiente=base+'rotacion-pendiente.env'
if(existsSync(pendiente))throw Error('Hay una rotación preparada; revisar y recuperar sin generar nuevas credenciales')
const anterior=parseEnv(readFileSync(base+'edge-secrets.env','utf8')),node=parseEnv(readFileSync('.env.contactos.local','utf8'))
if(node.CONTACT_MAIL_DISPATCH_ENABLED!=='0'||anterior.CONTACT_MAIL_MODE!=='prueba')throw Error('Rotación requiere despacho apagado y modo prueba')
let urlAnterior:URL
try{urlAnterior=new URL(anterior.CONTACT_DATABASE_URL)}catch{throw Error('URL privada inválida; revisar localmente sin imprimirla')}
if(!['cc_contact_mail','cc_contact_mail.waeagbxknzkygvhpijcq'].includes(decodeURIComponent(urlAnterior.username)))throw Error('Cuenta no autorizada')
const {remote:admin}=conexiones45()
const perfil=async()=>({rol:(await admin.query("select rolname,rolcanlogin,rolsuper,rolcreatedb,rolcreaterole,rolinherit,rolreplication,rolbypassrls from pg_roles where rolname='cc_contact_mail'")).rows,grants:(await admin.query("select table_schema,table_name,privilege_type from information_schema.role_table_grants where grantee='cc_contact_mail' order by 1,2,3")).rows,columnas:(await admin.query("select table_schema,table_name,column_name,privilege_type from information_schema.role_column_grants where grantee='cc_contact_mail' order by 1,2,3,4")).rows,membresias:(await admin.query("select a.rolname rol from pg_auth_members m join pg_roles a on a.oid=m.roleid join pg_roles b on b.oid=m.member where b.rolname='cc_contact_mail' order by 1")).rows})
function guardar(path:string,texto:string){const temporal=path+'.rotacion.tmp';writeFileSync(temporal,texto,{flag:'wx',mode:0o600});renameSync(temporal,path)}
function dotenv(e:Record<string,string>){return Object.entries(e).map(([k,v])=>k+'='+JSON.stringify(v)).join('\n')+'\n'}
const conectar=(url:string)=>{const u=new URL(url);for(const k of [...u.searchParams.keys()])if(k.startsWith('ssl'))u.searchParams.delete(k);return new pg.Client({connectionString:u.toString(),ssl:{ca:anterior.CONTACT_DATABASE_CA.replaceAll(String.fromCharCode(92,110),String.fromCharCode(10)),rejectUnauthorized:true},connectionTimeoutMillis:10000})}
let etapa='preparación'
try{
 await admin.connect();const antes=await perfil(),rol=antes.rol[0]
 if(!rol||!rol.rolcanlogin||rol.rolsuper||rol.rolcreatedb||rol.rolcreaterole||rol.rolreplication||rol.rolbypassrls||antes.membresias.length)throw Error('Perfil del rol inesperado')
 const abiertas=(await admin.query("select count(*)::int n from pg_stat_activity where usename='cc_contact_mail'")).rows[0].n
 if(abiertas!==0)throw Error('Existen conexiones del rol; esperar su cierre natural sin terminarlas')
 const password=randomBytes(40).toString('base64url'),key=randomBytes(48).toString('base64url'),url=new URL(urlAnterior)
 url.password=password;const nuevos={...anterior,CONTACT_EDGE_DISPATCH_KEY:key,CONTACT_DATABASE_URL:url.toString(),CONTACT_MAIL_MODE:'prueba'}
 writeFileSync(pendiente,dotenv(nuevos),{flag:'wx',mode:0o600})
 etapa='cambio SQL';await admin.query('BEGIN')
 try{await admin.query("ALTER ROLE cc_contact_mail PASSWORD '"+password+"'");await admin.query('COMMIT')}catch{await admin.query('ROLLBACK');throw Error('Cambio de contraseña no confirmado')}
 etapa='actualización de consumidores';guardar(base+'edge-secrets.env',dotenv(nuevos))
 guardar('.env.contactos.local',dotenv({...node,CONTACT_MAIL_DISPATCH_ENABLED:'0',CONTACT_EDGE_DISPATCH_KEY:key}))
 guardar(base+'secrets-panel/CONTACT_EDGE_DISPATCH_KEY.txt',key)
 guardar(base+'secrets-panel/CONTACT_DATABASE_URL.txt',url.toString())
 const despues=await perfil();if(JSON.stringify(antes)!==JSON.stringify(despues))throw Error('Diferencia de perfil: revisar sin cambiar permisos')
 etapa='conexión TLS nueva';const nueva=conectar(url.toString());let nuevaFunciona=false
 try{await nueva.connect();nuevaFunciona=(await nueva.query('select current_user rol')).rows[0].rol==='cc_contact_mail'}finally{await nueva.end()}
 etapa='rechazo de contraseña anterior';const vieja=conectar(urlAnterior.toString());let antiguaRechazada=false
 try{await vieja.connect()}catch(e){antiguaRechazada=(e as {code?:string}).code==='28P01'}finally{await vieja.end()}
 const resultado={fecha:new Date().toISOString(),cuenta:'cc_contact_mail',mismosPermisos:true,nuevaConexionTLS:nuevaFunciona,antiguaRechazada,despachoHabilitado:false,actualizacionEdge:'pendiente de confirmación del propietario'}
 writeFileSync(base+'resultado-rotacion.json',JSON.stringify(resultado,null,2),{flag:'wx',mode:0o600})
 console.log(JSON.stringify(resultado))
 if(!nuevaFunciona||!antiguaRechazada)process.exitCode=1
}catch(e){console.error(JSON.stringify({etapa,codigo:(e as {code?:string}).code??'sin_codigo',resultado:'Rotación no plenamente verificada; conservar rotacion-pendiente.env para recuperación y no repetir a ciegas. Sin secretos en salida.'}));process.exitCode=1}finally{await admin.end()}
