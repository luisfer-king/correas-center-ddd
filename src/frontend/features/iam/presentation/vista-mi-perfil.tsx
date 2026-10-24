import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ErrorApi } from '../../../shared/api/cliente-http'
import { iamApi } from '../api/cliente-iam'
import type { UsuarioIam } from '../api/tipos-iam'
import { usarSesion } from './sesion-portal'
import { CampoAvatar, type BorradorAvatar } from './campo-avatar'
import { notificarPerfilActualizado } from './actualizacion-perfil'

export function VistaMiPerfil() {
    const { estado } = usarSesion()
    if (estado.tipo !== 'autenticado') return <p role="status" className="p-6">Comprobando tu sesión…</p>
    return <PerfilPersonal key={estado.usuarioId} />
}

function PerfilPersonal() {
    const { cerrar } = usarSesion()
    const [perfil, setPerfil] = useState<UsuarioIam | null>(null)
    const [nombre, setNombre] = useState('')
    const [telefono, setTelefono] = useState('')
    const [actual, setActual] = useState('')
    const [nueva, setNueva] = useState('')
    const [confirmacion, setConfirmacion] = useState('')
    const [mostrar, setMostrar] = useState(false)
    const [ocupado, setOcupado] = useState(false)
    const [cargando, setCargando] = useState(true)
    const [error, setError] = useState('')
    const [mensaje, setMensaje] = useState('')
    const [avatar, setAvatar] = useState<BorradorAvatar>(undefined)
    const [errorAvatar, setErrorAvatar] = useState('')
    const [mensajeAvatar, setMensajeAvatar] = useState('')
    const [guardandoAvatar, setGuardandoAvatar] = useState(false)
    const operacion = useRef(false)
    const lecturaAvatar = useRef(false)
    const [leyendoAvatar, setLeyendoAvatar] = useState(false)
    const vigente = useRef(true)

    useEffect(() => {
        vigente.current = true
        const controlador = new AbortController()
        void iamApi.miPerfil({ signal: controlador.signal }).then((datos) => {
            if (controlador.signal.aborted) return
            setPerfil(datos); setNombre(datos.nombreCompleto); setTelefono(datos.telefono ?? '')
        }).catch(() => { if (!controlador.signal.aborted) setError('No se pudo consultar tu perfil.') })
            .finally(() => { if (!controlador.signal.aborted) setCargando(false) })
        return () => { vigente.current = false; controlador.abort() }
    }, [])

    async function guardarDatos(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        if (operacion.current) return
        operacion.current = true
        setOcupado(true); setError(''); setMensaje('')
        try {
            const datos = await iamApi.editarMiPerfil({ nombreCompleto: nombre.trim(), telefono: telefono.trim() || null })
            if (!vigente.current) return
            setPerfil(datos); setMensaje('Tus datos se actualizaron correctamente.')
            notificarPerfilActualizado(datos)
        } catch (fallo) {
            if (!vigente.current) return
            setError(fallo instanceof ErrorApi && fallo.estado === 409
                ? 'Tu perfil cambió en otra ventana. Recarga la página y vuelve a intentarlo.' : 'No se pudieron guardar tus datos.')
        } finally { operacion.current = false; if (vigente.current) setOcupado(false) }
    }

    async function guardarFoto(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        if (operacion.current || lecturaAvatar.current || !perfil || avatar === undefined) return
        operacion.current = true
        setGuardandoAvatar(true); setErrorAvatar(''); setMensajeAvatar('')
        try {
            const datos = await iamApi.guardarAvatar(null, avatar.base64, perfil.actualizadoEn ?? '')
            if (!vigente.current) return
            setPerfil(datos); setAvatar(undefined)
            setMensajeAvatar('Tu foto de perfil se actualizó correctamente.')
            notificarPerfilActualizado(datos)
        } catch (fallo) {
            if (!vigente.current) return
            if (fallo instanceof ErrorApi && fallo.estado === 409) {
                // Refrescar versión y referencia sin descartar campos ni selecciones en edición.
                try {
                    const actualizado = await iamApi.miPerfil()
                    if (vigente.current) setPerfil(actualizado)
                } catch { /* Se conserva el borrador aunque no se pueda actualizar la versión. */ }
                if (vigente.current) setErrorAvatar('Tu perfil cambió en otra operación. Conservamos tu selección y tus campos; revisa los datos y vuelve a guardar la foto.')
            } else {
                setErrorAvatar('No se pudo guardar la foto. Conservamos la foto anterior y tu selección para que puedas reintentar.')
            }
        } finally { operacion.current = false; if (vigente.current) setGuardandoAvatar(false) }
    }

    async function guardarClave(e: FormEvent<HTMLFormElement>) {
        e.preventDefault()
        if (operacion.current) return
        setError(''); setMensaje('')
        if (nueva !== confirmacion) { setError('La confirmación no coincide con la contraseña nueva.'); return }
        operacion.current = true
        setOcupado(true)
        try {
            await iamApi.cambiarMiClave(actual, nueva)
            if (!vigente.current) return
            setActual(''); setNueva(''); setConfirmacion('')
            // El cambio revoca la sesión actual; el proveedor redirige al inicio de sesión.
            try { await cerrar() }
            catch { window.location.assign('/portal/acceso') }
        } catch (fallo) {
            if (!vigente.current) return
            setError(fallo instanceof ErrorApi && fallo.estado === 403
                ? 'La contraseña actual es incorrecta.' : 'No se pudo cambiar la contraseña. Inténtalo de nuevo.')
        } finally { operacion.current = false; if (vigente.current) setOcupado(false) }
    }

    return <main className="w-full px-6 py-10 sm:px-10">
        <p className="text-sm font-semibold uppercase tracking-widest text-red-700">Cuenta personal</p>
        <h1 className="mt-2 text-3xl font-semibold">Mi perfil y seguridad</h1>
        <p className="mt-2 text-neutral-600">Actualiza tus datos y cambia tu contraseña cuando lo necesites.</p>
        {cargando && <p role="status" className="mt-6">Cargando perfil…</p>}
        {error && <p role="alert" className="mt-6 rounded-md bg-red-50 p-4 text-red-800">{error}</p>}
        {mensaje && <p role="status" className="mt-6 rounded-md bg-green-50 p-4 text-green-900">{mensaje}</p>}
        {perfil && <div className="mt-8 grid min-w-0 max-w-5xl gap-6 lg:grid-cols-2">
            <section className="min-w-0 rounded-lg border border-neutral-200 bg-white p-6 lg:col-span-2" aria-labelledby="titulo-foto-perfil">
                <h2 id="titulo-foto-perfil" className="text-xl font-semibold">Foto de perfil</h2>
                <p className="mt-2 text-sm text-neutral-600">Tu foto se utiliza dentro de la administración. Puedes cambiarla o volver a mostrar tus iniciales.</p>
                <form onSubmit={(e) => void guardarFoto(e)} className="mt-5 space-y-4" aria-describedby={errorAvatar ? 'error-foto-perfil' : undefined}>
                    <CampoAvatar id={perfil.id} nombreCompleto={perfil.nombreCompleto} avatarUrl={perfil.avatarUrl} borrador={avatar} actividad={valor => { lecturaAvatar.current = valor; setLeyendoAvatar(valor) }}
                        cambiar={(borrador) => { setAvatar(borrador); setErrorAvatar(''); setMensajeAvatar('') }} bloqueado={ocupado || guardandoAvatar} />
                    {errorAvatar && <p id="error-foto-perfil" role="alert" className="rounded-md bg-red-50 p-4 text-red-800">{errorAvatar}</p>}
                    {mensajeAvatar && <p role="status" className="rounded-md bg-green-50 p-4 text-green-900">{mensajeAvatar}</p>}
                    <button disabled={ocupado || guardandoAvatar || leyendoAvatar || avatar === undefined} type="submit"
                        className="min-h-11 rounded-md bg-red-700 px-4 py-2 font-semibold text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 disabled:opacity-60">
                        {guardandoAvatar ? 'Guardando foto…' : 'Guardar foto'}
                    </button>
                </form>
            </section>
            <section className="rounded-lg border border-neutral-200 bg-white p-6">
                <h2 className="text-xl font-semibold">Datos personales</h2>
                <p className="mt-2 text-sm text-neutral-600">Correo de acceso: <span className="font-medium">{perfil.email}</span></p>
                <form onSubmit={(e) => void guardarDatos(e)} className="mt-5 space-y-4">
                    <label className="block text-sm font-medium">Nombre completo
                        <input required maxLength={160} autoComplete="name" value={nombre} onChange={(e) => setNombre(e.target.value)}
                            className="mt-2 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2" />
                    </label>
                    <label className="block text-sm font-medium">Teléfono (opcional)
                        <input type="tel" maxLength={40} autoComplete="tel" value={telefono} onChange={(e) => setTelefono(e.target.value)}
                            className="mt-2 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2" />
                    </label>
                    <button disabled={ocupado || guardandoAvatar} type="submit" className="rounded-md bg-red-700 px-4 py-2 font-semibold text-white disabled:opacity-60">Guardar datos</button>
                </form>
            </section>
            <section className="rounded-lg border border-neutral-200 bg-white p-6">
                <h2 className="text-xl font-semibold">Cambiar contraseña</h2>
                <p className="mt-2 text-sm text-neutral-600">Necesitarás tu contraseña actual. Al guardar, iniciarás sesión de nuevo.</p>
                <form onSubmit={(e) => void guardarClave(e)} className="mt-5 space-y-4">
                    <label className="block text-sm font-medium">Contraseña actual
                        <input type={mostrar ? 'text' : 'password'} required autoComplete="current-password" value={actual}
                            onChange={(e) => setActual(e.target.value)} className="mt-2 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2" />
                    </label>
                    <label className="block text-sm font-medium">Contraseña nueva (mínimo 12 caracteres)
                        <input type={mostrar ? 'text' : 'password'} required minLength={12} maxLength={256} autoComplete="new-password"
                            value={nueva} onChange={(e) => setNueva(e.target.value)} className="mt-2 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2" />
                    </label>
                    <label className="block text-sm font-medium">Confirmar contraseña nueva
                        <input type={mostrar ? 'text' : 'password'} required minLength={12} maxLength={256} autoComplete="new-password"
                            value={confirmacion} onChange={(e) => setConfirmacion(e.target.value)} className="mt-2 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2" />
                    </label>
                    <button type="button" onClick={() => setMostrar((valor) => !valor)} className="text-sm font-semibold text-red-700 underline">
                        {mostrar ? 'Ocultar contraseñas' : 'Mostrar contraseñas'}
                    </button>
                    <div><button disabled={ocupado || guardandoAvatar} type="submit" className="rounded-md bg-red-700 px-4 py-2 font-semibold text-white disabled:opacity-60">Cambiar contraseña</button></div>
                </form>
            </section>
        </div>}
    </main>
}
