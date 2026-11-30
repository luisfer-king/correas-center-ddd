import Fastify from 'fastify'
import type {} from '@fastify/swagger'
import rateLimit from '@fastify/rate-limit'
import { readFile } from 'node:fs/promises'
import { clienteH1 } from './entorno.js'
import { lecturaActual, lecturaRpc } from './adaptadores.js'
import { esquemaPaginaCategoriaPublica } from '../../src/backend/shared/presentation/lecturas-publicas-http.js'
import type { ConsultaPaginaPublica } from '../../src/shared/publico/comun.js'

/** Servidor experimental independiente; no importa app.ts ni activa sesión/correo. */
const { db, config, metricas, reiniciar } = clienteH1()
const actual = lecturaActual(db), rpc = lecturaRpc(db)
const app = Fastify({ logger: false, ajv: { customOptions: { removeAdditional: false } } })
await app.register(rateLimit, { max: 120, timeWindow: '1 minute' })
app.addHook('onSend', async (_req, reply) => { reply.header('Cache-Control', 'no-store').header('X-Robots-Tag', 'noindex, nofollow') })
app.addHook('onRequest', async (req, reply) => {
    if (req.headers.origin && req.headers.origin !== 'http://127.0.0.1:4186') return reply.code(403).send({ error: 'Origen no permitido' })
    if (req.headers.origin) reply.header('Access-Control-Allow-Origin', 'http://127.0.0.1:4186').header('Vary', 'Origin')
})
app.get('/config.json', async () => ({ api: config.api, publishableKey: config.publishableKey, node: 'http://127.0.0.1:3016' }))
app.get('/', async (_req, reply) => reply.type('text/html').send(await readFile(new URL('./index.html', import.meta.url), 'utf8')))
app.get('/cliente.js', async (_req, reply) => reply.type('text/javascript').send(await readFile(new URL('./cliente.js', import.meta.url), 'utf8')))
for (const [nombre, leer] of [['actual', actual], ['rpc', rpc]] as const) {
    app.get<{ Querystring: ConsultaPaginaPublica }>('/lectura/' + nombre, { schema: { querystring: esquemaPaginaCategoriaPublica } }, async (req, reply) => {
        reiniciar(); const inicio = performance.now()
        const datos = await leer(req.query)
        reply.header('Server-Timing', `node;dur=${(performance.now() - inicio).toFixed(1)}`)
        reply.header('X-H1-Consultas', metricas().consultas)
        return datos
    })
}
app.setErrorHandler((error, _req, reply) => {
    const e = error as Error & { validation?: unknown; code?: string; statusCode?: number }
    const status = e.validation || e.statusCode === 400 ? 400 : e.message === 'Empresa pública no disponible' ? 404 : e.statusCode === 429 ? 429 : 500
    reply.code(status).send({ error: status === 400 ? 'Solicitud inválida' : status === 404 ? 'Empresa pública no disponible' : status === 429 ? 'Demasiadas solicitudes; vuelve a intentar después' : 'No se pudo consultar la información pública' })
})
app.addHook('onClose', async () => { await db.$disconnect() })
await app.listen({ host: '127.0.0.1', port: 3016 })
for (const signal of ['SIGINT', 'SIGTERM'] as const) process.once(signal, () => { void app.close() })
console.log('API H1 aislada: 127.0.0.1:3016; frontend separado 4186; sin envíos')
