import { exigirLectura, puedeVerEliminados, type AutorizacionCatalogo } from '../../acceso-catalogo.js'
import type { ConsultaCategorias, ConsultaCategoriasRepositorio } from '../../ports/consulta-categorias.js'
import { idCatalogo } from '../../../domain/catalog-values.js'
export class ConsultarCategorias {
  constructor(private readonly repositorio: ConsultaCategoriasRepositorio, private readonly autorizar: AutorizacionCatalogo) {}
  async ejecutar(actor: string, entrada: ConsultaCategorias) {
    await exigirLectura(this.autorizar, actor, 'categorias')
    if (!Number.isSafeInteger(entrada.pagina) || entrada.pagina < 1 || entrada.pagina > 10000 ||
      typeof entrada.busqueda !== 'string' || entrada.busqueda.length > 120 ||
      !['todos','activo','inactivo','eliminado'].includes(entrada.estado) ||
      !['orden','nombre','id'].includes(entrada.orden) || !['asc','desc'].includes(entrada.direccion)) throw new Error('Solicitud inválida')
    for (const id of [entrada.productoId, entrada.empresaId]) if (id !== undefined) {
      idCatalogo(id)
      if (id > 9223372036854775807n) throw new Error('Solicitud inválida')
    }
    if (entrada.padresActivos !== undefined && typeof entrada.padresActivos !== 'boolean') throw new Error('Solicitud inválida')
    const incluir = await puedeVerEliminados(this.autorizar, actor)
    if (entrada.estado === 'eliminado' && !incluir) throw new Error('Acceso denegado')
    return this.repositorio.consultar({ ...entrada, busqueda: entrada.busqueda.trim() }, incluir)
  }
}
