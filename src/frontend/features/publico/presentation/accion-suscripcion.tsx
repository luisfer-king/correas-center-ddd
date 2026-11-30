import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import { ErrorApi, solicitarApi } from '../../../shared/api/cliente-http'
import { TemaPortal, usarTemaPortal } from '../../iam/presentation/tema-portal'
import './accion-suscripcion.css'

type Enlace = { accion: 'confirmar' | 'baja'; token: string }

function leerEnlace(): Enlace | null {
    const parametros = new URLSearchParams(window.location.hash.slice(1))
    const accion = parametros.get('accion'), token = parametros.get('token')
    if ((accion !== 'confirmar' && accion !== 'baja') || !token || !/^[A-Za-z0-9_-]{43}$/.test(token)) return null
    if (parametros.getAll('accion').length !== 1 || parametros.getAll('token').length !== 1) return null
    return { accion, token }
}

export function AccionSuscripcion() {
    return <TemaPortal><ContenidoAccionSuscripcion /></TemaPortal>
}

function ContenidoAccionSuscripcion() {
    const { tema, alternar } = usarTemaPortal()
    const [enlace, setEnlace] = useState<Enlace | null>(leerEnlace)
    const [ocupado, setOcupado] = useState(false)
    const [resultado, setResultado] = useState<'confirmada' | 'baja' | null>(null)
    const [error, setError] = useState('')
    const enviando = useRef(false)
    const generacion = useRef(0)
    const accion = enlace?.accion

    useEffect(() => {
        window.history.replaceState(window.history.state, '', window.location.pathname)
        const capturarEnlace = (evento: Event) => {
            if (window.location.pathname !== '/suscripcion') return
            // Una navegación de historial puede emitir popstate y hashchange.
            // El primero ya capturó y limpió el fragmento: no borrar su enlace.
            if (evento.type === 'hashchange' && !window.location.hash) return
            const nuevo = leerEnlace()
            generacion.current += 1
            enviando.current = false
            setEnlace(nuevo); setResultado(null); setError(''); setOcupado(false)
            window.history.replaceState(window.history.state, '', window.location.pathname)
        }
        window.addEventListener('hashchange', capturarEnlace)
        window.addEventListener('popstate', capturarEnlace)
        const anterior = document.querySelector<HTMLMetaElement>('meta[name="referrer"]')
        const valorAnterior = anterior?.getAttribute('content') ?? null
        const meta = anterior ?? document.createElement('meta')
        meta.name = 'referrer'; meta.content = 'no-referrer'
        if (!anterior) document.head.appendChild(meta)
        return () => {
            window.removeEventListener('hashchange', capturarEnlace)
            window.removeEventListener('popstate', capturarEnlace)
            generacion.current += 1
            enviando.current = false
            if (!anterior) meta.remove()
            else if (valorAnterior === null) meta.removeAttribute('content')
            else meta.content = valorAnterior
        }
    }, [])

    async function enviar(evento: FormEvent<HTMLFormElement>) {
        evento.preventDefault()
        if (!enlace || enviando.current || resultado) return
        const actual = generacion.current
        enviando.current = true; setOcupado(true); setError('')
        try {
            const respuesta = await solicitarApi<{ resultado: 'confirmada' | 'baja' }>(`/api/publico/commercial/suscripcion/${enlace.accion}`, {
                metodo: 'POST', cuerpo: { token: enlace.token },
            })
            if (actual !== generacion.current) return
            if (respuesta.resultado !== (enlace.accion === 'confirmar' ? 'confirmada' : 'baja')) throw new Error('Respuesta no válida')
            setResultado(respuesta.resultado)
            setEnlace(null)
        } catch (fallo) {
            if (actual !== generacion.current) return
            if (fallo instanceof ErrorApi && fallo.estado === 410) {
                setError('El enlace no es válido, venció o ya fue utilizado.')
                setEnlace(null)
            } else setError('No pudimos completar la solicitud. Intenta nuevamente en unos momentos.')
        } finally {
            if (actual === generacion.current) {
                enviando.current = false; setOcupado(false)
            }
        }
    }

    return <main className="accion-suscripcion flex min-h-screen w-full items-center justify-center px-4 py-6 text-left sm:px-6">
        <section aria-labelledby="suscripcion-titulo" className="w-full max-w-md rounded-xl border p-6 shadow-sm sm:p-8">
            <button type="button" onClick={alternar} className="float-right px-2 text-sm font-medium underline">{tema === 'oscuro' ? 'Tema claro' : 'Tema oscuro'}</button>
            <p className="marca-suscripcion font-bold">Correas Center</p>
            <h1 id="suscripcion-titulo" className="clear-both mt-4 text-3xl font-semibold leading-tight">{resultado === 'baja' || accion === 'baja' ? 'Dar de baja' : 'Confirmar suscripción'}</h1>
            {resultado ? <p role="status" className="mt-4">{resultado === 'confirmada' ? 'Suscripción confirmada. Gracias por tu interés en Correas Center.' : 'Tu baja quedó registrada. Ya no recibirás novedades de esta suscripción.'}</p>
                : enlace ? <>
                    <p className="mt-4">{accion === 'confirmar' ? 'Confirma que deseas recibir novedades de Correas Center.' : 'Confirma que deseas dejar de recibir novedades de Correas Center.'}</p>
                    <form onSubmit={evento => void enviar(evento)} className="mt-6" aria-busy={ocupado}>
                        <button type="submit" disabled={ocupado} className="accion-principal w-full rounded-md px-5 py-3 font-semibold disabled:cursor-wait disabled:opacity-60">{ocupado ? 'Procesando…' : accion === 'confirmar' ? 'Confirmar suscripción' : 'Dar de baja'}</button>
                    </form>
                </> : !error && <p role="alert" className="mt-4">El enlace no es válido, venció o ya fue utilizado. Solicita un enlace nuevo desde el formulario del sitio.</p>}
            {error && <p role="alert" className="mt-4">{error}</p>}
            <Link to="/" className="mt-6 inline-flex items-center text-sm font-medium underline">Volver al inicio</Link>
        </section>
    </main>
}
