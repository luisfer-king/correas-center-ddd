import { exigirLectura, puedeVerEliminados, type AutorizacionCrm, type RecursoCrm } from '../acceso-crm.js'
import type { ConsultaListadoCrm, ConsultaListadosCrm } from '../ports/consulta-listados.js'

export const estadosListadoCrm = {
  empresas: ['activo','inactivo'], sucursales: ['activo','inactivo'],
  contactos: ['nuevo','respondido','archivado'], suscriptores: ['activo','inactivo','desuscrito'],
  leads: ['nuevo','calificado','descartado'],
} as const
export class ConsultarListadoCrm<T> {
  constructor(private readonly repo: ConsultaListadosCrm<T>, private readonly auth: AutorizacionCrm, private readonly recurso: RecursoCrm) {}
  async ejecutar(actor: string, c: ConsultaListadoCrm) {
    await exigirLectura(this.auth, actor, this.recurso)
    const estados: readonly string[] = estadosListadoCrm[this.recurso]
    if (!Number.isSafeInteger(c.pagina) || c.pagina < 1 || c.pagina > 10000 ||
      typeof c.busqueda !== 'string' || c.busqueda.length > 120 ||
      !['todos','eliminado',...estados].includes(c.estado) || !['id','creadoEn','nombre'].includes(c.orden) ||
      (this.recurso === 'leads' && c.orden === 'nombre') || !['asc','desc'].includes(c.direccion)) throw new Error('Solicitud inválida')
    if ((c.empresaId !== undefined || c.excluirEliminados !== undefined) && this.recurso !== 'contactos') throw new Error('Solicitud inválida')
    if (c.empresaId !== undefined && (typeof c.empresaId !== 'string' || !/^[1-9][0-9]{0,18}$/.test(c.empresaId) || BigInt(c.empresaId) > 9223372036854775807n)) throw new Error('Solicitud inválida')
    if (c.excluirEliminados !== undefined && typeof c.excluirEliminados !== 'boolean') throw new Error('Solicitud inválida')
    if (c.excluirEliminados && c.estado === 'eliminado') throw new Error('Solicitud inválida')
    const incluir = await puedeVerEliminados(this.auth, actor)
    if (c.estado === 'eliminado' && !incluir) throw new Error('Acceso denegado')
    return this.repo.consultar({ ...c, busqueda: c.busqueda.trim() }, incluir)
  }
}
