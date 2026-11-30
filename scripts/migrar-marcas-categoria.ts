/** C85-2, desarrollo/ensayo exclusivamente. No aplica el historial Prisma antiguo al remoto. */
import {readFileSync,writeFileSync,mkdirSync} from 'node:fs'
import {createHash,randomUUID} from 'node:crypto'
import {resolve} from 'node:path'
import {conexiones45} from './operativo-entorno.js'
const destino=process.argv[2],aplicar=process.argv.includes('--aplicar'),rutaBackup=process.argv.find(a=>a.startsWith('--respaldo='))?.slice(11)
if(!['local','operativo'].includes(destino)||!rutaBackup)throw Error('Uso: migrar-marcas-categoria.ts local|operativo --respaldo=ruta.dump [--aplicar]')
const backup=resolve(rutaBackup),meta=JSON.parse(readFileSync(backup+'.json','utf8')),sha=(b:Buffer|string)=>createHash('sha256').update(b).digest('hex')
if(meta.sha256!==sha(readFileSync(backup))||meta.origen!==(destino==='local'?'local':'supabase')||Date.now()-Date.parse(meta.fechaUTC)>86400000)throw Error('Respaldo no verificado, equivocado o mayor de 24 horas')
const conexiones=conexiones45(),db=destino==='local'?conexiones.local:conexiones.remote,esquema=destino==='local'?'public':'cc_catalogo'
const id='20261025210000_categoria_marca_presentacion_gamas',archivo=destino==='local'?`prisma/migrations/${id}/migration.sql`:'scripts/sql/fase85-c852-categoria-marca.sql',sql=readFileSync(new URL('../'+archivo,import.meta.url),'utf8'),checksum=sha(sql)
try{await db.connect();await db.query('BEGIN');await db.query("SET LOCAL lock_timeout='3s'");await db.query("SELECT pg_advisory_xact_lock(hashtext('cc-c852-esquema'))")
 const existe=(await db.query('SELECT to_regclass($1) tabla',[esquema+'.categoria_marca'])).rows[0].tabla
 if(existe)throw Error('Estructura existente: verificar recibo y checksum antes de reintentar, sin duplicar migracion')
 const duplicados=(await db.query(`SELECT count(*)::int n FROM(SELECT producto_id,marca_id FROM ${esquema}.producto_marca GROUP BY 1,2 HAVING count(*)>1)t`)).rows[0].n
 if(duplicados)throw Error('Existen pares duplicados; no se deduplican automaticamente')
 if(!aplicar){await db.query('ROLLBACK');console.log('Preflight correcto; no se aplicaron cambios');}
 else{await db.query(sql)
  if(destino==='local')await db.query('INSERT INTO public._prisma_migrations(id,checksum,finished_at,migration_name,started_at,applied_steps_count) VALUES($1,$2,now(),$3,now(),1)',[randomUUID(),checksum,id])
  else await db.query("INSERT INTO cc_iam.lotes_migracion(id,corte,sha256,resumen) VALUES($1,now(),$2,$3::jsonb)",[id,checksum,JSON.stringify({tipo:'migracion_aditiva_c852',filasIniciales:0,sql:archivo})])
  await db.query('COMMIT');mkdirSync('backup/fase85/c852',{recursive:true});writeFileSync(`backup/fase85/c852/migracion-${destino}.json`,JSON.stringify({id,checksum,fecha:new Date().toISOString(),destino,respaldo:backup},null,2),{flag:'wx',mode:0o600});console.log('Migracion aditiva aplicada y recibo privado guardado; selecciones iniciales vacias')
 }
}catch(e){await db.query('ROLLBACK').catch(()=>{});console.error('Migracion no completada; revisar recibo privado y estado antes de repetir. Codigo:',(e as {code?:string}).code??'precondicion');process.exitCode=1}finally{await db.end()}
