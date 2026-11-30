import { rutaConsultaCrm } from './consulta-listados-http.js'
import type { FastifyInstance, FastifyReply, FastifyRequest } from 'fastify'
import type { CasosIam } from '../../identity-access-management/infrastructure/componer-iam.js'
import { exigirOrigen, exigirSesion, type SeguridadIam } from '../../identity-access-management/presentation/seguridad-http.js'
import type { CasosCrm } from '../infrastructure/componer-crm.js'
import { contactoSchema, erroresCrm, listaCrm, okCrm, paginaCrm, paramsCrm } from './esquemas-crm.js'
import { contactoDto } from './salidas-crm.js'

type Id = { id: string }
type Pagina = { pagina?: number }

export function rutasContactos(app: FastifyInstance, casos: CasosCrm, iam: CasosIam, config: SeguridadIam) {
  const base = '/api/portal/crm/contactos'
  const schema = { tags: ['CRM · Contactos'], security: [{ cookieAuth: [] }] }
  const sesion = exigirSesion(iam, config)
  const actor = (req: FastifyRequest, reply: FastifyReply) => sesion(req, reply)
  const origen = exigirOrigen(config)
  rutaConsultaCrm(app, base, 'contactos', sesion, casos.contactos.consultar, contactoDto, actor => casos.registrarLectura.ejecutar(actor, 'contactos'))
  app.get<{ Querystring: Pagina }>(base, {
    schema: {
      ...schema, summary: 'Listar contactos', querystring: paginaCrm,
      response: { 200: listaCrm(contactoSchema), ...erroresCrm }
    },
  }, async (req, reply) => {
    const id = await actor(req, reply); if (!id) return reply
    const registros = await casos.contactos.listar.ejecutar(id, req.query.pagina ?? 1)
    await casos.registrarLectura.ejecutar(id, 'contactos')
    return registros.map(contactoDto)
  })
  app.get<{ Params: Id }>(`${base}/:id`, {
    schema: {
      ...schema, summary: 'Consultar contacto', params: paramsCrm,
      response: { 200: contactoSchema, ...erroresCrm }
    },
  }, async (req, reply) => {
    const id = await actor(req, reply); if (!id) return reply
    const registro = await casos.contactos.obtener.ejecutar(id, BigInt(req.params.id))
    await casos.registrarLectura.ejecutar(id, 'contactos', req.params.id)
    return contactoDto(registro)
  })
  const cambios = [
    { ruta: 'respondido', ejecutar: casos.contactos.respondido.ejecutar.bind(casos.contactos.respondido) },
    { ruta: 'archivar', ejecutar: casos.contactos.archivar.ejecutar.bind(casos.contactos.archivar) },
  ] as const
  for (const cambio of cambios) app.patch<{ Params: Id }>(`${base}/:id/${cambio.ruta}`, {
    onRequest: origen, schema: {
      ...schema, summary: `Cambiar estado de contacto: ${cambio.ruta}`,
      params: paramsCrm, response: { 200: okCrm, ...erroresCrm }
    },
  }, async (req, reply) => {
    const id = await actor(req, reply); if (!id) return reply
    await cambio.ejecutar(id, BigInt(req.params.id))
    return { ok: true }
  })
}
