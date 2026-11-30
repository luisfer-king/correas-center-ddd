import assert from 'node:assert/strict'
import { test } from 'node:test'
import React, { act } from 'react'
import { createRoot } from 'react-dom/client'
import { MemoryRouter } from 'react-router-dom'
import { JSDOM } from 'jsdom'
import { ListadoUsuarios } from '../src/frontend/features/iam/presentation/listado-usuarios'

for (const escenario of ['sin-capacidad', 'restaurado', 'sincronizacion-fallida'] as const) test(`restauración de usuario: ${escenario}`, async () => {
    const permitido = escenario !== 'sin-capacidad'
    const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost/portal/usuarios' })
    const anteriores = { window: globalThis.window, document: globalThis.document, fetch: globalThis.fetch, HTMLElement: globalThis.HTMLElement }
    Object.assign(globalThis, { window: dom.window, document: dom.window.document, HTMLElement: dom.window.HTMLElement, React, IS_REACT_ACT_ENVIRONMENT: true })
    // jsdom no implementa la apertura modal nativa; esta prueba verifica la integración y los eventos.
    dom.window.HTMLDialogElement.prototype.showModal = function () { this.open = true }
    dom.window.HTMLDialogElement.prototype.close = function () { this.open = false }
    let restaurado = false
    let cargas = 0
    const cambios: { ruta: string; metodo: string }[] = []
    const usuario = (estado: string) => ({ id: estado, nombreCompleto: `Usuario ${estado}`, email: null,
        telefono: null, avatarUrl: null, emailVerifiedAt: null, estado, creadoEn: null, actualizadoEn: null, eliminadoEn: null, roles: [] })
    globalThis.fetch = async (entrada, opciones) => {
        const ruta = String(entrada)
        let datos: unknown
        if (ruta.endsWith('/capacidades-roles')) datos = { restaurarUsuario: permitido, verUsuariosEliminados: true }
        else if (ruta.endsWith('/usuarios/eliminado/restaurar')) {
            cambios.push({ ruta, metodo: opciones?.method ?? 'GET' })
            restaurado = true
            if (escenario === 'sincronizacion-fallida') return new Response(JSON.stringify({ error: 'Sincronización pendiente' }), {
                status: 503, headers: { 'content-type': 'application/json' },
            })
            datos = { ok: true }
        } else if (ruta.endsWith('/usuarios')) {
            cargas++
            datos = [usuario('activo'), usuario('inactivo'), { ...usuario('eliminado'), estado: restaurado ? 'activo' : 'eliminado' }]
        } else throw new Error(`Petición inesperada: ${ruta}`)
        return new Response(JSON.stringify(datos), { headers: { 'content-type': 'application/json' } })
    }
    const root = createRoot(document.getElementById('root')!)
    const botones = (texto: string) => [...document.querySelectorAll<HTMLButtonElement>('button')].filter((b) => b.textContent === texto)
    try {
        await act(async () => root.render(<MemoryRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}><ListadoUsuarios /></MemoryRouter>))
        assert.equal(botones('Restaurar').length, permitido ? 1 : 0)
        if (!permitido) { assert.equal(cambios.length, 0); return }
        assert.match(botones('Restaurar')[0].closest('tr')!.textContent!, /Usuario eliminado/)
        await act(async () => botones('Restaurar')[0].click())
        assert.equal(cambios.length, 0)
        assert.match(document.querySelector('dialog')!.textContent!, /misma cuenta con su perfil/)
        assert.match(document.querySelector('dialog')!.textContent!, /roles inactivos no se reactivarán/)
        assert.match(document.querySelector('dialog')!.textContent!, /sesiones anteriores no se recuperan/)
        await act(async () => botones('Confirmar')[0].click())
        assert.deepEqual(cambios, [{ ruta: '/api/portal/iam/usuarios/eliminado/restaurar', metodo: 'PATCH' }])
        assert.equal(cargas, 2)
        assert.equal(document.querySelector('dialog'), null)
        assert.equal(botones('Restaurar').length, 0)
        if (escenario === 'sincronizacion-fallida') {
            assert.match(document.querySelector('[role="alert"]')!.textContent!, /El cambio puede haberse guardado localmente/)
            assert.match(document.querySelector('[role="alert"]')!.textContent!, /completa la sincronización antes de permitir el acceso/)
            assert.doesNotMatch(document.body.textContent!, /Usuario restaurado/)
            const fila = [...document.querySelectorAll('tbody tr')].find((tr) => tr.querySelector('th')?.textContent?.endsWith('Usuario eliminado'))!
            assert.equal(fila.querySelectorAll('td')[1].textContent, 'activo')
        } else assert.match(document.body.textContent!, /Usuario restaurado/)
    } finally {
        await act(async () => root.unmount())
        Object.assign(globalThis, anteriores)
        dom.window.close()
    }
})
