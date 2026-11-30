import assert from 'node:assert/strict'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { act, createElement as h } from 'react'
import { createRoot } from 'react-dom/client'
import { MemoryRouter, Route, Routes, useNavigate } from 'react-router-dom'
import { MarcoPortal } from '../../src/frontend/features/iam/presentation/marco-portal'
import { ProveedorSesion } from '../../src/frontend/features/iam/presentation/sesion-portal'
import { TemaPortal } from '../../src/frontend/features/iam/presentation/tema-portal'
import { iamApi } from '../../src/frontend/features/iam/api/cliente-iam'
import { inicioPortalApi, type DatosInicioPortal } from '../../src/frontend/features/iam/api/cliente-inicio-portal'

const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost:4175' })
Object.assign(globalThis, { window: dom.window, document: dom.window.document, Node: dom.window.Node,
    HTMLElement: dom.window.HTMLElement, IS_REACT_ACT_ENVIRONMENT: true })
window.matchMedia = (() => ({ matches: false, addEventListener() {}, removeEventListener() {} })) as unknown as typeof window.matchMedia

async function conPortal(prueba: (navegar: ReturnType<typeof useNavigate>) => Promise<void>) {
    const sesion = iamApi.comprobarSesion, inicio = inicioPortalApi.obtener
    iamApi.comprobarSesion = async () => ({ usuarioId: 'qa-menu' })
    inicioPortalApi.obtener = async () => ({ perfil: null, iam: null, crm: null, cms: null, fallos: [],
        catalogo: { recursos: { productos: { leer: true } } } }) as unknown as DatosInicioPortal
    let navegar!: ReturnType<typeof useNavigate>
    function Vista() { navegar = useNavigate(); return h('input', { 'aria-label': 'Borrador', defaultValue: 'borrador propio' }) }
    const root = createRoot(document.getElementById('root')!)
    try {
        await act(async () => root.render(h(MemoryRouter, { initialEntries: ['/portal'], future: { v7_startTransition: true, v7_relativeSplatPath: true } },
            h(ProveedorSesion, null, h(TemaPortal, null, h(Routes, null,
                h(Route, { element: h(MarcoPortal) }, h(Route, { path: '/portal', element: h(Vista) }),
                    h(Route, { path: '/portal/mi-perfil', element: h(Vista) }))))))))
        await prueba(navegar)
    } finally { await act(async () => root.unmount()); iamApi.comprobarSesion = sesion; inicioPortalApi.obtener = inicio }
}
const boton = (texto: string) => [...document.querySelectorAll('button')].find(e => e.textContent?.trim() === texto)!
const tecla = (el: HTMLElement, key: string) => el.dispatchEvent(new dom.window.KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }))

test('Escape desde el botón cierra el menú y devuelve el foco, sin perder el borrador', async () => conPortal(async () => {
    const menu = boton('Menú'), campo = document.querySelector('input')!
    await act(async () => menu.click())
    assert.equal(menu.getAttribute('aria-expanded'), 'true')
    await act(async () => tecla(menu, 'Escape'))
    assert.equal(menu.getAttribute('aria-expanded'), 'false')
    assert.equal(document.activeElement, menu)
    assert.equal(document.querySelector('input'), campo)
    assert.equal(campo.value, 'borrador propio')
}))

test('Escape respeta primero el submenú y solo muestra recursos permitidos', async () => conPortal(async () => {
    const menu = boton('Menú')
    await act(async () => menu.click())
    const catalogo = [...document.querySelectorAll('button')].find(e => e.textContent?.includes('Catálogo'))!
    await act(async () => catalogo.click())
    assert.equal(catalogo.getAttribute('aria-expanded'), 'true')
    assert.ok([...document.querySelectorAll('a')].some(e => e.textContent === 'Productos'))
    assert.equal([...document.querySelectorAll('a')].some(e => e.textContent === 'Usuarios'), false)
    await act(async () => tecla(catalogo, 'Escape'))
    assert.equal(catalogo.getAttribute('aria-expanded'), 'false')
    assert.equal(menu.getAttribute('aria-expanded'), 'true')
    await act(async () => tecla(catalogo, 'Escape'))
    assert.equal(menu.getAttribute('aria-expanded'), 'false')
}))

test('cambiar ruta y volver atrás no reabre un menú anterior', async () => conPortal(async navegar => {
    await act(async () => boton('Menú').click())
    await act(async () => navegar('/portal/mi-perfil'))
    assert.equal(boton('Menú').getAttribute('aria-expanded'), 'false')
    await act(async () => navegar(-1))
    assert.equal(boton('Menú').getAttribute('aria-expanded'), 'false')
}))
