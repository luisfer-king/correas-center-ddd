import { createContext, useContext } from 'react'
import type { DatosInicioPortal } from '../api/cliente-inicio-portal'

export interface LecturasPortal {
    datos?: DatosInicioPortal
    cargando: boolean
    error: boolean
    recargar: () => void
}
// Instancia del MarcoPortal autenticado, nunca un caché global ni persistido.
export const ContextoLecturasPortal = createContext<LecturasPortal | null>(null)
export function useCapacidadesPortal<K extends 'iam' | 'crm' | 'catalogo' | 'cms'>(seccion: K) {
    const inicio = useContext(ContextoLecturasPortal)
    if (!inicio) throw new Error('Lecturas del portal ausentes')
    return {
        datos: inicio.datos?.[seccion] ?? null,
        cargando: inicio.cargando,
        error: inicio.error || Boolean(inicio.datos?.fallos.includes(seccion)),
        recargar: inicio.recargar,
    }
}
