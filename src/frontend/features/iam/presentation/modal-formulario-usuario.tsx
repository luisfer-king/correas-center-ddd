import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ErrorApi } from '../../../shared/api/cliente-http'
import { iamApi } from '../api/cliente-iam'
import type { UsuarioIam } from '../api/tipos-iam'
import { ModalPortal } from './modal-portal'
import { CampoAvatar, type BorradorAvatar } from './campo-avatar'
import { EVENTO_PERFIL_ACTUALIZADO, notificarPerfilActualizado } from './actualizacion-perfil'

export function ModalFormularioUsuario({ usuario, puedeCambiarClave, cerrar, guardado }: {
    usuario?: UsuarioIam; puedeCambiarClave: boolean; cerrar: () => void; guardado: (usuario: UsuarioIam) => void
}) {
    const [nombreCompleto, setNombre] = useState(usuario?.nombreCompleto ?? '')
    const [email, setEmail] = useState(usuario?.email ?? '')
    const [telefono, setTelefono] = useState(usuario?.telefono ?? '')
    const [password, setPassword] = useState('')
    const [mostrarPassword, setMostrarPassword] = useState(false)
    const [ocupado, setOcupado] = useState(false)
    const [error, setError] = useState('')
    const [actual, setActual] = useState(usuario)
    const [avatar, setAvatar] = useState<BorradorAvatar>(undefined)
    const [errorAvatar, setErrorAvatar] = useState('')
    const [mensajeAvatar, setMensajeAvatar] = useState('')
    const [creacionPendiente, setCreacionPendiente] = useState(false)
    const enCurso = useRef(false)
    const lecturaAvatar = useRef(false)
    const [leyendoAvatar, setLeyendoAvatar] = useState(false)
    useEffect(() => {
        const actualizar = (evento: Event) => {
            const nuevo = (evento as CustomEvent<UsuarioIam>).detail
            if (nuevo?.id === usuario?.id) setActual(nuevo)
        }
        window.addEventListener(EVENTO_PERFIL_ACTUALIZADO, actualizar)
        return () => window.removeEventListener(EVENTO_PERFIL_ACTUALIZADO, actualizar)
    }, [usuario?.id])

    async function guardarFoto() {
        if (!actual || !avatar || enCurso.current || lecturaAvatar.current) return
        enCurso.current = true
        setOcupado(true)
        setErrorAvatar('')
        setMensajeAvatar('')
        try {
            if (!actual.actualizadoEn) throw new Error('Version no disponible')
            const nuevo = await iamApi.guardarAvatar(actual.id, avatar.base64, actual.actualizadoEn)
            setActual(nuevo)
            setAvatar(undefined)
            notificarPerfilActualizado(nuevo)
            setMensajeAvatar('Foto actualizada. Los demás campos conservan su borrador.')
        } catch (fallo) {
            if (fallo instanceof ErrorApi && fallo.estado === 409) {
                try { setActual(await iamApi.obtenerUsuario(actual.id)) } catch { /* Conserva el borrador si no se puede actualizar. */ }
            }
            setErrorAvatar(fallo instanceof ErrorApi && fallo.estado === 409
                ? 'El usuario cambió. Conservamos tu selección y los demás borradores. Revisa los datos actuales antes de volver a guardar la foto.'
                : fallo instanceof ErrorApi && fallo.estado === 403 ? 'No tienes permiso para cambiar esta foto.'
                    : 'No se pudo guardar la foto. Se conservan la foto anterior y tu selección para reintentar.')
        } finally { enCurso.current = false; setOcupado(false) }
    }

    async function guardar(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault()
        if (enCurso.current || creacionPendiente || lecturaAvatar.current || (usuario && avatar !== undefined)) return
        enCurso.current = true
        setOcupado(true)
        setError('')
        try {
            const datos = { nombreCompleto: nombreCompleto.trim(), email: email.trim(), telefono: telefono.trim() || null }
            const resultado = usuario ? await iamApi.editarUsuario(usuario.id, {
                ...datos, ...(puedeCambiarClave && password ? { password } : {}),
            })
                : await iamApi.crearUsuario({ ...datos, password, ...(avatar?.base64 ? { avatarBase64: avatar.base64 } : {}) })
            notificarPerfilActualizado(resultado)
            guardado(resultado)
        } catch (fallo) {
            if (!usuario && (!(fallo instanceof ErrorApi) || [500, 502, 503, 504].includes(fallo.estado))) {
                setCreacionPendiente(true)
                setError('La cuenta puede haberse creado, pero no se pudo completar o confirmar la operación. Conservamos el borrador. Cierra y actualiza el listado para conciliar el resultado antes de intentar otra creación.')
            } else setError(fallo instanceof ErrorApi && fallo.estado === 409
                ? 'El correo ya está registrado o el usuario cambió. Actualiza el listado e inténtalo otra vez.'
                : fallo instanceof ErrorApi && fallo.estado === 403 ? 'No tienes permiso para guardar usuarios.'
                    : 'No se pudo guardar el usuario. Comprueba los campos y vuelve a intentarlo.')
        } finally { enCurso.current = false; setOcupado(false) }
    }

    return <ModalPortal titulo={usuario ? `Editar: ${usuario.nombreCompleto}` : 'Crear usuario'} cerrar={cerrar} bloqueado={ocupado}>
        <form onSubmit={(e) => void guardar(e)} className="space-y-4">
            <section aria-label="Foto de perfil" className="space-y-3">
                <CampoAvatar nombreCompleto={nombreCompleto} id={actual?.id} avatarUrl={actual?.avatarUrl}
                    borrador={avatar} actividad={valor => { lecturaAvatar.current = valor; setLeyendoAvatar(valor) }} cambiar={(nuevo) => { setAvatar(nuevo); setErrorAvatar(''); setMensajeAvatar('') }} bloqueado={ocupado || creacionPendiente} />
                {usuario && <button type="button" disabled={ocupado || leyendoAvatar || avatar === undefined} onClick={() => void guardarFoto()}
                    className="min-h-11 rounded-md border border-neutral-300 px-4 py-2 text-sm font-semibold disabled:opacity-60">Guardar foto</button>}
                <p className="text-sm text-neutral-600">{usuario ? 'La foto se guarda por separado; no cambia los demás datos ni la contraseña.' : 'La foto se guardará al crear la cuenta.'}</p>
                {errorAvatar && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-800">{errorAvatar}</p>}
                {mensajeAvatar && <p role="status" className="rounded-md bg-neutral-50 p-3 text-sm text-neutral-700">{mensajeAvatar}</p>}
            </section>
            <label className="block text-sm font-medium">Nombre completo
                <input required maxLength={160} autoComplete="name" value={nombreCompleto} onChange={(e) => setNombre(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2" />
            </label>
            <label className="block text-sm font-medium">Correo de acceso
                <input required type="email" maxLength={254} autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2" />
            </label>
            <label className="block text-sm font-medium">Teléfono (opcional)
                <input maxLength={40} type="tel" autoComplete="tel" value={telefono} onChange={(e) => setTelefono(e.target.value)}
                    className="mt-1 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2" />
            </label>
            {(!usuario || puedeCambiarClave) && <div className="space-y-2">
                <label className="block text-sm font-medium">{usuario ? 'Nueva contraseña (opcional)' : 'Contraseña inicial'} · mínimo 12 caracteres
                    <input required={!usuario} type={mostrarPassword ? 'text' : 'password'} minLength={12} maxLength={256}
                        autoComplete="new-password" value={password} onChange={(e) => setPassword(e.target.value)}
                        className="mt-1 block w-full rounded-md border border-neutral-300 bg-white px-3 py-2" />
                </label>
                <button type="button" onClick={() => setMostrarPassword((actual) => !actual)}
                    className="text-sm font-semibold text-red-700 underline">
                    {mostrarPassword ? 'Ocultar contraseña nueva' : 'Mostrar contraseña nueva'}
                </button>
                {usuario && <p className="text-sm text-neutral-600">La contraseña actual no se puede consultar. Si escribes una nueva, se cerrarán todas las sesiones de este usuario.</p>}
            </div>}
            {!usuario && <p className="text-sm text-neutral-600">El correo se considera validado por quien crea la cuenta. Asigna los roles después de guardarla.</p>}
            {usuario && avatar !== undefined && <p role="status" className="text-sm text-neutral-600">Guarda la foto o descarta su selección antes de guardar los demás datos.</p>}
            {error && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-800">{error}</p>}
            <div className="flex justify-end gap-3">
                <button type="button" disabled={ocupado} onClick={cerrar} className="rounded-md border border-neutral-300 px-4 py-2">Cancelar</button>
                <button type="submit" disabled={ocupado || leyendoAvatar || creacionPendiente || Boolean(usuario && avatar !== undefined)} className="rounded-md bg-red-700 px-4 py-2 font-semibold text-white disabled:opacity-60">
                    {ocupado ? 'Guardando…' : 'Guardar usuario'}
                </button>
            </div>
        </form>
    </ModalPortal>
}
