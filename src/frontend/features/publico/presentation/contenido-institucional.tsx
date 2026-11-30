import { useState } from 'react'
import { registrosInstitucionales } from '../api/cliente-contenido-publico'
import { useRecursoPublico } from './use-recurso-publico'
import { hayTextoPublico } from './contenido-publicable'
import { hayHtmlCms } from './html-cms'
import { HtmlCms } from './html-cms'
import { IconoPublico } from './icono-publico'
import { imagenPublica } from './imagen-publica'
import type { RegistroPublicado } from '../../../../shared/publico/cms'
import { contenidoLegalInicial as contenidoInicial } from '../../../../shared/publico/contenido-legal-inicial'
import './institucional-nosotros.css'

const identificadoresLegal = { '/privacy':['privacidad','privacy','politica-privacidad','politicas-privacidad'], '/terms':['terminos-condiciones','terminos','terms','terminos-y-condiciones'] } as const
const gruposInstitucionales = [
 {id:'estadisticas',nombre:'Estadísticas'}, {id:'filosofia',nombre:'Filosofía'},
 {id:'timeline',nombre:'Historia'}, {id:'porque_elegirnos',nombre:'¿Por qué elegirnos?'},
]
const ordenados = <T extends {orden:number}>(items:T[]) => [...items].sort((a,b)=>a.orden-b.orden)

function contenidosVisibles(registro:RegistroPublicado) {
 return ordenados(registro.contenidos).map(c=>({
  ...c,
  titulo:c.titulo !== registro.nombre ? c.titulo : null,
  subtitulo:c.subtitulo !== c.titulo && c.subtitulo !== registro.nombre ? c.subtitulo : null,
  descripcion:c.descripcion !== registro.descripcion ? c.descripcion : null,
 })).filter(c=>hayTextoPublico(c.titulo)||hayTextoPublico(c.subtitulo)||hayHtmlCms(c.descripcion))
}

function ContenidosRegistro({registro,nivelTitulo='h3'}:{registro:RegistroPublicado;nivelTitulo?:'h2'|'h3'}) {
 const Titulo=nivelTitulo
 return <>{contenidosVisibles(registro).map(c=><div className="institucional-detalle" key={c.id}>
  {c.titulo && <Titulo>{c.titulo}</Titulo>}
  {c.subtitulo && <p className="institucional-subtitulo">{c.subtitulo}</p>}
  <HtmlCms html={c.descripcion}/>
 </div>)}</>
}

function LogoInstitucional({logo,empresa}:{logo:string|null;empresa:string}) {
 const [fallido,setFallido]=useState<string|null>(null)
 const url=imagenPublica(logo)
 return url && fallido!==url ? <div className="institucional-identidad"><img src={url} alt={empresa} width={320} height={180} decoding="async" onError={()=>setFallido(url)}/></div> : null
}

