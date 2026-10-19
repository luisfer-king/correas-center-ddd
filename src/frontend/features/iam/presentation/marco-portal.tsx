// CMS: integración explícita y navegación central v2
import { usarCargaCapacidadesCms } from '../../cms/presentation/capacidades-cms'
import { useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { NavegacionAgrupada } from '../../../shared/navegacion/navegacion-agrupada'
import { catalogoApi, type CapacidadesCatalogo } from '../../catalog/api/cliente-catalogo'
import { crmApi, type CapacidadesCrm } from '../../commercial/api/cliente-crm'
import { iamApi } from '../api/cliente-iam'
import { useDatoPorUsuario } from './datos-inicio-portal'
import { gruposPermitidos } from './navegacion-portal'
import { usarSesion } from './sesion-portal'
import { usarTemaPortal } from './tema-portal'

const cargarIam = (signal: AbortSignal) => iamApi.capacidadesRoles({ signal })
const cargarCrm = (signal: AbortSignal): Promise<CapacidadesCrm> => crmApi.capacidades({ signal })
const cargarCatalogo = (signal: AbortSignal): Promise<CapacidadesCatalogo> => catalogoApi.capacidades({ signal })

const estiloEnlace = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-2 text-sm font-medium ${isActive ? 'bg-red-700 text-white' : 'text-neutral-700 hover:bg-neutral-100'}`

export function MarcoPortal() {
    const cms = usarCargaCapacidadesCms()
    const { cerrar, estado } = usarSesion()
    const usuario = estado.tipo === 'autenticado' ? estado.usuarioId : ''
    const { tema, alternar } = usarTemaPortal()
    const [cerrando, setCerrando] = useState(false)
    const [error, setError] = useState('')
    const iam = useDatoPorUsuario(usuario, cargarIam)
    const crm = useDatoPorUsuario(usuario, cargarCrm)
    const catalogo = useDatoPorUsuario(usuario, cargarCatalogo)
    const grupos = gruposPermitidos(iam.datos ?? null, crm.datos ?? null, catalogo.datos ?? null, cms.datos)
    const contextoInicio = {
        grupos,
        cargando: iam.cargando || crm.cargando || catalogo.cargando || Boolean(usuario && !cms.datos && !cms.error),
        errorCapacidades: iam.error || crm.error || catalogo.error || Boolean(cms.error),
        recargarCapacidades: () => { iam.recargar(); crm.recargar(); catalogo.recargar(); cms.recargar() },
    }

    async function salir() {
        if (cerrando) return
        setError('')
        setCerrando(true)
        try { await cerrar() }
        catch { setError('No se pudo cerrar la sesión. Verifica la conexión e inténtalo de nuevo.') }
        finally { setCerrando(false) }
    }

    return <div className="min-h-screen w-full bg-neutral-100 text-neutral-950">
        <header className="w-full border-b border-neutral-200 bg-white px-6 py-4 sm:px-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <span className="font-bold tracking-wide">Correas Center · Portal</span>
                <nav aria-label="Navegación del portal" className="flex w-full flex-wrap items-center gap-2 xl:w-auto">
                    <NavLink to="/portal" end className={estiloEnlace}>Inicio</NavLink>
                    <NavegacionAgrupada grupos={grupos} />
                    <button type="button" onClick={alternar} aria-label={tema === 'oscuro' ? 'Activar tema claro' : 'Activar tema oscuro'}
                        className="rounded-md border border-neutral-300 px-3 py-2 text-sm font-semibold hover:bg-neutral-100">
                        {tema === 'oscuro' ? '☀ Tema claro' : '◐ Tema oscuro'}
                    </button>
                    <button type="button" onClick={() => void salir()} disabled={cerrando}
                        className="rounded-md border border-neutral-300 px-3 py-2 text-sm font-semibold hover:bg-neutral-100 disabled:opacity-60">
                        {cerrando ? 'Saliendo…' : 'Cerrar sesión'}
                    </button>
                </nav>
            </div>
            {error && <p role="alert" className="mt-3 rounded-md bg-red-50 p-3 text-sm text-red-800">{error}</p>}
        </header>
        <Outlet context={contextoInicio} />
    </div>
}
