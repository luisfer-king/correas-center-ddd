// Actualiza solo los comandos del entregable; preserva dependencias y demás scripts.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname, resolve, join } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const path = join(root, 'package.json');
const original = await readFile(path, 'utf8');
const pkg = JSON.parse(original);
const commands = {
  'db:validate': 'prisma validate --config prisma7.config.ts',
  'db:migrate': 'prisma migrate dev --config prisma7.config.ts',
  'db:generate': 'prisma generate --config prisma7.config.ts',
  'db:seed': 'prisma db seed --config prisma7.config.ts',
  'db:backup': 'node scripts/backup-db.mjs',
};
await readFile(join(root, 'prisma7.config.ts'), 'utf8');
const tsconfig = await readFile(join(root, 'tsconfig.backend.json'), 'utf8');
if (!tsconfig.includes('prisma7.config.ts')) {
  console.error('Incluye prisma7.config.ts en tsconfig.backend.json antes de aplicar. No se modificó package.json.');
  process.exit(1);
}
for (const [name, value] of Object.entries(commands)) {
  const existing = pkg.scripts?.[name];
  const previous = value.replace(' --config prisma7.config.ts', '');
  if (existing && existing !== value && existing !== previous) {
    console.error(`El comando ${name} tiene una personalización: revisa y aplica el comando del LEEME manualmente. No se modificó package.json.`);
    process.exit(1);
  }
}
if (Object.entries(commands).every(([k,v])=>pkg.scripts?.[k]===v)) {
  console.log('Los comandos del entregable 2 ya estaban aplicados.');
} else {
  await mkdir(join(root, 'backup'), {recursive:true});
  const stamp = new Date().toISOString().replace(/[:.]/g, '-');
  await writeFile(join(root, 'backup', `package-antes-entregable2-${stamp}.json`), original, {flag:'wx'});
  pkg.scripts = {...pkg.scripts, ...commands};
  await writeFile(path, JSON.stringify(pkg,null,2)+'\n');
  console.log('Comandos actualizados. Copia del package.json anterior guardada en backup.');
}
