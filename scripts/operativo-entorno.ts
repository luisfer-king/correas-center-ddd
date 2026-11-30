import {readFileSync,mkdirSync,writeFileSync} from 'node:fs'
import {parseEnv} from 'node:util'
import pg from 'pg'
import {configurarAuth} from '../src/backend/contexts/identity-access-management/infrastructure/configuracion-auth.js'
import {entornoMigracion} from './entorno-migracion.js'
export function conexiones45(){
 try {
 const env=parseEnv(readFileSync('.env','utf8')),auth=parseEnv(readFileSync('.env.auth.local','utf8')),admin=entornoMigracion()
 const local=admin.MIGRATION_DATABASE_URL
 if(!local||!['localhost','127.0.0.1','[::1]'].includes(new URL(local).hostname)||new URL(local).pathname!=='/correas_center')throw new Error('Origen local inválido')
 const cfg=configurarAuth({...auth,IAM_AUTH_PROVIDER:'supabase',SUPABASE_AUTH_DATABASE_URL:admin.SUPABASE_AUTH_ADMIN_DATABASE_URL})!
 return {local:new pg.Client({connectionString:local}),remote:new pg.Client({connectionString:cfg.databaseUrl,ssl:{ca:cfg.ca,rejectUnauthorized:true},connectionTimeoutMillis:15000}),cfg,env,auth}
 } catch { throw new Error('No se pudo configurar el ensayo; revisa los archivos privados sin compartir sus valores') }
}
export const carpeta45='backup/fase45'
export function guardarPrivado45(nombre:string,data:unknown){mkdirSync(carpeta45,{recursive:true,mode:0o700});writeFileSync(carpeta45+'/'+nombre,JSON.stringify(data,null,2)+'\n',{mode:0o600})}
