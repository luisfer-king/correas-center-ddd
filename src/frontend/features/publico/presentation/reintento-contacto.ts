const claveStorage='correas-contacto-reintento-v1'
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i

/** Solo la huella SHA-256 y el UUID se guardan; el cuerpo permanece en memoria. */
export function crearReintentoContacto(){
 let actual:{cuerpo:string;solicitudId:string}|undefined
 function limpiar(){
  actual=undefined
  try{sessionStorage.removeItem(claveStorage)}catch{/* El navegador puede bloquear storage. */}
 }
 return {
  limpiar,
  cambiar(){if(actual)limpiar()},
  async obtener(datos:unknown){
   const cuerpo=JSON.stringify(datos)
   if(actual?.cuerpo===cuerpo)return actual.solicitudId
   let huella:string|undefined
   try{
    const digest=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(cuerpo))
    huella=Array.from(new Uint8Array(digest),b=>b.toString(16).padStart(2,'0')).join('')
   }catch{/* Sin Web Crypto digest, el reintento conserva su identidad en memoria. */}
   let solicitudId:string|undefined
   if(huella){
    try{
     const guardado=JSON.parse(sessionStorage.getItem(claveStorage)||'null')
     if(guardado?.huella===huella&&typeof guardado.solicitudId==='string'&&uuid.test(guardado.solicitudId))solicitudId=guardado.solicitudId
    }catch{/* Un registro inválido o storage bloqueado no impide enviar. */}
   }
   solicitudId??=crypto.randomUUID()
   actual={cuerpo,solicitudId}
   if(huella){try{sessionStorage.setItem(claveStorage,JSON.stringify({huella,solicitudId}))}catch{/* Se conserva en memoria. */}}
   return solicitudId
  },
 }
}
