import assert from 'node:assert/strict'
import { test } from 'node:test'
import { PrismaCategorias } from '../../src/backend/contexts/catalog-management/infrastructure/prisma-categorias'
import { ConsultarCategorias } from '../../src/backend/contexts/catalog-management/application/use-cases/categorias/consultar-categorias'
import type { PrismaClient } from '../../src/backend/generated/prisma/client'

test('scope categorías se aplica al count y a la página, defaults sin filtro padre', async () => {
  const recibidos: { where?: unknown; skip?: number }[] = []
  const repo = new PrismaCategorias({ $transaction: async (f: (tx: unknown) => unknown) => f({ categoria: {
    count: async (args: { where: unknown }) => { recibidos.push(args); return 1 },
    findMany: async (args: { where: unknown; skip: number }) => { recibidos.push(args); return [] },
  } }) } as unknown as PrismaClient)
  const consulta = { pagina: 9, busqueda: '', estado: 'activo' as const, orden: 'nombre' as const, direccion: 'asc' as const }
  const resultado = await repo.consultar({ ...consulta, empresaId: 7n, productoId: 8n, padresActivos: true }, false)
  assert.equal(resultado.pagina, 1)
  assert.deepEqual(recibidos[0].where, recibidos[1].where)
  assert.deepEqual((recibidos[0].where as { producto: unknown }).producto, { empresaId: 7n, estado: 'activo', eliminadoEn: null })
  assert.equal((recibidos[1].where as { productoId: bigint }).productoId, 8n)
  assert.equal(recibidos[1].skip, 0)
  await repo.consultar(consulta, false)
  assert.equal('producto' in (recibidos[2].where as object), false)
})

test('valida empresa y flag antes de consultar', async () => {
  let consultadas = 0
  const caso = new ConsultarCategorias({ consultar: async () => { consultadas++; return { filas: [], total: 0, pagina: 1, tamanoPagina: 100 } } }, { ejecutar: async () => {}, tienePermiso: async () => false, tieneRolActivo: async () => false })
  const consulta = { pagina: 1, busqueda: '', estado: 'activo' as const, orden: 'nombre' as const, direccion: 'asc' as const }
  await assert.rejects(caso.ejecutar('actor', { ...consulta, empresaId: 0n }))
  await assert.rejects(caso.ejecutar('actor', { ...consulta, empresaId: 9223372036854775808n }))
  await assert.rejects(caso.ejecutar('actor', { ...consulta, padresActivos: 'true' as unknown as boolean }))
  assert.equal(consultadas, 0)
})
