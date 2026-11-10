import { useCallback, useEffect, useRef, useState } from 'react'
import { ErrorApi } from '../../../shared/api/cliente-http'
import { productosApi } from '../api/productos'
import type { ProductoCatalogo } from '../api/tipos-catalogo'

type Resultado = { clave: string; filas: ProductoCatalogo[]; total: number; pagina: number; tamanoPagina: number }
type Seleccion = { id: string; producto?: ProductoCatalogo; error?: string }
const entrada = 'w-full min-w-0 max-w-full rounded border border-neutral-300 bg-white p-2 text-neutral-900 dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 dark:focus-visible:outline-red-400'
const boton = 'rounded border px-3 py-2 text-sm disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 dark:focus-visible:outline-red-400'

export function SelectorProductosGlobal({ valor, actualizar, obligatorio, bloqueado }: {
  valor: string; actualizar: (id: string) => void; obligatorio?: boolean; bloqueado?: boolean
}) {
  const [busqueda, setBusqueda] = useState('')
  const [criterio, setCriterio] = useState('')
  const [pagina, setPagina] = useState(1)
  const [revision, setRevision] = useState(0)
  const [resultado, setResultado] = useState<Resultado | null>(null)
  const [falloConsulta, setFalloConsulta] = useState<{ clave: string; mensaje: string } | null>(null)
  const [seleccion, setSeleccion] = useState<Seleccion | null>(null)
  const sinAcceso = useRef(false)
  const [accesoDenegado, setAccesoDenegado] = useState(false)
  const clave = JSON.stringify([criterio, pagina, revision])
  const esperando = busqueda.trim() !== criterio
  const error = accesoDenegado || falloConsulta?.clave === clave ? falloConsulta?.mensaje ?? '' : ''
  const cargando = !accesoDenegado && resultado?.clave !== clave && !error
  const visibles = !esperando && !accesoDenegado && resultado?.clave === clave ? resultado : null

  const denegar = useCallback((fallo: unknown) => {
    if (!(fallo instanceof ErrorApi) || ![401, 403].includes(fallo.estado)) return false
    sinAcceso.current = true
    setAccesoDenegado(true); setSeleccion(null); setResultado(null)
    setFalloConsulta({ clave, mensaje: fallo.estado === 401 ? 'La sesión ha caducado. Inicia sesión para consultar productos.' : 'No tienes acceso para consultar productos.' })
    return true
  }, [clave])
  function reintentar() {
    sinAcceso.current = false; setSeleccion(null); setAccesoDenegado(false); setFalloConsulta(null); setRevision(n => n + 1)
  }
  useEffect(() => {
    if (busqueda.trim() === criterio) return
    const temporizador = setTimeout(() => { setCriterio(busqueda.trim()); setPagina(1); setRevision(n => n + 1) }, 275)
    return () => clearTimeout(temporizador)
  }, [busqueda, criterio])
  useEffect(() => {
    if (esperando || accesoDenegado) return
    const control = new AbortController()
    let vigente = true
    void productosApi.consultar({ pagina, busqueda: criterio, estado: 'activo', orden: 'nombre', direccion: 'asc', filtros: {} }, { signal: control.signal }).then(datos => {
      if (!vigente || sinAcceso.current) return
      const ultima = Math.min(10000, Math.max(1, Math.ceil(datos.total / datos.tamanoPagina)))
      if (pagina > ultima) { setPagina(ultima); return }
      setFalloConsulta(null)
      setResultado({ ...datos, clave, filas: datos.filas.filter((p, i, filas) => filas.findIndex(f => f.id === p.id) === i) })
    }).catch((fallo: unknown) => {
      if (vigente && !sinAcceso.current && !denegar(fallo)) { setResultado(null); setFalloConsulta({ clave, mensaje: 'No se pudieron cargar los productos. Reintenta la consulta.' }) }
    })
    return () => { vigente = false; control.abort() }
  }, [clave, criterio, pagina, esperando, accesoDenegado, denegar])

  // Cache only the current selection, including a row returned by the current page.
  const conocido = visibles?.filas.find(p => p.id === valor)
  if (seleccion && seleccion.id !== valor) setSeleccion(null)
  if (conocido && seleccion?.producto !== conocido) setSeleccion({ id: valor, producto: conocido })

  useEffect(() => {
    if (!valor || accesoDenegado || conocido || seleccion?.id === valor) return
    // Wait for the first page before resolving an initial selection separately.
    if (esperando || cargando || (!visibles && !error)) return
    const control = new AbortController()
    let vigente = true
    void productosApi.obtener(valor, { signal: control.signal }).then(producto => {
      if (!vigente || sinAcceso.current) return
      setSeleccion({ id: valor, producto })
    }).catch((fallo: unknown) => {
      if (vigente && !sinAcceso.current && !denegar(fallo)) setSeleccion({ id: valor, error: 'El producto seleccionado no está disponible. Puedes conservar el ID o elegir otro producto.' })
    })
    return () => { vigente = false; control.abort() }
  }, [valor, accesoDenegado, cargando, visibles, error, revision, esperando, conocido, seleccion, denegar])

  const actual = !accesoDenegado && seleccion?.id === valor ? seleccion : null
  const producto = actual?.producto
  const ocupado = esperando || cargando || (!visibles && !error)
  const paginas = visibles ? Math.min(10000, Math.max(1, Math.ceil(visibles.total / visibles.tamanoPagina))) : 1
  const errorSeleccion = actual?.error || (producto && producto.estado !== 'activo' ? 'El producto seleccionado está inactivo o eliminado. Selecciona un producto activo para guardar.' : '')
  return <div className="min-w-0 max-w-full space-y-2">
    <input type="search" aria-label="Buscar productos en todo el catálogo" placeholder="Buscar por nombre o slug" maxLength={120}
      value={busqueda} onChange={e => setBusqueda(e.target.value)} disabled={bloqueado} className={entrada} />
    <select aria-label="Seleccionar producto" value={valor} required={obligatorio} disabled={bloqueado || ocupado || accesoDenegado} className={entrada}
      onChange={e => {
        const id = e.target.value
        const elegido = visibles?.filas.find(p => p.id === id)
        setSeleccion(id ? { id, producto: elegido } : null)
        actualizar(id)
      }}>
      <option value="">Seleccionar…</option>
      {valor && !visibles?.filas.some(p => p.id === valor) && <option value={valor} disabled={!producto || producto.estado !== 'activo'}>
        {producto ? `${producto.nombre} · #${valor}` : `Producto #${valor} · ${actual?.error || accesoDenegado ? 'no disponible' : 'consultando selección…'}`}
      </option>}
      {visibles?.filas.map(p => <option key={p.id} value={p.id}>{p.nombre} · #{p.id}</option>)}
    </select>
    {producto && <p className="break-words text-sm">Seleccionado: {producto.nombre} · #{producto.id}</p>}
    {ocupado && !accesoDenegado && <p role="status" className="text-sm">{esperando ? 'Esperando búsqueda…' : 'Cargando productos…'}</p>}
    {visibles && <p role="status" className="text-sm">{visibles.total} productos · Página {visibles.pagina} de {paginas}{visibles.total === 0 ? ' · Sin productos activos para esta búsqueda.' : ''}</p>}
    {error && <p role="alert" className="text-sm text-red-700 dark:text-red-300">{error}</p>}
    {errorSeleccion && <p role="alert" className="text-sm text-red-700 dark:text-red-300">{errorSeleccion}</p>}
    {(error || errorSeleccion) && <button type="button" disabled={bloqueado || ocupado} className={boton} onClick={reintentar}>Reintentar consulta</button>}
    <div className="flex min-w-0 flex-wrap gap-2">
      <button type="button" className={boton} disabled={bloqueado || ocupado || !visibles || pagina <= 1} onClick={() => { setPagina(p => p - 1); setRevision(n => n + 1) }}>Anterior</button>
      <button type="button" className={boton} disabled={bloqueado || ocupado || !visibles || pagina >= paginas} onClick={() => { setPagina(p => p + 1); setRevision(n => n + 1) }}>Siguiente</button>
    </div>
  </div>
}
