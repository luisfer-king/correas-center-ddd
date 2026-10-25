import { useEffect, useState } from 'react'
import type { CategoriaPublica, DetalleProductoPublico } from '../../../../shared/publico/catalogo'
import type { DatosMarcoPublico } from '../api/cliente-marco-publico'
import { resolverDetalleCatalogo } from '../api/cliente-catalogo-publico'
import { rutaProducto } from './datos-catalogo-publico'
import { ListadoProductosPublico } from './listado-productos-publico'
import { ProductoCatalogo, CategoriaCatalogo } from './detalle-catalogo-publico'
import { BusquedaPublica } from './busqueda-publica'
import { BreadcrumbsPublico } from './breadcrumbs-publico'
import { SinResultado } from './componentes-catalogo'
import './catalogo-publico.css'

function DetalleCatalogo({ruta,datos}:{ruta:string;datos:DatosMarcoPublico}) {
 const [producto,setProducto]=useState<DetalleProductoPublico|null>(null),[categoria,setCategoria]=useState<CategoriaPublica|null>(null),[cargando,setCargando]=useState(true),[error,setError]=useState(''),[ausente,setAusente]=useState(false),[revision,setRevision]=useState(0)
 useEffect(()=>{const c=new AbortController();setProducto(null);setCategoria(null);setCargando(true);setError('');setAusente(false)
  const cargar=()=>resolverDetalleCatalogo(ruta,datos.menus,c.signal)
  cargar().then(r=>{if(c.signal.aborted)return;if(!r||('categoria'in r&&(!r.categoria||r.categoria.detalleDisponible===false))){setAusente(true);return}if('producto'in r)setProducto(r.producto!);else setCategoria(r.categoria!)}).catch(e=>{if(!c.signal.aborted){if(e?.estado===404)setAusente(true);else setError(e instanceof Error?e.message:'No se pudo consultar el recurso')}}).finally(()=>{if(!c.signal.aborted)setCargando(false)})
  return()=>c.abort()
 },[ruta,datos.menus,revision])
 const nombre=categoria?.nombre??producto?.nombre??'Catálogo'
 return <><BreadcrumbsPublico nombre={nombre} padre={categoria?{nombre:categoria.producto.nombre,ruta:rutaProducto(categoria.producto,datos.menus)}:{nombre:'Productos',ruta:'/products'}}/>{cargando?<p className="catalogo-estado" role="status">Cargando catálogo…</p>:error?<section className="catalogo-estado" role="alert"><p>{error}</p><button onClick={()=>setRevision(r=>r+1)}>Reintentar</button></section>:ausente?<SinResultado titulo="Recurso no disponible"/>:categoria?<CategoriaCatalogo categoria={categoria} datos={datos}/>:producto?<ProductoCatalogo producto={producto} datos={datos}/>:null}</>
}
export function CatalogoPublico({ruta,datos}:{ruta:string;datos:DatosMarcoPublico}) {
 return ruta==='/products'?<><BreadcrumbsPublico nombre="Productos"/><ListadoProductosPublico menus={datos.menus}/></>:ruta==='/search'?<><BreadcrumbsPublico nombre="Buscar"/><BusquedaPublica menus={datos.menus}/></>:<DetalleCatalogo ruta={ruta} datos={datos}/>
}
