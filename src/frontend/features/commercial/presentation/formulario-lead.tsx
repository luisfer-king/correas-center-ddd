import { useCallback, useEffect, useMemo, useState, type FormEvent } from 'react'
import { iamApi } from '../../iam/api/cliente-iam'
import { ModalPortal } from '../../iam/presentation/modal-portal'
import { adaptadorContactosLead, type ContactoRemoto } from '../api/selector-contactos'
import { SelectorRemoto } from '../../../shared/seleccion/selector-remoto'
import { adaptadorEmpresasCrm } from '../api/selector-empresas'
import { leadsApi } from '../api/leads'
import type { ContactoCrm, EmpresaCrm, LeadCrm } from '../api/tipos-crm'
import { SelectorRegistroCrm, type OpcionRegistroCrm } from './selector-registro-crm'

type Catalogo = { opciones: OpcionRegistroCrm[]; cargando: boolean; error: string }
const inicial: Catalogo = { opciones: [], cargando: true, error: '' }
export function FormularioLead({ registro, cerrar, guardado }: {
    registro: LeadCrm | null; cerrar: () => void; guardado: () => void
}) {
    const [empresaId, setEmpresaId] = useState(registro?.empresaId ?? '')
    const [contactoId, setContactoId] = useState(registro?.contactoId ?? '')
    const [responsableId, setResponsableId] = useState(registro?.responsableId ?? '')
    const [empresaElegida, setEmpresaElegida] = useState<EmpresaCrm>()
    const [responsables, setResponsables] = useState<Catalogo>(inicial)
    const [contactoElegido, setContactoElegido] = useState<ContactoCrm>()
    const adaptadorContactos = useMemo(() => adaptadorContactosLead(empresaId), [empresaId])
    const invalidarEmpresa = useCallback(() => setEmpresaElegida(undefined), [])
    const invalidarContacto = useCallback(() => setContactoElegido(undefined), [])
    const resolverEmpresa = useCallback((empresa: EmpresaCrm) => setEmpresaElegida(empresa), [])
    const resolverContacto = useCallback((opcion: ContactoRemoto) => setContactoElegido(opcion.contacto), [])
    const [ocupado, setOcupado] = useState(false)
    const [error, setError] = useState('')
    useEffect(() => {
        const control = new AbortController(), signal = control.signal
        void iamApi.listarUsuarios({ signal }).then((filas) => {
            if (!signal.aborted) setResponsables({
                opciones: filas.filter((u) => u.estado === 'activo' && !u.eliminadoEn)
                    .map((u) => ({ id: u.id, etiqueta: [u.nombreCompleto, u.email].filter(Boolean).join(' · ') })), cargando: false, error: ''
            })
        }).catch(() => {
            if (!signal.aborted) setResponsables({
                opciones: [], cargando: false,
                error: 'No se pudieron cargar los responsables. Revisa el permiso de lectura de Usuarios en IAM.'
            })
        })
        return () => control.abort()
    }, [registro])
    async function enviar(e: FormEvent) {
        e.preventDefault()
        if (ocupado) return
        setError('')
        if (!registro && (!empresaElegida || empresaElegida.id !== empresaId || empresaElegida.estado !== 'activo' || !!empresaElegida.eliminadoEn)) { setError('Selecciona una empresa disponible.'); return }
        if (!registro && contactoId && (!contactoElegido || contactoElegido.id !== contactoId || contactoElegido.empresaId !== empresaId || !!contactoElegido.eliminadoEn)) {
            setError('Selecciona un contacto de la empresa elegida.'); return
        }
        if (responsableId && responsableId !== registro?.responsableId && !responsables.opciones.some((r) => r.id === responsableId)) {
            setError('Selecciona un responsable disponible.'); return
        }
        setOcupado(true)
        try {
            if (registro) await leadsApi.asignarResponsable(registro.id, responsableId || null)
            else await leadsApi.crear({ empresaId, contactoId: contactoId || null, responsableId: responsableId || null })
            guardado()
        } catch (fallo) { setError(fallo instanceof Error ? fallo.message : 'No se pudo guardar el lead.') }
        finally { setOcupado(false) }
    }
    return <ModalPortal titulo={registro ? 'Asignar responsable del lead' : 'Crear lead'} cerrar={cerrar} bloqueado={ocupado}>
        <form onSubmit={(e) => void enviar(e)} className="grid min-w-0 max-w-full gap-4">
            <div className="grid min-w-0 gap-2">
                <span className="text-sm font-medium">Empresa</span>
                <SelectorRemoto valor={empresaId} actualizar={(id, empresa) => {
                    setEmpresaId(id); setEmpresaElegida(empresa); setContactoId(''); setContactoElegido(undefined)
                }} obligatorio bloqueado={ocupado || !!registro} adaptador={adaptadorEmpresasCrm} alInvalidarSeleccion={invalidarEmpresa} alResolverSeleccion={resolverEmpresa} />
            </div>
            <div className="grid min-w-0 gap-2">
                <span className="text-sm font-medium">Contacto</span>
                <SelectorRemoto key={empresaId} valor={contactoId} actualizar={(id, opcion) => {
                    setContactoId(id); setContactoElegido(opcion?.contacto)
                }} bloqueado={ocupado || !!registro || !empresaId} adaptador={adaptadorContactos}
                    alInvalidarSeleccion={invalidarContacto} alResolverSeleccion={resolverContacto} />
            </div>
            <SelectorRegistroCrm etiqueta="Responsable" valor={responsableId} cambiar={setResponsableId}
                opciones={responsables.opciones} bloqueado={ocupado} cargando={responsables.cargando} error={responsables.error} />
            {registro && <small>La empresa y el contacto se conservan. Puedes cambiar o retirar al responsable.</small>}
            {error && <p role="alert" className="text-red-700">{error}</p>}
            <div className="flex min-w-0 max-w-full flex-wrap justify-end gap-3">
                <button type="button" disabled={ocupado} onClick={cerrar} className="rounded border px-4 py-2">Cancelar</button>
                <button type="submit" disabled={ocupado || responsables.cargando || (!registro && (!empresaElegida || empresaElegida.estado !== 'activo' || !!empresaElegida.eliminadoEn || !empresaId || (!!contactoId && (!contactoElegido || contactoElegido.empresaId !== empresaId || !!contactoElegido.eliminadoEn))))}
                    className="rounded bg-red-700 px-4 py-2 text-white disabled:opacity-50">{ocupado ? 'Guardando…' : 'Guardar'}</button>
            </div>
        </form>
    </ModalPortal>
}
