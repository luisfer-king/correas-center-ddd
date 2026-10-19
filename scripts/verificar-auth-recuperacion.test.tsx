import assert from 'node:assert/strict'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import React, { createElement, act } from 'react'
import { ProveedorSesion } from '../src/frontend/features/iam/presentation/sesion-portal'
import { TemaPortal } from '../src/frontend/features/iam/presentation/tema-portal'
import { iamApi } from '../src/frontend/features/iam/api/cliente-iam'
import { ErrorApi } from '../src/frontend/shared/api/cliente-http'

for (const falloComprobacion of [false, true]) {
    test(`recuperación autenticada vuelve al acceso sin redirigir, comprobación ${falloComprobacion ? 'fallida' : 'anónima'}`, async () => {
        const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost/portal/acceso' })
        const anteriores = { window: globalThis.window, document: globalThis.document, Event: globalThis.Event }
        Object.assign(globalThis, { window: dom.window, document: dom.window.document, Event: dom.window.Event, React, IS_REACT_ACT_ENVIRONMENT: true })
        const { createRoot } = await import('react-dom/client')
        const { MemoryRouter, Route, Routes, useLocation, useNavigate } = await import('react-router-dom')
        const { AccesoPortal } = await import('../src/frontend/features/iam/presentation/acceso-portal')
        function Ubicacion() {
            const ubicacion = useLocation()
            const navegar = useNavigate()
            return createElement(React.Fragment, null,
                createElement('output', { id: 'ubicacion' }, ubicacion.pathname + ubicacion.search),
                createElement('button', { id: 'atras', onClick: () => navegar(-1) }, 'Atrás'),
                createElement('button', { id: 'adelante', onClick: () => navegar(1) }, 'Adelante'))
        }
        const originales = { ...iamApi }
        let completado = false
        let comprobaciones = 0
        iamApi.autenticacion = async () => ({ recuperacion: true })
        iamApi.comprobarSesion = async () => {
            comprobaciones++
            if (completado) {
                if (falloComprobacion) throw new Error('Sin conexión')
                throw new ErrorApi(401, 'Sesión terminada')
            }
            return { usuarioId: 'usuario' }
        }
        iamApi.completarRecuperacion = async (code, password) => {
            assert.equal(code, 'codigo-prueba')
            assert.equal(password, 'NuevaClaveSegura123!')
            completado = true
            return { ok: true }
        }
        const root = createRoot(dom.window.document.getElementById('root')!)
        try {
            await act(async () => root.render(createElement(MemoryRouter, { initialEntries: ['/portal/acceso?recuperacion=1&code=codigo-prueba'] },
                createElement(ProveedorSesion, null, createElement(TemaPortal, null,
                    createElement(Ubicacion), createElement(Routes, null,
                        createElement(Route, { path: '/portal/acceso', element: createElement(AccesoPortal) }),
                        createElement(Route, { path: '/portal', element: createElement('p', null, 'PORTAL NO ESPERADO') })))))))
            assert.match(dom.window.document.querySelector('h2')!.textContent!, /Nueva contraseña/)
            assert.equal(dom.window.document.querySelector('form')!.noValidate, true)
            await act(async () => { dom.window.document.querySelector('form')!.dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true })) })
            assert.equal(completado, false)
            assert.equal(dom.window.document.activeElement?.id, 'clave')
            assert.equal(dom.window.document.querySelector('#clave')!.getAttribute('aria-invalid'), 'true')
            assert.match(dom.window.document.querySelector('#clave-error')!.textContent!, /12 y 256/)
            for (const id of ['clave', 'confirmacion']) {
                const mostrar = dom.window.document.querySelector<HTMLButtonElement>(`button[aria-controls="${id}"]`)!
                assert.match(mostrar.getAttribute('aria-label')!, /Mostrar/)
                await act(async () => mostrar.click())
                assert.equal(dom.window.document.querySelector<HTMLInputElement>(`#${id}`)!.type, 'text')
                assert.match(mostrar.getAttribute('aria-label')!, /Ocultar/)
            }
            const campos = dom.window.document.querySelectorAll('input')
            for (const campo of campos) {
                assert.equal(campo.minLength, 12)
                assert.equal(campo.maxLength, 256)
                assert.equal(campo.autocomplete, 'new-password')
                await act(async () => {
                    Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, 'value')!.set!.call(campo, 'NuevaClaveSegura123!')
                    campo.dispatchEvent(new dom.window.Event('input', { bubbles: true }))
                })
            }
            await act(async () => {
                dom.window.document.querySelector('form')!.dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true }))
            })
            assert.equal(completado, true)
            assert.ok(comprobaciones >= 2)
            assert.equal(dom.window.document.querySelector('#ubicacion')!.textContent, '/portal/acceso')
            assert.match(dom.window.document.querySelector('h2')!.textContent!, /Iniciar sesión/)
            assert.match(dom.window.document.body.textContent!, /Contraseña actualizada/)
            assert.doesNotMatch(dom.window.document.body.textContent!, /PORTAL NO ESPERADO/)
            const recuperar = [...dom.window.document.querySelectorAll('button')].find((boton) => boton.textContent === 'Olvidé mi contraseña')!
            await act(async () => recuperar.click())
            assert.equal(dom.window.document.querySelector('#ubicacion')!.textContent, '/portal/acceso?recuperacion=solicitar')
            assert.match(dom.window.document.querySelector('h2')!.textContent!, /Recuperar acceso/)
            await act(async () => dom.window.document.querySelector<HTMLButtonElement>('#atras')!.click())
            assert.match(dom.window.document.querySelector('h2')!.textContent!, /Iniciar sesión/)
            await act(async () => dom.window.document.querySelector<HTMLButtonElement>('#adelante')!.click())
            assert.match(dom.window.document.querySelector('h2')!.textContent!, /Recuperar acceso/)
            await act(async () => dom.window.document.querySelector<HTMLButtonElement>('#atras')!.click())
            if (falloComprobacion) assert.match(dom.window.document.body.textContent!, /No se pudo comprobar la sesión/)
        } finally {
            await act(async () => root.unmount())
            Object.assign(iamApi, originales)
            Object.assign(globalThis, anteriores)
            dom.window.close()
        }
    })
}

