import { useCallback, useEffect, useRef, useState } from 'react'
import { ErrorApi } from '../api/cliente-http'
export interface OpcionRemota { id: string; nombre: string; estado: string }
export interface AdaptadorSelector<T extends OpcionRemota> {
  consultar: (pagina: number, busqueda: string, signal: AbortSignal) => Promise<{ filas: T[]; total: number; pagina: number; tamanoPagina: number }>
  obtener: (id: string, signal: AbortSignal) => Promise<T>
  plural: string
  singular: string
  placeholder?: string
}
type Resultado<T> = { clave: string; filas: T[]; total: number; pagina: number; tamanoPagina: number }
type Seleccion<T> = { id: string; producto?: T; error?: string }
const entrada = 'w-full min-w-0 max-w-full rounded border border-neutral-300 bg-white p-2 text-neutral-900 dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 dark:focus-visible:outline-red-400'
const boton = 'rounded border px-3 py-2 text-sm disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 dark:focus-visible:outline-red-400'
export function SelectorRemoto<T extends OpcionRemota>({ valor, actualizar, obligatorio, bloqueado, adaptador, alInvalidarSeleccion, alResolverSeleccion }: {
  adaptador: AdaptadorSelector<T>; valor: string; actualizar: (id: string, opcion?: T) => void; obligatorio?: boolean; bloqueado?: boolean; alInvalidarSeleccion?: () => void; alResolverSeleccion?: (opcion: T) => void
}) {
  const [busqueda, setBusqueda] = useState('')
  const [criterio, setCriterio] = useState('')
  const [pagina, setPagina] = useState(1)
  const [revision, setRevision] = useState(0)
  const [resultado, setResultado] = useState<Resultado<T> | null>(null)
  const [falloConsulta, setFalloConsulta] = useState<{ clave: string; mensaje: string } | null>(null)
  const [seleccion, setSeleccion] = useState<Seleccion<T> | null>(null)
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
    alInvalidarSeleccion?.()
    setAccesoDenegado(true); setSeleccion(null); setResultado(null)
    setFalloConsulta({ clave, mensaje: fallo.estado === 401 ? `La sesión ha caducado. Inicia sesión para consultar ${adaptador.plural}.` : `No tienes acceso para consultar ${adaptador.plural}.` })
    return true
  }, [clave, adaptador.plural, alInvalidarSeleccion])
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
    void adaptador.consultar(pagina, criterio, control.signal).then(datos => {
      if (!vigente || sinAcceso.current) return
      const ultima = Math.min(10000, Math.max(1, Math.ceil(datos.total / datos.tamanoPagina)))
      if (pagina > ultima) { setPagina(ultima); return }
      setFalloConsulta(null)
      setResultado({ ...datos, clave, filas: datos.filas.filter((p, i, filas) => filas.findIndex(f => f.id === p.id) === i) })
    }).catch((fallo: unknown) => {
      if (vigente && !sinAcceso.current && !denegar(fallo)) { setResultado(null); setFalloConsulta({ clave, mensaje: `No se pudieron cargar los registros de ${adaptador.plural}. Reintenta la consulta.` }) }
    })
    return () => { vigente = false; control.abort() }
  }, [clave, criterio, pagina, esperando, accesoDenegado, denegar, adaptador])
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
    void adaptador.obtener(valor, control.signal).then(producto => {
      if (!vigente || sinAcceso.current) return
      setSeleccion({ id: valor, producto })
    }).catch((fallo: unknown) => {
      if (vigente && !sinAcceso.current && !denegar(fallo)) setSeleccion({ id: valor, error: 'El registro seleccionado no está disponible. Puedes conservar el ID o elegir otro registro.' })
    })
    return () => { vigente = false; control.abort() }
  }, [valor, accesoDenegado, cargando, visibles, error, revision, esperando, conocido, seleccion, denegar, adaptador])
  const actual = !accesoDenegado && seleccion?.id === valor ? seleccion : null
  const producto = actual?.producto
  useEffect(() => {
    if (producto?.estado === 'activo') alResolverSeleccion?.(producto)
  }, [producto, alResolverSeleccion])
  const ocupado = esperando || cargando || (!visibles && !error)
  const paginas = visibles ? Math.min(10000, Math.max(1, Math.ceil(visibles.total / visibles.tamanoPagina))) : 1
  const errorSeleccion = actual?.error || (producto && producto.estado !== 'activo' ? 'El registro seleccionado está inactivo o eliminado. Selecciona un registro activo para guardar.' : '')
  return <div className="min-w-0 max-w-full space-y-2">
    <input type="search" aria-label={`Buscar ${adaptador.plural} en todo el catálogo`} placeholder={adaptador.placeholder ?? "Buscar por nombre o slug"} maxLength={120}
      value={busqueda} onChange={e => setBusqueda(e.target.value)} disabled={bloqueado} className={entrada} />
    <select aria-label={`Seleccionar ${adaptador.singular}`} value={valor} required={obligatorio} disabled={bloqueado || ocupado || accesoDenegado} className={entrada}
      onChange={e => {
        const id = e.target.value
        const elegido = visibles?.filas.find(p => p.id === id)
        setSeleccion(id ? { id, producto: elegido } : null)
        actualizar(id, elegido)
      }}>
      <option value="">Seleccionar…</option>
      {valor && !visibles?.filas.some(p => p.id === valor) && <option value={valor} disabled={!producto || producto.estado !== 'activo'}>
        {producto ? `${producto.nombre} · #${valor}` : `${adaptador.singular.charAt(0).toUpperCase() + adaptador.singular.slice(1)} #${valor} · ${actual?.error || accesoDenegado ? 'no disponible' : 'consultando selección…'}`}
      </option>}
      {visibles?.filas.map(p => <option key={p.id} value={p.id}>{p.nombre} · #{p.id}</option>)}
    </select>
    {producto && <p className="break-words text-sm">Seleccionado: {producto.nombre} · #{producto.id}</p>}
    {ocupado && !accesoDenegado && <p role="status" className="text-sm">{esperando ? "Esperando búsqueda…" : `Cargando ${adaptador.plural}…`}</p>}
    {visibles && <p role="status" className="text-sm">{visibles.total} {visibles.total === 1 ? adaptador.singular : adaptador.plural} · Página {visibles.pagina} de {paginas}{visibles.total === 0 ? ` · Sin registros activos de ${adaptador.plural} para esta búsqueda.` : ""}</p>}
    {error && <p role="alert" className="text-sm text-red-700 dark:text-red-300">{error}</p>}
    {errorSeleccion && <p role="alert" className="text-sm text-red-700 dark:text-red-300">{errorSeleccion}</p>}
    {(error || errorSeleccion) && <button type="button" disabled={bloqueado || ocupado} className={boton} onClick={reintentar}>Reintentar consulta</button>}
    <div className="flex min-w-0 flex-wrap gap-2">
      <button type="button" className={boton} disabled={bloqueado || ocupado || !visibles || pagina <= 1} onClick={() => { setPagina(p => p - 1); setRevision(n => n + 1) }}>Anterior</button>
      <button type="button" className={boton} disabled={bloqueado || ocupado || !visibles || pagina >= paginas} onClick={() => { setPagina(p => p + 1); setRevision(n => n + 1) }}>Siguiente</button>
    </div>
  </div>
}
