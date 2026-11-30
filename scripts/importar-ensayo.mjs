/** Reproduce el ensayo SOLO en el proyecto nuevo vacío. No usar en producción. */
import pg from 'pg';
import { readFile } from 'node:fs/promises';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseEnv } from 'node:util';
const project = 'waeagbxknzkygvhpijcq';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
let client;
try {
  if (process.argv.length !== 4 || process.argv[2] !== '--aplicar') throw new Error('Uso: node scripts/importar-ensayo.mjs --aplicar backup/ensayo-privado');
  let local = {};
  try { local = parseEnv(await readFile(join(root, '.env'), 'utf8')); } catch (e) { if (e.code !== 'ENOENT') throw new Error('No se pudo leer .env.'); }
  const raw = process.env.MIGRATION_DATABASE_URL || local.MIGRATION_DATABASE_URL;
  if (!raw) throw new Error('Falta MIGRATION_DATABASE_URL; la conexión de ejecución DATABASE_URL no se utiliza.');
  let url;
  try { url = new URL(raw); } catch { throw new Error('URL de migración inválida.'); }
  const direct = url.hostname === `db.${project}.supabase.co` && (url.port === '' || url.port === '5432');
  const session = url.hostname.endsWith('.pooler.supabase.com') && url.port === '5432' && decodeURIComponent(url.username).endsWith(`.${project}`);
  if (!direct && !session) throw new Error('La conexión no apunta al proyecto autorizado mediante conexión directa/pooler de sesión.');
  if (url.searchParams.get('sslmode') !== 'verify-full') throw new Error('Usa sslmode=verify-full y el certificado de CA adecuado. No desactives la verificación TLS.');
  const directory = resolve(root, process.argv[3]);
  const baseline = await readFile(join(directory, 'baseline.sql'), 'utf8');
  const batches = JSON.parse(await readFile(join(directory, 'batches.json'), 'utf8'));
  const sequences = await readFile(join(directory, 'secuencias.sql'), 'utf8');
  const expected = JSON.parse(await readFile(join(directory, 'conteos.json'), 'utf8'));
  if (expected.length !== 40 || expected.reduce((n,t)=>n+t.count,0) !== 4729) throw new Error('Inventario distinto al aprobado.');
  if (expected.some(t=>!/^cc_stage(?:_auth)?\.[a-z_]+$/.test(t.table))) throw new Error('Nombre de tabla fuera del ensayo.');
  client = new pg.Client({ connectionString: raw, connectionTimeoutMillis: 15000 });
  await client.connect();
  await client.query('BEGIN');
  await client.query("SET LOCAL TIME ZONE 'UTC'");
  const existing = await client.query("SELECT nspname FROM pg_namespace WHERE nspname IN ('cc_stage','cc_stage_auth')");
  if (existing.rowCount) throw new Error('El ensayo ya existe. No se modifica ni se duplica. Verifica el resultado desde Supabase.');
  await client.query(baseline);
  for (const batch of batches) await client.query(batch.sql);
  await client.query(sequences);
  for (const t of expected) {
    const result = await client.query(`SELECT count(*)::int AS n FROM ${t.table}`);
    if (result.rows[0].n !== t.count) throw new Error('Conteo de ensayo incorrecto; se revertirá la transacción.');
  }
  await client.query('COMMIT');
  console.log('Ensayo confirmado: 40 tablas, 4729 filas. La aplicación y Supabase Auth no se han migrado.');
} catch (e) {
  if (client) await client.query('ROLLBACK').catch(()=>{});
  // Errores PostgreSQL pueden incluir filas y datos privados; solo mostrar código.
  console.error(e.code ? `Falló el ensayo (código ${e.code}). No mostrar detalles de filas en registros públicos.` : e.message);
  process.exitCode = 1;
} finally { if (client) await client.end().catch(()=>{}); }
