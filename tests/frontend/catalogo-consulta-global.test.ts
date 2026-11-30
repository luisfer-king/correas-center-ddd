import assert from 'node:assert/strict'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { act, createElement as h } from 'react'
import type { CategoriaCatalogo, ConsultaListadoCatalogo, ResultadoListadoCatalogo } from '../../src/frontend/features/catalog/api/tipos-catalogo'
import type { ConfiguracionCatalogo } from '../../src/frontend/features/catalog/presentation/configuracion-catalogo'
import type { LecturasPortal } from '../../src/frontend/features/iam/presentation/capacidades-portal'

// React real con consultas sustituidas: no HTTP, Auth, escrituras ni persistencia real.
const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost:4175' })
Object.assign(globalThis, { React: await import('react'), window: dom.window, document: dom.window.document, HTMLElement: dom.window.HTMLElement, IS_REACT_ACT_ENVIRONMENT: true })
dom.window.HTMLDialogElement.prototype.showModal = function () { this.open = true }
dom.window.HTMLDialogElement.prototype.close = function () { this.open = false }
const { createRoot } = await import('react-dom/client')
const { MemoryRouter } = await import('react-router-dom')
const { ListadoCatalogo } = await import('../../src/frontend/features/catalog/presentation/listado-catalogo')
const { ContextoLecturasPortal } = await import('../../src/frontend/features/iam/presentation/capacidades-portal')
function cambiar(campo: HTMLInputElement, valor: string) {
  Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, 'value')!.set!.call(campo, valor)
  campo.dispatchEvent(new dom.window.Event('input', { bubbles: true }))
}
test('consulta global: respuesta antigua ignorada y borrador conservado al cambiar criterios', async () => {
  const pendientes: { consulta: ConsultaListadoCatalogo; signal?: AbortSignal; resolver: (r: ResultadoListadoCatalogo<CategoriaCatalogo>) => void; rechazar: (e: Error) => void }[] = []
  const fila = { id: '123', nombre: 'Categoría sintética C853', estado: 'activo', productoId: '1' } as CategoriaCatalogo
  const config: ConfiguracionCatalogo<CategoriaCatalogo> = {
    recurso: 'categorias', titulo: 'Categorías', descripcion: 'Piloto sintético', columnas: [{ clave: 'nombre', etiqueta: 'Nombre' }],
    campos: [{ clave: 'nombre', etiqueta: 'Nombre', obligatorio: true }],
    listar: async () => { throw new Error('No debe consultar el listado local') },
    consultar: (consulta, opciones) => new Promise((resolver, rechazar) => pendientes.push({ consulta, signal: opciones?.signal, resolver, rechazar })),
    obtener: async () => fila, crear: async () => fila, editar: async () => fila, cambiar: async () => ({ ok: true }),
  }
  const lecturas = { cargando: false, error: false, recargar: () => {}, datos: { fallos: [], catalogo: { verEliminados: false, recursos: { categorias: { leer: true, gestionar: true }, marcas: { leer: false, gestionar: false }, 'asignaciones-marca': { leer: false, gestionar: false } } } } } as unknown as LecturasPortal
  const root = createRoot(document.getElementById('root')!)
  try {
    await act(async () => root.render(h(MemoryRouter, null, h(ContextoLecturasPortal.Provider, { value: lecturas }, h(ListadoCatalogo<CategoriaCatalogo>, { config })))))
    await act(async () => pendientes[0]!.resolver({ filas: [fila], total: 201, pagina: 1, tamanoPagina: 100 }))
    const editar = [...document.querySelectorAll('button')].find(b => b.textContent === 'Editar')!
    await act(async () => editar.click())
    const borrador = document.querySelector<HTMLInputElement>('dialog input')!
    await act(async () => cambiar(borrador, 'Borrador que se conserva'))
    const buscar = document.querySelector<HTMLInputElement>('input[type="search"]')!
    await act(async () => cambiar(buscar, 'anterior'))
    await act(async () => cambiar(buscar, 'actual'))
    assert.equal(pendientes[1]!.signal?.aborted, true)
    assert.equal(pendientes[2]!.consulta.pagina, 1)
    assert.equal(pendientes[2]!.consulta.busqueda, 'actual')
    await act(async () => pendientes[2]!.resolver({ filas: [{ ...fila, nombre: 'Resultado actual' }], total: 1, pagina: 1, tamanoPagina: 100 }))
    await act(async () => pendientes[1]!.resolver({ filas: [{ ...fila, nombre: 'Respuesta obsoleta' }], total: 99, pagina: 1, tamanoPagina: 100 }))
    assert.ok(document.querySelector('table')!.textContent!.includes('Resultado actual'))
    assert.ok(!document.querySelector('table')!.textContent!.includes('Respuesta obsoleta'))
    assert.ok(document.body.textContent!.includes('1 de 1 registros encontrados'))
    assert.equal(document.querySelector<HTMLInputElement>('dialog input')!.value, 'Borrador que se conserva')
    assert.equal([...document.querySelectorAll<HTMLButtonElement>('button')].find(b => b.textContent === 'Siguiente')!.disabled, true)
    await act(async () => cambiar(buscar, 'fallo'))
    await act(async () => pendientes.at(-1)!.rechazar(new Error('Fallo de consulta simulado C853')))
    assert.ok(document.body.textContent!.includes('Fallo de consulta simulado C853'))
    assert.ok(!document.body.textContent!.includes('No hay registros para mostrar.'))
    assert.equal(document.querySelector<HTMLInputElement>('dialog input')!.value, 'Borrador que se conserva')
  } finally { await act(async () => root.unmount()) }
})
