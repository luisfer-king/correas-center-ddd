/** HTML inicial y HTTP de preview LOCAL del paquete existente; no prueba el hosting. */
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {join} from 'node:path'
import {preview} from 'vite'
import {root,privado} from './recuperacion/comun.mjs'
import {auditarPaquete} from './auditar-paquete-plesk.mjs'
const files=await auditarPaquete(join(root,'release/plesk'))
const html=await readFile(join(root,'release/plesk/public/index.html'),'utf8')
assert.match(html,/<html lang="es-BO">/);assert.match(html,/<meta name="robots" content="noindex,nofollow"/)
assert.equal((html.match(/<title>/g)||[]).length,1)
assert.doesNotMatch(html,/localhost|sb_secret_|service_role|postgres(?:ql)?:\/\//i)
const server=await preview({configFile:false,root,build:{outDir:'release/plesk/public'},preview:{host:'127.0.0.1',port:0,strictPort:true,open:false}})
const address=server.httpServer.address(),base='http://127.0.0.1:'+address.port,recorridos=[]
try{
 for(const ruta of ['/','/products','/contact','/branches','/about','/portal/acceso','/suscripcion/confirmar','/ruta-inexistente-validacion-20261110']){
  const res=await fetch(base+ruta,{signal:AbortSignal.timeout(5000)}),texto=await res.text()
  assert.equal(texto,html);assert.match(texto,/noindex,nofollow/)
  recorridos.push({ruta,status:res.status,htmlGenerico:true,noindexInicial:true,metadatosEspecificosIniciales:false})
 }
 const robots=await fetch(base+'/robots.txt');assert.equal(robots.status,200);assert.match(await robots.text(),/Disallow:\s*\r?\n/)
 const r={fecha:new Date().toISOString(),archivosPaquete:files.length,recorridos,idioma:'es-BO',separacionPaquete:true,limites:['Preview local, sin HTTPS/proxy/Plesk ni navegador renderizado.','Metadatos y JSON-LD específicos se generan con JS; HTML inicial genérico. No se habilita indexación.','Ruta inexistente devuelve 200 en preview: soft-404 pendiente de resolver/verificar en el despliegue.','No hay sitemap.xml en public; definir URLs publicables y mecanismo de publicación antes de habilitar indexación.']}
 await privado(join(root,'backup/validacion-tecnica/seo-http-'+Date.now()+'.json'),r);console.log(JSON.stringify(r))
}finally{await new Promise((yes,no)=>server.httpServer.close(e=>e?no(e):yes()))}
