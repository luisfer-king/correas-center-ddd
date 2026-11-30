import assert from 'node:assert/strict'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { act, createElement as h } from 'react'
const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost' })
Object.assign(globalThis, { window: dom.window, document: dom.window.document, HTMLElement: dom.window.HTMLElement, IS_REACT_ACT_ENVIRONMENT: true })
const { createRoot } = await import('react-dom/client')
const { SelectorCatalogo } = await import('../../src/frontend/features/catalog/presentation/selector-catalogo')
const { referenciasConsultables } = await import('../../src/frontend/features/catalog/presentation/referencias-catalogo')
test('referencias elegibles consultan remotamente activos ordenados, sin descargar paginas ni resolver cada fila', async () => {
  const original = globalThis.fetch
  try {
    for (const referencia of referenciasConsultables) {
      const rutas: string[] = []
      globalThis.fetch = async ruta => {
        rutas.push(String(ruta))
        return new Response(JSON.stringify({ filas: [{ id: '77', nombre: 'Elegido', estado: 'activo' }], total: 150, pagina: 1, tamanoPagina: 100 }), { headers: { 'content-type': 'application/json' } })
      }
      const root = createRoot(document.getElementById('root')!)
      try {
        await act(async () => root.render(h(SelectorCatalogo, { referencia, valor: '77', actualizar: () => {}, obligatorio: true })))
        assert.equal(rutas.length, 1)
        const url = new URL(rutas[0]!, 'http://localhost')
        assert.equal(url.pathname, `/api/portal/${referencia === 'empresas' ? 'crm' : 'catalogo'}/${referencia}/consulta`)
        for (const [clave, valor] of Object.entries({ estado: 'activo', orden: 'nombre', direccion: 'asc', pagina: '1', busqueda: '' })) assert.equal(url.searchParams.get(clave), valor)
        assert.match(document.body.textContent!, /150.*1 de 2/)
        assert.match(document.body.textContent!, /Seleccionado: Elegido/)
        assert.equal(document.querySelector('select')!.required, true)
        assert.equal(document.querySelector('input')!.maxLength, 120)
      } finally { await act(async () => root.unmount()) }
    }
  } finally { globalThis.fetch = original }
})

test('denegacion y reintento recuperan metadata activa sin cambiar ID ni asociacion', async () => {
  const { SelectorRemoto } = await import('../../src/frontend/shared/seleccion/selector-remoto')
  const { ErrorApi } = await import('../../src/frontend/shared/api/cliente-http')
  let metadata: string | undefined
  let cambiosId = 0
  let consultas = 0
  const opcion = { id: '88', nombre: 'Conservado', estado: 'activo' }
  const adaptador = {
    plural: 'empresas', singular: 'empresa',
    consultar: async () => {
      consultas++
      if (consultas === 2) throw new ErrorApi(403, 'Sin acceso')
      return { filas: [opcion], total: 1, pagina: 1, tamanoPagina: 100 }
    },
    obtener: async () => opcion,
  }
  const alResolverSeleccion = (fila: typeof opcion) => { metadata = fila.nombre }
  const alInvalidarSeleccion = () => { metadata = undefined }
  const root = createRoot(document.getElementById('root')!)
  try {
    await act(async () => root.render(h(SelectorRemoto, { adaptador, valor: '88', actualizar: () => { cambiosId++ }, alResolverSeleccion, alInvalidarSeleccion })))
    assert.equal(metadata, 'Conservado')
    await act(async () => {
      const input = document.querySelector('input')!
      Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, 'value')!.set!.call(input, 'otra')
      input.dispatchEvent(new dom.window.Event('input', { bubbles: true }))
    })
    await act(async () => { await new Promise(r => setTimeout(r, 310)) })
    assert.equal(metadata, undefined)
    assert.equal(document.querySelector('select')!.value, '88')
    await act(async () => [...document.querySelectorAll('button')].find(b => b.textContent === 'Reintentar consulta')!.click())
    assert.equal(metadata, 'Conservado')
    assert.equal(document.querySelector('select')!.value, '88')
    assert.equal(cambiosId, 0)
  } finally { await act(async () => root.unmount()) }
})
