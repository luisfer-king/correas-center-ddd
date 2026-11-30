/** Respaldo PostgreSQL. Requiere Node >=22.12 y herramientas PostgreSQL instaladas. */
import { spawn } from 'node:child_process';
import { createReadStream } from 'node:fs';
import { readFile, mkdir, writeFile, rename, rm, stat } from 'node:fs/promises';
import { createHash, randomUUID } from 'node:crypto';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { parseEnv } from 'node:util';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
let partial;
function run(command, args, env) {
  return new Promise((resolveRun, reject) => {
    const child = spawn(command, args, { env, shell: false, windowsHide: true, stdio: ['ignore', 'pipe', 'pipe'] });
    let output = '';
    // No mostrar stderr: puede contener datos de conexión o nombres privados.
    child.stdout.on('data', chunk => { if (output.length < 100000) output += chunk; });
    child.stderr.resume();
    child.once('error', () => reject(new Error('No se pudo iniciar la herramienta PostgreSQL. Revisa PG_DUMP_PATH/PG_RESTORE_PATH.')));
    child.once('close', code => code === 0 ? resolveRun(output) : reject(new Error('La herramienta PostgreSQL falló. Revisa conexión, permisos y versión; no se creó un respaldo válido.')));
  });
}
try {
  let fileEnv = {};
  try { fileEnv = parseEnv(await readFile(join(root, '.env'), 'utf8')); }
  catch (error) { if (error.code !== 'ENOENT') throw new Error('No se pudo leer el archivo .env.'); }
  let backupEnv = {};
  try { backupEnv = parseEnv(await readFile(join(root, '.env.backup.local'), 'utf8')); }
  catch (error) { if (error.code !== 'ENOENT') throw new Error('No se pudo leer .env.backup.local.'); }
  // El archivo privado solo configura respaldos; nunca sustituye DATABASE_URL.
  const backupKeys = new Set(['SUPABASE_BACKUP_DATABASE_URL', 'LOCAL_BACKUP_DATABASE_URL', 'BACKUP_DATABASE_URL', 'PGSSLROOTCERT']);
  const config = { ...fileEnv, ...Object.fromEntries(Object.entries(backupEnv).filter(([key]) => backupKeys.has(key))), ...process.env };
  const target = process.argv[2] || 'local';
  if (!['local', 'supabase'].includes(target) || process.argv.length > 3) throw new Error('Uso: node scripts/backup-db.mjs [local|supabase]');
  const connection = target === 'supabase' ? config.SUPABASE_BACKUP_DATABASE_URL : (config.LOCAL_BACKUP_DATABASE_URL || config.BACKUP_DATABASE_URL || config.DATABASE_URL);
  if (!connection) throw new Error(target === 'supabase' ? 'Define SUPABASE_BACKUP_DATABASE_URL con la conexión PostgreSQL del proyecto nuevo.' : 'Define LOCAL_BACKUP_DATABASE_URL o DATABASE_URL con tu conexión local.');
  let url;
  try { url = new URL(connection); } catch { throw new Error('La URL de PostgreSQL no es válida.'); }
  if (!['postgres:', 'postgresql:'].includes(url.protocol)) throw new Error('Se requiere una URL PostgreSQL.');
  if (!url.hostname || !url.pathname.slice(1) || !url.username) throw new Error('La conexión requiere host, base de datos y usuario.');
  if (target === 'local' && !['localhost', '127.0.0.1', '[::1]', '::1'].includes(url.hostname)) {
    throw new Error('El respaldo local requiere una conexión a localhost, 127.0.0.1 o ::1. Revisa LOCAL_BACKUP_DATABASE_URL/DATABASE_URL.');
  }
  if (target === 'supabase') {
    const ref = 'waeagbxknzkygvhpijcq';
    const direct = url.hostname === `db.${ref}.supabase.co` && (!url.port || url.port === '5432');
    const session = url.hostname.endsWith('.pooler.supabase.com') && url.port === '5432' && decodeURIComponent(url.username).endsWith(`.${ref}`);
    if (!direct && !session) throw new Error('Usa la conexión directa o pooler Session (puerto 5432) del proyecto Correas Center nuevo.');
    if (url.searchParams.get('sslmode') !== 'verify-full') throw new Error('La conexión Supabase requiere sslmode=verify-full y su certificado CA válido.');
  }
  // Prisma usa schema; pg_dump respalda todos los esquemas accesibles, no solo search_path.
  const supported = new Set(['schema', 'sslmode', 'sslrootcert', 'sslcert', 'sslkey', 'connect_timeout']);
  for (const key of url.searchParams.keys()) if (!supported.has(key)) throw new Error('La URL contiene una opción no admitida para backup. Usa una URL PostgreSQL directa en BACKUP_DATABASE_URL.');
  const env = { ...process.env, PGHOST: url.hostname.replace(/^\[|\]$/g, ''), PGPORT: url.port || '5432',
    PGUSER: decodeURIComponent(url.username), PGPASSWORD: decodeURIComponent(url.password),
    PGDATABASE: decodeURIComponent(url.pathname.slice(1)), PGCONNECT_TIMEOUT: '15', PGAPPNAME: 'correas-center-backup' };
  if (target === 'supabase' && config.PGSSLROOTCERT) env.PGSSLROOTCERT = config.PGSSLROOTCERT;
  for (const [key, variable] of Object.entries({sslmode:'PGSSLMODE',sslrootcert:'PGSSLROOTCERT',sslcert:'PGSSLCERT',sslkey:'PGSSLKEY',connect_timeout:'PGCONNECT_TIMEOUT'})) {
    if (url.searchParams.has(key)) env[variable] = url.searchParams.get(key);
  }
  const dump = config.PG_DUMP_PATH || 'pg_dump';
  const restore = config.PG_RESTORE_PATH || (config.PG_DUMP_PATH ? join(dirname(dump), process.platform === 'win32' ? 'pg_restore.exe' : 'pg_restore') : 'pg_restore');
  const version = (await run(dump, ['--version'], env)).trim();
  // Ubicación fija dentro del proyecto, incluso si existe un BACKUP_DIR heredado.
  const folder = join(root, 'backup', target);
  await mkdir(folder, { recursive: true, mode: 0o700 });
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  const filename = `correas-center-${target}-${stamp}-${randomUUID().slice(0,8)}.dump`;
  const final = join(folder, filename);
  partial = final + '.partial';
  await writeFile(partial, '', { flag: 'wx', mode: 0o600 });
  const schemas = target === 'supabase' ? ['public', 'cc_stage', 'cc_stage_auth', 'cc_iam', 'cc_catalogo', 'cc_cms', 'cc_crm', 'cc_comun', 'auth', 'storage'] : [];
  await run(dump, ['--no-password', '--format=custom', '--no-owner', '--no-acl', ...schemas.flatMap(schema => ['--schema', schema]), '--file', partial], env);
  const info = await stat(partial);
  if (!info.size) throw new Error('pg_dump produjo un archivo vacío.');
  await run(restore, ['--list', partial], env);
  // Leer también los bloques de datos comprimidos sin conectarse a ninguna BD.
  await run(restore, ['--no-owner', '--no-acl', '--file', process.platform === 'win32' ? 'NUL' : '/dev/null', partial], env);
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(partial)) hash.update(chunk);
  const sha256 = hash.digest('hex');
  await rename(partial, final); partial = undefined;
  await writeFile(final + '.sha256', `${sha256}  ${filename}\n`, { flag: 'wx', mode: 0o600 });
  await writeFile(final + '.json', JSON.stringify({ archivo: filename, fechaUTC: new Date().toISOString(), bytes: info.size,
    sha256, origen: target, esquemas: schemas.length ? schemas : 'todos los esquemas accesibles', herramienta: version, formato: 'custom', comprobacion: 'pg_restore --list y lectura completa a dispositivo nulo; sin restaurar una BD',
    alcance: 'Respaldo lógico de esquemas y datos seleccionados; no incluye roles globales ni archivos binarios de Storage.' }, null, 2) + '\n', { flag: 'wx', mode: 0o600 });
  console.log(`Respaldo creado: ${final}\nIntegridad SHA-256 registrada. La restauración completa debe ensayarse en una BD separada.`);
} catch (error) {
  if (partial) await rm(partial, { force: true }).catch(() => {});
  // Nunca volcar objetos de error de conexión ni su stack.
  console.error(error instanceof URIError ? 'Hay caracteres mal codificados en la URL.' : error.message);
  process.exitCode = 1;
}
