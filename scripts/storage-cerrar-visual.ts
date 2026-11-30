import {existsSync} from 'node:fs'
/** Retira exclusivamente las fixtures visuales identificadas; conserva auditoría y medios reales. */
import {readFile,mkdir,writeFile} from 'node:fs/promises'
import {dirname,resolve} from 'node:path'
import {createClient} from '@supabase/supabase-js'
import {conexiones45} from './operativo-entorno.js'
import {BUCKET_IMAGENES,URL_STORAGE,shaImagen} from '../src/backend/shared/imagenes/supabase-imagenes.js'
if(existsSync('backup/fase5/visual/resultado-limpieza.json'))throw Error('Retirada ya documentada; revisar el resultado privado en lugar de repetirla.')
const carpeta='backup/fase5/visual',m=JSON.parse(await readFile(carpeta+'/fixtures.json','utf8'))
const base=JSON.parse(await readFile('backup/fase5/manifiesto.json','utf8')) as {clave:string}[]
const {remote,cfg}=conexiones45(),aplicar=process.argv.includes('--aplicar')
const sdk=createClient(URL_STORAGE,cfg.key,{auth:{persistSession:false,autoRefreshToken:false}})
if(cfg.url!==URL_STORAGE||m.estado!=='preparado')throw Error('Manifiesto o proyecto de pruebas inválido')
const qi=(s:string)=>'"'+s.replaceAll('"','""')+'"'
const defs=[['seccion','cc_cms','contenido_seccion','titulo'],['tipo','cc_cms','tipo_seccion','nombre'],['marca','cc_catalogo','marcas','nombre'],['empresa','cc_crm','empresas','nombre']] as const
const propias=new Set(defs.map(([k,s,t])=>s+'.'+t+':'+m.registros[k]))
const prefijoURL=URL_STORAGE+'/storage/v1/object/public/'+BUCKET_IMAGENES+'/'
const historicos=new Set(base.map(a=>a.clave))
let transaccion=false,confirmado=false
try{
 await remote.connect();await remote.query('begin');transaccion=true
 await remote.query("set local lock_timeout='5s'")
 const tablas=(await remote.query("select table_schema,table_name from information_schema.tables where table_type='BASE TABLE' and table_schema in ('cc_catalogo','cc_cms','cc_crm') order by 1,2")).rows
 // Excluye carreras entre revisar referencias y retirar los objetos. Solo ensayo, breve y con timeout.
 if(aplicar)for(const t of tablas)await remote.query('lock table '+qi(t.table_schema)+'.'+qi(t.table_name)+' in share row exclusive mode')
 const filas:{schema:string;tabla:string;row:Record<string,unknown>}[]=[],claves=new Set<string>(m.objetos.map((o:{url:string})=>o.url.slice(prefijoURL.length)))
 for(const [k,s,t,campo]of defs){
  if(!/^\d+$/.test(String(m.registros[k])))throw Error('ID de fixture inválido')
  const row=(await remote.query('select * from '+qi(s)+'.'+qi(t)+' where id=$1 for update',[m.registros[k]])).rows[0]
  if(!row)continue
  if(typeof row[campo]!=='string'||!row[campo].startsWith(m.prefijo))throw Error('Identidad de registro modificada: conservar y revisar')
  filas.push({schema:s,tabla:t,row})
  for(const campo of ['imagen','logo'])if(typeof row[campo]==='string'&&row[campo].startsWith(prefijoURL))claves.add(row[campo].slice(prefijoURL.length))
  const fks=(await remote.query(`select n.nspname schema,c.relname tabla,a.attname columna,array_length(f.conkey,1) ancho from pg_constraint f join pg_class c on c.oid=f.conrelid join pg_namespace n on n.oid=c.relnamespace join pg_attribute a on a.attrelid=f.conrelid and a.attnum=f.conkey[1] where f.contype='f' and f.confrelid=$1::regclass`,[s+'.'+t])).rows
  for(const fk of fks){if(fk.ancho!==1)throw Error('Relación compuesta requiere revisión')
   const hijos=(await remote.query('select id from '+qi(fk.schema)+'.'+qi(fk.tabla)+' where '+qi(fk.columna)+'=$1',[row.id])).rows
   if(hijos.some(h=>!propias.has(fk.schema+'.'+fk.tabla+':'+h.id)))throw Error('Registro de prueba compartido: no eliminar')
  }
 }
 const ajenas:string[]=[]
 for(const t of [...tablas,{table_schema:'cc_iam',table_name:'perfiles'}]){
  const rows=(await remote.query('select * from '+qi(t.table_schema)+'.'+qi(t.table_name))).rows
  for(const row of rows){if(propias.has(t.table_schema+'.'+t.table_name+':'+row.id))continue
   const texto=JSON.stringify(row);for(const clave of claves)if(texto.includes(clave))ajenas.push(clave)
  }
 }
 const preservados=[...claves].filter(k=>historicos.has(k)||ajenas.includes(k)),retirar=[...claves].filter(k=>!preservados.includes(k))
 for(const k of retirar){if(!/^(catalogo\/marcas|cms\/contenidos-seccion|crm\/logos)\/[0-9a-f-]{36}\.png$/.test(k))throw Error('Objeto fuera del alcance visual')
  if(!m.objetos.some((o:{url:string})=>o.url===prefijoURL+k))throw Error('Sustitución sin procedencia suficiente: conservar para revisar')
 }
 const antes=(await remote.query("select coalesce(max(id),0)::text max,count(*)::int n,md5(coalesce(string_agg(row_to_json(t)::text,chr(10) order by id),'')) hash from cc_iam.auditoria t")).rows[0]
 const plan={fecha:new Date().toISOString(),filas,retirar,preservados,auditoria:antes}
 await writeFile(carpeta+'/plan-limpieza.json',JSON.stringify(plan,null,2),{mode:0o600})
 if(!aplicar){await remote.query('rollback');transaccion=false;console.log(JSON.stringify({modo:'plan',registros:filas.length,objetosRetirables:retirar.length,objetosPreservados:preservados.length}));process.exitCode=0}
 else{
  // Copia privada antes de cualquier retirada. Las evidencias/auditorías no son referencias de uso público.
  for(const k of retirar){const {data,error}=await sdk.storage.from(BUCKET_IMAGENES).download(k);if(error||!data)throw Error('No se pudo respaldar fixture');const b=Buffer.from(await data.arrayBuffer()),p=resolve(carpeta,'retirados',k);await mkdir(dirname(p),{recursive:true});await writeFile(p,b,{mode:0o600});await writeFile(p+'.sha256',shaImagen(b),{mode:0o600})}
  const eventos:string[]=[]
  for(const f of filas){const e=await remote.query(`insert into cc_iam.auditoria(usuario_id,accion,tabla_afectada,registro_id,datos_anteriores,datos_nuevos,metadata,creado_en) values(NULL,'Eliminación',$1,$2,$3::jsonb,NULL,$4::jsonb,now()) returning id::text`,[f.tabla,String(f.row.id),JSON.stringify(f.row),JSON.stringify({operacion:'e5.limpieza_visual',origen:'herramienta_administrativa',autorizacion:'propietario_confirmo_revision',sinActorAtribuido:true})]);eventos.push(e.rows[0].id)
   await remote.query('delete from '+qi(f.schema)+'.'+qi(f.tabla)+' where id=$1',[f.row.id])
  }
  if(retirar.length){const {error}=await sdk.storage.from(BUCKET_IMAGENES).remove(retirar);if(error)throw Error('No se pudieron retirar objetos propios')}
  await remote.query('commit');transaccion=false;confirmado=true
  const despues=(await remote.query("select count(*)::int n,md5(coalesce(string_agg(row_to_json(t)::text,chr(10) order by id),'')) hash from cc_iam.auditoria t where id<=$1::bigint",[antes.max])).rows[0]
  if(despues.n!==antes.n||despues.hash!==antes.hash)throw Error('Revisar conservación de auditoría previa')
  const objects=(await remote.query('select name from storage.objects where bucket_id=$1',[BUCKET_IMAGENES])).rows.map(x=>x.name)
  if(retirar.some(k=>objects.includes(k))||base.some(a=>!objects.includes(a.clave)))throw Error('Revisar objetos finales')
  const resultado={fecha:new Date().toISOString(),estado:'retirado',registros:filas.length,objetos:retirar.length,preservados,eventosAuditoria:eventos,auditoriaPreviaIntacta:true,objetosOriginales:base.length,objetosFinales:objects.length}
  await writeFile(carpeta+'/resultado-limpieza.json',JSON.stringify(resultado,null,2),{mode:0o600})
  console.log(JSON.stringify(resultado))
 }
}catch{if(transaccion)await remote.query('rollback');console.error(confirmado?'Retirada confirmada; revisar verificación posterior y conservar evidencias.':'Retirada no confirmada; conservar plan y copias privadas. No repetir sin revisar el estado.');process.exitCode=1}finally{await remote.end()}
