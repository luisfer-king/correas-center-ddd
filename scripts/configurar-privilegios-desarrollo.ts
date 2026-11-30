// Provisiona SOLO credenciales de roles propios de esta entrega; nunca las imprime.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'node:fs'
import { parseEnv } from 'node:util'
import { randomBytes, randomUUID } from 'node:crypto'
import { join } from 'node:path'
import pg from 'pg'
import { configurarAuth } from '../src/backend/contexts/identity-access-management/infrastructure/configuracion-auth.js'
import { entornoMigracion } from './entorno-migracion.js'

function guardar(path: string, key: string, value: string) {
  let text = existsSync(path) ? readFileSync(path, 'utf8') : ''
  if (key.endsWith('_JSON') && /['\r\n]/.test(value)) throw new Error('Formato de registro privado no admitido')
  // parseEnv conserva el JSON literal entre comillas simples, sin escapes de comillas dobles.
  const line = `${key}=${key.endsWith('_JSON') ? "'" + value + "'" : JSON.stringify(value)}`
  const re = new RegExp(`^${key}=.*$`, 'm')
  text = re.test(text) ? text.replace(re, () => line) : text.trimEnd() + '\n' + line + '\n'
  writeFileSync(path, text, { mode: 0o600 })
}

const localEnv = parseEnv(readFileSync('.env', 'utf8'))
const authEnv = parseEnv(readFileSync('.env.auth.local', 'utf8'))
const migracion = entornoMigracion()
const localAdmin = migracion.MIGRATION_DATABASE_URL ?? localEnv.MIGRATION_DATABASE_URL ?? localEnv.DATABASE_URL
const remoteAdmin = migracion.SUPABASE_AUTH_ADMIN_DATABASE_URL ?? authEnv.SUPABASE_AUTH_ADMIN_DATABASE_URL ?? authEnv.SUPABASE_AUTH_DATABASE_URL
const localUrl = new URL(localAdmin)
if (!['localhost','127.0.0.1','[::1]'].includes(localUrl.hostname) || localUrl.pathname !== '/correas_center') throw new Error('Requiere exclusivamente BD local Correas Center')
const cfg = configurarAuth({ ...authEnv, IAM_AUTH_PROVIDER: 'supabase', SUPABASE_AUTH_DATABASE_URL: remoteAdmin })!
const local = new pg.Client({ connectionString: localAdmin })
const remote = new pg.Client({ connectionString: cfg.databaseUrl, ssl: { ca: cfg.ca, rejectUnauthorized: true }, connectionTimeoutMillis: 15000 })
let etapa = 'conexión'
try {
  await local.connect(); await remote.connect()
  const estado = await local.query('select current_user,rolsuper,rolbypassrls from pg_roles where rolname=current_user')
  console.log(JSON.stringify({ localAdmin: estado.rows[0], remotoAutorizado: true, modo: process.argv.includes('--aplicar') ? 'aplicar' : 'plan' }))
  if (process.argv.includes('--aplicar')) {
    if (existsSync('.env.privilegios.local')) throw new Error('Registro previo existente')
    etapa = 'resguardo privado'
    const backup = join('backup', 'configuracion', randomUUID())
    mkdirSync(backup, { recursive: true, mode: 0o700 })
    for (const f of ['.env','.env.auth.local','.env.backup.local','.env.migracion.local']) if (existsSync(f)) writeFileSync(join(backup, f), readFileSync(f), { flag: 'wx', mode: 0o600 })
    const passwordLocal = randomBytes(36).toString('base64url'), passwordRemote = randomBytes(36).toString('base64url')
    // Registro de recuperación previo a provisionar; permanece ignorado por Git.
    guardar('.env.privilegios.local', 'PRIVILEGIOS_JSON', JSON.stringify({ estado: 'preparando', backup, passwordLocal, passwordRemote }))
    etapa = 'permisos locales'
    await local.query('BEGIN')
    await local.query(readFileSync('scripts/sql/fase5-entrega4-local-privilegios.sql', 'utf8'))
    const localDdl = await local.query("select format('ALTER ROLE cc_backend_runtime LOGIN PASSWORD %L',$1::text) as ddl", [passwordLocal])
    await local.query(localDdl.rows[0].ddl)
    await local.query('COMMIT')
    etapa = 'credencial remota acotada'
    const rol = await remote.query("select rolname,rolsuper,rolbypassrls,rolcreatedb,rolcreaterole from pg_roles where rolname='cc_auth_backend'")
    if (rol.rowCount !== 1 || Object.values(rol.rows[0]).some(v => v === true)) throw new Error('Rol remoto no preparado')
    const remoteDdl = await remote.query("select format('ALTER ROLE cc_auth_backend LOGIN PASSWORD %L',$1::text) as ddl", [passwordRemote])
    await remote.query(remoteDdl.rows[0].ddl)
    const appUrl = new URL(localAdmin); appUrl.username = 'cc_backend_runtime'; appUrl.password = passwordLocal
    const authUrl = new URL(remoteAdmin)
    authUrl.username = authUrl.hostname.endsWith('.pooler.supabase.com') ? 'cc_auth_backend.waeagbxknzkygvhpijcq' : 'cc_auth_backend'
    authUrl.password = passwordRemote
    etapa = 'guardar configuración privada'
    guardar('.env.migracion.local', 'MIGRATION_DATABASE_URL', localAdmin)
    guardar('.env', 'DATABASE_URL', appUrl.toString())
    const backupEnv = existsSync('.env.backup.local') ? parseEnv(readFileSync('.env.backup.local', 'utf8')) : {}
    if (!backupEnv.LOCAL_BACKUP_DATABASE_URL) guardar('.env.backup.local', 'LOCAL_BACKUP_DATABASE_URL', localAdmin)
    guardar('.env.migracion.local', 'SUPABASE_AUTH_ADMIN_DATABASE_URL', remoteAdmin)
    guardar('.env.auth.local', 'SUPABASE_AUTH_DATABASE_URL', authUrl.toString())
    guardar('.env.privilegios.local', 'PRIVILEGIOS_JSON', JSON.stringify({ estado: 'aplicado', backup, passwordLocal, passwordRemote }))
    console.log('Roles de ejecución provisionados; conexiones local/Auth/migración/respaldo separadas. Valores solo en archivos privados.')
  }
} catch {
  await local.query('ROLLBACK').catch(() => {})
  console.error('No se completó la configuración de privilegios en etapa: ' + etapa + '. Revisar registro privado antes de repetir.')
  process.exitCode = 1
} finally { await local.end().catch(() => {}); await remote.end().catch(() => {}) }
