import { useEffect, useState } from 'react'
import { useOutletContext } from 'react-router-dom'
import type { GrupoPortal } from './navegacion-portal'

export interface InicioPortalContexto {
    perfil: {
        datos?: { id?: string; nombreCompleto: string; avatarUrl?: string | null }
        cargando: boolean
        error: boolean
        recargar: () => void
    }
    grupos: GrupoPortal[]
    cargando: boolean
    errorCapacidades: boolean
    recargarCapacidades: () => void
}

export const useInicioPortal = () => useOutletContext<InicioPortalContexto>()

// La identidad forma parte del resultado para ocultar datos de otra sesión
// incluso durante el render anterior a la limpieza del efecto.
export function useDatoPorUsuario<T>(usuario: string, cargar: (signal: AbortSignal) => Promise<T>, revision = 0) {
    const [resultado, setResultado] = useState<{ usuario: string; datos?: T; error?: boolean }>({ usuario: '' })
    const [intento, setIntento] = useState(0)
    useEffect(() => {
        const controlador = new AbortController()
        if (usuario) void Promise.resolve().then(() => {
            if (!controlador.signal.aborted) return cargar(controlador.signal)
        }).then(datos => {
            if (!controlador.signal.aborted) setResultado({ usuario, datos })
        }).catch(() => {
            if (!controlador.signal.aborted) setResultado({ usuario, error: true })
        })
        return () => controlador.abort()
    }, [usuario, cargar, intento, revision])
    const vigente = resultado.usuario === usuario ? resultado : undefined
    return {
        datos: usuario ? vigente?.datos : undefined,
        error: usuario ? vigente?.error === true : false,
        cargando: Boolean(usuario) && !vigente?.datos && !vigente?.error,
        recargar: () => { setResultado({ usuario: '' }); setIntento(i => i + 1) },
    }
}
