import{readFileSync}from'node:fs'
import{createHash}from'node:crypto'
import{conexiones45,guardarPrivado45}from'./operativo-entorno.js'
import{destinoTabla45,nombreTabla45}from'./operativo-mapeo.js'
const qi=(v:string)=>'"'+v.replaceAll('"','""')+'"'
const {remote}=conexiones45()
const cut=JSON.parse(readFileSync('backup/fase45/corte.json','utf8'))
const sha=createHash('sha256').update(readFileSync('backup/fase45/corte.json')).digest('hex')
const classification=JSON.parse(readFileSync('backup/fase45/clasificacion.json','utf8'))
const excluded=new Set<string>(classification.excludedIds)
const fingerprint=(rows:(string|null)[][])=>createHash('sha256').update(rows.map(r=>JSON.stringify(r)).sort().join('\n')).digest('hex')
async function insert(name:string,columns:string[],rows:(string|null)[][]){for(let start=0;start<rows.length;start+=100){const batch=rows.slice(start,start+100),values=batch.flat();await remote.query('INSERT INTO '+name+' ('+columns.map(qi).join(',')+') VALUES '+batch.map((r,i)=>'('+r.map((_,j)=>'$'+(i*r.length+j+1)).join(',')+')').join(','),values)}}
try{await remote.connect();await remote.query('BEGIN');await remote.query("SET TIME ZONE 'UTC'");await remote.query("SET LOCAL lock_timeout='5s'")
 const lote=(await remote.query('SELECT id FROM cc_iam.lotes_migracion WHERE id=$1',[sha])).rowCount;if(lote)throw Error('Lote ya aplicado; no se repite')
 const baseline=[];for(const schema of ['cc_stage','cc_stage_auth']){const tables=(await remote.query('select tablename from pg_tables where schemaname=$1 order by tablename',[schema])).rows;for(const t of tables){const r=(await remote.query('select md5(coalesce(string_agg(row_to_json(t)::text,chr(10) order by row_to_json(t)::text),\'\')) hash,count(*)::int n from '+qi(schema)+'.'+qi(t.tablename)+' t')).rows[0];baseline.push({schema,tabla:t.tablename,...r})}}
 const report=[];let archive=0
 for(const t of cut.data){const columns=t.columns as string[];const rows=t.rows as (string|null)[][];const keep=rows.filter(row=>!row.some(v=>v!==null&&excluded.has(v))),removed=rows.filter(row=>row.some(v=>v!==null&&excluded.has(v)))
  if(removed.length && !['users','perfiles','usuario_rol','auditoria','iam_identidades_auth','sesiones'].includes(t.table_name))throw Error('Referencia de negocio a cuenta excluida requiere decisión')
  if(t.table_name==='iam_identidades_auth'){
   for(const row of keep){const x=Object.fromEntries(columns.map((c,i)=>[c,row[i]]));const result=await remote.query(`UPDATE cc_iam.identidades SET proyecto=$2,pendiente=$3,sincronizar_clave=$4,version=$5,actualizado_en=$6 WHERE usuario_id=$1 AND auth_user_id=$7`,[x.usuario_id,x.proyecto,x.pendiente,x.sincronizar_clave,x.version,x.actualizado_en,x.auth_user_id]);if(result.rowCount!==1)throw Error('Correspondencia existente no coincide')}
   report.push({origen:t.table_schema+'.'+t.table_name,destino:'cc_iam.identidades',origenFilas:rows.length,aplicadas:keep.length,excluidas:removed.length,transformacion:'estado actualizado; UUID/vínculo/origen/fecha existentes preservados'})
  }else{
   const isSession=t.table_name==='sesiones';const name=isSession?'cc_iam.sesiones_historicas':destinoTabla45(t.table_name)+'.'+nombreTabla45(t.table_name)
   const selected=isSession?rows:keep
   if((await remote.query('SELECT count(*)::int n FROM '+name)).rows[0].n!==0)throw Error('Destino no vacío; no sobrescribir')
   await insert(name,columns,selected)
   const actual=(await remote.query('SELECT ARRAY['+columns.map(c=>qi(c)+'::text').join(',')+'] values FROM '+name)).rows.map(x=>x.values)
   if(fingerprint(selected)!==fingerprint(actual))throw Error('Contenido divergente en '+name)
   report.push({origen:t.table_schema+'.'+t.table_name,destino:name,origenFilas:rows.length,aplicadas:selected.length,excluidas:isSession?0:removed.length,sha256:fingerprint(actual)})
  }
  if(t.table_name!=='sesiones')for(const row of removed){const object=Object.fromEntries(columns.map((c,i)=>[c,row[i]]));await remote.query('INSERT INTO cc_iam.evidencias_prueba(tabla,clave,datos) VALUES($1,$2,$3)',[t.table_schema+'.'+t.table_name,fingerprint([row]),JSON.stringify(object)]);archive++}
 }
 const sequences=JSON.parse(readFileSync('backup/fase45/secuencias.json','utf8'))
 for(const s of sequences){if(!s.owner)throw Error('Secuencia sin dueño');const schema=destinoTabla45(s.owner.tabla),table=nombreTabla45(s.owner.tabla);const max=(await remote.query('SELECT max('+qi(s.owner.columna)+')::text n FROM '+schema+'.'+table)).rows[0].n;const value=BigInt(s.last_value)>BigInt(max??'0')?s.last_value:max;await remote.query('SELECT setval($1::regclass,$2::bigint,$3)',[schema+'.'+s.sequencename,value,s.is_called||max!==null])}
 await remote.query('INSERT INTO cc_iam.lotes_migracion(id,corte,sha256,resumen) VALUES($1,$2,$1,$3)',[sha,cut.fecha,JSON.stringify({report,archivadasPrueba:archive})]);await remote.query('COMMIT')
 guardarPrivado45('reconciliacion.json',{corte:cut.fecha,sha256:sha,report,archivadasPrueba:archive,baseline})
 console.log(JSON.stringify({corte:cut.fecha,tablas:report.length,filasOrigen:cut.data.reduce((n:number,t:{rows:unknown[]})=>n+t.rows.length,0),aplicadas:report.reduce((n:number,t:{aplicadas:number})=>n+t.aplicadas,0),evidenciaPruebas:archive,sesionesOperativas:0,reconciliacion:'conteo y SHA256 de todas las columnas como texto, precisión conservada'}))
}catch(e){await remote.query('ROLLBACK').catch(()=>{});console.error(e instanceof Error?e.message:'Transferencia fallida');process.exitCode=1}finally{await remote.end()}
