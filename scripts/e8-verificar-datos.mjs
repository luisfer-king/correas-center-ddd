import assert from 'node:assert/strict'
import {mkdirSync,readFileSync,writeFileSync,existsSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {parseEnv} from 'node:util'
const base='http://localhost:4175',file='backup/fase8/referencias-publicas.json'
const env=parseEnv(readFileSync('.env.contactos.local','utf8'))
assert.equal(env.CONTACT_MAIL_DISPATCH_ENABLED,'0');assert.equal(env.CRM_MAIL_DISPATCH_ENABLED,'0')
async function paginar(ruta){const items=[];for(let n=0;n<=10000;n+=100){const r=await fetch(base+ruta+'?limite=100&desplazamiento='+n);assert.equal(r.status,200);const p=await r.json();items.push(...p.items);if(!p.hayMas)return items}throw Error('Límite de lectura pública')}
const r=await fetch(base+'/api/publico/commercial/empresa');assert.equal(r.status,200)
const [sucursales,registros]=await Promise.all([paginar('/api/publico/commercial/sucursales'),paginar('/api/publico/cms/registros')])
const datos={empresa:await r.json(),sucursales,registros},hash=createHash('sha256').update(JSON.stringify(datos)).digest('hex')
mkdirSync('backup/fase8',{recursive:true})
if(process.argv.includes('--comparar')){
 const anterior=JSON.parse(readFileSync(file,'utf8'));assert.equal(hash,anterior.hash,'Los datos públicos cambiaron: reconciliar antes de atribuir la causa')
 writeFileSync('backup/fase8/reconciliacion.json',JSON.stringify({fecha:new Date().toISOString(),hashIgual:true,sucursales:sucursales.length,registros:registros.length,banderasApagadas:true},null,2));console.log('REAL GET: contenido CRM/CMS idéntico al corte inicial y ambas banderas de correo0.')
}else{assert.equal(existsSync(file),false,'El corte inicial ya existe, no reemplazarlo');writeFileSync(file,JSON.stringify({fecha:new Date().toISOString(),hash,datos},null,2),{mode:0o600});console.log(JSON.stringify({cortePublico:true,sucursales:sucursales.length,registros:registros.length,banderasApagadas:true}))}
