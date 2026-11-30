import { readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { resolve, dirname, join, relative, isAbsolute } from 'node:path'
import { parseEnv } from 'node:util'
import { spawn } from 'node:child_process'
import { createHash } from 'node:crypto'
import pg from 'pg'

export const root = resolve(import.meta.dirname, '../..')
export const proyecto = 'waeagbxknzkygvhpijcq'
export const esquemas = ['public','cc_stage','cc_stage_auth','cc_iam','cc_catalogo','cc_cms','cc_crm','cc_comun','cc_h1','auth','storage']
export const identificador = s => '"' + s.replaceAll('"', '""') + '"'
export const literal = s => "'" + s.replaceAll("'", "''") + "'"
export const sha = b => createHash('sha256').update(b).digest('hex')
export async function privado(path, data) { await writeFile(path, typeof data === 'string' || Buffer.isBuffer(data) ? data : JSON.stringify(data, null, 2) + '\n', { mode: 0o600, flag: 'wx' }) }
export function dentroDe(base, path) {
 const rel = relative(resolve(base), resolve(path))
 if (!rel || rel.startsWith('..') || isAbsolute(rel)) throw Error('El destino debe estar dentro de la carpeta privada autorizada')
 return resolve(path)
}
export function validarOrigen(valor) {
 let u; try { u = new URL(valor) } catch { throw Error('Configura SUPABASE_BACKUP_DATABASE_URL privada') }
 const directo = u.hostname === `db.${proyecto}.supabase.co` && (!u.port || u.port === '5432')
 const session = u.hostname.endsWith('.pooler.supabase.com') && u.port === '5432' && decodeURIComponent(u.username).endsWith('.' + proyecto)
 if (!['postgres:','postgresql:'].includes(u.protocol) || (!directo && !session) || u.pathname !== '/postgres' || !u.username || !u.password || u.searchParams.get('sslmode') !== 'verify-full') throw Error('Respaldo requiere el proyecto nuevo, conexión directa/Session5432 y TLS verify-full')
 for (const k of u.searchParams.keys()) if (!['sslmode','sslrootcert','connect_timeout','schema'].includes(k)) throw Error('Opción de conexión no admitida para respaldo')
 return u
}
export async function configuracion() {
 const base = parseEnv(await readFile(join(root,'.env'),'utf8'))
 const backup = parseEnv(await readFile(join(root,'.env.backup.local'),'utf8'))
 const operativo = parseEnv(await readFile(join(root,'.env.operativo.local'),'utf8'))
 const u = validarOrigen(backup.SUPABASE_BACKUP_DATABASE_URL || process.env.SUPABASE_BACKUP_DATABASE_URL)
 const caPath = u.searchParams.get('sslrootcert') || backup.PGSSLROOTCERT || base.PGSSLROOTCERT
 if (!caPath) throw Error('Configura CA privada para el respaldo')
 const ca = await readFile(resolve(root,caPath),'utf8'), sinOpciones = new URL(u)
 sinOpciones.search = ''
 if (operativo.SUPABASE_URL !== `https://${proyecto}.supabase.co` || !operativo.SUPABASE_SECRET_KEY) throw Error('Falta configuración privada autorizada de Storage del proyecto nuevo')
 const dump = base.PG_DUMP_PATH || process.env.PG_DUMP_PATH
 if (!dump || !existsSync(dump)) throw Error('Configura PG_DUMP_PATH local instalado, sin actualizar dependencias')
 const bin = dirname(dump), herramienta = n => join(bin,n + (process.platform === 'win32' ? '.exe' : ''))
 const env = { ...process.env, PGHOST:u.hostname, PGPORT:u.port || '5432', PGUSER:decodeURIComponent(u.username), PGPASSWORD:decodeURIComponent(u.password), PGDATABASE:'postgres', PGSSLMODE:'verify-full', PGSSLROOTCERT:resolve(root,caPath), PGCONNECT_TIMEOUT:'15', PGAPPNAME:'cc-respaldo-lectura', PGTZ:'UTC' }
 for (const k of ['PGSERVICE','PGSERVICEFILE','PGHOSTADDR','PGOPTIONS','PGSSLCERT','PGSSLKEY']) delete env[k]
 return { u, operativo, herramienta, env, cliente:()=>new pg.Client({connectionString:sinOpciones.href, ssl:{ca,rejectUnauthorized:true},connectionTimeoutMillis:15000,application_name:'cc-validacion-lectura'}) }
}
export async function ejecutar(command,args,env,log,independiente=false) {
 return new Promise((yes,no)=>{
  const child=spawn(command,args,{env,shell:false,windowsHide:true,stdio:independiente?'ignore':['ignore','pipe','pipe']})
  let out='',err='';child.stdout?.on('data',b=>{out+=b});child.stderr?.on('data',b=>{err+=b})
  child.once('error',()=>no(Error('No se pudo iniciar herramienta PostgreSQL')))
  child.once('close',async code=>{try{if(log)await writeFile(log,err,{mode:0o600});if(code!==0)no(Error('Falló herramienta PostgreSQL; diagnóstico conservado únicamente en carpeta privada'));else yes(out)}catch{no(Error('No se pudo conservar evidencia privada'))}})
 })
}
export async function huellasTablas(db) {
 const tablas=(await db.query(`select table_schema,table_name from information_schema.tables where table_schema=any($1) and table_type='BASE TABLE' order by 1,2`,[esquemas])).rows
 const resultados=[]
 for(const t of tablas){const nombre=identificador(t.table_schema)+'.'+identificador(t.table_name)
  const r=await db.query(`select count(*)::text as filas, md5(coalesce(string_agg(md5(row_to_json(x)::text),'' order by md5(row_to_json(x)::text)),'')) as huella from ${nombre} x`)
  resultados.push({...t,...r.rows[0]})
 }
 return resultados
}
export async function objetos(db) { return (await db.query('select id,bucket_id,name,updated_at,metadata from storage.objects order by bucket_id,name')).rows }
