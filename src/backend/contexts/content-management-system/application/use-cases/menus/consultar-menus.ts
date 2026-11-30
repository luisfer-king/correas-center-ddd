import type { ConsultaMenusAdministrativa, ConsultaListadoMenus } from '../../ports/consulta-menus.js'
import type { AutorizacionCms } from '../../seguridad-cms.js'
import { permitirCms } from '../../seguridad-cms.js'
import { consultaCms } from '../../operaciones-cms.js'
import { idCMS } from '../../../domain/cms-values.js'
import { menuVisibleCms } from '../../proyeccion-menu.js'
export class ConsultarMenus {
  constructor(private readonly consulta: ConsultaMenusAdministrativa, private readonly auth: AutorizacionCms) {}
  async ejecutar(actorId: string, entrada: ConsultaListadoMenus = {}) {
    await permitirCms(this.auth, actorId, 'menus', 'read')
    if (entrada.empresaId !== undefined) idCMS(entrada.empresaId)
    if (entrada.q !== undefined && (typeof entrada.q !== 'string' || entrada.q.length > 200)) throw new Error('Búsqueda inválida')
    const filtros = await consultaCms(this.auth, actorId, entrada)
    const pagina = await this.consulta.consultar({ ...filtros, q: entrada.q?.trim() ?? '' })
    return { ...pagina, filas: pagina.filas.map(f => ({ ...f, menu: menuVisibleCms(f.menu, filtros.incluirEliminados) })) }
  }
}
