import assert from 'node:assert/strict'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { datosEstructuradosPublicos, serializarDatosEstructurados } from '../../src/shared/publico/datos-estructurados'
import { actualizarDatosEstructurados, retirarDatosEstructurados } from '../../src/frontend/features/publico/presentation/datos-estructurados-dom'
import { act, createElement as h } from 'react'
import { createRoot } from 'react-dom/client'
import { MemoryRouter, useLocation, useNavigate } from 'react-router-dom'
import { MetadatosPublicos } from '../../src/frontend/features/publico/presentation/metadatos-sitio'

const base = 'https://correascenter.com'
test('organización usa únicamente nombre/logo públicos y escapa contenido de script', () => {
 const datos = datosEstructuradosPublicos({ ruta: '/', base, empresa: 'Empresa </script><img>', logo: 'https://example.com/logo.png' })!
 assert.equal(datos['@graph'][0]['@type'], 'Organization')
 assert.equal(datos['@graph'][0].url, base + '/')
 const json = serializarDatosEstructurados(datos)
 assert.ok(!json.includes('<'))
 assert.deepEqual(JSON.parse(json), datos)
 assert.ok(!json.includes('offers')); assert.ok(!json.includes('review'))
})
test('migas internas reales y ubicaciones sin medidas ni datos inventados', () => {
 const datos = datosEstructuradosPublicos({ ruta: '/branches', base, empresa: 'Empresa', migas: [{ nombre: 'Inicio', ruta: '/' }, { nombre: 'Sucursales', ruta: '/branches' }], ubicaciones: [{ id: '1', nombre: 'Sucursal', direccion: 'Dirección pública', telefono: '123' }, { id: '2', nombre: 'Sin dirección', direccion: ' ' }] })!
 assert.equal(datos['@graph'].length, 2)
 assert.equal(datos['@graph'][0]['@type'], 'BreadcrumbList')
 assert.equal(datos['@graph'][1]['@type'], 'Place')
 assert.equal(datos['@graph'][1].address, 'Dirección pública')
 assert.equal(datos['@graph'][1].openingHours, undefined)
 const externo = datosEstructuradosPublicos({ ruta: '/products', base, empresa: 'Empresa', migas: [{ nombre: 'Inicio', ruta: '/' }, { nombre: 'Ajeno', ruta: 'https://example.com/' }] })
 assert.equal(externo, null)
})
test('omite rutas privadas, búsqueda, localhost, logos firmados y ausencia de contenido', () => {
 for (const ruta of ['/portal', '/portal/acceso', '/suscripcion/confirmar', '/search', '//example.com']) assert.equal(datosEstructuradosPublicos({ ruta, base, empresa: 'Empresa' }), null)
 assert.equal(datosEstructuradosPublicos({ ruta: '/', base: 'http://localhost:4175', empresa: 'Empresa' }), null)
 assert.equal(datosEstructuradosPublicos({ ruta: '/', base, empresa: ' ' }), null)
 const datos = datosEstructuradosPublicos({ ruta: '/', base, empresa: 'Empresa', logo: 'https://example.com/object/sign/privado?token=secreto' })!
 assert.equal(datos['@graph'][0].logo, undefined)
})
test('DOM mantiene un solo script y retira datos al cargar otra ruta, fallar o entrar en privado', () => {
 const dom = new JSDOM('<head></head><body><main data-meta-empresa="Empresa"><h1>Inicio</h1></main></body>')
 const previo = globalThis.document
 Object.assign(globalThis, { document: dom.window.document })
 try {
  const main = document.querySelector('main')!
  actualizarDatosEstructurados(main, '/', base, false)
  actualizarDatosEstructurados(main, '/', base, false)
  assert.equal(document.querySelectorAll('script[type="application/ld+json"]').length, 1)
  actualizarDatosEstructurados(null, '/products', base, false)
  assert.equal(document.querySelector('script'), null)
  actualizarDatosEstructurados(main, '/', base, false)
  actualizarDatosEstructurados(main, '/', base, true)
  assert.equal(document.querySelector('script'), null)
  actualizarDatosEstructurados(main, '/portal', base, false)
  assert.equal(document.querySelector('script'), null)
  retirarDatosEstructurados()
 } finally { Object.assign(globalThis, { document: previo }); dom.window.close() }
})

test('navegación SPA reemplaza el marcado y retira canonical/JSON-LD en privado y ausencia', async () => {
 const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost:4175' })
 const previos = { document: globalThis.document, window: globalThis.window }
 Object.assign(globalThis, { document: dom.window.document, window: dom.window, IS_REACT_ACT_ENVIRONMENT: true })
 let navegar: ReturnType<typeof useNavigate>
 function Vista() {
  const { pathname } = useLocation(); navegar = useNavigate()
  const nombre = pathname === '/' ? 'Inicio' : pathname === '/products' ? 'Productos' : pathname.startsWith('/portal') ? 'Acceso' : 'Página no encontrada'
  return h('div', null, h(MetadatosPublicos), h('main', { id: 'contenido-publico', 'data-meta-ruta': pathname, 'data-meta-empresa': 'Empresa real de prueba', 'data-meta-seo': '{}' },
   h('header', null, h('h1', null, nombre)), pathname === '/products' ? h('nav', { className: 'publico-breadcrumbs' }, h('ol', null, h('li', null, h('a', { href: '/' }, 'Inicio')), h('li', null, 'Productos'))) : null))
 }
 const root = createRoot(document.getElementById('root')!)
 const grafo = () => JSON.parse(document.getElementById('cc-datos-estructurados')!.textContent!)['@graph']
 try {
  await act(async () => root.render(h(MemoryRouter, { initialEntries: ['/'] }, h(Vista))))
  assert.equal(grafo()[0]['@type'], 'Organization')
  await act(async () => navegar('/products'))
  assert.equal(grafo()[0]['@type'], 'BreadcrumbList')
  assert.ok(!grafo().some((n: Record<string, unknown>) => n['@type'] === 'Organization'))
  await act(async () => navegar('/portal/acceso'))
  assert.equal(document.getElementById('cc-datos-estructurados'), null)
  assert.equal(document.querySelector('link[rel="canonical"]'), null)
  assert.equal(document.querySelector('meta[name="robots"]')!.getAttribute('content'), 'noindex,nofollow')
  await act(async () => navegar('/no-existe'))
  assert.equal(document.getElementById('cc-datos-estructurados'), null)
 } finally { await act(async () => root.unmount()); Object.assign(globalThis, previos); dom.window.close() }
})
