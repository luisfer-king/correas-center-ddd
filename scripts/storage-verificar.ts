import assert from 'node:assert/strict'
import {readFile,writeFile} from 'node:fs/promises'
import {resolve} from 'node:path'
import {conexiones45} from './operativo-entorno.js'
import {destinoTabla45,nombreTabla45} from './operativo-mapeo.js'
import {shaImagen,BUCKET_IMAGENES,BUCKET_PRIVADO} from '../src/backend/shared/imagenes/supabase-imagenes.js'
const {remote}=conexiones45()
const json=async(n:string)=>JSON.parse(await readFile(n,'utf8'))
const inv=await json('backup/fase5/inventario.json'),manifest=await json('backup/fase5/manifiesto.json'),refs=await json('backup/fase5/referencias.json'),cut=await json('backup/fase45/corte.json')
const fingerprint=(rows:unknown[])=>shaImagen(Buffer.from(rows.map(r=>JSON.stringify(r)).sort().join('\n')))
const qi=(s:string)=>'"'+s.replaceAll('"','""')+'"'
try{
 for(const a of manifest){assert.equal(shaImagen(await readFile(a.origen)),a.sha256);assert.equal(shaImagen(await readFile(resolve('backup/fase5/archivos',a.clave))),a.sha256)}
 await remote.connect();await remote.query("set time zone 'UTC'")
 let total=0
 for(const t of cut.data){const esquema=destinoTabla45(t.table_name),tabla=t.table_name==='sesiones'?'sesiones_historicas':nombreTabla45(t.table_name)
  const esperado=t.rows.map((r:(string|null)[])=>[...r])
  for(const r of refs.filter((r:{esquema:string;tabla:string})=>r.esquema===esquema&&r.tabla===tabla)){
   const fila=esperado.find((v:(string|null)[])=>v[t.columns.indexOf('id')]===String(r.id));assert.ok(fila);assert.equal(fila[t.columns.indexOf(r.columna)],r.valor);fila[t.columns.indexOf(r.columna)]=r.nuevo
  }
  const actual=(await remote.query('select ARRAY['+t.columns.map((c:string)=>qi(c)+'::text').join(',')+'] values from '+qi(esquema)+'.'+qi(tabla))).rows.map(x=>x.values)
  assert.equal(fingerprint(actual),fingerprint(esperado),'contenido reconciliado '+tabla);total+=actual.length
 }
 const objects=(await remote.query('select bucket_id,name from storage.objects where bucket_id=ANY($1) order by bucket_id,name',[[BUCKET_IMAGENES,BUCKET_PRIVADO]])).rows
 assert.equal(objects.filter(o=>o.bucket_id===BUCKET_PRIVADO).length,0,'sin fixtures privadas residuales')
 assert.deepEqual(objects.filter(o=>o.bucket_id===BUCKET_IMAGENES).map(o=>o.name).sort(),manifest.map((m:{clave:string})=>m.clave).sort(),'sin objetos reales ausentes ni fixtures residuales')
 const tablas=(await remote.query("select table_schema,table_name,column_name from information_schema.columns where table_schema in ('cc_catalogo','cc_cms','cc_crm') and column_name in ('imagen','logo')")).rows
 const otros=[]
 for(const t of tablas){const rows=(await remote.query('select id,'+qi(t.column_name)+' valor from '+qi(t.table_schema)+'.'+qi(t.table_name)+' where '+qi(t.column_name)+" is not null and "+qi(t.column_name)+"<>''")).rows;for(const r of rows)if(!manifest.some((m:{url:string})=>m.url===r.valor))otros.push({esquema:t.table_schema,tabla:t.table_name,columna:t.column_name,id:r.id,valor:r.valor})}
 assert.equal(otros.filter(r=>r.valor.includes('/api/public/')).length,0,'ninguna referencia local rota')
 const recursos=(await remote.query('select id,public,file_size_limit,allowed_mime_types from storage.buckets where id=ANY($1)',[[BUCKET_IMAGENES,BUCKET_PRIVADO]])).rows
 const politicas=(await remote.query("select policyname,roles,cmd from pg_policies where schemaname='storage'")).rows
 const resultado={fecha:new Date().toISOString(),filas:total,archivos:manifest.length,referencias:refs.length,faltantes:0,noReferenciados:inv.archivos.length-new Set(refs.map((r:{nuevo:string})=>r.nuevo)).size,duplicadosHash:manifest.length-new Set(manifest.map((m:{sha256:string})=>m.sha256)).size,posterioresCorte:inv.archivos.filter((a:{modificado:string})=>a.modificado>cut.fecha).length,otrosMedios:otros,recursos,politicas}
 await writeFile('backup/fase5/verificacion.json',JSON.stringify(resultado,null,2),{mode:0o600})
 console.log(JSON.stringify({filasReconciliadas:total,archivos:manifest.length,referencias:refs.length,otrosMedios:otros.length,referenciasRotas:0,fixturesResiduales:0}))
}catch{console.error('Reconciliación Storage no aprobada; conservar evidencia privada y revisar.');process.exitCode=1}finally{await remote.end()}
