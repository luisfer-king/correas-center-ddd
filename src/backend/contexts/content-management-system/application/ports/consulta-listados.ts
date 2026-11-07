import type { EstadoCMS } from '../../domain/cms-values.js'
export type ConsultaListadoCms = {
  q?: string; orden?: 'orden' | 'id' | 'texto'; direccion?: 'asc' | 'desc'
  limite?: number; desplazamiento?: number; estado?: EstadoCMS; incluirEliminados?: boolean
  empresaId?: bigint | null; tipoSeccionId?: bigint; registroId?: bigint; menuId?: bigint
  activo?: boolean | null; clave?: string; grupo?: string
}
export type PaginaListadoCms<T> = { filas: readonly T[]; total: number; limite: number; desplazamiento: number }
export interface ConsultaListadosCms<T> { consultar(c: ConsultaListadoCms): Promise<PaginaListadoCms<T>> }