export function ContenidoInstitucional({ruta,empresa,logo=null}:{ruta:string;empresa:string;logo?:string|null}) {
 const {datos,cargando,error,elemento,reintentar}=useRecursoPublico(registrosInstitucionales,[] as RegistroPublicado[])
 const [tab,setTab]=useState('')
 const registro=(id:string)=>datos.find(r=>r.identificador===id)
 const legal=ruta==='/privacy'||ruta==='/terms',ids=legal?identificadoresLegal[ruta]:[]
 const documento=datos.find(r=>ids.some(id=>id===r.identificador)), inicial=contenidoInicial[ruta==='/privacy'?'privacidad':'terminos-condiciones']
 if(legal&&!cargando&&!error&&(!documento||(!hayHtmlCms(documento.descripcion)&&!contenidosVisibles(documento).length)))return <span ref={elemento} hidden/>
 if(legal) return <div ref={elemento as React.RefObject<HTMLDivElement>}>
  <section className="publico-institucional-hero"><div className="publico-inicio-contenedor"><span>Información</span><h1>{documento?.nombre||inicial.nombre}</h1></div></section>
  <section className="publico-institucional-contenido publico-inicio-contenedor">
   {cargando&&<p role="status">Cargando contenido…</p>}{error&&<div role="alert"><p>No se pudo consultar el contenido publicado.</p><button onClick={reintentar}>Reintentar</button></div>}
   {!cargando&&!error&&(documento?<><HtmlCms html={documento.descripcion}/>{contenidosVisibles(documento).map(c=><article key={c.id}>{c.titulo&&<h2>{c.titulo}</h2>}{c.subtitulo&&<p>{c.subtitulo}</p>}<HtmlCms html={c.descripcion}/></article>)}</>:<HtmlCms html={inicial.html}/>)}
  </section>
 </div>
 const tieneRegistro=(r:RegistroPublicado)=>hayHtmlCms(r.descripcion)||contenidosVisibles(r).length>0
 const cabecera=datos.find(r=>r.identificador==='header'&&tieneRegistro(r)),introduccion=datos.find(r=>r.identificador==='introduccion'&&tieneRegistro(r))
 const grupos=gruposInstitucionales.flatMap(g=>{const r=registro(g.id);return r&&tieneRegistro(r)?[{...g,registro:r}]:[]}).sort((a,b)=>a.registro.orden-b.registro.orden)
 const activo=grupos.some(g=>g.id===tab)?tab:grupos[0]?.id
 const hayContenido=Boolean(cabecera||introduccion||grupos.length)
 if(!cargando&&!error&&!hayContenido)return <span ref={elemento} hidden/>
 return <div className="institucional-nosotros" ref={elemento as React.RefObject<HTMLDivElement>}>
  <header className="institucional-hero"><div className="institucional-contenedor institucional-hero-interior">
   <div className="institucional-hero-texto"><span className="institucional-etiqueta">{empresa}</span><h1>{cabecera?.nombre||'Sobre Nosotros'}</h1><HtmlCms html={cabecera?.descripcion||null}/></div>
   <LogoInstitucional logo={logo} empresa={empresa}/>
  </div></header>
  <div className="institucional-contenedor institucional-cuerpo">
   {cargando&&<p className="institucional-estado" role="status">Cargando contenido…</p>}
   {error&&<div className="institucional-estado" role="alert"><p>No se pudo consultar el contenido publicado.</p><button type="button" onClick={reintentar}>Reintentar</button></div>}
   {!cargando&&!error&&<>
    {cabecera && contenidosVisibles(cabecera).length>0 && <section className="institucional-introduccion" aria-label={cabecera.nombre}><ContenidosRegistro registro={cabecera} nivelTitulo="h2"/></section>}
    {introduccion&&<section className="institucional-introduccion"><h2>{introduccion.nombre}</h2><HtmlCms html={introduccion.descripcion}/><ContenidosRegistro registro={introduccion}/></section>}
    {grupos.length>0&&<div className="institucional-explorar">
     <div className="institucional-tabs" role="tablist" aria-label={'Conoce '+empresa}>{grupos.map((g,i)=><button type="button" key={g.id} id={'tab-'+g.id} role="tab" aria-selected={activo===g.id} aria-controls={'panel-'+g.id} tabIndex={activo===g.id?0:-1} onClick={()=>setTab(g.id)} onKeyDown={e=>{if(['ArrowLeft','ArrowRight','Home','End'].includes(e.key)){e.preventDefault();const n=e.key==='Home'?0:e.key==='End'?grupos.length-1:(i+(e.key==='ArrowRight'?1:-1)+grupos.length)%grupos.length;setTab(grupos[n].id);(e.currentTarget.parentElement?.children[n] as HTMLElement)?.focus()}}}>{g.registro.nombre||g.nombre}</button>)}</div>
     {grupos.map(g=>{const r=g.registro;const Lista=g.id==='timeline'?'ol':'div';const Item=g.id==='timeline'?'li':'article';return <section key={g.id} role="tabpanel" hidden={g.id!==activo} tabIndex={0} id={'panel-'+g.id} aria-labelledby={'tab-'+g.id} className={'institucional-panel institucional-panel-'+g.id}>
      <div className="institucional-panel-cabecera"><h2>{r.nombre||g.nombre}</h2><HtmlCms html={r.descripcion}/></div>
      <Lista className="institucional-registros">{contenidosVisibles(r).map(c=><Item className="institucional-tarjeta" key={c.id}>
       <span className="institucional-icono" aria-hidden="true"><IconoPublico nombre={c.icono}/></span>
       {c.titulo&&<h3>{c.titulo}</h3>}{c.subtitulo&&<p className="institucional-subtitulo">{c.subtitulo}</p>}<HtmlCms html={c.descripcion}/>
      </Item>)}</Lista>
     </section>})}
    </div>}
    {!hayContenido&&<p className="institucional-estado" role="status">No hay contenido institucional publicado.</p>}
   </>}
  </div>
 </div>
}
