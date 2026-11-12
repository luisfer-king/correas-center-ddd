import type { EmpresaPublica } from './comun.js'
import type { ConfiguracionPublica, SeccionPublicada } from './cms.js'
export interface InicioDocumento { empresa: EmpresaPublica; configuracion: ConfiguracionPublica; secciones: SeccionPublicada[] }
const prefijo='https://waeagbxknzkygvhpijcq.supabase.co/storage/v1/object/public/cc-imagenes-publicas/cms/contenidos-seccion/'
/** Solo datos que ya publica la API. No es sesión, autoridad IAM ni caché compartida entre usuarios. */
export function cabeceraInicio(d: InicioDocumento) {
 const json=JSON.stringify({version:1,empresa:d.empresa,configuracion:d.configuracion,secciones:d.secciones}).replace(/</g,'\\u003c').replace(/\u2028/g,'\\u2028').replace(/\u2029/g,'\\u2029')
 if(new TextEncoder().encode(json).byteLength>128*1024)return '' // El cliente conserva su consulta paginada completa; no se trunca.
 const primera=d.secciones.find(s=>s.tipo.toLowerCase()==='hero'),imagen=primera?.imagen??''
 const nombre=imagen.startsWith(prefijo)?imagen.slice(prefijo.length):''
 const preload=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|webp)$/.test(nombre)
  ? `<link rel="preload" as="image" href="/api/publico/imagenes/banner/960/${nombre}" media="(max-width: 639px)" fetchpriority="high">\n<link rel="preload" as="image" href="/api/publico/imagenes/banner/1600/${nombre}" media="(min-width: 640px)" fetchpriority="high">\n` : ''
 return preload+`<script type="application/json" id="cc-inicio-publico">${json}</script>`
}
