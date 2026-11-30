import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ChevronDown, MapPin } from 'lucide-react'
import type { SucursalPublica } from '../../../../shared/publico/comun'
import { sucursalesPublicas } from '../api/cliente-contenido-publico'
import { useRecursoPublico } from './use-recurso-publico'
import { mapaSucursal } from './mapa-sucursal'
import { correoSucursal, telefonoSucursal, ubicacionSucursal } from './datos-sucursales-publicas'
import './sucursales-publicas.css'

function DetalleSucursal({ sucursal }: { sucursal: SucursalPublica }) {
 const [abierta, setAbierta] = useState(false)
 const mapa = mapaSucursal(sucursal.mapaIncrustado)
 const ubicacion = ubicacionSucursal(sucursal)
 const telefono = telefonoSucursal(sucursal.telefono)
 const correo = correoSucursal(sucursal.email ?? '')
 return <details data-sucursal-publica={sucursal.id} className="sucursales-publicas-tarjeta" onToggle={evento => setAbierta(evento.currentTarget.open)}>
  <summary>
   <MapPin aria-hidden="true" size={24}/>
   <div className="sucursales-publicas-resumen">
    <div className="sucursales-publicas-nombre"><h2>{sucursal.nombre}</h2>{sucursal.esPrincipal && <span>Principal</span>}</div>
    {sucursal.direccion.trim() && <p>{sucursal.direccion}</p>}
   </div>
   <ChevronDown className="sucursales-publicas-indicador" aria-hidden="true" size={24}/>
  </summary>
  <div className="sucursales-publicas-detalle">
   <div>
    <dl>
     {sucursal.direccion.trim() && <div><dt>Dirección</dt><dd>{sucursal.direccion}</dd></div>}
     {sucursal.telefono.trim() && <div><dt>Teléfono</dt><dd>{telefono ? <a href={telefono}>{sucursal.telefono}</a> : sucursal.telefono}</dd></div>}
     {sucursal.email?.trim() && <div><dt>Correo electrónico</dt><dd>{correo ? <a href={correo}>{sucursal.email}</a> : sucursal.email}</dd></div>}
     {sucursal.horarios?.trim() && <div><dt>Horarios de atención</dt><dd className="sucursales-publicas-horarios">{sucursal.horarios}</dd></div>}
    </dl>
    {ubicacion && <a className="sucursales-publicas-boton" href={ubicacion} target="_blank" rel="noopener noreferrer">Abrir mapa <span aria-hidden="true">↗</span></a>}
   </div>
   {mapa && abierta && <iframe title={'Ubicación de ' + sucursal.nombre} src={mapa} loading="lazy" referrerPolicy="no-referrer" sandbox="allow-scripts allow-same-origin allow-popups"/>}
  </div>
 </details>
}

export function SucursalesPublicas() {
 const { datos, error, cargando, elemento, reintentar } = useRecursoPublico(sucursalesPublicas, [] as SucursalPublica[])
 if(!cargando&&!error&&!datos.length)return <span ref={elemento} hidden/>
 return <div className="sucursales-publicas">
  <header className="sucursales-publicas-cabecera"><div className="publico-inicio-contenedor"><span>Cerca de ti</span><h1>Sucursales</h1><p>Encuentra nuestras direcciones, horarios de atención y datos de contacto.</p></div></header>
  <section className="publico-inicio-contenedor sucursales-publicas-contenido" ref={elemento} aria-label="Nuestras sucursales">
   <p className="sucursales-publicas-introduccion">Selecciona una sucursal para consultar sus datos y ubicación.</p>
   {cargando && !datos.length && <p role="status">Cargando sucursales…</p>}
   {error && <div className="sucursales-publicas-error" role="alert"><p>No se pudieron cargar las sucursales.</p><button className="sucursales-publicas-boton" type="button" onClick={reintentar}>Reintentar</button></div>}
   {!cargando && !error && !datos.length && <p role="status">No hay sucursales publicadas.</p>}
   <div className="sucursales-publicas-lista">{datos.map(sucursal => <DetalleSucursal key={sucursal.id} sucursal={sucursal}/>)}</div>
   <div className="sucursales-publicas-contacto"><p>¿Necesitas ayuda con tu consulta?</p><Link className="sucursales-publicas-boton" to="/contact">Contáctanos <span aria-hidden="true">→</span></Link></div>
  </section>
 </div>
}
