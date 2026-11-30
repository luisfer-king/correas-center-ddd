import assert from 'node:assert/strict'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { act, createElement as h, useState } from 'react'
import type { ConsultaListadoCatalogo, ProductoCatalogo, ResultadoListadoCatalogo } from '../../src/frontend/features/catalog/api/tipos-catalogo'

// React real; API sustituida. Estas pruebas no acreditan persistencia ni permisos reales.
const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost:4175' })
Object.assign(globalThis, { window: dom.window, document: dom.window.document, HTMLElement: dom.window.HTMLElement, IS_REACT_ACT_ENVIRONMENT: true })
const { createRoot } = await import('react-dom/client')
const { productosApi } = await import('../../src/frontend/features/catalog/api/productos')
const { ErrorApi } = await import('../../src/frontend/shared/api/cliente-http')
const { SelectorProductosGlobal } = await import('../../src/frontend/features/catalog/presentation/selector-productos-global')
const producto = (id: string, nombre: string, estado = 'activo') => ({ id, nombre, slug: `producto-${id}`, estado } as ProductoCatalogo)
type Pendiente = { consulta: ConsultaListadoCatalogo; signal?: AbortSignal; resolver: (r: ResultadoListadoCatalogo<ProductoCatalogo>) => void; rechazar: (e: Error) => void }
const esperar = () => act(async () => { await new Promise(r => setTimeout(r, 310)) })
function buscar(texto: string) {
 const input = document.querySelector<HTMLInputElement>('input')!
 Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, 'value')!.set!.call(input, texto)
 input.dispatchEvent(new dom.window.Event('input', { bubbles: true }))
}
function seleccionar(id: string) {
 const select = document.querySelector<HTMLSelectElement>('select')!
 select.value = id; select.dispatchEvent(new dom.window.Event('change', { bubbles: true }))
}
const boton = (nombre: string) => [...document.querySelectorAll('button')].find(b => b.textContent === nombre)!
function montar(inicial = '') {
 const root = createRoot(document.getElementById('root')!)
 function Contenedor() {
  const [valor, actualizar] = useState(inicial)
  return h(SelectorProductosGlobal, { valor, actualizar, obligatorio: true })
 }
 return { root, vista: h(Contenedor) }
}

test('paginación remota y búsqueda global conservan selección y descartan respuestas tardías', async () => {
 const consultar = productosApi.consultar, obtener = productosApi.obtener
 const peticiones: Pendiente[] = []; let individuales = 0
 productosApi.consultar = (consulta, opciones) => new Promise((resolver, rechazar) => peticiones.push({ consulta, signal: opciones?.signal, resolver, rechazar }))
 productosApi.obtener = async () => { individuales++; throw new Error('No debe resolver cada opción') }
 const { root, vista } = montar()
 const resolver = async (indice: number, filas: ProductoCatalogo[], total: number, pagina = 1) => act(async () => peticiones[indice]!.resolver({ filas, total, pagina, tamanoPagina: 100 }))
 try {
  await act(async () => root.render(vista))
  assert.equal(peticiones[0]!.consulta.estado, 'activo')
  assert.equal(peticiones[0]!.consulta.orden, 'nombre')
  assert.equal(peticiones[0]!.consulta.direccion, 'asc')
  await resolver(0, [producto('1', 'Primero')], 118)
  await act(async () => seleccionar('1'))
  await act(async () => boton('Siguiente').click())
  assert.equal(peticiones[1]!.consulta.pagina, 2)
  await resolver(1, [producto('105', 'Zeta posterior')], 118, 2)
  assert.equal(document.querySelector('select')!.value, '1')
  assert.match(document.body.textContent!, /Seleccionado: Primero/)
  await act(async () => buscar('anterior')); await esperar()
  await act(async () => buscar('Zeta')); await esperar()
  assert.equal(peticiones[2]!.signal?.aborted, true)
  assert.equal(peticiones[3]!.consulta.pagina, 1)
  assert.equal(peticiones[3]!.consulta.busqueda, 'Zeta')
  await resolver(3, [producto('105', 'Zeta posterior')], 1)
  await resolver(2, [producto('77', 'Resultado obsoleto')], 1)
  assert.ok(!document.body.textContent!.includes('Resultado obsoleto'))
  await act(async () => seleccionar('105'))
  await act(async () => buscar('fallo')); await esperar()
  await act(async () => peticiones[4]!.rechazar(new Error('Información técnica privada')))
  assert.match(document.body.textContent!, /No se pudieron cargar/)
  assert.ok(!document.body.textContent!.includes('Información técnica privada'))
  assert.equal(document.querySelector('select')!.value, '105')
  assert.ok(!document.body.textContent!.includes('Sin productos activos'))
  await act(async () => boton('Reintentar consulta').click())
  await resolver(5, [producto('105', 'Zeta posterior')], 1)
  assert.ok(!document.querySelector('[role="alert"]'))
  assert.equal(individuales, 0)
 } finally { await act(async () => root.unmount()); productosApi.consultar = consultar; productosApi.obtener = obtener }
})

