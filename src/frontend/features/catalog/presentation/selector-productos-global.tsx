import { SelectorRemoto, type AdaptadorSelector } from '../../../shared/seleccion/selector-remoto'
import { productosApi } from '../api/productos'
import type { ProductoCatalogo } from '../api/tipos-catalogo'
const adaptador: AdaptadorSelector<ProductoCatalogo> = {
  plural: 'productos', singular: 'producto',
  consultar: (pagina, busqueda, signal) => productosApi.consultar({ pagina, busqueda, estado: 'activo', orden: 'nombre', direccion: 'asc', filtros: {} }, { signal }),
  obtener: (id, signal) => productosApi.obtener(id, { signal }),
}
export function SelectorProductosGlobal(props: { valor: string; actualizar: (id: string) => void; obligatorio?: boolean; bloqueado?: boolean }) {
  return <SelectorRemoto {...props} adaptador={adaptador} />
}
