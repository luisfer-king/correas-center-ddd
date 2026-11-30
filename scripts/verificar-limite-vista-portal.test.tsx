import assert from 'node:assert/strict'
import { test } from 'node:test'
import React, { act, lazy, Suspense } from 'react'
import { JSDOM } from 'jsdom'
import { createRoot } from 'react-dom/client'
import { LimiteVistaPortal } from '../src/frontend/features/iam/presentation/limite-vista-portal'

test('un módulo rechazado conserva navegación y permite abrir otra sección', async () => {
    const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost/portal' })
    const anteriores = { window: globalThis.window, document: globalThis.document }
    Object.assign(globalThis, { window: dom.window, document: dom.window.document, React, IS_REACT_ACT_ENVIRONMENT: true })
    const root = createRoot(dom.window.document.getElementById('root')!)
    const Fallida = lazy(() => Promise.reject(new Error('Módulo sintético no disponible')))
    const errores = console.error
    // React informa también a consola del rechazo sintético esperado; no registra datos reales.
    console.error = () => {}
    const vista = (ruta: string, contenido: React.ReactNode) => <>
        <nav><a href="/portal">Inicio</a></nav>
        <LimiteVistaPortal key={ruta}><Suspense fallback={<p role="status">Cargando administración…</p>}>{contenido}</Suspense></LimiteVistaPortal>
    </>
    try {
        await act(async () => { root.render(vista('/portal/fallida', <Fallida />)) })
        assert.match(dom.window.document.querySelector('[role="alert"]')?.textContent ?? '', /No se pudo cargar esta vista/)
        assert.equal(dom.window.document.querySelector('nav a')?.textContent, 'Inicio')
        assert.equal(dom.window.document.querySelector('button')?.textContent?.trim(), 'Recargar página')
        await act(async () => { root.render(vista('/portal/otra', <h1>Otra sección</h1>)) })
        assert.equal(dom.window.document.querySelector('[role="alert"]'), null)
        assert.equal(dom.window.document.querySelector('h1')?.textContent, 'Otra sección')
        assert.equal(dom.window.document.querySelector('nav a')?.textContent, 'Inicio')
    } finally {
        await act(async () => { root.unmount() })
        console.error = errores
        Object.assign(globalThis, anteriores)
        dom.window.close()
    }
})
