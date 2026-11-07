import type { FastifyInstance } from 'fastify'
import type { exigirSesion } from '../../identity-access-management/presentation/seguridad-http.js'
import type { ConsultarListado } from '../application/use-cases/consultar-listado.js'
import type { ConsultaListado, FiltroListadoCatalogo } from '../application/ports/consulta-listados.js'
import { cuerpo, errores, id, lista, pagina } from './esquemas-catalogo.js'

export function rutaConsultaListado<T>(app: FastifyInstance, base: string, meta: object,
  sesion: ReturnType<typeof exigirSesion>, caso: ConsultarListado<T>, dto: (fila: T) => unknown,
  auditar: (actor: string) => Promise<void>, filtro?: FiltroListadoCatalogo, obligatorio = false) {
  type Query = Omit<ConsultaListado, 'filtros'> & Partial<Record<FiltroListadoCatalogo, string>>
  app.get<{ Querystring: Query }>(`${base}/consulta`, { schema: { ...meta,
    querystring: cuerpo({ pagina: pagina.properties.pagina, busqueda: { type: 'string', maxLength: 120 },
      estado: { type: 'string', enum: ['todos','activo','inactivo','eliminado'] },
      orden: { type: 'string', enum: obligatorio ? ['orden','id'] : ['orden','nombre','id'] },
      direccion: { type: 'string', enum: ['asc','desc'] }, ...(filtro ? { [filtro]: id } : {}) }, obligatorio && filtro ? [filtro] : []),
    response: { 200: cuerpo({ filas: lista, total: { type: 'integer' }, pagina: { type: 'integer' }, tamanoPagina: { type: 'integer' } }), ...errores },
  } }, async (req, reply) => {
    const actor = await sesion(req, reply); if (!actor) return reply
    const q = req.query
    const resultado = await caso.ejecutar(actor, { pagina: q.pagina ?? 1, busqueda: q.busqueda ?? '',
      estado: q.estado ?? 'todos', orden: q.orden ?? 'orden', direccion: q.direccion ?? 'asc',
      filtros: filtro && q[filtro] !== undefined ? { [filtro]: BigInt(q[filtro]!) } : {} })
    await auditar(actor)
    return { ...resultado, filas: resultado.filas.map(dto) }
  })
}
