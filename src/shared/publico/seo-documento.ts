import {esRutaPrivadaSeo,textoSeo,urlMetadatos,type SeoPublico} from './metadatos.js'

export const paginasSeoPublicas=[
 {ruta:'/',nombre:'Inicio'},{ruta:'/products',nombre:'Productos'},{ruta:'/applications',nombre:'Industrias'},
 {ruta:'/services',nombre:'Servicios'},{ruta:'/contact',nombre:'Contacto'},{ruta:'/about',nombre:'Nosotros'},
 {ruta:'/branches',nombre:'Sucursales'},{ruta:'/privacy',nombre:'Privacidad'},{ruta:'/terms',nombre:'Términos y condiciones'},
 {ruta:'/search',nombre:'Buscar'},
]
export function robotsPagina(ruta:string,publicacion:boolean,ausente=false){
 if(esRutaPrivadaSeo(ruta)||ausente||ruta==='/search')return 'noindex,nofollow'
 return publicacion?'index,follow':'noindex,follow'
}
export function metadatosDocumento(d:{ruta:string;base:string;empresa:string;seo?:SeoPublico;nombre:string;descripcion?:string|null;imagen?:string|null;logo?:string|null;publicacion:boolean;ausente?:boolean}){
 const privado=esRutaPrivadaSeo(d.ruta),oculto=privado||d.ausente,config=d.seo?.paginas?.[d.ruta]
 const nombre=textoSeo(d.nombre),empresa=textoSeo(d.empresa),titulo=privado?(d.ruta.startsWith('/portal')?'Portal | Correas Center':'Suscripción | Correas Center'):d.ausente?nombre:(config?.titulo||(d.ruta==='/'&&d.seo?.titulo)||nombre)+(nombre===empresa&&!config?.titulo?'':' | '+empresa)
 const descripcion=oculto?undefined:config?.descripcion||textoSeo(d.descripcion||'')||d.seo?.descripcion
 const canonical=oculto||d.ruta==='/search'?null:urlMetadatos(d.ruta,d.base)
 const imagen=oculto?null:urlMetadatos(config?.imagen||d.imagen||d.seo?.imagen||d.logo,d.base)
 return {titulo,descripcion,canonical,imagen,robots:robotsPagina(d.ruta,d.publicacion,!!d.ausente),empresa,nombre,privado:!!oculto}
}
export const escaparHtml=(s:string)=>s.replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]!))
export function cabeceraSeo(m:ReturnType<typeof metadatosDocumento>,publicacion:boolean,estructurados:unknown){
 const tag=(k:string,v:string|undefined|null,prop=false)=>v?`<meta ${prop?'property':'name'}="${k}" content="${escaparHtml(v)}">`:''
 return [`<title>${escaparHtml(m.titulo)}</title>`,tag('description',m.descripcion),tag('robots',m.robots),tag('cc-indexacion',publicacion?'publico':'prueba'),tag('theme-color','#B00020'),
  m.canonical?`<link rel="canonical" href="${escaparHtml(m.canonical)}">`:'',
  ...(!m.privado?[tag('og:type','website',true),tag('og:locale','es_BO',true),tag('og:site_name',m.empresa,true),tag('og:title',m.titulo,true),tag('og:description',m.descripcion,true),tag('og:url',m.canonical,true),tag('og:image',m.imagen,true),tag('og:image:alt',m.imagen?m.nombre:null,true),tag('twitter:card',m.imagen?'summary_large_image':'summary'),tag('twitter:title',m.titulo),tag('twitter:description',m.descripcion),tag('twitter:image',m.imagen),tag('twitter:image:alt',m.imagen?m.nombre:null)]:[]),
  estructurados?`<script id="cc-datos-estructurados" type="application/ld+json">${JSON.stringify(estructurados).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029')}</script>`:''].filter(Boolean).join('\n')
}
export function insertarCabecera(html:string,head:string){
 // Solo etiquetas de las que es propietario el adaptador SEO. Conserva charset, viewport, assets y favicon.
 return html.replace(/<title\b[^>]*>[\s\S]*?<\/title>/gi,'').replace(/<meta\b[^>]*(?:name|property)=["'](?:description|robots|cc-indexacion|theme-color|og:[^"']+|twitter:[^"']+)["'][^>]*>/gi,'').replace(/<link\b[^>]*rel=["']canonical["'][^>]*>/gi,'').replace(/<script\b[^>]*id=["']cc-datos-estructurados["'][^>]*>[\s\S]*?<\/script>/gi,'').replace('</head>',head+'\n</head>')
}
