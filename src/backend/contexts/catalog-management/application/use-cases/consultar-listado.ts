import { exigirLectura, puedeVerEliminados, type AutorizacionCatalogo, type RecursoCatalogo } from '../acceso-catalogo.js'
import type { ConsultaListado, ConsultaListados, FiltroListadoCatalogo } from '../ports/consulta-listados.js'
import { idCatalogo } from '../../domain/catalog-values.js'

/** La consulta conserva la autorización del recurso; no cambia las rutas antiguas de selectores. */
export class ConsultarListado<T> {
  constructor(private readonly repo: ConsultaListados<T>, private readonly auth: AutorizacionCatalogo,
    private readonly recurso: RecursoCatalogo, private readonly filtro?: FiltroListadoCatalogo,
    private readonly obligatorio = false) {}
  async ejecutar(actor: string, c: ConsultaListado) {
    await exigirLectura(this.auth, actor, this.recurso)
    if (!Number.isSafeInteger(c.pagina) || c.pagina < 1 || c.pagina > 10000 ||
      typeof c.busqueda !== 'string' || c.busqueda.length > 120 ||
      !['todos','activo','inactivo','eliminado'].includes(c.estado) ||
      !['orden','nombre','id'].includes(c.orden) || !['asc','desc'].includes(c.direccion) ||
      (this.obligatorio && c.orden === 'nombre') ||
      !c.filtros || Object.keys(c.filtros).some(k => k !== this.filtro) ||
      (this.obligatorio && (!this.filtro || c.filtros[this.filtro] === undefined))) throw new Error('Solicitud inválida')
    for (const valor of Object.values(c.filtros)) if (valor !== undefined) {
      idCatalogo(valor)
      if (valor > 9223372036854775807n) throw new Error('Solicitud inválida')
    }
    const incluir = await puedeVerEliminados(this.auth, actor)
    if (c.estado === 'eliminado' && !incluir) throw new Error('Acceso denegado')
    return this.repo.consultar({ ...c, busqueda: c.busqueda.trim() }, incluir)
  }
}
