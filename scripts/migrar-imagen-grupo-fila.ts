import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {createHash,randomUUID} from 'node:crypto'
import {resolve} from 'node:path'
import {conexiones45} from './operativo-entorno.js'
const destino=process.argv[2],aplicar=process.argv.includes('--aplicar'),ruta=process.argv.find(a=>a.startsWith('--respaldo='))?.slice(11)
if(!['local','operativo'].includes(destino)||!ruta)throw Error('Indica local|operativo y --respaldo=ruta.dump [--aplicar]')
const respaldo=resolve(ruta),meta=JSON.parse(readFileSync(respaldo+'.json','utf8')),sha=(x:Buffer|string)=>createHash('sha256').update(x).digest('hex')
if(meta.sha256!==sha(readFileSync(respaldo))||meta.origen!==(destino==='local'?'local':'supabase')||Date.now()-Date.parse(meta.fechaUTC)>86400000)throw Error('Respaldo equivocado, vencido o no verificado')
const c=conexiones45(),db=destino==='local'?c.local:c.remote,esquema=destino==='local'?'public':'cc_catalogo',id='20261103160000_imagen_grupo_fila',archivo=destino==='local'?`prisma/migrations/${id}/migration.sql`:'scripts/sql/fase85-imagen-grupo-fila.sql',sql=readFileSync(archivo,'utf8'),checksum=sha(sql)
try{await db.connect();await db.query('BEGIN');await db.query("SET LOCAL lock_timeout='3s'");await db.query("SELECT pg_advisory_xact_lock(hashtext('cc-e85-imagen-grupo'))")
 if((await db.query('SELECT 1 FROM information_schema.columns WHERE table_schema=$1 AND table_name=$2 AND column_name=$3',[esquema,'grupos_filas_gama','imagen'])).rowCount)throw Error('Columna existente: reconciliar antes de repetir')
 if(!aplicar){await db.query('ROLLBACK');console.log('Preflight correcto, sin cambios')}
 else{await db.query(sql)
 if(destino==='local')await db.query('INSERT INTO public._prisma_migrations(id,checksum,finished_at,migration_name,started_at,applied_steps_count) VALUES($1,$2,now(),$3,now(),1)',[randomUUID(),checksum,id])
 else await db.query('INSERT INTO cc_iam.lotes_migracion(id,corte,sha256,resumen) VALUES($1,now(),$2,$3::jsonb)',[id,checksum,JSON.stringify({tipo:'migracion_aditiva_imagen_grupo',sql:archivo})])
 await db.query('COMMIT');mkdirSync('backup/fase85/cilindricos-imagenes-20261103',{recursive:true});writeFileSync(`backup/fase85/cilindricos-imagenes-20261103/migracion-${destino}.json`,JSON.stringify({id,checksum,destino,respaldo,fecha:new Date().toISOString()},null,2),{flag:'wx',mode:0o600});console.log('Columna nullable aplicada; recibo privado guardado')}
}catch(e){await db.query('ROLLBACK').catch(()=>{});console.error('No completada; reconciliar antes de repetir. Codigo:',(e as {code?:string}).code??'precondicion');process.exitCode=1}finally{await db.end()}
