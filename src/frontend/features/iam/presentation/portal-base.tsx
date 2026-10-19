import { Link } from 'react-router-dom'
import { usarSesion } from './sesion-portal'
import { iamApi } from '../api/cliente-iam'
import { useDatoPorUsuario, useInicioPortal } from './datos-inicio-portal'

const cargarPerfil = (signal: AbortSignal) => iamApi.miPerfil({ signal })
const foco = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700'

export function PortalBase() {
    const { estado } = usarSesion()
    const perfil = useDatoPorUsuario(estado.tipo === 'autenticado' ? estado.usuarioId : '', cargarPerfil)
    const inicio = useInicioPortal()
    const nombre = perfil.datos?.nombreCompleto.trim()
    return <main className="w-full px-6 py-12 sm:px-10" aria-labelledby="portal-titulo">
        <p className="text-sm font-semibold uppercase tracking-widest text-red-700">Portal administrativo</p>
        <h1 id="portal-titulo" className="mt-3 text-3xl font-semibold">{nombre ? `Bienvenido, ${nombre}` : 'Bienvenido'}</h1>
        <p className="mt-4 text-neutral-700">Accede a las herramientas disponibles para tu cuenta.</p>
        {perfil.cargando && <p role="status" className="mt-4 text-sm text-neutral-600">Cargando tu perfil…</p>}
        {perfil.error && <div role="alert" className="mt-4 rounded-md bg-red-50 p-4 text-sm text-red-800">
            <p>No se pudo cargar tu nombre. Puedes seguir usando tus accesos disponibles.</p>
            <button type="button" onClick={perfil.recargar} className={`mt-3 min-h-11 rounded-md border border-neutral-300 bg-white px-4 py-2 font-semibold ${foco}`}>Reintentar perfil</button>
        </div>}
        {perfil.datos && !nombre && <p className="mt-4 text-sm text-neutral-600">Completa tu nombre en Mi perfil y seguridad.</p>}
        <section className="mt-7" aria-labelledby="accesos-titulo">
            <h2 id="accesos-titulo" className="text-xl font-semibold">Accesos rápidos</h2>
            {inicio.cargando && <p role="status" className="mt-4 text-sm text-neutral-600">Consultando tus accesos…</p>}
            {inicio.errorCapacidades && <div role="alert" className="mt-4 rounded-md bg-red-50 p-4 text-sm text-red-800">
                <p>No se pudieron consultar algunos permisos. Solo se muestran los accesos confirmados.</p>
                <button type="button" onClick={inicio.recargarCapacidades} className={`mt-3 min-h-11 rounded-md border border-neutral-300 bg-white px-4 py-2 font-semibold ${foco}`}>Reintentar accesos</button>
            </div>}
            <div className="mt-5 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                {inicio.grupos.map(grupo => <section key={grupo.id} aria-labelledby={`acceso-${grupo.id}`} className="rounded-md border border-neutral-200 bg-white p-5">
                    <h3 id={`acceso-${grupo.id}`} className="text-lg font-semibold">{grupo.titulo}</h3>
                    <ul className="mt-3 space-y-2">{grupo.enlaces.map(enlace => <li key={enlace.ruta}>
                        <Link to={enlace.ruta} className={`flex min-h-11 items-center rounded-md px-3 py-2 font-medium text-red-700 hover:bg-neutral-100 ${foco}`}>{enlace.etiqueta}</Link>
                    </li>)}</ul>
                </section>)}
            </div>
        </section>
    </main>
}
