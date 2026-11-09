import assert from 'node:assert/strict'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { act, createElement as h } from 'react'
import { createRoot } from 'react-dom/client'
import { ImagenCatalogo } from '../../src/frontend/features/publico/presentation/componentes-catalogo'

const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost:4175' })
Object.assign(globalThis, { window: dom.window, document: dom.window.document, IS_REACT_ACT_ENVIRONMENT: true })

test('una imagen ausente muestra identificación y alternativa visible, sin URL inventada', async () => {
 const root = createRoot(document.getElementById('root')!)
 try {
  await act(async () => root.render(h(ImagenCatalogo, { src: null, nombre: 'Categoría sintética' })))
  assert.equal(document.querySelector('img'), null)
  assert.equal(document.querySelector('[role="img"]')?.getAttribute('aria-label'), 'Imagen no disponible: Categoría sintética')
  assert.match(document.body.textContent!, /Imagen no disponible/)
 } finally { await act(async () => root.unmount()) }
})

test('un fallo no se reintenta indefinidamente y no bloquea una referencia nueva', async () => {
 const root = createRoot(document.getElementById('root')!)
 const anterior = 'https://example.com/qa-anterior.png', nueva = 'https://example.com/qa-nueva.png'
 try {
  await act(async () => root.render(h(ImagenCatalogo, { src: anterior, nombre: 'Prueba' })))
  const imagen = document.querySelector('img')!
  assert.ok(imagen)
  await act(async () => imagen.dispatchEvent(new dom.window.Event('error')))
  assert.equal(document.querySelector('img'), null)
  await act(async () => root.render(h(ImagenCatalogo, { src: anterior, nombre: 'Prueba actualizada' })))
  assert.equal(document.querySelector('img'), null)
  await act(async () => root.render(h(ImagenCatalogo, { src: nueva, nombre: 'Prueba actualizada' })))
  assert.equal(document.querySelector('img')?.getAttribute('src'), nueva)
  assert.equal(document.querySelector('img')?.getAttribute('alt'), 'Prueba actualizada')
  assert.equal(document.querySelector('[role="img"]'), null)
 } finally { await act(async () => root.unmount()) }
})
