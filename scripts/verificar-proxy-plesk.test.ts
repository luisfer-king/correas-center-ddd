import assert from 'node:assert/strict'
import { test } from 'node:test'
import Fastify from 'fastify'
import { protegerHostProduccion, proxiesConfiables } from '../src/backend/seguridad-despliegue.js'

test('Plesk: Host autorizado prevalece sobre cabeceras manipuladas; HTTPS usa último salto', async () => {
  const app = Fastify({ trustProxy: proxiesConfiables('127.0.0.1/32') })
  protegerHostProduccion(app, 'https://www.correascenter.com')
  app.get('/', async req => ({ host: req.hostname, protocolo: req.protocol }))
  try {
    const res = await app.inject({ url: '/', remoteAddress: '127.0.0.1', headers: {
      host: 'www.correascenter.com', 'x-forwarded-host': 'prueba.invalid',
      'x-forwarded-proto': 'http, https', forwarded: 'host=prueba.invalid;proto=http',
    } })
    assert.equal(res.statusCode, 200)
    assert.deepEqual(res.json(), { host: 'www.correascenter.com', protocolo: 'https' })
    const falso = await app.inject({ url: '/', headers: { host: 'prueba.invalid', 'x-forwarded-host': 'www.correascenter.com' } })
    assert.equal(falso.statusCode, 421)
    const externo = await app.inject({ url: '/', remoteAddress: '203.0.113.50', headers: { host: 'www.correascenter.com', 'x-forwarded-proto': 'https' } })
    assert.equal(externo.json().protocolo, 'http')
    const http = await app.inject({ url: '/', remoteAddress: '127.0.0.1', headers: { host: 'www.correascenter.com', 'x-forwarded-proto': 'https, http' } })
    assert.equal(http.json().protocolo, 'http')
  } finally { await app.close() }
})
