import { AvisoActualizacionPublica } from './aviso-actualizacion-publica'
import { IntegracionesPublicas } from './integraciones-publicas'

import './cierre-publico.css'
import './captacion-publica.css'
import { esRutaSoluciones } from './soluciones-rutas'
import { invalidarCachePublica } from '../api/cache-publica'
import { esRutaCatalogo } from './datos-catalogo-publico'
import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { obtenerMarcoPublico, type DatosMarcoPublico, type InicioPreparado } from '../api/cliente-marco-publico'
import { registrosInstitucionales, sucursalesPublicas } from '../api/cliente-contenido-publico'
import { destinoPublico, normalizarRutaPublica, vistaParaNavigation } from './datos-marco-publico'
import { Navigation } from './navigation'
import { FooterPublico } from './footer-publico'
import { BreadcrumbsPublico } from './breadcrumbs-publico'
import { WhatsAppPublico } from './whatsapp-publico'
import { HeroPublico } from './hero-publico'
import './carga-inicial.css'
const ContenidoInicioPublico = lazy(() => import('./contenido-inicio-publico').then(m => ({default: m.ContenidoInicioPublico})))
import './publico.css'
import './marco-publico.css'
import './diseno-aprobado.css'
import './inicio-institucional.css'
import './diseno-entrega4.css'
import './entrega5.css'
const Soluciones = lazy(()=>import('./soluciones-publicas').then(m=>({default:m.SolucionesPublicas})))
const Contacto = lazy(()=>import('./contacto-publico').then(m=>({default:m.ContactoPublico})))
const Sucursales = lazy(()=>import('./sucursales-publicas').then(m=>({default:m.SucursalesPublicas})))
const Catalogo = lazy(()=>import('./catalogo-publico').then(m=>({default:m.CatalogoPublico})))
const Institucional = lazy(()=>import('./contenido-institucional').then(m=>({default:m.ContenidoInstitucional})))
export function VistaPublica() {
 const [datos, setDatos] = useState<DatosMarcoPublico | null>(null), [error, setError] = useState(''), [carga, setCarga] = useState(true), [revision, setRevision] = useState(0)
 const [inicioPreparado, setInicioPreparado] = useState<InicioPreparado | null>(null)
 const revisionVista = useRef(revision)
 const location = useLocation(), main = useRef<HTMLElement>(null), rutaAnterior = useRef(location.pathname)
 const esInicio = location.pathname === '/'
 useEffect(() => {
  const controlador = new AbortController()
  // La vista consumirá la misma promesa de caché. No esperar al menú para pedir su contenido.
  // Los fallos se muestran/reintentan en la vista, sin impedir la carga del marco público.
  if(location.pathname==='/branches')void sucursalesPublicas(controlador.signal).catch(()=>{})
  if(location.pathname==='/about')void registrosInstitucionales(controlador.signal).catch(()=>{})
  return()=>controlador.abort()
 },[location.pathname,revision])
 useEffect(() => {
  const controlador = new AbortController()
  void Promise.resolve().then(()=>{
   if(controlador.signal.aborted)return
   setCarga(true);setError('');setInicioPreparado(null)
   if(revisionVista.current!==revision){setDatos(null);revisionVista.current=revision}
   return obtenerMarcoPublico(controlador.signal,esInicio?'/':'/interior',setInicioPreparado)
  }).then(d => { if (d && !controlador.signal.aborted) setDatos(d) }).catch(e => { if (!controlador.signal.aborted) { setDatos(null); setError(e instanceof Error ? e.message : 'No se pudo cargar el sitio.') } }).finally(() => { if (!controlador.signal.aborted) setCarga(false) })
  return () => controlador.abort()
 }, [revision,esInicio])
 const ruta = normalizarRutaPublica(location.pathname), destino = datos ? destinoPublico(ruta, datos) : null
 const primeraSeccion = ruta==='/'?datos?.secciones.find(s=>s.tipo.toLowerCase()==='hero'):undefined
 useEffect(() => {
  if (!datos) return
  if (rutaAnterior.current !== location.pathname) { main.current?.focus(); window.scrollTo?.({ top: 0, behavior: 'instant' }); rutaAnterior.current = location.pathname }
 }, [location.pathname, datos, ruta, destino?.nombre])
 if (!datos) return <div className="publico">{carga && ruta === '/' ? <><div className="publico-carga-cabecera" aria-hidden="true"/><main className="publico-carga-inicio" aria-busy="true">{inicioPreparado ? <HeroPublico slides={inicioPreparado.secciones.filter(s=>s.tipo.toLowerCase()==='hero')} empresa={inicioPreparado.empresa.nombre}/> : <section className="publico-hero-inicio"><p role="status">Cargando Correas Center…</p></section>}<div className="publico-inicio-secundario-espera" aria-hidden="true"/></main></> : <main className="publico-estado">{carga ? <p role="status">Cargando Correas Center…</p> : <><h1>No se pudo cargar el sitio</h1><p role="alert">{error}</p><button onClick={() => setRevision(r => r + 1)}>Reintentar</button></>}</main>}</div>
 return <div className="publico"><IntegracionesPublicas configuracion={datos.configuracion}/><a className="publico-saltar" href="#contenido-publico">Saltar al contenido</a><Navigation vista={vistaParaNavigation(datos)} institucional />
 <AvisoActualizacionPublica actualizar={() => { invalidarCachePublica(); setRevision(r => r + 1) }}/><main data-meta-ruta={location.pathname} data-meta-empresa={datos.empresa.nombre} data-meta-logo={datos.empresa.logo||undefined} data-meta-descripcion={primeraSeccion?.descripcion||primeraSeccion?.subtitulo||undefined} data-meta-seo={JSON.stringify(datos.configuracion.seo||{})} id="contenido-publico" tabIndex={-1} ref={main}>
  {ruta !== '/' && !esRutaCatalogo(ruta,datos.menus) && !esRutaSoluciones(ruta,datos.menus) && <BreadcrumbsPublico nombre={destino?.nombre || 'Página no encontrada'} padre={destino?.padre} />}
  {ruta === '/' ? <><HeroPublico slides={datos.secciones.filter(s=>s.tipo.toLowerCase()==='hero')} empresa={datos.empresa.nombre}/><Suspense fallback={<div className="publico-inicio-secundario-espera" role="status">Cargando secciones…</div>}><ContenidoInicioPublico datos={datos} /></Suspense></> : ruta==='/branches'?<Suspense fallback={<p role="status">Cargando sucursales…</p>}><Sucursales/></Suspense> : ruta==='/contact'?<Suspense fallback={<p role="status">Cargando contacto…</p>}><Contacto datos={datos}/></Suspense> : ['/about','/privacy','/terms'].includes(ruta) ? <Suspense fallback={<p role="status">Cargando contenido…</p>}><Institucional key={ruta} ruta={ruta} empresa={datos.empresa.nombre} logo={datos.empresa.logo} /></Suspense> : esRutaCatalogo(ruta,datos.menus) ? <Suspense fallback={<p role="status">Cargando catálogo…</p>}><Catalogo key={ruta} ruta={ruta} datos={datos} /></Suspense> : esRutaSoluciones(ruta,datos.menus) ? <Suspense fallback={<p role="status">Cargando soluciones…</p>}><Soluciones key={ruta} ruta={ruta} datos={datos}/></Suspense> : !destino ? <section className="publico-seccion publico-destino"><span className="publico-badge">404</span><h1>Página no encontrada</h1><p>El enlace no está disponible. Puedes volver al inicio o consultar nuestras soluciones.</p><Link className="publico-cta primary" to="/">Volver al inicio</Link></section> : <section className="publico-seccion publico-destino"><h1>{destino.nombre}</h1><p>Consulta a nuestro equipo para recibir información y asesoramiento.</p><div className="publico-acciones"><Link className="publico-cta primary" to={ruta === '/contact' ? '/' : '/contact'}>{ruta === '/contact' ? 'Volver al inicio' : 'Contactar con Correas Center'}</Link></div>
   {datos.menus.find(m=>normalizarRutaPublica(m.ruta)===ruta)?.items.length ? <ul>{datos.menus.find(m=>normalizarRutaPublica(m.ruta)===ruta)!.items.map(i=><li key={i.id}><Link to={i.ruta}>{i.nombre}</Link></li>)}</ul> : null}
  </section>}
 </main><FooterPublico datos={datos} actualizar={() => { invalidarCachePublica(); setRevision(r => r + 1) }} cargando={carga} /><WhatsAppPublico configuracion={datos.configuracion.whatsapp} /></div>
}
