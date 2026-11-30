import { SelectorRemoto, type AdaptadorSelector, type OpcionRemota } from '../../../shared/seleccion/selector-remoto'
import { clienteRecurso } from '../api/cliente-catalogo'
import { empresasApi } from '../../commercial/api/empresas'
import { useEffect, useState } from 'react'
import { cargarReferencias, esReferenciaConsultable, type ReferenciaConsultable, type OpcionReferencia } from './referencias-catalogo'
import type { Referencia } from './configuracion-catalogo'
function SelectorCatalogoLocal({ referencia, valor, actualizar, obligatorio, bloqueado }: {
  referencia: Referencia; valor: string; actualizar: (id: string) => void; obligatorio?: boolean; bloqueado?: boolean
}) {
  const [opciones, setOpciones] = useState<OpcionReferencia[]>([])
  const [filtro, setFiltro] = useState('')
  const [error, setError] = useState(false)
  const [pagina, setPagina] = useState(1)
  const [mas, setMas] = useState(false)
  useEffect(() => {
    const controlador = new AbortController()
    void cargarReferencias(referencia, pagina, controlador.signal).then(({ opciones: lista, mas: hayMas }) => {
      if (!controlador.signal.aborted) { setError(false); setOpciones(actual => pagina === 1 ? lista : [...actual, ...lista.filter(o => !actual.some(a => a.id === o.id))]); setMas(hayMas) }
    }).catch(() => { if (!controlador.signal.aborted) setError(true) })
    return () => controlador.abort()
  }, [referencia, pagina])
  const visibles = opciones.filter(o => o.nombre.toLocaleLowerCase('es').includes(filtro.toLocaleLowerCase('es')) || o.id === valor)
  return <div className="space-y-1">
    <input type="search" value={filtro} onChange={e => setFiltro(e.target.value)} disabled={bloqueado}
      placeholder="Buscar entre los registros cargados" aria-label={`Buscar ${referencia}`}
      className="w-full rounded border border-neutral-300 bg-white p-2" />
    <select value={valor} required={obligatorio} onChange={e => actualizar(e.target.value)} disabled={bloqueado}
      className="w-full rounded border border-neutral-300 bg-white p-2">
      <option value="">Seleccionar…</option>
      {valor && !opciones.some(o => o.id === valor) && <option value={valor}>Registro #{valor}</option>}
      {visibles.map(o => <option key={o.id} value={o.id}>{o.nombre} · #{o.id}</option>)}
    </select>
    {error && <small className="text-red-700">No se pudieron cargar los registros relacionados.</small>}
    {!error && opciones.length === 0 && <small className="text-neutral-500">No hay registros activos para seleccionar.</small>}
    {mas && <button type="button" onClick={() => setPagina(p => p + 1)} className="text-sm text-red-700 underline">Cargar más registros</button>}
  </div>
}
type PropsSelectorCatalogo = { referencia: Referencia; valor: string; actualizar: (id: string) => void; obligatorio?: boolean; bloqueado?: boolean }
const nombresReferencia: Record<ReferenciaConsultable, string> = { productos: 'producto', categorias: 'categoría', marcas: 'marca', 'tipos-atributo': 'tipo de atributo', 'atributos-tecnicos': 'atributo técnico', industrias: 'industria', servicios: 'servicio', empresas: 'empresa' }
const adaptadores = new Map<ReferenciaConsultable, AdaptadorSelector<OpcionRemota>>()
function adaptadorReferencia(referencia: ReferenciaConsultable): AdaptadorSelector<OpcionRemota> {
  const existente = adaptadores.get(referencia)
  if (existente) return existente
  const api = referencia === 'empresas' ? empresasApi : clienteRecurso(referencia)
  const adaptador: AdaptadorSelector<OpcionRemota> = {
    plural: referencia === 'categorias' ? 'categorías' : referencia === 'tipos-atributo' ? 'tipos de atributo' : referencia === 'atributos-tecnicos' ? 'atributos técnicos' : referencia, singular: nombresReferencia[referencia],
    placeholder: referencia === 'empresas' ? 'Buscar por nombre o ID' : referencia === 'atributos-tecnicos' ? 'Buscar por nombre, unidad o ID' : referencia === 'servicios' ? 'Buscar por nombre, descripción o ID' : 'Buscar por nombre o slug',
    consultar: (pagina, busqueda, signal) => api.consultar({ pagina, busqueda, estado: 'activo', orden: 'nombre', direccion: 'asc', filtros: {} }, { signal }),
    obtener: (id, signal) => api.obtener(id, { signal }),
  }
  adaptadores.set(referencia, adaptador)
  return adaptador
}
export function SelectorCatalogo(props: PropsSelectorCatalogo) {
  return esReferenciaConsultable(props.referencia) ? <SelectorRemoto key={props.referencia} {...props} adaptador={adaptadorReferencia(props.referencia)} /> : <SelectorCatalogoLocal key={props.referencia} {...props} />
}
