import type { Categoria } from '../../domain/categoria.js'
export type ConsultaCategorias = {
  pagina: number; busqueda: string; estado: 'todos' | 'activo' | 'inactivo' | 'eliminado'
  orden: 'orden' | 'nombre' | 'id'; direccion: 'asc' | 'desc'; productoId?: bigint; empresaId?: bigint; padresActivos?: boolean
}
export type PaginaCategorias = { filas: readonly Categoria[]; total: number; pagina: number; tamanoPagina: number }
export interface ConsultaCategoriasRepositorio {
  consultar(consulta: ConsultaCategorias, incluirEliminados: boolean): Promise<PaginaCategorias>
}
