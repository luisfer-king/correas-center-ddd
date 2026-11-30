import { createContext, useContext, type ReactNode } from 'react'
import type { CapacidadesCms } from '../api/modelos-cms'
import { useCapacidadesPortal } from '../../iam/presentation/capacidades-portal'
export function useCargaCapacidadesCms() {
 const inicio = useCapacidadesPortal('cms')
 return { datos: inicio.datos ?? undefined, error: inicio.error ? 'No se pudieron consultar los permisos' : undefined, recargar: inicio.recargar }
}
const Contexto = createContext<CapacidadesCms | null>(null)
export function ProveedorCapacidadesCms({ datos,children }: {datos: CapacidadesCms; children: ReactNode}) { return <Contexto.Provider value={datos}>{children}</Contexto.Provider> }
export function usarCapacidadesCms() { const c = useContext(Contexto); if (!c) throw new Error('Capacidades CMS ausentes'); return c }
