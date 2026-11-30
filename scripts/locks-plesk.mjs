import { readFileSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { createHash } from 'node:crypto';
import assert from 'node:assert/strict';
const require=createRequire(import.meta.url);
const {parse}=createRequire(require.resolve('vite/package.json'))('yaml');
// Huella canónica: un checkout CRLF no cambia versiones ni integridades.
const source=readFileSync('pnpm-lock.yaml','utf8').replace(/\r\n/g,'\n');
const pnpm=parse(source);
const manifest=JSON.parse(readFileSync('deploy/runtime/package.json'));
assert.equal(manifest.dependencies.argon2,undefined,'Argon2 local no debe entrar en el runtime Plesk con Supabase Auth');
const importer=pnpm.importers['.'];
const visited=new Set(), overrides={}, expected=new Set();
function visit(key) {
 if(visited.has(key)) return;
 visited.add(key);
 const snapshot=pnpm.snapshots[key];
 if(!snapshot) throw new Error('Snapshot ausente: '+key);
 const base=key.split('(')[0]; expected.add(base);
 const edges={...snapshot.dependencies,...snapshot.optionalDependencies};
 const children={};
 const optionalPeers=pnpm.packages[base]?.peerDependenciesMeta ?? {};
 for(const [name,version] of Object.entries(edges)) {
  if(optionalPeers[name]?.optional && !manifest.dependencies[name]) continue;
  const plain=String(version).split('(')[0];
  if(!/^\d+\.\d+\.\d+/.test(plain)) throw new Error('Resolución no soportada: '+name);
  children[name]=plain; visit(name+'@'+version);
 }
 if(Object.keys(children).length) {
  if(overrides[base]) assert.deepEqual(overrides[base],children,'Variantes de peers incompatibles');
  overrides[base]=children;
 }
}
for(const name of Object.keys(manifest.dependencies)) {
 const entry=importer.dependencies[name];
 if(!entry) throw new Error('Dependencia no presente en proyecto: '+name);
 const version=String(entry.version).split('(')[0];
 assert.equal(manifest.dependencies[name],version,'Versión directa divergente: '+name);
 visit(name+'@'+entry.version);
}
const sort=obj=>Object.fromEntries(Object.entries(obj).sort(([a],[b])=>a.localeCompare(b)));
const groups={}; for(const key of expected){const at=key.lastIndexOf('@'); const name=key.slice(0,at),version=key.slice(at+1);(groups[name]??=[]).push(version);}
const pins={}; for(const [name,versions] of Object.entries(groups)){if(versions.length===1)pins[name]=versions[0];else{const majors=new Set();for(const version of versions){const major=version.split('.')[0];if(majors.has(major))throw new Error('Múltiples versiones del mismo major requieren resolución explícita: '+name);majors.add(major);pins[name+'@>='+major+' <'+(Number(major)+1)]=version;}}}
const generated={...manifest,overrides:sort(pins),'x-pnpm-lock-sha256':createHash('sha256').update(source).digest('hex')};
if(process.argv.includes('--generar')) {
 writeFileSync('deploy/runtime/package.json',JSON.stringify(generated,null,2)+'\n');
 console.log('Manifiesto derivado de pnpm: '+visited.size+' snapshots; generar lock npm con --package-lock-only --ignore-scripts.');
} else {
 assert.deepEqual(manifest,generated,'Regenera manifiesto y lock de ejecución tras cambiar pnpm');
 const lock=JSON.parse(readFileSync('deploy/runtime/package-lock.json'));
 assert.deepEqual(lock.packages[''].dependencies,manifest.dependencies);
 const actual=new Set();
 for(const [path,entry] of Object.entries(lock.packages)) {
  if(!path)continue;
  const name=path.split('node_modules/').at(-1),key=name+'@'+entry.version;
  assert.ok(expected.has(key),'Versión no fijada por pnpm: '+key); actual.add(key);
  const original=pnpm.packages[key];
  assert.ok(original,'Metadatos pnpm ausentes: '+key);
  assert.equal(entry.integrity,original.resolution.integrity,'Integridad divergente: '+key);
 }
 for(const key of expected) assert.ok(actual.has(key),'Dependencia omitida del lock npm: '+key);
 console.log('Locks coherentes: '+actual.size+' versiones e integridades idénticas; instalación por plataforma se decide en npm ci.');
}
