import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { PrismaClient } from '../../../../generated/prisma/client.js'
import { PrismaConsultaMenus } from '../prisma-consulta-menus.js'
import { antes } from './soporte-pruebas-cms.js'

test('proyección por conjunto: cuenta, ajusta página y mantiene orden del resultado SQL sin N+1', async () => {
  const consultas: { values: unknown[]; text: string }[] = []
  const idsLeidos: bigint[][] = []
  let aislamiento = ''
  const fila = (id: bigint) => ({ id, empresaId: 1n, grupo: 'Producto', tipoRegistro: 'producto', registroId: id, ruta: '/products/'+id, icono: null, mostrar: true, orden: 1, estado: 'activo', eliminadoEn: null, creadoEn: antes, actualizadoEn: antes, cargarSubmenu: 'activo', relMenuItem: [] })
  const tx = { $queryRaw: async (q: { values: unknown[]; text: string }) => { consultas.push(q); return consultas.length === 1 ? [{ total: 2n }] : [{ id: 7n, nombre: 'Cadenas', estado: 'activo' }, { id: 3n, nombre: null, estado: null }] }, menu: { findMany: async (q: { where: { id: { in: bigint[] } } }) => { idsLeidos.push(q.where.id.in); return [fila(3n),fila(7n)] } } }
  const db = { $transaction: async (fn: (t: typeof tx) => unknown, options: { isolationLevel: string }) => { aislamiento = options.isolationLevel; return fn(tx) } } as unknown as PrismaClient
  const q = "%' OR 1=1 --"
  const res = await new PrismaConsultaMenus(db).consultar({ q, limite: 25, desplazamiento: 500, empresaId: 1n })
  assert.equal(aislamiento, 'RepeatableRead'); assert.equal(res.desplazamiento, 0); assert.equal(res.total, 2)
  assert.deepEqual(res.filas.map(f=>f.menu.id), [7n,3n]); assert.equal(res.filas[1].destinoNombre, null)
  assert.equal(consultas.length, 2); assert.equal(idsLeidos.length, 1)
  assert(consultas.every(c=>!c.text.includes(q) && c.values.includes(q)), 'Búsqueda parametrizada, no interpolación SQL')
  assert(consultas[1].text.includes('ORDER BY m.orden ASC,m.id ASC'))
  assert(consultas[1].text.includes('p.empresa_id=m.empresa_id'))
})
