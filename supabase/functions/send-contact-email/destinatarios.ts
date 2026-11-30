// Reglas confirmadas por el propietario; el navegador nunca elige estos valores.
export const destinatariosComerciales = ['ventas@correascenter.com','luis.gallegos@correascenter.com'] as const
export function destinatariosContacto(modo:string|undefined,pruebaJson?:string){
 if(modo==='prueba'){
  const to:unknown=JSON.parse(pruebaJson??'null')
  if(!Array.isArray(to)||to.length!==1||typeof to[0]!=='string')throw Error('Configurar un único destinatario privado de prueba')
  return to as string[]
 }
 if(modo==='operativo')return [...destinatariosComerciales]
 throw Error('Modo de correo no configurado')
}
