import {randomUUID} from 'node:crypto'
export function revisionClaveAuth(password?:string){
 if(password!==undefined && Buffer.byteLength(password,'utf8')>72)throw new Error('Contraseña nueva inválida: Supabase Auth admite hasta 72 bytes UTF-8')
 return 'supabase:v1:' + randomUUID()
}
/** Solo proveedor local; el runtime Plesk no instala ni carga este módulo nativo. */
export async function hashLocal(password:string){
 const a=await import('argon2')
 return a.hash(password,{type:a.argon2id,memoryCost:19456,timeCost:2,parallelism:1})
}
export async function verificarLocal(hash:string,password:string){
 if(!hash.startsWith('$argon2id$'))return false
 return (await import('argon2')).verify(hash,password)
}
