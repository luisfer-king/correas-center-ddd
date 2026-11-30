// CMS: integración explícita y navegación central v2
import { AvatarUsuario, ProveedorAvatares } from './avatar-usuario'
import { EVENTO_PERFIL_ACTUALIZADO } from './actualizacion-perfil'
import type { UsuarioIam } from '../api/tipos-iam'
import { Suspense, useEffect, useId, useRef, useState } from 'react'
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
    const { pathname, key: rutaActual } = useLocation()
    const { cerrar, estado, revision } = usarSesion()
    const usuario = estado.tipo === 'autenticado' ? estado.usuarioId : ''
    const { tema, alternar } = usarTemaPortal()
    const [cerrando, setCerrando] = useState(false)
    const [error, setError] = useState('')
    const identidadRuta = `${usuario}:${rutaActual}`
    const [menu, setMenu] = useState({ identidad: identidadRuta, abierto: false })
    const menuAbierto = menu.identidad === identidadRuta && menu.abierto
    // Descarta también el estado anterior para que Atrás no vuelva a abrirlo.
    if (menu.identidad !== identidadRuta) setMenu({ identidad: identidadRuta, abierto: false })
    const menuId = useId()
    const botonMenu = useRef<HTMLButtonElement>(null)
    const navegacion = useRef<HTMLElement>(null)
    const ultimoFocoMenu = useRef<HTMLElement | null>(null)
    // Solo el cambio de ancho mueve el foco si su control deja de ser visible.
    // El cambio de ruta cierra por identidadRuta, sin interferir con el foco del Outlet.
    useEffect(() => {
        const escritorio = window.matchMedia('(min-width: 1280px)')
        function ajustar(evento: MediaQueryListEvent) {
            // El navegador puede llevar el foco a body al ocultar el control por CSS,
            // antes de emitir change. Conservamos su origen, sin desplazar otro campo.
            const activo = document.activeElement === document.body && ultimoFocoMenu.current?.isConnected
                ? ultimoFocoMenu.current : document.activeElement
            setMenu(actual => ({ ...actual, abierto: false }))
            if (!evento.matches && activo && navegacion.current?.contains(activo)) botonMenu.current?.focus()
            if (evento.matches && activo === botonMenu.current) navegacion.current?.querySelector<HTMLAnchorElement>('a')?.focus()
        }
        escritorio.addEventListener('change', ajustar)
        return () => escritorio.removeEventListener('change', ajustar)
    }, [])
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
    const grupoActual = grupos.find(grupo => grupo.enlaces.some(enlace => pathname === enlace.ruta || pathname.startsWith(`${enlace.ruta}/`)))
    const seccionActual = grupoActual?.titulo ?? 'Inicio'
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
        <header className="w-full border-b border-neutral-200 bg-white px-4 py-3 sm:px-10 xl:py-4"
            onFocusCapture={evento => {
                if (evento.target === botonMenu.current || navegacion.current?.contains(evento.target)) ultimoFocoMenu.current = evento.target
            }}
            onBlurCapture={evento => {
                if (evento.relatedTarget instanceof Node && !evento.currentTarget.contains(evento.relatedTarget)) ultimoFocoMenu.current = null
            }}
            onKeyDown={evento => {
                if (evento.key !== 'Escape' || evento.defaultPrevented || !menuAbierto || window.matchMedia('(min-width: 1280px)').matches) return
                evento.preventDefault()
                setMenu(actual => ({ ...actual, abierto: false }))
                botonMenu.current?.focus()
            }}>
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex min-w-0 flex-1 items-center gap-3 xl:flex-none">
                    <AvatarUsuario id={usuario} nombreCompleto={perfilCabecera?.nombreCompleto} avatarUrl={perfilCabecera?.avatarUrl} tamano="pequeno" />
                    <div className="min-w-0"><span className="block text-sm font-bold tracking-wide sm:text-base">Correas Center · Portal</span>
                        <p className="truncate text-sm text-neutral-600">{perfilCabecera?.nombreCompleto}</p><p className="truncate text-sm font-medium text-neutral-700 xl:hidden">{seccionActual}</p></div>
                </div>
                <button ref={botonMenu} type="button" aria-expanded={menuAbierto} aria-controls={menuId}
                    onClick={() => setMenu({ identidad: identidadRuta, abierto: !menuAbierto })}
                    className="shrink-0 rounded-md border border-neutral-300 px-3 py-2 text-sm font-semibold hover:bg-neutral-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-red-700 xl:hidden">
                    Menú
                </button>
                <nav ref={navegacion} id={menuId} aria-label="Navegación del portal"
                    className={`${menuAbierto ? 'flex' : 'hidden'} w-full flex-wrap items-center gap-2 xl:flex xl:w-auto`}>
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
