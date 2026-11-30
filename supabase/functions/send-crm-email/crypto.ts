const bytes=(s:string)=>Uint8Array.from(atob(s.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0))
export async function abrirTokens(clave:string|undefined,secreto:unknown){
 if(!clave||!/^[-_A-Za-z0-9]{43}$/.test(clave)||!secreto||typeof secreto!=='object')throw Error('Cifrado no configurado')
 const s=secreto as {v?:unknown;iv?:unknown;datos?:unknown}
 if(s.v!==1||typeof s.iv!=='string'||!/^[-_A-Za-z0-9]{16}$/.test(s.iv)||typeof s.datos!=='string'||!/^[-_A-Za-z0-9]{100,1024}$/.test(s.datos))throw Error('Cifrado inválido')
 const key=await crypto.subtle.importKey('raw',bytes(clave),{name:'AES-GCM'},false,['decrypt'])
 const texto=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes(s.iv)},key,bytes(s.datos))
 const d=JSON.parse(new TextDecoder().decode(texto)) as {confirmar?:unknown;baja?:unknown}
 if(![d.confirmar,d.baja].every(t=>typeof t==='string'&&/^[-_A-Za-z0-9]{43}$/.test(t)))throw Error('Token inválido')
 return d as {confirmar:string;baja:string}
}
