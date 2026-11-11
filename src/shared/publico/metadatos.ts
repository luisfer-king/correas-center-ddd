export interface SeoPaginaPublica { titulo?:string; descripcion?:string; imagen?:string }
export interface SeoPublico extends SeoPaginaPublica { urlSitio?:string; paginas?:Record<string,SeoPaginaPublica> }
// Dominio final solicitado por el propietario; no habilita publicación/indexación.
export const esRutaPrivadaSeo=(ruta:string)=>/^\/(portal|suscripcion)(\/|$)/i.test(ruta)
export const sitioPublicoPrevisto='https://www.correascenter.com'
export const esOrigenPublicoAutorizado=(valor:string)=>['https://correascenter.com',sitioPublicoPrevisto].includes(valor)
export const textoSeo=(s:string)=>s.replace(/[\s\u200B-\u200D\uFEFF]+/g,' ').trim().slice(0,160)
export function urlMetadatos(valor:string|null|undefined,base?:string):string|null {
 if(!valor?.trim())return null
 try{const u=new URL(valor,base),host=u.hostname.toLowerCase()
  if(u.protocol!=='https:'||u.username||u.password||host==='localhost'||host.endsWith('.localhost')||host.endsWith('.local')||host.endsWith('.test')||!host.includes('.')||/^\d+(?:\.\d+){3}$/.test(host)||host.includes(':')||u.pathname.includes('/object/sign/')||[...u.searchParams.keys()].some(k=>/token|signature|password|secret|authorization/i.test(k)))return null
  u.hash='';return u.href
 }catch{return null}
}
export function leerSeoPublico(valores:Map<string,string>):SeoPublico|undefined {
 const campos=(o:Record<string,unknown>):SeoPaginaPublica=>({...(typeof o.titulo==='string'&&textoSeo(o.titulo)?{titulo:textoSeo(o.titulo)}:{}),...(typeof o.descripcion==='string'&&textoSeo(o.descripcion)?{descripcion:textoSeo(o.descripcion)}:{}),...(typeof o.imagen==='string'&&urlMetadatos(o.imagen)?{imagen:urlMetadatos(o.imagen)!}:{})})
 const s:SeoPublico=campos({titulo:valores.get('seo_titulo'),descripcion:valores.get('seo_descripcion'),imagen:valores.get('seo_imagen')})
 const url=urlMetadatos(valores.get('seo_url_sitio'));if(url)s.urlSitio=new URL(url).origin
 try{const raw=JSON.parse(valores.get('seo_paginas')||'{}');if(raw&&typeof raw==='object'&&!Array.isArray(raw)){const paginas:Record<string,SeoPaginaPublica>={};for(const[ruta,v]of Object.entries(raw).slice(0,100)){if(/^\/(?!\/)/.test(ruta)&&!/[?#]/.test(ruta)&&!esRutaPrivadaSeo(ruta)&&v&&typeof v==='object'&&!Array.isArray(v)){const c=campos(v as Record<string,unknown>);if(Object.keys(c).length)paginas[ruta.replace(/\/+$/,'')||'/']=c}}if(Object.keys(paginas).length)s.paginas=paginas}}catch{/* No publicar configuración inválida en crudo. */}
 return Object.keys(s).length?s:undefined
}
