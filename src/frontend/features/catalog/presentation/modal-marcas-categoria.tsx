import { useEffect, useRef, useState } from 'react'
import { solicitarApi } from '../../../shared/api/cliente-http'
import { MiniaturaImagen } from '../../../shared/imagenes/miniatura-imagen'
import { ModalPortal } from '../../iam/presentation/modal-portal'
import { notificarCambioPublico } from '../../publico/api/actualizacion-publica'

type MarcaDisponible = { id: string; nombre: string; logo: string | null; seleccionable: boolean; estado: string; motivo?: string }
type SeleccionCategoria = { version: string; elegibilidad: string; seleccionadas: string[]; marcas: MarcaDisponible[] }

export function ModalMarcasCategoria({ categoriaId, nombre, puedeGestionar, cerrar, guardado }: {
    categoriaId: string; nombre: string; puedeGestionar: boolean; cerrar: () => void; guardado: () => void
}) {
    const [datos, setDatos] = useState<SeleccionCategoria | null>(null)
    const [seleccionadas, setSeleccionadas] = useState<Set<string>>(new Set())
    const [busqueda, setBusqueda] = useState('')
    const [errorCarga, setErrorCarga] = useState(''), [errorGuardado, setErrorGuardado] = useState('')
    const [ocupado, setOcupado] = useState(false), [revision, setRevision] = useState(0)
    const [actualizando, setActualizando] = useState(false), [avisoRevision, setAvisoRevision] = useState('')
    const operacion = useRef<AbortController | null>(null)
    const ruta = `/api/portal/catalogo/categorias/${encodeURIComponent(categoriaId)}/marcas`
    useEffect(() => {
        const controlador = new AbortController()
        void solicitarApi<SeleccionCategoria>(ruta, { signal: controlador.signal }).then(resultado => {
            if (controlador.signal.aborted) return
            setDatos(resultado); setSeleccionadas(new Set(resultado.seleccionadas))
        }).catch(fallo => {
            if (!controlador.signal.aborted) setErrorCarga(fallo instanceof Error ? fallo.message : 'No se pudieron cargar las marcas.')
        })
        return () => { controlador.abort(); operacion.current?.abort() }
    }, [ruta, revision])
    const visibles = datos?.marcas.filter(m => m.nombre.toLocaleLowerCase('es').includes(busqueda.trim().toLocaleLowerCase('es'))) ?? []
    const iniciales = new Set(datos?.seleccionadas ?? [])
    const asignar = [...seleccionadas].filter(id => !iniciales.has(id))
    const desasignar = [...iniciales].filter(id => !seleccionadas.has(id))
    function cambiar(id: string, marcada: boolean) {
        setSeleccionadas(actual => { const siguiente = new Set(actual); if (marcada) siguiente.add(id); else siguiente.delete(id); return siguiente })
        setErrorGuardado('')
    }
    async function actualizarOpciones() {
        if (!datos || operacion.current) return
        const controlador = new AbortController(); operacion.current = controlador
        setOcupado(true); setActualizando(true); setAvisoRevision('')
        try {
            const nuevas = await solicitarApi<SeleccionCategoria>(ruta, { signal: controlador.signal })
            if (controlador.signal.aborted) return
            // Reaplicar solo la intención explícita del borrador sobre el estado nuevo:
            // no retirar altas de otra persona ni reponer sus bajas accidentalmente.
            const anteriores = new Set(datos.seleccionadas)
            const revisadas = new Set(nuevas.seleccionadas)
            for (const id of seleccionadas) if (!anteriores.has(id)) revisadas.add(id)
            for (const id of anteriores) if (!seleccionadas.has(id)) revisadas.delete(id)
            // Una selección pendiente desaparecida del conjunto elegible debe seguir visible,
            // para que la persona pueda revisarla y retirarla expresamente.
            const ids = new Set(nuevas.marcas.map(m => m.id))
            const pendientes = datos.marcas.filter(m => revisadas.has(m.id) && !ids.has(m.id)).map(m => ({
                ...m, seleccionable: false, motivo: 'Esta marca ya no está disponible en el producto. Revisa su selección.',
            }))
            setDatos({ ...nuevas, marcas: [...nuevas.marcas, ...pendientes] })
            setSeleccionadas(revisadas)
            setErrorGuardado(''); setAvisoRevision('Opciones actualizadas. Conservamos tus cambios de selección y los cambios concurrentes de otras personas. Revisa las marcas antes de guardar; no se ha enviado ningún cambio.')
        } catch (fallo) {
            if (!controlador.signal.aborted) setErrorGuardado(fallo instanceof Error ? fallo.message : 'No se pudieron actualizar las opciones. Conservamos tu selección.')
        } finally {
            if (operacion.current === controlador) operacion.current = null
            if (!controlador.signal.aborted) { setOcupado(false); setActualizando(false) }
        }
    }
    async function guardar() {
        if (!datos || ocupado || operacion.current || !puedeGestionar || (!asignar.length && !desasignar.length)) return
        const controlador = new AbortController(); operacion.current = controlador
        setOcupado(true); setErrorGuardado('')
        try {
            await solicitarApi(ruta, { metodo: 'PATCH', signal: controlador.signal, cuerpo: {
                version: datos.version, elegibilidad: datos.elegibilidad, asignar, desasignar,
            } })
            if (!controlador.signal.aborted) { notificarCambioPublico(); guardado() }
        } catch (fallo) {
            if (!controlador.signal.aborted) setErrorGuardado(fallo instanceof Error ? fallo.message : 'No se guardaron las marcas. Conservamos tu selección.')
        } finally {
            if (operacion.current === controlador) operacion.current = null
            if (!controlador.signal.aborted) setOcupado(false)
        }
    }
    return <ModalPortal titulo={`Marcas · ${nombre}`} cerrar={cerrar} bloqueado={ocupado}>
        <p>Selecciona las marcas disponibles de esta categoría entre las asignadas a su producto. No se incorporan automáticamente.</p>
        {!puedeGestionar && <p role="status" className="mt-3 rounded bg-amber-50 p-3 text-amber-900">Solo consulta. Para modificar se requieren permisos de gestión de categorías y asignaciones de marca.</p>}
        {!datos && !errorCarga && <p role="status" className="mt-3">Cargando marcas…</p>}
        {errorCarga && <div className="mt-3"><p role="alert" className="text-red-700">{errorCarga}</p><button type="button" onClick={() => { setErrorCarga(''); setRevision(r => r + 1) }} className="mt-3 rounded border px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">Reintentar carga</button></div>}
        {datos && <>
            <label className="my-3 block"><span className="mb-1 block">Buscar marca</span><input type="search" value={busqueda} onChange={e => setBusqueda(e.target.value)} className="w-full min-w-0 rounded border p-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700" /></label>
            <div className="max-h-80 overflow-y-auto rounded border">
                {visibles.map(marca => <label key={marca.id} className="flex min-w-0 items-center gap-3 border-b p-3">
                    <input type="checkbox" className="focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700" checked={seleccionadas.has(marca.id)} disabled={ocupado || !puedeGestionar || (!marca.seleccionable && !iniciales.has(marca.id) && !seleccionadas.has(marca.id))}
                        onChange={e => cambiar(marca.id, e.target.checked)} />
                    <MiniaturaImagen url={marca.logo} nombre={marca.nombre} />
                    <span className="min-w-0 break-words"><span className="block font-medium">{marca.nombre}</span>
                        {!marca.seleccionable && <span className="block text-sm">{marca.motivo || `No disponible para nuevas asignaciones (${marca.estado}).`}</span>}</span>
                </label>)}
                {!visibles.length && <p className="p-3">{busqueda.trim() ? 'No hay marcas que coincidan con la búsqueda.' : 'No hay marcas disponibles del producto ni asignaciones anteriores.'}</p>}
            </div>
            <p className="mt-3 text-sm">{seleccionadas.size} marcas seleccionadas. La disponibilidad comercial no indica qué marca fabrica cada perfil técnico.</p>
        </>}
        {errorGuardado && <p role="alert" className="mt-3 text-red-700">{errorGuardado} Tu selección se conserva; si cambió la categoría o el producto, revisa sus datos antes de volver a guardar.</p>}
        {errorGuardado && <button type="button" disabled={ocupado} onClick={() => void actualizarOpciones()} className="mt-3 rounded border px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">Actualizar opciones conservando selección</button>}
        {avisoRevision && <p role="status" className="mt-3">{avisoRevision}</p>}
        <div className="mt-5 flex flex-wrap justify-end gap-3">
            <button type="button" disabled={ocupado} onClick={cerrar} className="rounded border px-3 py-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">Cancelar</button>
            <button type="button" disabled={ocupado || !datos || !puedeGestionar || (!asignar.length && !desasignar.length)} onClick={() => void guardar()} className="rounded bg-red-700 px-3 py-2 text-white disabled:opacity-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700">{actualizando ? 'Actualizando opciones…' : ocupado ? 'Guardando…' : 'Guardar marcas'}</button>
        </div>
    </ModalPortal>
}
