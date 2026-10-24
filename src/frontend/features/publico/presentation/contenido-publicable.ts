import type { AtributoPublico } from '../../../../shared/publico/catalogo'
import type { SeccionPublicada } from '../../../../shared/publico/cms'
import { hayHtmlCms } from './html-cms'
import { imagenPublica } from './imagen-publica'
export const hayTextoPublico=(valor:string|null|undefined):boolean=>Boolean(valor?.replace(/[\s\u200B-\u200D\uFEFF]+/g,'').length)
export const atributosConContenido=(atributos:AtributoPublico[])=>atributos.filter(a=>a.valor!==null&&(typeof a.valor!=='string'||hayTextoPublico(a.valor)))
export const seccionConContenido=(s:SeccionPublicada)=>hayTextoPublico(s.titulo)||hayTextoPublico(s.subtitulo)||hayHtmlCms(s.descripcion)||Boolean(imagenPublica(s.imagen))||typeof s.metadata.stats==='number'||(typeof s.metadata.stats==='string'&&hayTextoPublico(s.metadata.stats))
