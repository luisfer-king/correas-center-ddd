export type FiltroListadoCatalogo = 'empresaId' | 'productoId' | 'tipoAtributoId' | 'categoriaId' | 'industriaId'
export type ConsultaListado = {
  pagina: number; busqueda: string; estado: 'todos' | 'activo' | 'inactivo' | 'eliminado'
  orden: 'orden' | 'nombre' | 'id'; direccion: 'asc' | 'desc'
  filtros: Partial<Record<FiltroListadoCatalogo, bigint>>
}
export type PaginaListado<T> = { filas: readonly T[]; total: number; pagina: number; tamanoPagina: number }
export interface ConsultaListados<T> {
  consultar(consulta: ConsultaListado, incluirEliminados: boolean): Promise<PaginaListado<T>>
}
