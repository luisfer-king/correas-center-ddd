import {readFileSync}from'node:fs'
import {resolve}from'node:path'
import { leerCaProduccion, rechazarConfiguracion, validarConexionProduccion } from './configuracion-produccion.js'
export function conexionOperativa(url:string,caFile=process.env.OPERATIVO_CA_FILE){
 let u: URL
 try { u=new URL(url) } catch { return rechazarConfiguracion('DATABASE_URL debe ser una conexión PostgreSQL válida, sin compartir su valor') }
 const ref='waeagbxknzkygvhpijcq'
 if(process.env.NODE_ENV==='production'){
  validarConexionProduccion(u,'cc_operativo_runtime',ref)
  if(!caFile)rechazarConfiguracion('Falta OPERATIVO_CA_FILE para TLS del runtime')
 }
 const direct=u.hostname===`db.${ref}.supabase.co`&&(!u.port||u.port==='5432')
 const session=u.hostname.endsWith('.pooler.supabase.com')&&u.port==='5432'&&decodeURIComponent(u.username).endsWith('.'+ref)
 if(!['postgres:','postgresql:'].includes(u.protocol)||(!direct&&!session)||u.searchParams.get('sslmode')!=='verify-full'||u.pathname!=='/postgres'||!caFile)throw new Error('Destino operativo requiere proyecto nuevo, Session/directo5432 y TLS verify-full con CA')
 for(const key of [...u.searchParams.keys()])if(key.toLowerCase().startsWith('ssl')||key==='schema')u.searchParams.delete(key)
 return {connectionString:u.toString(),ssl:{ca:process.env.NODE_ENV==='production'?leerCaProduccion(caFile,'runtime'):readFileSync(resolve(caFile),'utf8'),rejectUnauthorized:true},max:5,connectionTimeoutMillis:15000,idleTimeoutMillis:10000}
}
