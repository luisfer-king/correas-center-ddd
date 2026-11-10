import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp,mkdir,writeFile,symlink } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { auditarPaquete,auditarPublicOrigen } from './auditar-paquete-plesk.mjs';
const fixture=async()=>{const dir=await mkdtemp(join(tmpdir(),'cc-audit-'));await mkdir(join(dir,'public'));await mkdir(join(dir,'server'));return dir;};
test('Admite público compilado y backend separado',async()=>{const dir=await fixture();await writeFile(join(dir,'public/index.html'),'ok');await writeFile(join(dir,'server/main.js'),'export {}');assert.deepEqual(await auditarPaquete(dir),['public/index.html','server/main.js']);});
test('Rechaza secretos, SQL, fuentes y archivos públicos no permitidos',async()=>{for(const file of ['.env','datos.sql','clave.pfx','main.ts','privado.txt']){const dir=await fixture();await writeFile(join(dir,'public',file),'no publicar');await assert.rejects(()=>auditarPaquete(dir));await assert.rejects(()=>auditarPublicOrigen(join(dir,'public')));}});
test('Rechaza enlaces públicos antes y después del empaquetado',async()=>{const dir=await fixture();await symlink(join(dir,'server'),join(dir,'public/enlace'),'junction');await assert.rejects(()=>auditarPaquete(dir),/Enlace/);await assert.rejects(()=>auditarPublicOrigen(join(dir,'public')),/enlazada/);});

test('Admite solo robots.txt raíz, sin permitir otros textos privados',async()=>{const dir=await fixture();await writeFile(join(dir,'public/robots.txt'),'User-agent: *\nDisallow:');await auditarPublicOrigen(join(dir,'public'));assert.deepEqual(await auditarPaquete(dir),['public/robots.txt']);await mkdir(join(dir,'public/privado'));await writeFile(join(dir,'public/privado/robots.txt'),'no publicar');await assert.rejects(()=>auditarPublicOrigen(join(dir,'public')));await assert.rejects(()=>auditarPaquete(dir));});
test('Solo .htaccess público raíz es excepción; no admite dotfiles ni .htaccess anidados',async()=>{const dir=await fixture();await writeFile(join(dir,'public/.htaccess'),'Options -Indexes');await auditarPublicOrigen(join(dir,'public'));assert.deepEqual(await auditarPaquete(dir),['public/.htaccess']);await mkdir(join(dir,'public/otro'));await writeFile(join(dir,'public/otro/.htaccess'),'no permitido');await assert.rejects(()=>auditarPublicOrigen(join(dir,'public')));await assert.rejects(()=>auditarPaquete(dir));});
