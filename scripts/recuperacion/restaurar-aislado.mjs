/** Restaura exclusivamente en un cluster NUEVO local; nunca acepta una URL destino. */
import { readFile, mkdir, mkdtemp, copyFile } from 'node:fs/promises'
import { join, resolve, dirname } from 'node:path'
import { parseEnv } from 'node:util'
import { randomBytes } from 'node:crypto'
import { createServer } from 'node:net'
import pg from 'pg'
import { root, dentroDe, sha, privado, ejecutar, huellasTablas } from './comun.mjs'

const origen=dentroDe(join(root,'backup/validacion-tecnica'),process.argv[2] || '')
const manifiesto=JSON.parse(await readFile(join(origen,'manifiesto.json'),'utf8'))
const requeridos=['base_datos.sql','roles.sql','extensiones.sql','restaurar.sql','00-validar-destino.sql','90-validar-restauracion.sql','referencias.json','seguridad.json','storage.json']
if(manifiesto.version!==1||manifiesto.proyecto!=='waeagbxknzkygvhpijcq'||manifiesto.completo!==true||!Array.isArray(manifiesto.tablas)||requeridos.some(n=>!manifiesto.archivos?.[n])||Object.keys(manifiesto.archivos||{}).length!==requeridos.length)throw Error('Respaldo incompleto o proyecto no autorizado')
for(const [nombre,esperado] of Object.entries(manifiesto.archivos)){
 const bytes=await readFile(dentroDe(origen,join(origen,nombre)))
 if(bytes.length!==esperado.bytes||sha(bytes)!==esperado.sha256)throw Error('Integridad SQL/manifiestos incorrecta; no se inició destino')
}
const storage=JSON.parse(await readFile(join(origen,'storage.json'),'utf8'))
if(!Array.isArray(storage.objetos)||storage.objetos.length!==manifiesto.objetos)throw Error('Inventario Storage incompleto')
for(const obj of storage.objetos){const bytes=await readFile(dentroDe(join(origen,'objetos'),join(origen,'objetos',obj.archivo)));if(bytes.length!==obj.bytes||sha(bytes)!==obj.sha256)throw Error('Integridad Storage incorrecta; no se inició destino')}
const settings=parseEnv(await readFile(join(root,'.env'),'utf8')),bin=dirname(settings.PG_DUMP_PATH)
const base=join(root,'backup/validacion-tecnica');await mkdir(base,{recursive:true})
const carpeta=await mkdtemp(join(base,'restaurado-')),data=join(carpeta,'data'),password=randomBytes(32).toString('base64url')
const passfile=join(carpeta,'password.local');await privado(passfile,password)
const port=await new Promise((yes,no)=>{const s=createServer();s.once('error',no);s.listen(0,'127.0.0.1',()=>{const p=s.address().port;s.close(()=>yes(p))})})
const nombre='cc_restore_'+new Date().toISOString().slice(0,10).replaceAll('-','')+'_'+randomBytes(4).toString('hex')
const env={...process.env};for(const k of Object.keys(env))if(k.startsWith('PG'))delete env[k]
Object.assign(env,{PGHOST:'127.0.0.1',PGPORT:String(port),PGUSER:'cc_restore_admin',PGPASSWORD:password,PGDATABASE:nombre,PGSSLMODE:'disable',PGCONNECT_TIMEOUT:'10',PGTZ:'UTC',PGOPTIONS:'-c cc.restauracion_aislada=si'})
const tool=n=>join(bin,n+(process.platform==='win32'?'.exe':''))
const run=(n,args)=>ejecutar(tool(n),args,env,join(carpeta,n+'.log'),n==='pg_ctl')
let iniciado=false,db,resultado={correcto:false,origen,carpeta,port,nombre,localSolamente:true}
try{
 await run('initdb',['-D',data,'-U','cc_restore_admin','--encoding=UTF8','--locale=C','--auth=scram-sha-256','--pwfile='+passfile])
 await run('pg_ctl',['-D',data,'-l',join(carpeta,'postgres.log'),'-o',`-h 127.0.0.1 -p ${port}`,'-w','start']);iniciado=true
 const admin=new pg.Client({host:'127.0.0.1',port,user:env.PGUSER,password,database:'postgres'})
 try{await admin.connect();await admin.query('CREATE DATABASE "'+nombre+'" TEMPLATE template0')}finally{await admin.end()}
 await run('psql',['--no-password','--single-transaction','--set=ON_ERROR_STOP=1','--file='+join(origen,'restaurar.sql')])
 db=new pg.Client({host:'127.0.0.1',port,user:env.PGUSER,password,database:nombre});await db.connect();await db.query("set timezone='UTC'; set datestyle='ISO, MDY'")
 const tablas=await huellasTablas(db)
 if(JSON.stringify(tablas)!==JSON.stringify(manifiesto.tablas))throw Error('Conteos o huellas de tablas no coinciden')
 const seguridad=JSON.parse(await readFile(join(origen,'seguridad.json'),'utf8'))
 for(const s of seguridad.secuencias){const q='"'+s.schemaname.replaceAll('"','""')+'"."'+s.sequencename.replaceAll('"','""')+'"';const actual=(await db.query('select last_value::text,is_called from '+q)).rows[0];if(actual.last_value!==s.last_value||actual.is_called!==s.is_called)throw Error('Secuencia no coincide')}
 const politicas=(await db.query('select schemaname,tablename,policyname,permissive,roles,cmd,qual,with_check from pg_policies where schemaname=any($1) order by 1,2,3',[manifiesto.esquemas])).rows
 if(JSON.stringify(politicas)!==JSON.stringify(seguridad.politicas))throw Error('Políticas no coinciden')
 const rls=(await db.query(`select n.nspname as esquema,c.relname as tabla,c.relrowsecurity as rls,c.relforcerowsecurity as forzar_rls,c.relacl::text as acl from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname=any($1) and c.relkind in ('r','p') order by 1,2`,[manifiesto.esquemas])).rows
 // El orden textual de un aclitem no es significativo. No se ocultan cambios de otorgante.
 const propietarios=(await db.query(`select n.nspname||'.'||c.relname as tabla,pg_get_userbyid(c.relowner) as propietario from pg_class c join pg_namespace n on n.oid=c.relnamespace where n.nspname=any($1) and c.relkind in ('r','p')`,[manifiesto.esquemas])).rows
 const normalizar=rows=>rows.map(r=>{const owner=propietarios.find(p=>p.tabla===r.esquema+'.'+r.tabla)?.propietario;return {...r,acl:r.acl===null?[owner+'=arwdDxtm/'+owner]:r.acl.slice(1,-1).split(',').sort()}})
 if(JSON.stringify(normalizar(rls))!==JSON.stringify(normalizar(seguridad.seguridad))){await privado(join(carpeta,'diferencias-acl.json'),{origen:seguridad.seguridad,destino:rls});throw Error('RLS o ACL no coinciden; detalle privado')}
 const destino=join(carpeta,'storage');await mkdir(destino)
 for(const obj of storage.objetos){const out=dentroDe(destino,join(destino,obj.bucket_id,obj.name));await mkdir(dirname(out),{recursive:true});await copyFile(join(origen,'objetos',obj.archivo),out);if(sha(await readFile(out))!==obj.sha256)throw Error('Objeto restaurado no coincide')}
 const referencias=JSON.parse(await readFile(join(origen,'referencias.json'),'utf8')),faltantes=[]
 for(const r of referencias){const valores=r.valor.match(/https:\/\/[^\s"<>]+\/storage\/v1\/object\/(?:public|sign)\/[^\s"<>]+/g)||[];if(r.columna==='avatar_url'&&r.valor.startsWith('iam/avatares/'))valores.push('cc-archivos-privados/'+r.valor)
  for(const valor of valores){let ruta=valor;try{if(valor.startsWith('https:'))ruta=decodeURIComponent(new URL(valor).pathname.replace(/^\/storage\/v1\/object\/(public|sign)\//,''))}catch{faltantes.push({tabla:r.tabla,columna:r.columna});continue}if(!storage.objetos.some(o=>o.bucket_id+'/'+o.name===ruta))faltantes.push({tabla:r.tabla,columna:r.columna})}
 }
 // La auditoría conserva referencias anteriores; no prueba la existencia actual de esos objetos.
 // No son referencias operativas ni autorización para recrear o borrar objetos.
 const historicas=faltantes.filter(r=>r.tabla==='auditoria'),operativas=faltantes.filter(r=>r.tabla!=='auditoria')
 if(operativas.length)throw Error('Hay referencias operativas a objetos no incluidos; revisar evidencia privada')
 const fk=(await db.query("select count(*)::int as total,count(*) filter(where not convalidated)::int as no_validadas from pg_constraint where contype='f'")).rows[0]
 resultado={...resultado,correcto:true,tablas:tablas.length,filas:tablas.reduce((n,t)=>n+Number(t.filas),0),secuencias:seguridad.secuencias.length,politicas:politicas.length,aclTablas:rls.length,clavesForaneas:fk,objetos:storage.objetos.length,referencias:referencias.length,referenciasOperativasFaltantes:0,referenciasHistoricasSinObjeto:historicas.length,limites:'PostgreSQL y archivos locales. No restaura servicios Auth/Storage de Supabase ni sus secretos; no acredita HTTPS/Plesk. Roles restaurados NOLOGIN; ningún worker ni correo.'}
}catch(e){resultado.error=e.message;process.exitCode=1}
finally{await db?.end().catch(()=>{});if(iniciado){try{await run('pg_ctl',['-D',data,'-m','fast','-w','stop']);resultado.instanciaDetenida=true}catch{resultado.instanciaDetenida=false;process.exitCode=1}}await privado(join(carpeta,'resultado.json'),resultado);console.log(JSON.stringify(resultado))}
