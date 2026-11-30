import { cp, mkdir, readFile, writeFile, readdir, lstat, rm } from 'node:fs/promises';
import { resolve, join } from 'node:path';
import { spawnSync } from 'node:child_process';
import { auditarPaquete,auditarPublicOrigen } from './auditar-paquete-plesk.mjs';
const root = process.cwd();
const target = resolve(root, 'release/plesk');
if (target !== resolve(root, 'release', 'plesk')) throw new Error('Destino inválido');
// Never delete a linked release directory, nor any path outside this generated tree.
for (const p of [resolve(root,'release'),target]) {
  try { if ((await lstat(p)).isSymbolicLink()) throw new Error('Destino enlazado no permitido'); }
  catch(e) { if(e.code !== 'ENOENT') throw e; }
}
await rm(target, {recursive:true, force:true});
await mkdir(target,{recursive:true});
const env = { ...Object.fromEntries(Object.entries(process.env).filter(([key]) => /^(PATH|PATHEXT|SYSTEMROOT|WINDIR|TEMP|TMP|HOME|USERPROFILE|LOCALAPPDATA|APPDATA|PROGRAMFILES|PROGRAMFILES\(X86\)|COMSPEC|NUMBER_OF_PROCESSORS|PROCESSOR_ARCHITECTURE)$/i.test(key))), DATABASE_URL: 'postgresql://build:build@127.0.0.1:1/build', MIGRATION_DATABASE_URL: 'postgresql://build:build@127.0.0.1:1/build' };
const run = (bin, args) => { const r=spawnSync(process.execPath,[resolve(root,bin),...args],{stdio:'inherit',env}); if(r.status!==0) throw new Error('Compilación fallida'); };
run('scripts/locks-plesk.mjs',[]);
// Dedicated offline generation config: no dotenv, production secrets or migration config read.
const generatedDir=join(root,'src/backend/generated/prisma');
const previous=new Map();
async function remember(dir){for(const entry of await readdir(dir,{withFileTypes:true})){const path=join(dir,entry.name);if(entry.isDirectory())await remember(path);else if(entry.isFile()&&entry.name.endsWith('.ts'))previous.set(path,await readFile(path));}}
await remember(generatedDir);
run('node_modules/prisma/build/index.js',['generate','--config','deploy/prisma-build.config.ts']);
// Preserve preexisting formatting when generation has no semantic change.
for(const [path,old] of previous){const current=await readFile(path);const normalize=b=>b.toString().split(String.fromCharCode(10)).map(line=>line.trimEnd()).join(String.fromCharCode(10));if(normalize(old)===normalize(current))await writeFile(path,old);}
run('node_modules/prisma/build/index.js',['generate','--config','deploy/prisma-operativo-build.config.ts']);
run('node_modules/typescript/bin/tsc',['-b']);
run('node_modules/typescript/bin/tsc',['-p','tsconfig.backend.json']);
await auditarPublicOrigen(join(root,'public'));
run('node_modules/vite/bin/vite.js',['build','--config','deploy/vite-build.config.ts','--outDir','release/plesk/public']);
run('node_modules/typescript/bin/tsc',['-p','tsconfig.backend.build.json']);
// Passenger sirve public/index.html antes de Node: la plantilla NO es un recurso público.
await mkdir(join(target,'server/web'),{recursive:true});
await cp(join(target,'public/index.html'),join(target,'server/web/index.html'));
await rm(join(target,'public/index.html'));
for(const name of ['app.cjs','compat.cjs','comprobar-conexion.cjs']) await cp(join(root,'deploy/plesk',name),join(target,name));
for(const name of ['package.json','package-lock.json']) await cp(join(root,'deploy/runtime',name),join(target,name));
await cp(join(root,'PREPARACION-PLESK.md'),join(target,'DEPLOY.md'));
const manifest = JSON.parse(await readFile(join(target,'package.json'),'utf8'));
const lock = JSON.parse(await readFile(join(target,'package-lock.json'),'utf8'));
if(JSON.stringify(manifest.dependencies)!==JSON.stringify(lock.packages[''].dependencies)) throw new Error('Lock/manifiesto incoherentes');
const files=await auditarPaquete(target);
await writeFile(join(target,'FILES.json'),JSON.stringify(files,null,2)+'\n');
console.log('Paquete verificado: release/plesk. Sin instalación ni conexión a BD.');
