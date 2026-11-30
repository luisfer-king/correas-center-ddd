import type { ConsultaListadoCms, ConsultaListadosCms } from '../ports/consulta-listados.js'
import { permitirCms, type AutorizacionCms, type RecursoCms } from '../seguridad-cms.js'
import { consultaCms } from '../operaciones-cms.js'
import { idCMS } from '../../domain/cms-values.js'
export class ConsultarListadoCms<T> {
  constructor(private readonly repo: ConsultaListadosCms<T>, private readonly auth: AutorizacionCms,
    private readonly recurso: RecursoCms, private readonly ids: readonly string[], private readonly configuracion = false) {}
  async ejecutar(actor: string, c: ConsultaListadoCms = {}) {
    await permitirCms(this.auth, actor, this.recurso, 'read')
    if (c.q !== undefined && (typeof c.q !== 'string' || c.q.length > 200)) throw new Error('Búsqueda inválida')
    if (c.orden !== undefined && !(this.configuracion ? ['id','texto'] : ['orden','id','texto']).includes(c.orden)) throw new Error('Orden inválido')
    if (c.direccion !== undefined && !['asc','desc'].includes(c.direccion)) throw new Error('Dirección inválida')
    for (const clave of ['empresaId','tipoSeccionId','registroId','menuId'] as const) {
      const valor = c[clave]
      if (valor !== undefined) {
        if (!this.ids.includes(clave) || (valor === null && !(this.configuracion && clave === 'empresaId'))) throw new Error('Filtro inválido')
        if (valor !== null) {
          idCMS(valor)
          if (valor > 9223372036854775807n) throw new Error('Filtro inválido')
        }
      }
    }
    if (this.configuracion) {
      if (c.activo !== undefined && c.activo !== null && typeof c.activo !== 'boolean') throw new Error('Indicador inválido')
      for (const valor of [c.clave,c.grupo]) if (valor !== undefined && typeof valor !== 'string') throw new Error('Filtro inválido')
      if (c.estado !== undefined || c.incluirEliminados !== undefined) throw new Error('Filtro inválido')
    } else if (c.activo !== undefined || c.clave !== undefined || c.grupo !== undefined) throw new Error('Filtro inválido')
    const filtros = await consultaCms(this.auth, actor, c)
    return this.repo.consultar({ ...filtros, q: c.q?.trim() ?? '', orden: c.orden ?? (this.configuracion ? 'id' : 'orden'), direccion: c.direccion ?? 'asc' })
  }
}
