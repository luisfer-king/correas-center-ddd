import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises'
import {dirname,resolve} from 'node:path'
import sharp from 'sharp'
import {createClient} from '@supabase/supabase-js'
import {conexiones45} from './operativo-entorno.js'
import {BUCKET_IMAGENES,BUCKET_PRIVADO,URL_STORAGE,shaImagen} from '../src/backend/shared/imagenes/supabase-imagenes.js'
const {remote,auth}=conexiones45()
if(auth.SUPABASE_URL!==URL_STORAGE||!auth.SUPABASE_SECRET_KEY)throw Error('Proyecto Storage inválido')
const sdk=createClient(URL_STORAGE,auth.SUPABASE_SECRET_KEY,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(url,init)=>fetch(url,{...init,signal:AbortSignal.timeout(30000)})}})
const inv=JSON.parse(await readFile('backup/fase5/inventario.json','utf8'))
const manifiesto:{origen:string;clave:string;bucket:string;bytes:number;sha256:string;url:string;verificado:boolean}[]=[]
const referencias:typeof inv.referencias=[]
let etapa='validar',conectado=false,actualizadas=0,reutilizados=0
try{
 const {data:buckets,error:be}=await sdk.storage.listBuckets();if(be)throw Error('No se pueden consultar buckets')
 for(const [id,publico]of [[BUCKET_IMAGENES,true],[BUCKET_PRIVADO,false]] as const){const old=buckets?.find(b=>b.id===id);if(old){if(old.public!==publico||Number(old.file_size_limit)!==8388608||JSON.stringify([...(old.allowed_mime_types??[])].sort())!==JSON.stringify(['image/jpeg','image/png','image/webp'].sort()))throw Error('Bucket existente incompatible')}else {const {error}=await sdk.storage.createBucket(id,{public:publico,fileSizeLimit:8388608,allowedMimeTypes:['image/png','image/jpeg','image/webp']});if(error)throw Error('No se pudo crear bucket')}}
 for(const a of inv.archivos){
  etapa='transferir'
  const datos=await readFile(a.origen);if(shaImagen(datos)!==a.sha256||datos.length!==a.bytes)throw Error('Origen cambió desde inventario')
  const relativo=(a.contexto==='crm'?'logos/':'')+a.relativo
  if(!/^[a-z-]+\/[0-9a-f-]{36}\.(png|jpg|webp)$/.test(relativo))throw Error('Nombre original no permitido')
  const meta=await sharp(datos,{limitInputPixels:24000000,failOn:'error'}).metadata();if(!['png','jpeg','webp'].includes(meta.format??'')||(meta.pages??1)!==1||datos.length>8388608)throw Error('Formato original no permitido')
  await sharp(datos,{limitInputPixels:24000000,failOn:'error'}).stats()
  const clave=a.contexto+'/'+relativo,url=`${URL_STORAGE}/storage/v1/object/public/${BUCKET_IMAGENES}/${clave}`
  const destino=sdk.storage.from(BUCKET_IMAGENES)
  const prev=await destino.download(clave)
  if(prev.data){if(shaImagen(Buffer.from(await prev.data.arrayBuffer()))!==a.sha256)throw Error('Colisión de objeto: no sobrescribir');reutilizados++}else {
   if(!prev.error||!['404','400'].includes(String(prev.error.statusCode)))throw Error('No se pudo comprobar ausencia del objeto')
   const {error}=await destino.upload(clave,datos,{upsert:false,contentType:meta.format==='jpeg'?'image/jpeg':'image/'+meta.format,cacheControl:'31536000'});if(error)throw Error('Transferencia incompleta')
  }
  const response=await fetch(url,{signal:AbortSignal.timeout(30000)});if(!response.ok||shaImagen(Buffer.from(await response.arrayBuffer()))!==a.sha256)throw Error('Verificación pública fallida')
  const copia=resolve('backup/fase5/archivos',clave);await mkdir(dirname(copia),{recursive:true});await copyFile(a.origen,copia)
  manifiesto.push({origen:a.origen,clave,bucket:BUCKET_IMAGENES,bytes:a.bytes,sha256:a.sha256,url,verificado:true})
  await writeFile('backup/fase5/manifiesto.json',JSON.stringify(manifiesto,null,2),{mode:0o600})
 }
 etapa='referencias'
 for(const r of inv.referencias){const u=new URL(r.valor,'http://local'),m=u.pathname.match(/^\/api\/public\/(catalogo|cms)\/imagenes\/(.+)$/)||u.pathname.match(/^\/api\/public\/(crm)\/(logos\/.+)$/);if(!m)throw Error('Referencia no reconocida')
  const archivo=manifiesto.find(a=>a.clave===m[1]+'/'+m[2]);if(!archivo)throw Error('Referencia sin archivo verificado')
  referencias.push({...r,nuevo:archivo.url})
 }
 await writeFile('backup/fase5/referencias.json',JSON.stringify(referencias,null,2),{mode:0o600})
 await remote.connect();conectado=true;await remote.query('begin')
 for(const r of referencias){if(!['cc_catalogo','cc_cms','cc_crm'].includes(r.esquema)||!['categorias','industrias','marcas','productos','servicios','contenido_seccion','empresas'].includes(r.tabla)||!['imagen','logo'].includes(r.columna))throw Error('Identificador inválido')
  const actual=await remote.query(`select "${r.columna}" as valor from "${r.esquema}"."${r.tabla}" where id=$1 for update`,[r.id]);if(actual.rows[0]?.valor===r.nuevo)continue;if(actual.rows[0]?.valor!==r.valor)throw Error('Referencia cambió: se conserva sin sobrescribir')
  await remote.query(`update "${r.esquema}"."${r.tabla}" set "${r.columna}"=$1 where id=$2`,[r.nuevo,r.id]);actualizadas++
 }
 await remote.query('commit')
 await writeFile('backup/fase5/resultado-migracion.json',JSON.stringify({fecha:new Date().toISOString(),archivos:manifiesto.length,referencias:referencias.length,actualizadas,reutilizados,completado:true},null,2))
 console.log(JSON.stringify({archivosVerificados:manifiesto.length,objetosReutilizados:reutilizados,referenciasProcesadas:referencias.length,referenciasActualizadas:actualizadas,originalesConservados:true}))
}catch{if(conectado)await remote.query('rollback');console.error('Migración Storage detenida en '+etapa+'; conserva manifiesto y originales, no elimina objetos.');process.exitCode=1}finally{await remote.end()}
