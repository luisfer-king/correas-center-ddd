import assert from 'node:assert/strict'
import { JSDOM } from 'jsdom'
import React, { act } from 'react'
import { createRoot } from 'react-dom/client'
const dom = new JSDOM('<!doctype html><html><body><div id="root"></div></body></html>', { url: 'http://localhost/' })
const {document}=dom.window
Object.assign(globalThis, { window: dom.window, document: dom.window.document, Event: dom.window.Event, HTMLElement: dom.window.HTMLElement, HTMLDialogElement: dom.window.HTMLDialogElement, React, IS_REACT_ACT_ENVIRONMENT: true })
dom.window.HTMLDialogElement.prototype.showModal = function() { this.open = true }
dom.window.HTMLDialogElement.prototype.close = function() { this.open = false }
const { ModalMarcasCategoria } = await import('../src/frontend/features/catalog/presentation/modal-marcas-categoria.tsx')
let initial = { version: '1', elegibilidad: 'a', seleccionadas: ['1'], marcas: [{ id: '1', nombre: 'Histórica', logo: null, seleccionable: false, estado: 'inactivo' }, { id: '2', nombre: 'Nueva', logo: null, seleccionable: true, estado: 'activo' }] }
let refreshed = { version: '2', elegibilidad: 'b', seleccionadas: ['1'], marcas: [initial.marcas[0]] }
let gets = 0, patches = 0, sent, saved = 0
let resolvePatch
const requests = []
globalThis.fetch = async (_url, init) => {
 requests.push(init)
 if (init.method === 'PATCH') { patches++; sent = JSON.parse(init.body); return await new Promise(r => resolvePatch = r) }
 gets++; return new Response(JSON.stringify(gets === 1 ? initial : refreshed), { status: 200, headers: { 'content-type': 'application/json' } })
}
let root = createRoot(document.getElementById('root'))
const draw = () => React.createElement(ModalMarcasCategoria, { categoriaId: '901', nombre: 'Sintética', puedeGestionar: true, cerrar() {}, guardado() { saved++ } })
await act(async () => { root.render(draw()); await new Promise(r => setTimeout(r, 5)) })
const boxes = () => [...document.querySelectorAll('input[type="checkbox"]')]
const button = text => [...document.querySelectorAll('button')].find(b => b.textContent === text)
await act(async () => { boxes()[0].click() })
assert.equal(boxes()[0].disabled, false)
await act(async () => { boxes()[0].click(); boxes()[1].click() })
assert.deepEqual(boxes().map(b => b.checked), [true, true])
await act(async () => { button('Guardar marcas').click(); button('Guardar marcas').click() })
assert.equal(patches, 1)
await act(async () => { resolvePatch(new Response(JSON.stringify({ error: 'Versión modificada' }), { status: 409, headers: { 'content-type': 'application/json' } })); await new Promise(r => setTimeout(r, 5)) })
assert.match(document.querySelector('[role="alert"]').textContent, /Versión modificada/)
assert.deepEqual(boxes().map(b => b.checked), [true, true])
await act(async () => { button('Actualizar opciones conservando selección').click(); await new Promise(r => setTimeout(r, 5)) })
assert.equal(patches, 1)
assert.equal(gets, 2)
assert.deepEqual(boxes().map(b => b.checked), [true, true])
assert.match(document.body.textContent, /ya no está disponible/)
await act(async () => { boxes()[1].click() })
assert.deepEqual(boxes().map(b => b.checked), [true, false])
// No write is needed after removing the no-longer-eligible pending choice.
assert.equal(button('Guardar marcas').disabled, true)
await act(async () => { root.unmount() })
assert.equal(saved, 0)
assert.equal(requests[0].signal.aborted, true)
console.log(JSON.stringify({ simulated: true, historicalUndo: true, duplicateClickOnePatch: true, conflictPreservesDraft: true, refreshPreservesMissingSelection: true, refreshNoWrite: true, finalRequests: { gets, patches }, unmountAbort: true }))

async function verificarRebase(nuevaSeleccion, esperadas) {
 gets = 0; patches = 0; saved = 0
 initial = { version: '10', elegibilidad: 'x', seleccionadas: ['1'], marcas: ['1','2','3'].map(id => ({ id, nombre: 'Marca '+id, logo: null, seleccionable: true, estado: 'activo' })) }
 refreshed = { ...initial, version: '11', elegibilidad: 'y', seleccionadas: nuevaSeleccion }
 root = createRoot(document.getElementById('root'))
 await act(async () => { root.render(draw()); await new Promise(r => setTimeout(r, 5)) })
 await act(async () => { boxes()[1].click() })
 await act(async () => { button('Guardar marcas').click() })
 await act(async () => { resolvePatch(new Response(JSON.stringify({ error: 'Versión modificada' }), { status: 409, headers: { 'content-type': 'application/json' } })); await new Promise(r => setTimeout(r, 5)) })
 await act(async () => { button('Actualizar opciones conservando selección').click(); await new Promise(r => setTimeout(r, 5)) })
 assert.deepEqual(boxes().map(b => b.checked), esperadas)
 assert.equal(patches, 1)
 await act(async () => { button('Guardar marcas').click() })
 assert.deepEqual(sent.asignar, ['2'])
 assert.deepEqual(sent.desasignar, [])
 assert.equal(sent.version, '11')
 assert.equal(sent.elegibilidad, 'y')
 await act(async () => { resolvePatch(new Response(JSON.stringify({ ok: true }), { status: 200, headers: { 'content-type': 'application/json' } })); await new Promise(r => setTimeout(r, 5)) })
 assert.equal(saved, 1)
 await act(async () => { root.unmount() })
}
await verificarRebase(['1','3'], [true,true,true])
await verificarRebase([], [false,true,false])
console.log(JSON.stringify({ simulated: true, concurrentAdditionPreserved: true, concurrentRemovalNotRestored: true, rebasedPatchOnlyExplicitDelta: true }))
