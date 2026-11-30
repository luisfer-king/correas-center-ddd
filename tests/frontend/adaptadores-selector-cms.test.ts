import assert from 'node:assert/strict'
import { test } from 'node:test'
import { catalogoSelectorCms, empresasSelectorCms, tiposSeccionSelectorCms } from '../../src/frontend/features/cms/presentation/adaptadores-selector-cms'

test('consultas CMS envían búsqueda, estado y alcance antes de paginar y conservan slug', async () => {
  const original = globalThis.fetch
  const consultas: URL[] = []
  const signal = new AbortController().signal
  globalThis.fetch = async (ruta, opciones) => {
    consultas.push(new URL(String(ruta), 'http://localhost'))
    assert.equal(opciones?.signal, signal)
    return Response.json({ filas: [{ id: '9', nombre: 'Correa', estado: 'activo', slug: 'correa' }], total: 501, pagina: 3, tamanoPagina: 100, limite: 100, desplazamiento: 200 })
  }
  try {
    const resultado = await catalogoSelectorCms('productos', '27').consultar(3, 'correa', signal)
    assert.equal(resultado.filas[0].slug, 'correa')
    assert.equal(resultado.total, 501)
    assert.equal(consultas[0].searchParams.get('empresaId'), '27')
    assert.equal(consultas[0].searchParams.get('busqueda'), 'correa')
    assert.equal(consultas[0].searchParams.get('estado'), 'activo')
    assert.equal(consultas[0].searchParams.get('pagina'), '3')
    await empresasSelectorCms.consultar(3, 'Centro', signal)
    assert.equal(consultas[1].searchParams.get('busqueda'), 'Centro')
    assert.equal(consultas[1].searchParams.get('estado'), 'activo')
    const tipos = await tiposSeccionSelectorCms.consultar(3, 'Portada', signal)
    assert.equal(consultas[2].searchParams.get('q'), 'Portada')
    assert.equal(consultas[2].searchParams.get('desplazamiento'), '200')
    assert.equal(tipos.pagina, 3)
  } finally { globalThis.fetch = original }
})

test('resolver referencias rechaza otra empresa sin devolver su etiqueta', async () => {
  const original = globalThis.fetch
  globalThis.fetch = async () => Response.json({ id: '9', nombre: 'Reservado', empresaId: '28', estado: 'activo' })
  try {
    await assert.rejects(catalogoSelectorCms('servicios', '27').obtener('9', new AbortController().signal), /no pertenece/)
    await assert.rejects(catalogoSelectorCms('servicios', '').obtener('9', new AbortController().signal), /Selecciona una empresa/)
  } finally { globalThis.fetch = original }
})

test('subenlaces consulta empresa y padres activos; resolver rechaza empresa o padre inactivo', async () => {
  const original = globalThis.fetch
  const { categoriasSubenlaceSelectorCms } = await import('../../src/frontend/features/cms/presentation/adaptadores-selector-cms')
  const rutas: string[] = []
  globalThis.fetch = async ruta => {
    rutas.push(String(ruta))
    if (String(ruta).includes('/consulta?')) return Response.json({ filas: [], total: 0, pagina: 1, tamanoPagina: 100 })
    if (String(ruta).includes('/categorias/')) return Response.json({ id: '9', productoId: '8', nombre: 'Privada', estado: 'activo', eliminadoEn: null })
    return Response.json({ id: '8', empresaId: '28', estado: 'activo', eliminadoEn: null })
  }
  try {
    const adaptador = categoriasSubenlaceSelectorCms('27', '8')
    await adaptador.consultar(2, 'Correa', new AbortController().signal)
    const query = new URL(rutas[0], 'http://localhost').searchParams
    assert.equal(query.get('empresaId'), '27')
    assert.equal(query.get('productoId'), '8')
    assert.equal(query.get('padresActivos'), 'false')
    await assert.rejects(adaptador.obtener('9', new AbortController().signal), /no disponible/)
    assert.equal(rutas.length, 3)
    await assert.rejects(categoriasSubenlaceSelectorCms('27', '10').obtener('9', new AbortController().signal), /no disponible/)
    assert.equal(rutas.length, 4)
    globalThis.fetch = async ruta => Response.json(String(ruta).includes('/categorias/') ? { id: '9', productoId: '8', estado: 'activo' } : { id: '8', empresaId: '27', estado: 'inactivo' })
    assert.equal((await adaptador.obtener('9', new AbortController().signal)).id, '9')
    await assert.rejects(categoriasSubenlaceSelectorCms('27').obtener('9', new AbortController().signal), /no disponible/)
  } finally { globalThis.fetch = original }
})
