import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { esRutaPrivadaSeo, sitioPublicoPrevisto, textoSeo, urlMetadatos, type SeoPublico } from '../../../../shared/publico/metadatos'
import { paginasPublicas } from './datos-marco-publico'
import { actualizarDatosEstructurados, retirarDatosEstructurados } from './datos-estructurados-dom'
const claves=['description','robots','twitter:card','twitter:title','twitter:description','twitter:image','twitter:image:alt']
const propiedades=['og:title','og:description','og:type','og:locale','og:site_name','og:url','og:image','og:image:alt']
/** Un único propietario de las etiquetas, también para acceso/recuperación y suscripción. */
export function MetadatosPublicos() {
 const {pathname}=useLocation()
 useEffect(()=>{
  const unico=(selector:string,crear:()=>Element)=>{const nodos=[...document.head.querySelectorAll(selector)];const nodo=nodos.shift()??crear();nodos.forEach(n=>n.remove());return nodo}
  const meta=(clave:string,valor:string|undefined,propiedad=false)=>{const atributo=propiedad?'property':'name',selector=`meta[${atributo}="${clave}"]`;if(!valor){document.head.querySelectorAll(selector).forEach(e=>e.remove());return}const e=unico(selector,()=>{const n=document.createElement('meta');n.setAttribute(atributo,clave);document.head.append(n);return n});if(e.getAttribute('content')!==valor)e.setAttribute('content',valor)}
  const actualizar=()=>{
   document.documentElement.lang='es-BO'
   const privado=esRutaPrivadaSeo(pathname),candidato=document.getElementById('contenido-publico'),main=candidato?.dataset.metaRuta===pathname?candidato:null
   const empresa=textoSeo(main?.dataset.metaEmpresa||'Correas Center')
   let seo:SeoPublico={};try{seo=JSON.parse(main?.dataset.metaSeo||'{}')}catch{/* Sin usar configuración inválida. */}
   const ruta=pathname.replace(/\/+$/,'')||'/',config=seo.paginas?.[ruta]
   const h1=privado?null:main?.querySelector('h1'),nombre=textoSeo(h1?.textContent||paginasPublicas.find(p=>p.ruta===ruta)?.nombre||'Correas Center')
   const estadoAusente=textoSeo(main?.querySelector('.catalogo-vacio h2')?.textContent||'')
   const ausente=/^(Página no encontrada|Recurso no disponible|No se pudo cargar el sitio)$/.test(estadoAusente||nombre)
   const titulo=privado?(/^\/portal(\/|$)/i.test(pathname)?'Portal | Correas Center':'Suscripción | Correas Center'):(config?.titulo||(ruta==='/'&&seo.titulo)||nombre)+(nombre===empresa&&!config?.titulo?'':' | '+empresa)
   document.title=titulo
   const cabecera=h1?.closest('header'),p=cabecera?.querySelector('p:not([role])')
   const descripcion=privado||ausente?undefined:config?.descripcion||textoSeo(p?.textContent||'')||seo.descripcion
   const base=urlMetadatos(seo.urlSitio)||sitioPublicoPrevisto
   const canonical=privado||ausente||ruta==='/search'?null:urlMetadatos(new URL(base).origin+ ruta)
   const imagen=privado||ausente?null:urlMetadatos(config?.imagen||cabecera?.querySelector('img')?.getAttribute('src')||seo.imagen||main?.dataset.metaLogo,base)
   const n:Record<string,string|undefined>={description:descripcion,robots:privado?'noindex,nofollow':'noindex,follow','twitter:card':privado?undefined:'summary','twitter:title':privado?undefined:titulo,'twitter:description':descripcion,'twitter:image':imagen||undefined,'twitter:image:alt':imagen?nombre:undefined}
   const o:Record<string,string|undefined>={'og:title':privado?undefined:titulo,'og:description':descripcion,'og:type':privado?undefined:'website','og:locale':privado?undefined:'es_BO','og:site_name':privado?undefined:empresa,'og:url':canonical||undefined,'og:image':imagen||undefined,'og:image:alt':imagen?nombre:undefined}
   claves.forEach(k=>meta(k,n[k]));propiedades.forEach(k=>meta(k,o[k],true))
   if(canonical){const e=unico('link[rel="canonical"]',()=>{const n=document.createElement('link');n.setAttribute('rel','canonical');document.head.append(n);return n});if(e.getAttribute('href')!==canonical)e.setAttribute('href',canonical)}else document.head.querySelectorAll('link[rel="canonical"]').forEach(e=>e.remove())
   actualizarDatosEstructurados(privado ? null : main, ruta, base, ausente)
  }
  claves.filter(k=>k!=='robots').forEach(k=>meta(k,undefined));propiedades.forEach(k=>meta(k,undefined,true));document.head.querySelectorAll('link[rel="canonical"]').forEach(e=>e.remove())
  retirarDatosEstructurados();actualizar()
  if(esRutaPrivadaSeo(pathname))return
  const observer=typeof MutationObserver==='undefined'?null:new MutationObserver(actualizar)
  observer?.observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:['data-meta-ruta','data-meta-empresa','data-meta-seo','data-meta-logo','src']})
  return()=>{observer?.disconnect();retirarDatosEstructurados()}
 },[pathname])
 return null
}