for (const caso of [
    { nombre: 'falta comprobante', estado: 401, detalle: 'Falta el comprobante del navegador', esperado: /Falta el comprobante del navegador/, bloqueado: true },
    { nombre: 'enlace inválido', estado: 401, detalle: 'Recuperación inválida', esperado: /ya fue utilizado, venció o no corresponde/, bloqueado: true },
    { nombre: 'límite de intentos', estado: 429, detalle: 'Demasiados intentos', esperado: /cuenta regresiva/, bloqueado: true },
    { nombre: 'error callback query', retorno: '?recuperacion=1&error_code=otp_expired&code=codigo-prueba', esperado: /ya fue utilizado, venció o no es válido/, bloqueado: true },
    { nombre: 'error callback hash', retorno: '#error=access_denied&error_code=otp_expired', esperado: /ya fue utilizado, venció o no es válido/, bloqueado: true },
]) {
    test(`recuperación muestra ${caso.nombre} y controla reintentos`, async () => {
        const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost/portal/acceso' })
        const anteriores = { window: globalThis.window, document: globalThis.document, Event: globalThis.Event }
        Object.assign(globalThis, { window: dom.window, document: dom.window.document, Event: dom.window.Event, React, IS_REACT_ACT_ENVIRONMENT: true })
        const { createRoot } = await import('react-dom/client')
        const { MemoryRouter, useNavigate } = await import('react-router-dom')
        function CambiarCodigo() {
            const navegar = useNavigate()
            return createElement(React.Fragment, null,
                createElement('button', { id: 'codigo-nuevo', onClick: () => navegar('?recuperacion=1&code=codigo-nuevo') }, 'Otro código'),
                createElement('button', { id: 'codigo-anterior', onClick: () => navegar(-1) }, 'Código anterior'))
        }
        const { AccesoPortal } = await import('../src/frontend/features/iam/presentation/acceso-portal')
        const originales = { ...iamApi }
        const relojOriginal = Date.now
        iamApi.autenticacion = async () => ({ recuperacion: true })
        iamApi.comprobarSesion = async () => { throw new ErrorApi(401, 'Sin sesión') }
        let intentos = 0
        iamApi.completarRecuperacion = async () => {
            intentos++
            throw new ErrorApi(caso.estado!, caso.detalle!, caso.estado === 429 ? 75 : undefined)
        }
        const root = createRoot(dom.window.document.getElementById('root')!)
        try {
            await act(async () => root.render(createElement(MemoryRouter, { initialEntries: ['/portal/acceso' + (caso.retorno ?? '?recuperacion=1&code=codigo-prueba')] },
                createElement(ProveedorSesion, null, createElement(TemaPortal, null, createElement(CambiarCodigo), createElement(AccesoPortal))))))
            for (const campo of dom.window.document.querySelectorAll('input')) {
                await act(async () => {
                    Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, 'value')!.set!.call(campo, 'NuevaClaveSegura123!')
                    campo.dispatchEvent(new dom.window.Event('input', { bubbles: true }))
                })
            }
            const enviar = async () => { await act(async () => { dom.window.document.querySelector('form')!.dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true })) }) }
            await enviar()
            assert.match(dom.window.document.body.textContent!, caso.esperado)
            assert.equal(dom.window.document.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled, caso.bloqueado)
            assert.equal(intentos, caso.retorno ? 0 : 1)
            if (caso.estado === 429) {
                assert.match(dom.window.document.body.textContent!, /75 segundos/)
                const instante = relojOriginal()
                Date.now = () => instante + 76000
                await act(async () => { await new Promise((resolver) => setTimeout(resolver, 300)) })
                assert.equal(dom.window.document.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled, false)
                assert.doesNotMatch(dom.window.document.body.textContent!, /Podrás volver a intentar en/)
                // El reloj simulado no cambia el límite del servidor: la API vuelve a responder 429.
                await enviar()
                assert.equal(intentos, 2)
                assert.equal(dom.window.document.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled, true)
            }
            if (caso.bloqueado) {
                await enviar()
                assert.equal(intentos, caso.retorno ? 0 : caso.estado === 429 ? 2 : 1)
            }
            if (caso.estado === 401) {
                await act(async () => dom.window.document.querySelector<HTMLButtonElement>('#codigo-nuevo')!.click())
                assert.equal(dom.window.document.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled, false)
                assert.equal(dom.window.document.querySelector<HTMLInputElement>('#clave')!.value, '')
                await act(async () => dom.window.document.querySelector<HTMLButtonElement>('#codigo-anterior')!.click())
                assert.equal(dom.window.document.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled, true)
                await enviar()
                assert.equal(intentos, 1)
            }
        } finally {
            Date.now = relojOriginal
            await act(async () => root.unmount())
            Object.assign(iamApi, originales)
            Object.assign(globalThis, anteriores)
            dom.window.close()
        }
    })
}
