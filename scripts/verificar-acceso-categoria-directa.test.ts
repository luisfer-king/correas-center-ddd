import assert from 'node:assert/strict'
import test from 'node:test'
import { LeerCategorias } from '../src/backend/contexts/catalog-management/application/use-cases/publico/leer-categorias.ts'
import type { CategoriaPublica } from '../src/shared/publico/catalogo.ts'
const categoria = { id: 'c', producto: { id: 'p' }, atributos: [] } as unknown as CategoriaPublica
const entrada = { slug: 'acanaladas', productoSlug: 'correas', limite: 1, desplazamiento: 0 }
test('consulta directa conserva autorización CMS y contexto de empresa', async () => {
  for (const permite of [true, false]) {
    const empresas: bigint[] = []
    const caso = new LeerCategorias(
      { obtener: async id => { empresas.push(id); return { id: String(id), nombre: 'Sintética', logo: null } } },
      { obtener: async (id, p) => { empresas.push(id); assert.deepEqual(p, entrada); return { items: [categoria], limite: 1, desplazamiento: 0, hayMas: false } } },
      { permitidos: async (id, ids) => { empresas.push(id); assert.deepEqual(ids, ['p']); return new Set(permite ? ['p'] : []) } },
    )
    const r = await caso.ejecutar(999n, entrada)
    assert.deepEqual(empresas, [999n, 999n, 999n])
    assert.equal(r.items.length, permite ? 1 : 0)
    if (permite) assert.equal(r.items[0].detalleDisponible, true)
  }
})
test('empresa no publicada impide consultar categorías y permisos', async () => {
  const caso = new LeerCategorias(
    { obtener: async () => null },
    { obtener: async () => { throw new Error('No debe consultarse') } },
    { permitidos: async () => { throw new Error('No debe consultarse') } },
  )
  await assert.rejects(caso.ejecutar(999n, entrada), { message: 'Empresa pública no disponible' })
})
