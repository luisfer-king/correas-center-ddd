import{createHash,randomBytes,createCipheriv}from'node:crypto'
export const hashToken=(s:string)=>createHash('sha256').update(s).digest('hex')
export function crearTokensSuscripcion(clave:string|undefined){
 if(!clave||!/^[-_A-Za-z0-9]{43}$/.test(clave))throw Error('Falta clave privada CRM_TOKEN_KEY')
 const confirmar=randomBytes(32).toString('base64url'),baja=randomBytes(32).toString('base64url'),iv=randomBytes(12)
 const cipher=createCipheriv('aes-256-gcm',Buffer.from(clave,'base64url'),iv)
 const bytes=Buffer.concat([cipher.update(JSON.stringify({confirmar,baja}),'utf8'),cipher.final(),cipher.getAuthTag()])
 return{confirmarHash:hashToken(confirmar),bajaHash:hashToken(baja),secreto:{v:1,iv:iv.toString('base64url'),datos:bytes.toString('base64url')}}
}
