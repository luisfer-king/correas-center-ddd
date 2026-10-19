import { useEffect, useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { ErrorApi } from '../../../shared/api/cliente-http'
import { iamApi } from '../api/cliente-iam'
import { usarSesion } from './sesion-portal'
import { usarTemaPortal } from './tema-portal'

export function AccesoPortal() {
    const { estado, iniciar, comprobar } = usarSesion()
    const { tema, alternar } = usarTemaPortal()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [enviando, setEnviando] = useState(false)
    const [error, setError] = useState('')
    const [confirmacion, setConfirmacion] = useState('')
    const [mensaje, setMensaje] = useState('')
    const [visibles, setVisibles] = useState<Record<string, boolean>>({})
    const [erroresCampo, setErroresCampo] = useState<Record<string, string>>({})
    const [reintentarEn, setReintentarEn] = useState(0)
    const [ahora, setAhora] = useState(() => Date.now())
    const [recuperacionDisponible, setRecuperacionDisponible] = useState(false)
    const [codigosRechazados, setCodigosRechazados] = useState<Set<string>>(() => new Set())
    const navegar = useNavigate()
    const ubicacion = useLocation()
    const claveUbicacion = ubicacion.search + ubicacion.hash
    const [formularioUbicacion, setFormularioUbicacion] = useState(claveUbicacion)
    const parametros = new URLSearchParams(ubicacion.search)
    const fragmento = new URLSearchParams(ubicacion.hash.replace(/^#/, ''))
    const errorRetorno = parametros.has('error') || parametros.has('error_code')
        || fragmento.has('error') || fragmento.has('error_code')
    const retornoRecuperacion = parametros.get('recuperacion') === '1' || errorRetorno
    const code = retornoRecuperacion ? parametros.get('code') : null
    const enlaceRechazado = code !== null && codigosRechazados.has(code)
    const recuperando = retornoRecuperacion || parametros.get('recuperacion') === 'solicitar'
    const segundosRestantes = Math.max(0, Math.ceil((reintentarEn - ahora) / 1000))
    useEffect(() => {
        if (!reintentarEn) return
        const temporizador = window.setInterval(() => setAhora(Date.now()), 250)
        return () => window.clearInterval(temporizador)
    }, [reintentarEn])
    const avisoRetorno = errorRetorno
        ? 'El enlace de recuperación ya fue utilizado, venció o no es válido. Vuelve a iniciar sesión y solicita un enlace nuevo.'
        : retornoRecuperacion && !code ? 'El enlace de recuperación no es válido. Vuelve a iniciar sesión y solicita un enlace nuevo.' : ''
    useEffect(() => {
        const controlador = new AbortController()
        void iamApi.autenticacion({ signal: controlador.signal })
            .then((datos) => setRecuperacionDisponible(datos.recuperacion))
            .catch(() => { /* La disponibilidad no impide iniciar sesión. */ })
        return () => controlador.abort()
    }, [])
    const destinoSolicitado: unknown = ubicacion.state?.desde
    const destino = typeof destinoSolicitado === 'string' && /^\/portal(?:\/|\?|$)/.test(destinoSolicitado)
        && !destinoSolicitado.startsWith('/portal/acceso') ? destinoSolicitado : '/portal'

    // Descarta las claves antes de mostrar otra ubicación, también con Atrás/Adelante.
    if (formularioUbicacion !== claveUbicacion) {
        setFormularioUbicacion(claveUbicacion)
        setPassword(''); setConfirmacion(''); setVisibles({}); setErroresCampo({}); setError('')
    }

    if (estado.tipo === 'autenticado' && !recuperando) return <Navigate to={destino} replace />

    function volverAlAcceso(conservarMensaje = false) {
        setVisibles({})
        setErroresCampo({})
        setPassword('')
        setConfirmacion('')
        setError('')
        if (!conservarMensaje) setMensaje('')
        const query = new URLSearchParams(ubicacion.search)
        query.delete('code')
        query.delete('recuperacion')
        for (const clave of ['error', 'error_code', 'error_description']) query.delete(clave)
        navegar({ pathname: ubicacion.pathname, search: query.toString(), hash: '' }, { replace: true, state: ubicacion.state })
    }

    async function enviar(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault()
        if (enviando || segundosRestantes > 0 || (retornoRecuperacion && (enlaceRechazado || avisoRetorno))) return
        const validacion: Record<string, string> = {}
        if (!retornoRecuperacion && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) validacion.correo = 'Ingresa un correo electrónico válido.'
        if ((!recuperando || retornoRecuperacion) && !password) validacion.clave = 'Ingresa tu contraseña.'
        if (retornoRecuperacion && (password.length < 12 || password.length > 256)) validacion.clave = 'Usa entre 12 y 256 caracteres.'
        if (retornoRecuperacion && confirmacion !== password) validacion.confirmacion = 'Las contraseñas no coinciden.'
        if (retornoRecuperacion && !confirmacion) validacion.confirmacion = 'Confirma tu nueva contraseña.'
        setErroresCampo(validacion)
        if (Object.keys(validacion).length) { document.getElementById(Object.keys(validacion)[0])?.focus(); return }
        setError('')
        setMensaje('')
        setEnviando(true)
        try {
            if (recuperando) {
                if (retornoRecuperacion) {
                    if (!code) {
                        setError('El enlace de recuperación no es válido. Solicita uno nuevo.')
                        return
                    }
                    if (password !== confirmacion) {
                        setError('Las contraseñas no coinciden.')
                        return
                    }
                    await iamApi.completarRecuperacion(code, password)
                    await comprobar()
                    setMensaje('Contraseña actualizada. Inicia sesión con tu nueva contraseña.')
                    volverAlAcceso(true)
                } else {
                    await iamApi.solicitarRecuperacion(email.trim())
                    setMensaje('Si el correo corresponde a una cuenta habilitada, recibirás un enlace para recuperar el acceso. Ábrelo en el mismo navegador y perfil desde el que lo solicitaste. No traslades el enlace entre Codex y Chrome.')
                }
                return
            }
            await iniciar(email.trim(), password)
            setPassword('')
            navegar(destino, { replace: true })
        } catch (fallo) {
            if (fallo instanceof ErrorApi && fallo.estado === 429) {
                const instante = Date.now()
                setAhora(instante)
                setReintentarEn(instante + (fallo.reintentarDespues ?? 60) * 1000)
            }
            if (recuperando) {
                if (retornoRecuperacion && fallo instanceof ErrorApi && fallo.estado === 401) {
                    setCodigosRechazados((actual) => new Set(actual).add(code!))
                    setError(fallo.message === 'Falta el comprobante del navegador'
                        ? 'Falta el comprobante del navegador. Abre el enlace en el mismo navegador y perfil desde el que lo solicitaste. Vuelve a iniciar sesión y solicita un enlace nuevo; no lo traslades entre Codex y Chrome.'
                        : 'El enlace ya fue utilizado, venció o no corresponde a esta solicitud. Vuelve a iniciar sesión y solicita un enlace nuevo.')
                    return
                }
                setError(fallo instanceof ErrorApi
                    ? fallo.estado === 429 ? 'Demasiados intentos. Espera a que termine la cuenta regresiva para volver a intentar.'
                        : retornoRecuperacion ? 'No se pudo actualizar la contraseña. Reintenta o solicita un nuevo enlace.'
                            : 'No se pudo solicitar la recuperación. Inténtalo de nuevo.'
                    : 'No se pudo conectar con el servidor. Inténtalo de nuevo.')
                return
            }
            if (fallo instanceof ErrorApi) {
                setError(fallo.estado === 401 ? 'Correo o contraseña incorrectos.'
                    : fallo.estado === 429 ? 'Demasiados intentos. Espera a que termine la cuenta regresiva para volver a intentar.'
                        : fallo.estado === 403 ? 'Solicitud rechazada por el origen. Comprueba la URL y el proxy del portal.'
                            : 'No se pudo iniciar sesión. Inténtalo de nuevo.')
            } else setError('No se pudo conectar con el servidor. Inténtalo de nuevo.')
        } finally {
            setEnviando(false)
        }
    }

    function solicitarOtroEnlace() {
        setMensaje(''); setError('')
        navegar({ pathname: ubicacion.pathname, search: '?recuperacion=solicitar', hash: '' }, { state: ubicacion.state })
    }

    return <main className="acceso-portal grid min-h-screen w-full bg-neutral-100 lg:grid-cols-2">
        <style>{`
.portal-admin .acceso-portal { --acceso-fondo:#f5f5f5; --acceso-panel:#fff; --acceso-texto:#171717; --acceso-secundario:#525252; --acceso-enlace:#b91c1c; --acceso-borde:#737373; background:var(--acceso-fondo); color:var(--acceso-texto); }
.portal-admin[data-portal-theme="oscuro"] .acceso-portal { --acceso-fondo:#121419; --acceso-panel:#20242c; --acceso-texto:#f5f5f6; --acceso-secundario:#b9bec9; --acceso-enlace:#f87171; --acceso-borde:#9ca3af; }
.portal-admin .acceso-portal > section:first-of-type { background:#0a0a0a; color:#fff; }
.portal-admin .acceso-portal > section:first-of-type h1 { color:#fff; }
.portal-admin .acceso-portal > section:first-of-type .text-neutral-400 { color:#b9bec9; }
.portal-admin .acceso-portal > section:last-of-type { padding:24px; }
.portal-admin .acceso-portal > section:last-of-type > div { padding:24px; background:var(--acceso-panel); border-color:var(--acceso-borde); }
.portal-admin .acceso-portal h2, .portal-admin .acceso-portal label { color:var(--acceso-texto); }
.portal-admin .acceso-portal .text-neutral-600 { color:var(--acceso-secundario); }
.portal-admin .acceso-portal .text-red-700, .portal-admin .acceso-portal .acceso-mostrar { color:var(--acceso-enlace); }
.portal-admin .acceso-portal input { background:var(--acceso-panel); color:var(--acceso-texto); border-color:var(--acceso-borde); }
.portal-admin .acceso-portal :is(button,a) { min-height:44px; }
.portal-admin .acceso-portal a { display:inline-flex; align-items:center; }
.portal-admin .acceso-portal :is(button,a,input):focus-visible { outline:3px solid var(--acceso-enlace); outline-offset:3px; }
.portal-admin .acceso-portal button[type="submit"] { background:#b91c1c; color:#fff; }
.portal-admin .acceso-portal form { margin-top:20px; }
.portal-admin .acceso-portal form > div { position:relative; }
.portal-admin .acceso-portal input:not([type="email"]) { padding-right:80px; }
.portal-admin .acceso-portal .acceso-mostrar { position:absolute; top:28px; right:8px; padding:0 4px; font-size:14px; font-weight:600; }
.portal-admin .acceso-portal .acceso-campo-error { color:var(--acceso-enlace); font-size:14px; margin-top:4px; }
.portal-admin .acceso-portal .mt-6 { margin-top:8px; }
@media(max-width:639px) { .portal-admin .acceso-portal > section:last-of-type { padding:12px; } .portal-admin .acceso-portal > section:last-of-type > div { padding:16px; } .portal-admin .acceso-portal h2 { clear:both; font-size:24px; } .portal-admin .acceso-portal form.space-y-5 > :not(:last-child) { margin-bottom:12px; } }
        `}</style>
        <section className="hidden bg-neutral-950 px-12 py-16 text-white lg:flex lg:flex-col lg:justify-between" aria-label="Correas Center">
            <p className="text-lg font-bold">Correas Center</p>
            <div>
                <p className="text-sm font-semibold uppercase tracking-widest text-red-400">Portal administrativo</p>
                <h1 className="mt-5 max-w-lg text-5xl font-semibold leading-tight">Tu espacio de gestión.</h1>
            </div>
            <p className="text-sm text-neutral-400">Acceso reservado a usuarios autorizados.</p>
        </section>
        <section className="flex w-full items-center justify-center px-6 py-12 sm:px-12">
            <div className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-7 shadow-sm sm:p-10">
                <button type="button" onClick={alternar} className="float-right text-sm font-medium text-red-700 underline">
                    {tema === 'oscuro' ? 'Tema claro' : 'Tema oscuro'}
                </button>
                <p className="font-bold text-red-700 lg:hidden">Correas Center</p>
                <h2 className="mt-3 text-3xl font-semibold text-neutral-950">{recuperando ? retornoRecuperacion ? 'Nueva contraseña' : 'Recuperar acceso' : 'Iniciar sesión'}</h2>
                <p className="mt-2 text-sm text-neutral-600">{recuperando ? retornoRecuperacion ? 'Elige una nueva contraseña para tu cuenta.' : 'Ingresa tu correo para recibir un enlace de recuperación.' : 'Ingresa con tu cuenta del portal.'}</p>
                {avisoRetorno && <p role="alert" className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-800">{avisoRetorno}</p>}
                {!recuperando && estado.tipo === 'comprobando' && <p className="mt-4 text-sm" role="status">Comprobando sesión…</p>}
                {!recuperando && estado.tipo === 'error' && <div className="mt-4 rounded-md bg-amber-50 p-3 text-sm text-amber-900" role="alert">
                    No se pudo comprobar la sesión. <button type="button" onClick={() => void comprobar()} className="font-semibold underline">Reintentar</button>
                </div>}
                <form noValidate onSubmit={(evento) => void enviar(evento)} className="mt-8 space-y-5">
                    {!retornoRecuperacion && <div>
                        <label htmlFor="correo" className="mb-2 block text-sm font-medium">Correo electrónico</label>
                        <input aria-invalid={!!erroresCampo.correo} aria-describedby={erroresCampo.correo ? 'correo-error' : undefined} id="correo" type="email" autoComplete={recuperando ? 'email' : 'username'} required maxLength={254} value={email}
                            onChange={(e) => setEmail(e.target.value)} className="w-full rounded-md border border-neutral-300 px-4 py-3 focus-visible:outline-2 focus-visible:outline-red-700" />
                        {erroresCampo.correo && <p id="correo-error" className="acceso-campo-error">{erroresCampo.correo}</p>}
                    </div>}
                    {(!recuperando || retornoRecuperacion) && <div>
                        <label htmlFor="clave" className="mb-2 block text-sm font-medium">{retornoRecuperacion ? 'Nueva contraseña' : 'Contraseña'}</label>
                        <input aria-invalid={!!erroresCampo.clave} aria-describedby={[retornoRecuperacion && 'clave-ayuda', erroresCampo.clave && 'clave-error'].filter(Boolean).join(' ') || undefined} id="clave" type={visibles.clave ? 'text' : 'password'} autoComplete={retornoRecuperacion ? 'new-password' : 'current-password'} required minLength={retornoRecuperacion ? 12 : undefined} maxLength={retornoRecuperacion ? 256 : undefined} value={password}
                            onChange={(e) => setPassword(e.target.value)} className="w-full rounded-md border border-neutral-300 px-4 py-3 focus-visible:outline-2 focus-visible:outline-red-700" />
                        <button type="button" aria-controls="clave" aria-pressed={!!visibles.clave} aria-label={`${visibles.clave ? 'Ocultar' : 'Mostrar'} contraseña`} onClick={() => setVisibles((actual) => ({ ...actual, clave: !actual.clave }))} className="acceso-mostrar">{visibles.clave ? 'Ocultar' : 'Mostrar'}</button>
                        {erroresCampo.clave && <p id="clave-error" className="acceso-campo-error">{erroresCampo.clave}</p>}
                        {retornoRecuperacion && <p id="clave-ayuda" className="text-sm">Usa entre 12 y 256 caracteres.</p>}
                    </div>}
                    {retornoRecuperacion && <div>
                        <label htmlFor="confirmacion" className="mb-2 block text-sm font-medium">Confirmar nueva contraseña</label>
                        <input aria-invalid={!!erroresCampo.confirmacion} aria-describedby={erroresCampo.confirmacion ? 'confirmacion-error' : undefined} id="confirmacion" type={visibles.confirmacion ? 'text' : 'password'} autoComplete="new-password" required minLength={12} maxLength={256} value={confirmacion}
                            onChange={(e) => setConfirmacion(e.target.value)} className="w-full rounded-md border border-neutral-300 px-4 py-3 focus-visible:outline-2 focus-visible:outline-red-700" />
                        <button type="button" aria-controls="confirmacion" aria-pressed={!!visibles.confirmacion} aria-label={`${visibles.confirmacion ? 'Ocultar' : 'Mostrar'} confirmación de contraseña`} onClick={() => setVisibles((actual) => ({ ...actual, confirmacion: !actual.confirmacion }))} className="acceso-mostrar">{visibles.confirmacion ? 'Ocultar' : 'Mostrar'}</button>
                        {erroresCampo.confirmacion && <p id="confirmacion-error" className="acceso-campo-error">{erroresCampo.confirmacion}</p>}
                    </div>}
                    {segundosRestantes > 0 && <p role="status">Podrás volver a intentar en {segundosRestantes} segundos.</p>}
                    {error && <p role="alert" className="rounded-md bg-red-50 p-3 text-sm text-red-800">{error}</p>}
                    {mensaje && <p role="status" className="rounded-md bg-amber-50 p-3 text-sm text-amber-900">{mensaje}</p>}
                    <button type="submit" disabled={enviando || segundosRestantes > 0 || (!recuperando && estado.tipo === 'comprobando') || (retornoRecuperacion && (!code || enlaceRechazado || !!avisoRetorno))}
                        className="w-full rounded-md bg-red-700 px-5 py-3 font-semibold text-white hover:bg-red-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 disabled:cursor-wait disabled:opacity-60">
                        {recuperando ? enviando ? 'Enviando…' : retornoRecuperacion ? 'Guardar nueva contraseña' : 'Enviar enlace' : enviando ? 'Ingresando…' : 'Ingresar al portal'}
                    </button>
                </form>
                {recuperando ? <button type="button" disabled={enviando} onClick={() => volverAlAcceso()} className="mt-6 block text-sm font-medium text-red-700 underline">Volver a iniciar sesión</button>
                    : recuperacionDisponible && <button type="button" onClick={solicitarOtroEnlace} className="mt-6 block text-sm font-medium text-red-700 underline">Olvidé mi contraseña</button>}
                {retornoRecuperacion && (avisoRetorno || enlaceRechazado) && <button type="button" disabled={enviando} onClick={solicitarOtroEnlace} className="mt-2 block text-sm font-medium text-red-700 underline">Solicitar otro enlace</button>}
                <Link to="/" className="mt-6 inline-block text-sm font-medium text-red-700 underline">Volver al inicio</Link>
            </div>
        </section>
    </main>
}