test('selección fuera de página se resuelve una vez y 403 retira metadatos sin borrar el ID', async () => {
 const consultar = productosApi.consultar, obtener = productosApi.obtener
 let denegado = false, individuales = 0
 productosApi.consultar = async () => {
  if (denegado) throw new ErrorApi(403, 'Detalle privado')
  return { filas: [], total: 0, pagina: 1, tamanoPagina: 100 }
 }
 productosApi.obtener = async id => { individuales++; return producto(id, 'Selección guardada') }
 const { root, vista } = montar('105')
 try {
  await act(async () => root.render(vista))
  assert.equal(individuales, 1)
  assert.match(document.body.textContent!, /Seleccionado: Selección guardada/)
  assert.equal(document.querySelector('select')!.required, true)
  denegado = true
  await act(async () => buscar('nuevo')); await esperar()
  assert.equal(document.querySelector('select')!.value, '105')
  assert.equal(document.querySelector('select')!.disabled, true)
  assert.ok(!document.body.textContent!.includes('Selección guardada'))
  assert.match(document.body.textContent!, /No tienes acceso/)
  assert.ok(!document.body.textContent!.includes('Detalle privado'))
 } finally { await act(async () => root.unmount()); productosApi.consultar = consultar; productosApi.obtener = obtener }
})

test('cambiar identidad de selección ignora la resolución individual anterior y conserva el ID inactivo', async () => {
 const consultar = productosApi.consultar, obtener = productosApi.obtener
 const pendientes: { id: string; signal?: AbortSignal; resolver: (p: ProductoCatalogo) => void }[] = []
 productosApi.consultar = async () => ({ filas: [], total: 0, pagina: 1, tamanoPagina: 100 })
 productosApi.obtener = (id, opciones) => new Promise(resolver => pendientes.push({ id, signal: opciones?.signal, resolver }))
 const root = createRoot(document.getElementById('root')!)
 const cambios: string[] = []
 try {
  await act(async () => root.render(h(SelectorProductosGlobal, { valor: '1', actualizar: id => cambios.push(id) })))
  await act(async () => root.render(h(SelectorProductosGlobal, { valor: '2', actualizar: id => cambios.push(id) })))
  assert.equal(pendientes[0]!.signal?.aborted, true)
  await act(async () => pendientes[1]!.resolver(producto('2', 'Actual inactivo', 'inactivo')))
  await act(async () => pendientes[0]!.resolver(producto('1', 'Nombre anterior')))
  assert.equal(document.querySelector('select')!.value, '2')
  assert.ok(!document.body.textContent!.includes('Nombre anterior'))
  assert.match(document.body.textContent!, /inactivo o eliminado/)
  assert.deepEqual(cambios, [])
  await act(async () => root.render(h(SelectorProductosGlobal, { valor: '', actualizar: id => cambios.push(id), bloqueado: true })))
  assert.ok(!document.body.textContent!.includes('Actual inactivo'))
  assert.equal(document.querySelector('select')!.disabled, true)
  assert.equal(document.querySelector('input')!.disabled, true)
 } finally { await act(async () => root.unmount()); productosApi.consultar = consultar; productosApi.obtener = obtener }
})

test('volver a una búsqueda anteriormente fallida inicia un intento nuevo sin heredar su error', async () => {
 const consultar = productosApi.consultar
 const peticiones: Pendiente[] = []
 productosApi.consultar = (consulta, opciones) => new Promise((resolver, rechazar) => peticiones.push({ consulta, signal: opciones?.signal, resolver, rechazar }))
 const { root, vista } = montar()
 try {
  await act(async () => root.render(vista))
  await act(async () => peticiones[0]!.resolver({ filas: [], total: 0, pagina: 1, tamanoPagina: 100 }))
  await act(async () => buscar('A')); await esperar()
  await act(async () => peticiones[1]!.rechazar(new Error('Fallo simulado')))
  assert.ok(document.querySelector('[role="alert"]'))
  await act(async () => buscar('B')); await esperar()
  await act(async () => peticiones[2]!.resolver({ filas: [], total: 0, pagina: 1, tamanoPagina: 100 }))
  await act(async () => buscar('A')); await esperar()
  assert.equal(document.querySelector('[role="alert"]'), null)
  assert.equal(document.querySelector('select')!.disabled, true)
  await act(async () => peticiones[3]!.resolver({ filas: [producto('9', 'A actual')], total: 1, pagina: 1, tamanoPagina: 100 }))
  assert.equal(document.querySelector('[role="alert"]'), null)
  assert.equal(document.querySelector('select')!.disabled, false)
 } finally { await act(async () => root.unmount()); productosApi.consultar = consultar }
})
