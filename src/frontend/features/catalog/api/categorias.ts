import { solicitarApi } from '../../../shared/api/cliente-http'
import { clienteRecurso, idCatalogo, paginaCatalogo } from './cliente-catalogo'
import type { CategoriaCatalogo, ConsultaListadoCatalogo, ResultadoListadoCatalogo } from './tipos-catalogo'
export const categoriasApi = {
  ...clienteRecurso('categorias'),
  consultar: (consulta: ConsultaListadoCatalogo, opciones?: { signal?: AbortSignal }) => {
    const q = new URLSearchParams({ pagina: String(paginaCatalogo(consulta.pagina)), busqueda: consulta.busqueda,
      estado: consulta.estado, orden: consulta.orden, direccion: consulta.direccion })
    if (consulta.filtros.productoId) q.set('productoId', idCatalogo(consulta.filtros.productoId))
    return solicitarApi<ResultadoListadoCatalogo<CategoriaCatalogo>>(`/api/portal/catalogo/categorias/consulta?${q}`, opciones)
  },
}
