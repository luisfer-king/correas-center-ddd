import { solicitarApi } from '../../../shared/api/cliente-http'
import { idCatalogo, paginaCatalogo } from '../../catalog/api/cliente-catalogo'
import type { CategoriaCatalogo, ResultadoListadoCatalogo } from '../../catalog/api/tipos-catalogo'
import { empresasApi } from '../../commercial/api/empresas'
import { clienteRecurso } from '../../catalog/api/cliente-catalogo'
import { tipos_seccionApi } from '../api/cliente-tipos-seccion'
import type { AdaptadorSelector } from '../../../shared/seleccion/selector-remoto'
import type { OpcionSeccion } from './selector-seccion'

type OpcionCms = OpcionSeccion & { estado: string }
export const empresasSelectorCms: AdaptadorSelector<OpcionCms> = {
  singular: 'empresa', plural: 'empresas',
  consultar: (pagina, busqueda, signal) => empresasApi.consultar({ pagina, busqueda, estado: 'activo', orden: 'nombre', direccion: 'asc' }, { signal }),
  obtener: (id, signal) => empresasApi.obtener(id, { signal }),
}

export function catalogoSelectorCms(recurso: 'productos' | 'industrias' | 'servicios', empresaId: string): AdaptadorSelector<OpcionCms> {
  const cliente = clienteRecurso(recurso)
  return {
    singular: recurso === 'productos' ? 'producto' : recurso === 'industrias' ? 'industria' : 'servicio', plural: recurso,
    consultar: (pagina, busqueda, signal) => empresaId
      ? cliente.consultar({ pagina, busqueda, estado: 'activo', orden: 'nombre', direccion: 'asc', filtros: { empresaId } }, { signal })
      : Promise.resolve({ filas: [], total: 0, pagina: 1, tamanoPagina: 100 }),
    obtener: async (id, signal) => {
      if (!empresaId) throw new Error('Selecciona una empresa')
      const registro = await cliente.obtener(id, { signal })
      if (registro.empresaId !== empresaId) throw new Error('El registro no pertenece a la empresa seleccionada')
      return registro
    },
  }
}

export const tiposSeccionSelectorCms: AdaptadorSelector<OpcionCms> = {
  singular: 'tipo de sección', plural: 'tipos de sección',
  consultar: async (pagina, busqueda, signal) => {
    const resultado = await tipos_seccionApi.consultar({ q: busqueda, estado: 'activo', limite: 100, desplazamiento: (pagina - 1) * 100, orden: 'texto', direccion: 'asc' }, signal)
    return { filas: resultado.filas, total: resultado.total, pagina: Math.floor(resultado.desplazamiento / resultado.limite) + 1, tamanoPagina: resultado.limite }
  },
  obtener: (id, signal) => tipos_seccionApi.obtener(id, signal),
}


export function categoriasSubenlaceSelectorCms(empresaId: string, productoId?: string): AdaptadorSelector<OpcionCms> {
  return {
    singular: 'categoría de destino', plural: 'categorías de destino',
    consultar: (pagina, busqueda, signal) => {
      const query = new URLSearchParams({ pagina: String(paginaCatalogo(pagina)), busqueda, estado: 'activo', orden: 'nombre', direccion: 'asc', empresaId: idCatalogo(empresaId), padresActivos: String(!productoId) })
      if (productoId) query.set('productoId', idCatalogo(productoId))
      return solicitarApi<ResultadoListadoCatalogo<CategoriaCatalogo>>(`/api/portal/catalogo/categorias/consulta?${query}`, { signal })
    },
    obtener: async (id, signal) => {
      const categoria = await clienteRecurso('categorias').obtener(id, { signal })
      if (categoria.estado !== 'activo' || categoria.eliminadoEn || (productoId && categoria.productoId !== productoId)) throw new Error('Categoría no disponible')
      const producto = await clienteRecurso('productos').obtener(categoria.productoId, { signal })
      if (producto.empresaId !== empresaId || (!productoId && (producto.estado !== 'activo' || producto.eliminadoEn))) throw new Error('Categoría no disponible')
      return categoria
    },
  }
}
