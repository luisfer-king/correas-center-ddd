import assert from 'node:assert/strict'
import { test } from 'node:test'
import { servidorCms, lectura } from './soporte-http-cms.js'

test('HTTP consulta global: contrato, sesión, entrada y auditoría', async t => {
  const { app, env, casos } = await servidorCms('menu')
  t.after(() => app.close())
  let recibida: unknown
  casos.menus.consultar.ejecutar = async (_actor, consulta) => {
    recibida = consulta
    return { filas: [], total: 0, limite: 25, desplazamiento: 0 }
  }
  const base = '/api/portal/cms/menus/consulta'
  assert.equal((await app.inject({ url: base })).statusCode, 401)
  for (const query of ['?q='+'x'.repeat(201), '?limite=0', '?extra=1']) {
    assert.equal((await app.inject({ url: base+query, headers: lectura })).statusCode, 400)
  }
  const n = env.auditorias.length
  const respuesta = await app.inject({ url: base+'?q=Transmisi%C3%B3n&empresaId=1', headers: lectura })
  assert.equal(respuesta.statusCode, 200, respuesta.body)
  assert.deepEqual(respuesta.json(), { filas: [], total: 0, limite: 25, desplazamiento: 0 })
  assert.equal((recibida as {empresaId: bigint}).empresaId, 1n)
  assert.equal((recibida as {q: string}).q, 'Transmisión')
  assert.equal(env.auditorias.length, n+1)
  env.opciones.fallarAuditoria = true
  assert.equal((await app.inject({ url: base, headers: lectura })).statusCode, 500)
})
