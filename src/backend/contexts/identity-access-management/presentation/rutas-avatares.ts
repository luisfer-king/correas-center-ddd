import type { FastifyInstance } from 'fastify'
import type { CasosIam } from '../infrastructure/componer-iam.js'
import { exigirOrigen, exigirSesion, type SeguridadIam } from './seguridad-http.js'
import { errors, usuarioSchema, usuarioParams } from './esquemas-iam.js'
import { usuarioDto } from './salidas-iam.js'

export function rutasAvatares(app: FastifyInstance, casos: CasosIam, config: SeguridadIam) {
    const sesion = exigirSesion(casos, config)
    const origen = exigirOrigen(config)
    for (const propio of [true, false]) {
        app.put<{ Params: { id: string }; Body: { imagenBase64: string | null; version: string } }>(
            propio ? '/api/portal/iam/mi-perfil/avatar' : '/api/portal/iam/usuarios/:id/avatar', {
                onRequest: origen, bodyLimit: 2900000, config: { rateLimit: { max: 15, timeWindow: '1 minute' } },
                schema: { tags: ['IAM · Avatares'], ...(propio ? {} : { params: usuarioParams }), body: {
                    type: 'object', additionalProperties: false, required: ['imagenBase64', 'version'], properties: {
                        imagenBase64: { type: 'string', nullable: true, maxLength: 2796204 },
                        version: { type: 'string', format: 'date-time' },
                    },
                }, response: { 200: usuarioSchema, ...errors } },
            }, async (req, reply) => {
                const actor = await sesion(req, reply); if (!actor) return reply
                return usuarioDto(await casos.avatares.guardar(actor, propio ? actor : req.params.id, propio, req.body.imagenBase64, req.body.version))
            })
    }
    app.post<{ Body: { usuarios: string[] } }>('/api/portal/iam/avatares/consultar', {
        onRequest: origen, schema: { tags: ['IAM · Avatares'], body: {
            type: 'object', additionalProperties: false, required: ['usuarios'], properties: {
                usuarios: { type: 'array', minItems: 1, maxItems: 50, uniqueItems: true, items: { type: 'string', format: 'uuid' } },
            },
        } },
    }, async (req, reply) => {
        const actor = await sesion(req, reply); if (!actor) return reply
        return casos.avatares.consultar(actor, req.body.usuarios)
    })
}
