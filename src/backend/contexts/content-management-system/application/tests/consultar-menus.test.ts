import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ConsultarMenus } from '../use-cases/menus/consultar-menus.js'
import { actor, entidad } from './soporte-pruebas-cms.js'

test('consulta global de menús valida permiso, búsqueda y bajas antes de consultar', async () => {
  let permitido = true, superAdmin = false, llamadas = 0
  const auth = { ejecutar: async () => { if (!permitido) throw new Error('Acceso denegado') }, tieneRolActivo: async () => superAdmin }
  const caso = new ConsultarMenus({ consultar: async filtros => {
    llamadas++; assert.equal(filtros.q, 'Cadenas'); assert.equal(filtros.limite, 25)
    return { filas: [{ menu: entidad('Menu'), destinoNombre: 'Cadenas', destinoEstado: 'activo' }], total: 1, limite: 25, desplazamiento: 0 }
  } }, auth)
  permitido = false; await assert.rejects(caso.ejecutar(actor, { q: 'Cadenas' }), /denegado/); assert.equal(llamadas, 0)
  permitido = true; await assert.rejects(caso.ejecutar(actor, { q: 'x'.repeat(201) }), /inválida/)
  await assert.rejects(caso.ejecutar(actor, { estado: 'eliminado' }), /denegado/); assert.equal(llamadas, 0)
  const pagina = await caso.ejecutar(actor, { q: ' Cadenas ', limite: 25 }); assert.equal(pagina.total, 1); assert.equal(pagina.filas[0].destinoNombre, 'Cadenas')
  superAdmin = true; await caso.ejecutar(actor, { q: 'Cadenas', estado: 'eliminado', limite: 25 }); assert.equal(llamadas, 2)
})
