/** Auditoría local: la plantilla privada requiere Node, no Vite preview. */
import assert from 'node:assert/strict'
import {readFile,access} from 'node:fs/promises'
import {join} from 'node:path'
import {spawnSync} from 'node:child_process'
import {auditarPaquete} from './auditar-paquete-plesk.mjs'
const root=process.cwd(),paquete=join(root,'release/plesk')
const archivos=await auditarPaquete(paquete)
assert(archivos.includes('server/web/index.html'))
await assert.rejects(access(join(paquete,'public/index.html')))
const html=await readFile(join(paquete,'server/web/index.html'),'utf8')
assert.match(html,/<html lang="es-BO">/)
assert.doesNotMatch(html,/localhost|sb_secret_|service_role|postgres(?:ql)?:\/\//i)
const pruebas=spawnSync(process.execPath,['--import','tsx','--test','scripts/verificar-seo-servidor.test.ts'],{cwd:root,stdio:'inherit'})
assert.equal(pruebas.status,0)
console.log(JSON.stringify({archivos:archivos.length,plantillaPrivada:true,limites:['HTTP local con casos sintéticos; no acredita Apache/Passenger/HTTPS ni indexación.']}))
