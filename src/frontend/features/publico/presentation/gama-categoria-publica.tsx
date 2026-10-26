import { useCallback, useId, useState } from 'react'
import { Link } from 'react-router-dom'
import { agruparElementosGama, ordenarElementosGama } from '../../../../shared/gamas-presentacion'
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
function ResumenGama({gama,datos}:{gama:GamaPublica;datos:ReturnType<typeof presentacionGamaPublica>}) {
 const {elementos,grupos,medidas,referencias}=datos
 return <div className="gama-introduccion">
  {hayHtmlCms(gama.descripcion)&&<div className="gama-editorial"><HtmlCms html={gama.descripcion}/></div>}
  <div className="gama-resumen" aria-label="Resumen de la gama completa">
   <p><strong>{elementos.length} {elementos.length===1?'elemento publicado':'elementos publicados'}</strong> en esta gama.</p>
   <p><strong>Perfiles y elementos: </strong>{elementos.slice(0,6).map(e=>e.nombre).join('; ')}{elementos.length>6?'…':''}</p>
   {elementos.length>6&&<details><summary>Ver todos los perfiles y elementos ({elementos.length})</summary><ul>{elementos.map(e=><li key={e.id}>{e.grupo&&<span>{e.grupo}: </span>}{e.nombre}</li>)}</ul></details>}
   {grupos.length>0&&<p><strong>Familias y grupos: </strong>{grupos.slice(0,6).join('; ')}{grupos.length>6?'…':''}</p>}
   {grupos.length>6&&<details><summary>Ver todos los grupos ({grupos.length})</summary><ul>{grupos.map((nombre,i)=><li key={i}>{nombre}</li>)}</ul></details>}
   {medidas.length>0&&<details><summary>Datos, medidas y unidades</summary><dl>{medidas.map(m=><div key={m.id}><dt>{m.nombre}{m.unidad?' ('+m.unidad+')':''}</dt>{m.descripcion&&<dd>{m.descripcion}</dd>}</div>)}</dl></details>}
  </div>
  {referencias.length>0&&<details className="gama-referencia"><summary>Referencia técnica</summary><p>Procedencia de las especificaciones por familia y perfil. Esta referencia no indica la disponibilidad comercial de cada marca.</p><ul>{referencias.map(r=><li key={r.id}><strong>{r.grupo?r.grupo+' · ':''}{r.nombre}</strong><span>{r.procedencias.map(p=>(p.etiqueta?p.etiqueta+': ':'')+p.valor).join('; ')}</span></li>)}</ul></details>}
 </div>
}
export function TablaGamaPublica({gama:g}:{gama:GamaPublica}) {
 const orientacionId=useId()
 const [q,setQ]=useState(''),[limite,setLimite]=useState(50),texto=normalizarBusqueda(q)
 const presentacion=presentacionGamaPublica(g),{columnas,valores,nombreFila,textoBusquedaFila}=presentacion
 const filas=ordenarElementosGama(g.filas,g.gruposFilas).filter(f=>!texto||normalizarBusqueda(textoBusquedaFila(f)).includes(texto))
 const cabeceras=cabecerasVisibles(columnas,g),agrupadas=columnas.some(c=>c.grupoId!==null)
 if(!g.filas.length||!g.columnas.length)return null
 return <section className="gama-publica"><h2>{g.titulo}</h2><ResumenGama gama={g} datos={presentacion}/>{imagenPublica(g.imagen)&&<img className="gama-ilustracion" src={imagenPublica(g.imagen)} alt={'Esquema de '+g.titulo} width={600} height={300} loading="lazy" decoding="async"/>}
  {g.filas.length>0&&g.columnas.length>0?<><label className="gama-buscar">Buscar sección<input type="search" value={q} maxLength={100} placeholder="Código, nombre o grupo" onChange={e=>{setQ(e.target.value);setLimite(50)}}/></label><p role="status">{filas.length} secciones disponibles{filas.length>limite?' · Mostrando '+limite:''}</p><p className="gama-orientacion" id={orientacionId}>Si la tabla excede el ancho disponible, desplázala horizontalmente para consultar todas las columnas.</p><div className="gama-tabla-scroll" aria-describedby={orientacionId} tabIndex={0} role="region" aria-label="Tabla de especificaciones; desplaza horizontalmente para ver todas las columnas"><table><caption>{g.titulo} · Especificaciones técnicas</caption><thead>{agrupadas&&<tr><th rowSpan={2} scope="col">Sección</th>{cabeceras.map((grupo,i)=><th key={i} scope="colgroup" colSpan={grupo.columnas.length}>{grupo.nombre}</th>)}</tr>}<tr>{!agrupadas&&<th scope="col">Sección</th>}{columnas.map(c=><th key={c.id} scope="col">{c.nombre}{c.unidadMedida&&<span className="gama-unidad">{c.unidadMedida}</span>}</th>)}</tr></thead>{agruparElementosGama(filas.slice(0,limite),g.gruposFilas).map(({grupo,elementos})=><tbody key={grupo?.id??'sin-grupo'}>
   {grupo&&<tr className="gama-grupo-filas"><th colSpan={columnas.length+1} scope="rowgroup"><span className="gama-grupo-nombre">{grupo.nombre}</span></th></tr>}
   {elementos.map(f=>{const enlace=enlacePublico(f.enlaceDetalle,true),principal=nombreFila(f);return <tr key={f.id}><th scope="row"><strong>{principal}</strong>{f.nombre!==f.codigo&&f.nombre!==principal&&<span>{f.nombre}</span>}{f.descripcion&&<details><summary>Descripción</summary><p>{f.descripcion}</p></details>}{enlace&&(enlace.startsWith('/')?<Link to={enlace}>Ver información →</Link>:<a href={enlace} target="_blank" rel="noopener noreferrer">Ver información →</a>)}</th>{columnas.map(c=>{const v=valores.get(f.id+':'+c.id);return <td key={c.id}>{v===null||v===undefined?'—':typeof v==='boolean'?v?'Sí':'No':v}</td>})}</tr>})}
  </tbody>)}</table></div>{!filas.length&&<p>No hay secciones para esta búsqueda.</p>}{filas.length>limite&&<button type="button" onClick={()=>setLimite(l=>l+50)}>Mostrar más secciones</button>}</>:<p>No hay especificaciones publicadas en esta gama.</p>}
 </section>
}
export function GamaCategoriaPublica({categoriaId}:{categoriaId:string}) {
 const leer=useCallback((signal?:AbortSignal)=>cargarPublico('gama:'+categoriaId,()=>consultarGamaPublica(categoriaId),signal),[categoriaId])
 const {datos,cargando,error,elemento,reintentar}=useRecursoPublico(leer,null as GamaPublica|null)
 return <div className={(!cargando&&!error&&(!datos||!datos.filas.length||!datos.columnas.length))?'gama-sin-contenido':undefined} ref={elemento as React.RefObject<HTMLDivElement>}>{cargando?<p role="status">Cargando gama técnica…</p>:error?<section role="alert"><p>No se pudo cargar la gama técnica.</p><button onClick={reintentar}>Reintentar</button></section>:datos?<TablaGamaPublica gama={datos}/>:null}</div>
}
