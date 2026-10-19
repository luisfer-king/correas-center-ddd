import type { FastifyInstance } from 'fastify'
import type { CasosIam } from '../infrastructure/componer-iam.js'
import { exigirOrigen, opcionesCookie, type SeguridadIam } from './seguridad-http.js'
import { errors } from './esquemas-iam.js'

export function rutasRecuperacion(app: FastifyInstance, casos: CasosIam, config: SeguridadIam) {
    const auth = casos.recuperacion
    const cookie = `${config.cookie}_recovery`
    const ok = { type: 'object', required: ['ok'], properties: { ok: { type: 'boolean' } } }
    app.get('/api/iam/autenticacion', { schema: { response: { 200: {
        type: 'object', required: ['recuperacion'], properties: { recuperacion: { type: 'boolean' } },
    } } } }, async (_req, reply) => { reply.header('Cache-Control','no-store'); return { recuperacion: Boolean(auth) } })
    app.post<{ Body: { email: string } }>('/api/iam/recuperacion', {
        onRequest: exigirOrigen(config), config: { rateLimit: { max: 3, timeWindow: '1 minute' } },
        schema: { body: { type: 'object', additionalProperties: false, required: ['email'],
            properties: { email: { type: 'string', format: 'email', maxLength: 254 } } }, response: { 200: ok, ...errors } },
    }, async (req, reply) => {
        if (!auth) return reply.code(404).send({ error: 'Función no disponible' })
        const verifier = await auth.solicitarRecuperacion(req.body.email)
        reply.header('Cache-Control','no-store')
        // Igualar tamaño del comprobante válido/ficticio para no enumerar cuentas por cookie.
        reply.setCookie(cookie, verifier.padEnd(3000, '~'), { ...opcionesCookie(config), maxAge: 3600 })
        return { ok: true }
    })
    app.post<{ Body: { code: string; password: string } }>('/api/iam/recuperacion/completar', {
        onRequest: exigirOrigen(config), config: { rateLimit: { max: 5, timeWindow: '1 minute' } },
        schema: { body: { type: 'object', additionalProperties: false, required: ['code','password'], properties: {
            code: { type: 'string', minLength: 1, maxLength: 2048 }, password: { type: 'string', minLength: 12, maxLength: 256 },
        } }, response: { 200: ok, ...errors } },
    }, async (req, reply) => {
        if (!auth) return reply.code(404).send({ error: 'Función no disponible' })
        const verifier = req.cookies[cookie]
        if (!verifier) return reply.code(401).send({ error: 'Falta el comprobante del navegador' })
        await auth.completarRecuperacion(req.body.code, verifier.replace(/~+$/, ''), req.body.password)
        reply.clearCookie(cookie, { ...opcionesCookie(config), maxAge: undefined })
        reply.clearCookie(config.cookie, { ...opcionesCookie(config), maxAge: undefined })
        reply.header('Cache-Control','no-store')
        return { ok: true }
    })
}
