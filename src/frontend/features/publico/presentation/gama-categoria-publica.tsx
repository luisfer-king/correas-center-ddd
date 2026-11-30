import { useCallback, useEffect, useId, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { agruparElementosGama, ordenarElementosGama } from '../../../../shared/gamas-presentacion'
import type { MarcaPublica } from '../../../../shared/publico/catalogo'
import { MarcasCategoria } from './componentes-catalogo'
import type { GamaPublica } from '../../../../shared/publico/gamas'
import { enlacePublico } from '../../../../shared/publico/rutas'
import { consultarGamaPublica } from '../../catalog/api/publico/cliente-gama'
import { cargarPublico } from '../api/cache-publica'
import { useRecursoPublico } from './use-recurso-publico'
import { normalizarBusqueda } from './datos-catalogo-publico'
import { HtmlCms } from './html-cms'
import { imagenPublica } from './imagen-publica'
import { hayHtmlCms } from './html-cms'
import { cabecerasVisibles, presentacionGamaPublica } from './resumen-gama-publica'
import './gama-publica.css'

export function cabecerasGama(g:GamaPublica) {
 return cabecerasVisibles(presentacionGamaPublica(g).columnas,g)
}
function IlustracionFamilia({nombre,src}:{nombre:string;src:string}) {
 const [error,setError]=useState(false)
 return <div className="gama-series-identidad">
  <h3 className={error?'gama-series-titulo':'gama-series-nombre-accesible'}>{nombre}</h3>
  {!error&&<a className="gama-series-imagen-enlace" href={src} target="_blank" rel="noopener noreferrer" aria-label={'Ampliar ilustración de '+nombre}><img className="gama-series-imagen" src={src} alt={nombre} loading="lazy" decoding="async" onError={()=>setError(true)}/></a>}
 </div>
}
export function TablaGamaPublica({gama:g,marcas=[]}:{gama:GamaPublica;marcas?:MarcaPublica[]}) {
 const orientacionId=useId(),tablaId=useId()
 const tablaScroll=useRef<HTMLDivElement>(null)
 const [desplazamiento,setDesplazamiento]=useState({izquierda:false,derecha:false})
 const [q,setQ]=useState(''),[familia,setFamilia]=useState(''),[limite,setLimite]=useState(50),[limiteFamilias,setLimiteFamilias]=useState(8),texto=normalizarBusqueda(q)
 const presentacion=presentacionGamaPublica(g),{columnas,valores,nombreFila,textoBusquedaFila,soloSeries}=presentacion
 const familias=agruparElementosGama(g.filas,g.gruposFilas).filter(({grupo})=>grupo!==null)
 const filas=ordenarElementosGama(g.filas,g.gruposFilas).filter(f=>(!soloSeries||!familia||f.grupoId===familia)&&(!texto||normalizarBusqueda(textoBusquedaFila(f)).includes(texto)))
 const gruposSeries=agruparElementosGama(filas,g.gruposFilas)
 const cabeceras=cabecerasVisibles(columnas,g),agrupadas=columnas.some(c=>c.grupoId!==null)
 const compactaEscritorio=columnas.length>=9&&columnas.length<=10
 useEffect(()=>{
  const region=tablaScroll.current
  if(!region)return
  const actualizar=()=>{
   const maximo=region.scrollWidth-region.clientWidth
   const izquierda=region.scrollLeft>1,derecha=region.scrollLeft<maximo-1
   setDesplazamiento(anterior=>anterior.izquierda===izquierda&&anterior.derecha===derecha?anterior:{izquierda,derecha})
  }
  actualizar()
  region.addEventListener('scroll',actualizar,{passive:true})
  window.addEventListener('resize',actualizar)
  const observador=typeof ResizeObserver==='undefined'?null:new ResizeObserver(actualizar)
  observador?.observe(region)
  const tabla=region.querySelector('table')
  if(tabla)observador?.observe(tabla)
  return ()=>{region.removeEventListener('scroll',actualizar);window.removeEventListener('resize',actualizar);observador?.disconnect()}
 },[g,q,limite])
 const desplazar=(direccion:number)=>{
  const region=tablaScroll.current
  if(region)region.scrollBy({left:direccion*Math.max(160,region.clientWidth*0.8),behavior:'auto'})
 }
 const buscador=<label className="gama-buscar">{soloSeries?'Buscar serie':'Buscar sección'}<input type="search" value={q} maxLength={100} placeholder="Código, nombre o grupo" onChange={e=>{setQ(e.target.value);setLimite(50);setLimiteFamilias(8)}}/></label>
 if(!g.filas.length||!g.columnas.length)return null
 return <section className={soloSeries?'gama-publica gama-publica-series':'gama-publica'}><h2>{g.titulo}</h2>{hayHtmlCms(g.descripcion)&&<div className="gama-editorial"><HtmlCms html={g.descripcion}/></div>}<MarcasCategoria marcas={marcas}/>
  {g.filas.length>0&&g.columnas.length>0?<>{soloSeries?<div className="gama-filtros">{buscador}{soloSeries&&familias.length>6&&<label className="gama-buscar">Familia<select aria-label="Familia" value={familia} onChange={e=>{setFamilia(e.target.value);setLimiteFamilias(8)}}><option value="">Todas las familias</option>{familias.map(({grupo})=><option key={grupo!.id} value={grupo!.id}>{grupo!.nombre}</option>)}</select></label>}</div>:buscador}<p role="status">{filas.length} {soloSeries?'series disponibles':'secciones disponibles'}{soloSeries?(gruposSeries.length>limiteFamilias?' · Mostrando '+limiteFamilias+' de '+gruposSeries.length+' familias':''):(filas.length>limite?' · Mostrando '+limite:'')}</p>{soloSeries?<div className="gama-series">{gruposSeries.slice(0,limiteFamilias).map(({grupo,elementos})=><div className={'gama-series-grupo'+(grupo?'':' gama-series-sin-grupo')} key={grupo?.id??'sin-grupo'}>
   {grupo&&(imagenPublica(grupo.imagen??null)?<IlustracionFamilia key={grupo.id+':'+imagenPublica(grupo.imagen??null)} nombre={grupo.nombre} src={imagenPublica(grupo.imagen??null)!}/>:<h3 className="gama-series-titulo">{grupo.nombre}</h3>)}
   <ul className="gama-series-lista" role="list">{elementos.map(f=><li key={f.id}>{f.nombre.trim()}</li>)}</ul>
  </div>)}</div>:<><p className="gama-orientacion" id={orientacionId}>Si la tabla excede el ancho disponible, desplázala horizontalmente para consultar todas las columnas.</p>{(desplazamiento.izquierda||desplazamiento.derecha)&&<div className="gama-tabla-controles"><button type="button" aria-label="Desplazar tabla a la izquierda" aria-controls={tablaId} disabled={!desplazamiento.izquierda} onClick={()=>desplazar(-1)}>← Izquierda</button><button type="button" aria-label="Desplazar tabla a la derecha" aria-controls={tablaId} disabled={!desplazamiento.derecha} onClick={()=>desplazar(1)}>Derecha →</button></div>}<div ref={tablaScroll} id={tablaId} className="gama-tabla-scroll" aria-describedby={orientacionId} tabIndex={0} role="region" aria-label="Tabla de especificaciones; desplaza horizontalmente para ver todas las columnas"><table className={compactaEscritorio?'gama-tabla-compacta':undefined}><caption><span className="gama-tabla-titulo">{g.titulo} · Especificaciones técnicas</span></caption><thead>{agrupadas&&<tr><th rowSpan={2} scope="col" className="gama-columna-seccion">Sección</th>{cabeceras.map((grupo,i)=><th key={i} scope="colgroup" colSpan={grupo.columnas.length}>{grupo.nombre}</th>)}</tr>}<tr>{!agrupadas&&<th scope="col" className="gama-columna-seccion">Sección</th>}{columnas.map(c=><th key={c.id} scope="col" className={c.tipoDato==='texto'?'gama-columna-texto':undefined}>{c.nombre}{c.unidadMedida&&<span className="gama-unidad">{c.unidadMedida}</span>}</th>)}</tr></thead>{agruparElementosGama(filas.slice(0,limite),g.gruposFilas).map(({grupo,elementos})=><tbody key={grupo?.id??'sin-grupo'}>
   {grupo&&<tr className="gama-grupo-filas"><th colSpan={columnas.length+1} scope="rowgroup"><span className="gama-grupo-nombre">{grupo.nombre}</span></th></tr>}
   {elementos.map(f=>{const enlace=enlacePublico(f.enlaceDetalle,true),principal=nombreFila(f);return <tr key={f.id}><th scope="row"><strong>{principal}</strong>{f.nombre!==f.codigo&&f.nombre!==principal&&<span>{f.nombre}</span>}{f.descripcion&&<details><summary>Descripción</summary><p>{f.descripcion}</p></details>}{enlace&&(enlace.startsWith('/')?<Link to={enlace}>Ver información →</Link>:<a href={enlace} target="_blank" rel="noopener noreferrer">Ver información →</a>)}</th>{columnas.map(c=>{const v=valores.get(f.id+':'+c.id);return <td key={c.id} className={c.tipoDato==='texto'?'gama-columna-texto':undefined}>{v===null||v===undefined?'—':typeof v==='boolean'?v?'Sí':'No':v}</td>})}</tr>})}
  </tbody>)}</table></div></>}{!filas.length&&<p>{soloSeries?'No hay series para esta búsqueda. Prueba otro código, nombre o grupo.':'No hay secciones para esta búsqueda.'}</p>}{soloSeries?gruposSeries.length>limiteFamilias&&<button type="button" onClick={()=>setLimiteFamilias(l=>l+8)}>Mostrar más familias</button>:filas.length>limite&&<button type="button" onClick={()=>setLimite(l=>l+50)}>Mostrar más secciones</button>}</>:<p>No hay especificaciones publicadas en esta gama.</p>}
  {imagenPublica(g.imagen)&&<img className="gama-ilustracion" src={imagenPublica(g.imagen)} alt={'Esquema de '+g.titulo} width={600} height={300} loading="lazy" decoding="async"/>}
 </section>
}
export function GamaCategoriaPublica({categoriaId,marcas=[]}:{categoriaId:string;marcas?:MarcaPublica[]}) {
 const leer=useCallback((signal?:AbortSignal)=>cargarPublico('gama:'+categoriaId,()=>consultarGamaPublica(categoriaId),signal),[categoriaId])
 const {datos,cargando,error,elemento,reintentar}=useRecursoPublico(leer,null as GamaPublica|null)
 const tieneGama=!!datos&&datos.filas.length>0&&datos.columnas.length>0
 return <div className={!cargando&&!error&&!tieneGama&&!marcas.length?'gama-sin-contenido':undefined} ref={elemento as React.RefObject<HTMLDivElement>}>{cargando?<p role="status">Cargando gama técnica…</p>:error?<><MarcasCategoria marcas={marcas}/><section role="alert"><p>No se pudo cargar la gama técnica.</p><button onClick={reintentar}>Reintentar</button></section></>:tieneGama?<TablaGamaPublica gama={datos!} marcas={marcas}/>:<MarcasCategoria marcas={marcas}/>}</div>
}
