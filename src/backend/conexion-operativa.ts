import {readFileSync}from'node:fs'
import {resolve}from'node:path'
export function conexionOperativa(url:string,caFile=process.env.OPERATIVO_CA_FILE){
 if(process.env.NODE_ENV==='production')throw new Error('Ensayo operativo exclusivo de desarrollo')
 const u=new URL(url),ref='waeagbxknzkygvhpijcq'
 const direct=u.hostname===`db.${ref}.supabase.co`&&(!u.port||u.port==='5432')
 const session=u.hostname.endsWith('.pooler.supabase.com')&&u.port==='5432'&&decodeURIComponent(u.username).endsWith('.'+ref)
 if(!['postgres:','postgresql:'].includes(u.protocol)||(!direct&&!session)||u.searchParams.get('sslmode')!=='verify-full'||u.pathname!=='/postgres'||!caFile)throw new Error('Destino operativo requiere proyecto nuevo, Session/directo5432 y TLS verify-full con CA')
 for(const key of [...u.searchParams.keys()])if(key.toLowerCase().startsWith('ssl')||key==='schema')u.searchParams.delete(key)
 return {connectionString:u.toString(),ssl:{ca:readFileSync(resolve(caFile),'utf8'),rejectUnauthorized:true},max:5,connectionTimeoutMillis:15000,idleTimeoutMillis:10000}
}
