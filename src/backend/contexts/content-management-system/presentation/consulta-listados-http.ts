import type { FastifyInstance } from 'fastify'
import type { CasosCms } from '../infrastructure/componer-cms.js'
import type { ConsultarListadoCms } from '../application/use-cases/consultar-listado.js'
import type { ConsultaListadoCms } from '../application/ports/consulta-listados.js'
import type { RecursoCms } from '../application/seguridad-cms.js'
import { querySchemaCms, erroresSchemaCms } from './esquemas-cms.js'
import { contextoHttpCms, consultaHttpCms, leerHttpCms } from './http-cms.js'
export function rutaConsultaCms<T>(app: FastifyInstance, base: string, casos: CasosCms, recurso: RecursoCms,
  caso: ConsultarListadoCms<T>, dto: (fila: T) => unknown, ids: readonly string[], configuracion = false) {
  const query = querySchemaCms(ids, configuracion)
  Object.assign(query.properties, { q: { type: 'string', maxLength: 200 },
    orden: { type: 'string', enum: configuracion ? ['id','texto'] : ['orden','id','texto'] }, direccion: { type: 'string', enum: ['asc','desc'] } })
  app.get(`${base}/consulta`, { schema: { tags: ['CMS'], security: [{ cookieAuth: [] }], querystring: query,
    response: { 200: { type: 'object', additionalProperties: false, required: ['filas','total','limite','desplazamiento'], properties: {
      filas: { type: 'array', items: { type: 'object', additionalProperties: true } }, total: { type: 'integer' }, limite: { type: 'integer' }, desplazamiento: { type: 'integer' },
    } }, ...erroresSchemaCms },
  } }, async req => leerHttpCms(casos, req, recurso, async () => {
    const resultado = await caso.ejecutar(contextoHttpCms(req).actorId, consultaHttpCms<ConsultaListadoCms>(req.query, ids))
    return { ...resultado, filas: resultado.filas.map(dto) }
  }))
}
