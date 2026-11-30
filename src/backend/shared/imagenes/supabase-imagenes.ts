import {randomUUID,createHash} from 'node:crypto'
import {createClient} from '@supabase/supabase-js'
import {ImagenInvalida,normalizarImagen} from './almacen-imagenes.js'
import type {PuertoImagenes} from './puerto-imagenes.js'
export const BUCKET_IMAGENES='cc-imagenes-publicas'
export const BUCKET_PRIVADO='cc-archivos-privados'
export const URL_STORAGE='https://waeagbxknzkygvhpijcq.supabase.co'
export const shaImagen=(b:Buffer)=>createHash('sha256').update(b).digest('hex')
export class FalloAlmacenImagenes extends Error {}
export class SupabaseImagenes implements PuertoImagenes {
 private sdk
 constructor(private contexto:'catalogo'|'cms'|'crm',private recursos:readonly string[],env:Record<string,string|undefined>=process.env){
  if(env.SUPABASE_URL!==URL_STORAGE||!env.SUPABASE_SECRET_KEY)throw new Error('Storage requiere credencial privada del proyecto nuevo')
  this.sdk=createClient(URL_STORAGE,env.SUPABASE_SECRET_KEY,{auth:{persistSession:false,autoRefreshToken:false},global:{fetch:(url,init)=>fetch(url,{...init,signal:AbortSignal.timeout(30000)})}})
 }
 clave(recurso:string,nombre:string){
  if(!this.recursos.includes(recurso)||!/^[a-z-]+$/.test(recurso)||!(/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|webp)$/).test(nombre))throw new ImagenInvalida('Destino de imagen no permitido.')
  return `${this.contexto}/${recurso}/${nombre}`
 }
 urlPublica(recurso:string,nombre:string){return `${URL_STORAGE}/storage/v1/object/public/${BUCKET_IMAGENES}/${this.clave(recurso,nombre)}`}
 async guardar(recurso:string,base64:string){
  const nombre=`${randomUUID()}.png`,clave=this.clave(recurso,nombre)
  if(this.contexto==='crm'&&Buffer.byteLength(base64,'base64')>2*1024*1024)throw new ImagenInvalida('El logo debe ocupar hasta 2 MB.')
  const datos=await normalizarImagen(base64)
  if(this.contexto==='crm'&&datos.length>2*1024*1024)throw new ImagenInvalida('Reduce el logo a 2 MB.')
  const {error}=await this.sdk.storage.from(BUCKET_IMAGENES).upload(clave,datos,{contentType:'image/png',upsert:false,cacheControl:'31536000'})
  if(error)throw new FalloAlmacenImagenes('No se pudo transferir la imagen. No se cambió el registro; vuelve a intentar.')
  const verificado=await this.leer(recurso,nombre)
  if(shaImagen(verificado)!==shaImagen(datos))throw new FalloAlmacenImagenes('No se pudo verificar la imagen. El registro no se ha actualizado.')
  return nombre
 }
 async leer(recurso:string,nombre:string){
  const {data,error}=await this.sdk.storage.from(BUCKET_IMAGENES).download(this.clave(recurso,nombre))
  if(error||!data){const fallo=new FalloAlmacenImagenes('No se pudo leer la imagen. Vuelve a intentar.');if(error&&['400','404'].includes(String(error.statusCode)))throw Object.assign(fallo,{code:'ENOENT'});throw fallo}
  return Buffer.from(await data.arrayBuffer())
 }
}
