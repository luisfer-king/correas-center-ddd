// Rotación explícita de secretos publicados; nuevos valores solo en archivos ignorados.
import {readFileSync,writeFileSync,existsSync} from 'node:fs'
import {parseEnv} from 'node:util'
import {randomBytes,pbkdf2Sync,createHmac,createHash} from 'node:crypto'
import {Client,Pool} from 'pg'
import {createClient} from '@supabase/supabase-js'
import {verify} from 'argon2'
import {configurarAuth,entornoAuth} from '../src/backend/contexts/identity-access-management/infrastructure/configuracion-auth.js'
import {crearClienteIam} from '../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
import {SupabaseIdentidades} from '../src/backend/contexts/identity-access-management/infrastructure/supabase-identidades.js'
import {componerIam} from '../src/backend/contexts/identity-access-management/infrastructure/componer-iam.js'
import {normalizarHashArgon2} from '../src/backend/contexts/identity-access-management/infrastructure/normalizar-hash-argon2.js'
if(!['--plan','--aplicar'].includes(process.argv[2]))throw new Error('Usa --plan para diagnóstico o --aplicar con autorización explícita')
if(existsSync('.env.rotacion.local'))throw new Error('La rotación ya tiene registro privado; no repetir automáticamente')
const original=readFileSync('.env','utf8'),e=parseEnv(original),u=new URL(e.DATABASE_URL)
if(!['localhost','127.0.0.1','[::1]'].includes(u.hostname)||decodeURIComponent(u.username)!=='postgres')throw new Error('Solo conexión local postgres verificada')
u.searchParams.delete('schema')
const config=configurarAuth({...entornoAuth(),IAM_AUTH_PROVIDER:'supabase'})!
const db=crearClienteIam(e.DATABASE_URL),provider=new SupabaseIdentidades(config,'http://localhost:4174')
const remote=new Pool({connectionString:config.databaseUrl,ssl:{ca:config.ca,rejectUnauthorized:true}})
const ctl=new Client({connectionString:u.toString()}),sdk=createClient(config.url,config.key,{auth:{persistSession:false,autoRefreshToken:false}})
let stage='validación',saved=false
try{
 await ctl.connect()
 const actor=await db.usuario.findUniqueOrThrow({where:{email:e.SEED_ADMIN_EMAIL},include:{relPerfil:true}})
 if(!actor.encryptedPassword||!await verify(actor.encryptedPassword,e.SEED_ADMIN_PASSWORD))throw new Error('Credencial inicial no coincide')
 const historical=await remote.query('SELECT id,encrypted_password FROM cc_stage_auth.users')
 const targets=[]
 for(const old of historical.rows){const current=await db.usuario.findUniqueOrThrow({where:{id:old.id},include:{relPerfil:true}})
  if(current.relPerfil?.estado==='activo'&&!current.relPerfil.eliminadoEn&&current.encryptedPassword&&
   (normalizarHashArgon2(current.encryptedPassword)===normalizarHashArgon2(old.encrypted_password)||current.id===actor.id))targets.push({id:current.id,email:current.email,perfil:current.relPerfil,password:randomBytes(24).toString('base64url')})
 }
 if(!targets.some(t=>t.id===actor.id))throw new Error('Administrador no está entre las cuentas afectadas')
 if(process.argv[2]==='--plan'){console.log(JSON.stringify({soloLectura:true,cuentasHistoricasAfectadas:targets.length,rolPostgreSQL:'postgres local',jwtIAM:true,passwordSeed:true,revocarSesionesDeCuentas:true,archivoPrivado:'.env.rotacion.local'}))}else{
 const jwt=randomBytes(32).toString('base64url'),pgPassword=randomBytes(36).toString('base64url')
 const artifact={fechaUTC:new Date().toISOString(),estado:'preparada',IAM_JWT_SECRET_B64:jwt,POSTGRES_PASSWORD:pgPassword,cuentas:targets.map(t=>({id:t.id,email:t.email,password:t.password}))}
 const save=()=>writeFileSync('.env.rotacion.local',"ROTACION_JSON='"+JSON.stringify(artifact).replaceAll("'",'\\u0027')+"'\n",{mode:0o600})
 writeFileSync('.env.rotacion.local',"ROTACION_JSON='"+JSON.stringify(artifact).replaceAll("'",'\\u0027')+"'\n",{flag:'wx',mode:0o600});saved=true
 stage='cuentas IAM'
 const casos=componerIam(db,'','','',provider)
 for(const t of targets){await casos.administrarUsuarios.editar(actor.id,t.id,{nombreCompleto:t.perfil.nombreCompleto,email:t.perfil.email!,telefono:t.perfil.telefono,password:t.password})
  const login=await provider.iniciar(t.email!,t.password)
  const out=await sdk.auth.admin.signOut(login.token,'global');if(out.error)throw new Error('Revocación incompleta')
  if(!await verify((await db.usuario.findUniqueOrThrow({where:{id:t.id}})).encryptedPassword!,t.password))throw new Error('Clave local no coincide')
 }
 artifact.estado='cuentas_rotadas';save()
 const replace=(text:string,key:string,value:string)=>{
  if(!new RegExp('^'+key+'=','m').test(text))throw new Error('Configuración esperada ausente')
  return text.replace(new RegExp('^'+key+'=.*$','m'),key+'='+JSON.stringify(value))
 }
 const seedNew=targets.find(t=>t.id===actor.id)!.password
 const iamText=replace(replace(original,'IAM_JWT_SECRET_B64',jwt),'SEED_ADMIN_PASSWORD',seedNew)
 writeFileSync('.env',iamText,{mode:0o600});artifact.estado='iam_rotado';save()
 stage='contraseña PostgreSQL local'
 let finalText=iamText
 for(const [key,value] of Object.entries(parseEnv(iamText))){if(!/^(DATABASE_URL|LOCAL_BACKUP_DATABASE_URL|BACKUP_DATABASE_URL)$/.test(key))continue
  const conn=new URL(value);if(['localhost','127.0.0.1','[::1]'].includes(conn.hostname)&&decodeURIComponent(conn.username)==='postgres'){conn.password=pgPassword;finalText=replace(finalText,key,conn.toString())}
 }
 const salt=randomBytes(16),salted=pbkdf2Sync(pgPassword,salt,4096,32,'sha256'),clientKey=createHmac('sha256',salted).update('Client Key').digest(),storedKey=createHash('sha256').update(clientKey).digest('base64'),serverKey=createHmac('sha256',salted).update('Server Key').digest('base64')
 const scram='SCRAM-SHA-256$4096:'+salt.toString('base64')+'$'+storedKey+':'+serverKey
 writeFileSync('.env',finalText,{mode:0o600})
 try{await ctl.query('ALTER ROLE postgres PASSWORD '+"'"+scram+"'")}catch{writeFileSync('.env',iamText,{mode:0o600});throw new Error('No se cambió contraseña PostgreSQL')}
 artifact.estado='rotacion_aplicada';save()
 const newURL=new URL(parseEnv(finalText).DATABASE_URL);newURL.searchParams.delete('schema')
 const fresh=new Client({connectionString:newURL.toString()});try{await fresh.connect();await fresh.query('SELECT 1')}finally{await fresh.end()}
 const oldConnection=new Client({connectionString:u.toString()});let rejected=false;try{await oldConnection.connect()}catch{rejected=true}finally{await oldConnection.end().catch(()=>{})}
 if(!rejected)throw new Error('El servidor no rechazó la contraseña anterior')
 for(const t of targets){const old=historical.rows.find(v=>v.id===t.id);const now=await db.usuario.findUniqueOrThrow({where:{id:t.id}});if(normalizarHashArgon2(now.encryptedPassword!)===normalizarHashArgon2(old.encrypted_password))throw new Error('Hash antiguo sigue vigente')}
 artifact.estado='verificada';save()
 console.log('REAL OK: '+targets.length+' cuentas históricas afectadas con contraseña nueva local/Auth y sesiones revocadas; secreto JWT y password seed renovados; PostgreSQL acepta nueva contraseña y rechaza la anterior. Valores solo en archivos privados.')
 }
}catch{console.error('Rotación no completada en '+stage+'. '+(saved?'Revisar estado en .env.rotacion.local sin revelar valores.':'No se creó archivo de recuperación.'));process.exitCode=1}
finally{await db.$disconnect();await provider.dispose();await remote.end();await ctl.end().catch(()=>{})}
