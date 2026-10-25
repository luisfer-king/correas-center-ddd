import type { CategoriaPublica, DetalleProductoPublico } from '../../../../shared/publico/catalogo'
import type { MenuPublicado } from '../../../../shared/publico/cms'
import { normalizarRutaPublica } from '../presentation/datos-marco-publico'
import { consultarProductosPublico } from '../../catalog/api/publico/cliente-productos'
import { consultarCategoriasPublico } from '../../catalog/api/publico/cliente-categorias'
import { consultarDetalleProductoPublico } from '../../catalog/api/publico/cliente-detalle-producto'
import { todasLasPaginas } from './cliente-marco-publico'
import { cargarPublico } from './cache-publica'

export const productosCatalogo = (signal?: AbortSignal) => cargarPublico('catalogo-productos', () => todasLasPaginas(consultarProductosPublico), signal)
export const detalleProducto = (slug: string, signal?: AbortSignal) => cargarPublico('producto:'+slug, () => consultarDetalleProductoPublico(slug), signal)
export const detalleCategoria = (productoSlug: string, slug: string, signal?: AbortSignal) => cargarPublico('categoria:'+JSON.stringify([productoSlug,slug]), () => consultarCategoriasPublico({ productoSlug, slug, limite:1 }).then(p => p.items[0] ?? null), signal)
export const buscarProductos = (q:string, desplazamiento:number, signal?:AbortSignal) => consultarProductosPublico({q,desplazamiento,limite:12},signal)
export const buscarCategorias = (q:string, desplazamiento:number, signal?:AbortSignal) => consultarCategoriasPublico({q,desplazamiento,limite:12},signal)

type DetalleCatalogoResuelto = { producto: DetalleProductoPublico } | { categoria: CategoriaPublica | null } | null
type ConsultasCatalogo = { productosCatalogo: typeof productosCatalogo; detalleProducto: typeof detalleProducto; detalleCategoria: typeof detalleCategoria }

export async function resolverDetalleCatalogo(ruta: string, menus: MenuPublicado[], signal?: AbortSignal, consultas: ConsultasCatalogo = { productosCatalogo, detalleProducto, detalleCategoria }): Promise<DetalleCatalogoResuelto> {
 const comprobarCancelacion = () => { if(signal?.aborted)throw new DOMException('Solicitud cancelada','AbortError') }
 comprobarCancelacion()
 const menu=menus.find(m=>m.tipoRegistro==='producto'&&(normalizarRutaPublica(m.ruta)===ruta||m.items.some(i=>normalizarRutaPublica(i.ruta)===ruta)))
 const esPadre=menu&&normalizarRutaPublica(menu.ruta)===ruta
 const item=menu&&!esPadre?menu.items.find(i=>normalizarRutaPublica(i.ruta)===ruta):undefined
 if(item&&!menu!.cargarSubmenu)return null
 // Saved CMS aliases resolve by IDs even when their path is not canonical.
 let partes: string[]=[]
 try { partes=ruta.split('/').slice(1).map(p=>decodeURIComponent(p)) } catch { if(!menu)return null }
 const segmentosValidos=partes.length>0&&partes.every(p=>p&&!/[/\\\s]/.test(p))
 if(!menu&&!segmentosValidos)return null
 const esCategoriaCanonica=segmentosValidos&&partes.length===3&&partes[0]==='products'&&ruta.startsWith('/products/')
 if(esCategoriaCanonica&&!esPadre){
  const categoria=await consultas.detalleCategoria(partes[1],partes[2],signal)
  comprobarCancelacion()
  if(!menu||(categoria&&categoria.producto.id===menu.registroId&&categoria.id===item?.categoriaId))return {categoria}
 }
 let slug:string,categoriaSlug:string|undefined
 if(menu){
  const p=(await consultas.productosCatalogo(signal)).find(p=>p.id===menu.registroId)
  comprobarCancelacion()
  if(!p)return null
  slug=p.slug
  if(item){
   const detalle=await consultas.detalleProducto(slug,signal)
   comprobarCancelacion()
   categoriaSlug=detalle.categorias.find(c=>c.id===item.categoriaId)?.slug
   if(!categoriaSlug)return null
  }
 }else{
  slug=partes[1]
  categoriaSlug=partes[2]
  if(!slug)return null
 }
 if(categoriaSlug){
  const p=await consultas.detalleProducto(slug,signal)
  comprobarCancelacion()
  if(p.detalleCategoriasDisponible===false)return null
  const categoria=await consultas.detalleCategoria(slug,categoriaSlug,signal)
  comprobarCancelacion()
  return {categoria}
 }
 const producto=await consultas.detalleProducto(slug,signal)
 comprobarCancelacion()
 return {producto}
}
