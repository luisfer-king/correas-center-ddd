// CMS: integración explícita y navegación central v2
import { AvatarUsuario, ProveedorAvatares } from './avatar-usuario'
import { EVENTO_PERFIL_ACTUALIZADO } from './actualizacion-perfil'
import type { UsuarioIam } from '../api/tipos-iam'
import { Suspense, useEffect, useState } from 'react'
import { NavLink, Outlet, useLocation } from 'react-router-dom'
import { NavegacionAgrupada } from '../../../shared/navegacion/navegacion-agrupada'
import { inicioPortalApi } from '../api/cliente-inicio-portal'
import { ContextoLecturasPortal } from './capacidades-portal'
import { useDatoPorUsuario } from './datos-inicio-portal'
import { gruposPermitidos } from './navegacion-portal'
import { usarSesion } from './sesion-portal'
import { usarTemaPortal } from './tema-portal'
import { LimiteVistaPortal } from './limite-vista-portal'

const cargarInicio = (signal: AbortSignal) => inicioPortalApi.obtener({ signal })

const estiloEnlace = ({ isActive }: { isActive: boolean }) =>
    `rounded-md px-3 py-2 text-sm font-medium ${isActive ? 'bg-red-700 text-white' : 'text-neutral-700 hover:bg-neutral-100'}`

export function MarcoPortal() {
    const { pathname } = useLocation()
    const { cerrar, estado, revision } = usarSesion()
    const usuario = estado.tipo === 'autenticado' ? estado.usuarioId : ''
    const { tema, alternar } = usarTemaPortal()
    const [cerrando, setCerrando] = useState(false)
    const [error, setError] = useState('')
    const inicio = useDatoPorUsuario(usuario, cargarInicio, revision)
    const datos = inicio.datos
    const [perfilActualizado, setPerfilActualizado] = useState<UsuarioIam | null>(null)
    useEffect(() => {
        const actualizar = (evento: Event) => {
            const perfil = (evento as CustomEvent<UsuarioIam>).detail
            if (perfil?.id === usuario) setPerfilActualizado(perfil)
        }
        window.addEventListener(EVENTO_PERFIL_ACTUALIZADO, actualizar)
        return () => window.removeEventListener(EVENTO_PERFIL_ACTUALIZADO, actualizar)
    }, [usuario])
    const perfilCabecera = perfilActualizado?.id === usuario && (!datos?.perfil?.actualizadoEn ||
        Date.parse(perfilActualizado.actualizadoEn ?? '') > Date.parse(datos.perfil.actualizadoEn)) ? perfilActualizado : datos?.perfil
    const grupos = gruposPermitidos(datos?.iam ?? null, datos?.crm ?? null, datos?.catalogo ?? null, datos?.cms ?? null)
    const contextoInicio = {
        grupos,
        cargando: inicio.cargando,
        errorCapacidades: inicio.error || Boolean(datos?.fallos.some(seccion => seccion !== 'perfil')),
        recargarCapacidades: inicio.recargar,
        perfil: {
            datos: datos?.perfil ?? undefined,
            cargando: inicio.cargando,
            error: inicio.error || Boolean(datos?.fallos.includes('perfil')),
            recargar: inicio.recargar,
        },
    }

    async function salir() {
        if (cerrando) return
        setError('')
        setCerrando(true)
        try { await cerrar() }
        catch { setError('No se pudo cerrar la sesión. Verifica la conexión e inténtalo de nuevo.') }
        finally { setCerrando(false) }
    }

    return <ContextoLecturasPortal.Provider key={usuario} value={inicio}><ProveedorAvatares identidad={usuario} revision={revision}><div className="min-h-screen w-full bg-neutral-100 text-neutral-950">
        <header className="w-full border-b border-neutral-200 bg-white px-6 py-4 sm:px-10">
            <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex min-w-0 items-center gap-3">
                    <AvatarUsuario id={usuario} nombreCompleto={perfilCabecera?.nombreCompleto} avatarUrl={perfilCabecera?.avatarUrl} tamano="pequeno" />
                    <div className="min-w-0"><span className="font-bold tracking-wide">Correas Center · Portal</span>
                        <p className="break-words text-sm text-neutral-600">{perfilCabecera?.nombreCompleto}</p></div>
                </div>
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
        <LimiteVistaPortal key={pathname}>
            <Suspense fallback={<p role="status" className="p-6">Cargando administración…</p>}>
                <Outlet context={contextoInicio} />
            </Suspense>
        </LimiteVistaPortal>
    </div></ProveedorAvatares></ContextoLecturasPortal.Provider>
}
