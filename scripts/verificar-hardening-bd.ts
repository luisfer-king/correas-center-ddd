import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
import { randomUUID } from 'node:crypto'
import pg from 'pg'
import { configurarAuth } from '../src/backend/contexts/identity-access-management/infrastructure/configuracion-auth.js'
import { entornoMigracion } from './entorno-migracion.js'

const env = parseEnv(readFileSync('.env','utf8')), auth = parseEnv(readFileSync('.env.auth.local','utf8'))
const cfg = configurarAuth({ ...auth, IAM_AUTH_PROVIDER: 'supabase' })!
const adminCfg = configurarAuth({ ...auth, IAM_AUTH_PROVIDER: 'supabase', SUPABASE_AUTH_DATABASE_URL: entornoMigracion().SUPABASE_AUTH_ADMIN_DATABASE_URL })!
if (!['localhost','127.0.0.1'].includes(new URL(env.DATABASE_URL).hostname)) throw new Error('Requiere BD local')
const local = new pg.Client({ connectionString: env.DATABASE_URL })
const remoto = new pg.Client({ connectionString: cfg.databaseUrl, ssl: { ca: cfg.ca, rejectUnauthorized: true } })
const admin = new pg.Client({ connectionString: adminCfg.databaseUrl, ssl: { ca: adminCfg.ca, rejectUnauthorized: true } })
async function denegada(db: pg.Client, sql: string) {
  await assert.rejects(db.query(sql), (e: unknown) => (e as {code?: string}).code === '42501')
}
let etapa = 'conexiones'
try {
  await local.connect(); await remoto.connect(); await admin.connect()
  for (const [db, rol] of [[local,'cc_backend_runtime'],[remoto,'cc_auth_backend']] as const) {
    const r = (await db.query('select current_user,rolsuper,rolbypassrls,rolcreatedb,rolcreaterole from pg_roles where rolname=current_user')).rows[0]
    assert.equal(r.current_user, rol)
    for (const key of ['rolsuper','rolbypassrls','rolcreatedb','rolcreaterole']) assert.equal(r[key],false)
  }
  etapa = 'privilegios locales'
  await denegada(local,'SELECT 1 FROM public._prisma_migrations LIMIT 1')
  assert.equal((await local.query("select has_table_privilege(current_user,'public.auditoria','UPDATE') as modificar,has_table_privilege(current_user,'public.auditoria','DELETE') as borrar,has_schema_privilege(current_user,'public','CREATE') as ddl")).rows[0].modificar,false)
  const derechos = (await local.query("select has_table_privilege(current_user,'public.auditoria','DELETE') as borrar,has_schema_privilege(current_user,'public','CREATE') as ddl")).rows[0]
  assert.equal(derechos.borrar,false); assert.equal(derechos.ddl,false)
  console.log('REAL OK: runtime local sin superusuario/DDL/historial Prisma ni modificación/borrado de auditoría')
  etapa = 'privilegios remotos'
  await denegada(remoto,'SELECT 1 FROM auth.users LIMIT 1')
  await denegada(remoto,'SELECT 1 FROM auth.sessions LIMIT 1')
  await denegada(remoto,'SELECT 1 FROM cc_stage.perfiles LIMIT 1')
  await denegada(remoto,'SELECT 1 FROM cc_stage_auth.users LIMIT 1')
  await denegada(remoto,'DELETE FROM cc_iam.identidades WHERE false')
  const id = randomUUID()
  const comprobacion = (await remoto.query('SELECT cc_iam.sesion_vigente($1,$1) as vigente,cc_iam.hash_coincide($1,$2) as igual',[id,'hash-inexistente'])).rows[0]
  assert.equal(comprobacion.vigente,false); assert.equal(comprobacion.igual,false)
  await remoto.query('SELECT 1 FROM cc_iam.identidades LIMIT 1')
  console.log('REAL OK: runtime remoto solo correspondencia y comprobantes booleanos; Auth crudo/staging/borrado denegados')
  etapa = 'roles API'
  let pruebas = 0
  for (const rol of ['anon','authenticated','service_role']) {
    for (const sql of ['SELECT 1 FROM cc_stage.perfiles LIMIT 1','SELECT 1 FROM cc_stage_auth.users LIMIT 1','SELECT 1 FROM cc_iam.identidades LIMIT 1',`SELECT cc_iam.sesion_vigente('${id}','${id}')`]) {
      await admin.query('BEGIN')
      try {
        // El SET ROLE debe tener éxito; su rechazo no se cuenta como denegación del recurso.
        await admin.query(`SET LOCAL ROLE ${rol}`)
        await denegada(admin,sql); pruebas++
      } finally { await admin.query('ROLLBACK') }
    }
  }
  console.log(`REAL OK: ${pruebas} consultas directas como roles API denegadas; no se leyeron filas privadas`)
} catch {
  console.error('Falló verificación de privilegios en '+etapa); process.exitCode=1
} finally { await local.end().catch(()=>{}); await remoto.end().catch(()=>{}); await admin.end().catch(()=>{}) }
