import type { FastifyInstance } from 'fastify'
import type { exigirSesion } from '../../identity-access-management/presentation/seguridad-http.js'
import type { ConsultarListadoCrm } from '../application/use-cases/consultar-listado.js'
import { estadosListadoCrm } from '../application/use-cases/consultar-listado.js'
import type { RecursoCrm } from '../application/acceso-crm.js'
import type { ConsultaListadoCrm } from '../application/ports/consulta-listados.js'
import { erroresCrm } from './esquemas-crm.js'
export function rutaConsultaCrm<T>(app: FastifyInstance, base: string, recurso: RecursoCrm,
  sesion: ReturnType<typeof exigirSesion>, caso: ConsultarListadoCrm<T>, dto: (fila: T) => unknown, auditar: (actor: string) => Promise<void>) {
  app.get<{ Querystring: ConsultaListadoCrm }>(`${base}/consulta`, { schema: {
    tags: ['CRM'], security: [{ cookieAuth: [] }], querystring: { type: 'object', additionalProperties: false, properties: {
      ...(recurso === 'contactos' ? { empresaId: { type: 'string', pattern: '^[1-9][0-9]{0,18}$' }, excluirEliminados: { type: 'boolean' } } : {}),
      pagina: { type: 'integer', minimum: 1, maximum: 10000 }, busqueda: { type: 'string', maxLength: 120 },
      estado: { type: 'string', enum: ['todos','eliminado',...estadosListadoCrm[recurso]] },
      orden: { type: 'string', enum: recurso === 'leads' ? ['id','creadoEn'] : ['id','creadoEn','nombre'] }, direccion: { type: 'string', enum: ['asc','desc'] },
    } }, response: { 200: { type: 'object', additionalProperties: false, required: ['filas','total','pagina','tamanoPagina'], properties: {
      filas: { type: 'array', items: { type: 'object', additionalProperties: true } }, total: { type: 'integer' }, pagina: { type: 'integer' }, tamanoPagina: { type: 'integer' },
    } }, ...erroresCrm },
  } }, async (req, reply) => {
    const actor = await sesion(req, reply); if (!actor) return reply
    const q = req.query
    const r = await caso.ejecutar(actor, { pagina: q.pagina ?? 1, busqueda: q.busqueda ?? '', estado: q.estado ?? 'todos', orden: q.orden ?? 'creadoEn', direccion: q.direccion ?? 'desc', ...(q.empresaId !== undefined ? { empresaId: q.empresaId } : {}), ...(q.excluirEliminados !== undefined ? { excluirEliminados: q.excluirEliminados } : {}) })
    await auditar(actor)
    return { ...r, filas: r.filas.map(dto) }
  })
}
