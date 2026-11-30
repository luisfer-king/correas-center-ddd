export type ConsultaListadoCrm = { pagina: number; busqueda: string; estado: string; orden: 'id' | 'creadoEn' | 'nombre'; direccion: 'asc' | 'desc'; empresaId?: string; excluirEliminados?: boolean }
export type PaginaListadoCrm<T> = { filas: readonly T[]; total: number; pagina: number; tamanoPagina: number }
export interface ConsultaListadosCrm<T> { consultar(c: ConsultaListadoCrm, incluirEliminados: boolean): Promise<PaginaListadoCrm<T>> }
