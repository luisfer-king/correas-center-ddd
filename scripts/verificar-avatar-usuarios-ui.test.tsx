import assert from 'node:assert/strict'
import { test } from 'node:test'
import React, { act } from 'react'
import { createRoot } from 'react-dom/client'
import { JSDOM } from 'jsdom'
import { ModalFormularioUsuario } from '../src/frontend/features/iam/presentation/modal-formulario-usuario'
import { iamApi } from '../src/frontend/features/iam/api/cliente-iam'
import { ErrorApi } from '../src/frontend/shared/api/cliente-http'
import { EVENTO_PERFIL_ACTUALIZADO } from '../src/frontend/features/iam/presentation/actualizacion-perfil'
import type { UsuarioIam } from '../src/frontend/features/iam/api/tipos-iam'

test('la lectura local bloquea envíos y una selección pendiente no se descarta al guardar datos', async () => {
    const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost/portal/usuarios' })
    const anteriores = { window: globalThis.window, document: globalThis.document, HTMLElement: globalThis.HTMLElement, FileReader: globalThis.FileReader }
    let completar: () => void = () => {}
    class Lector {
        result: string | null = null
        onload?: () => void
        readAsDataURL() { completar = () => { this.result = 'data:image/png;base64,AA=='; this.onload?.() } }
    }
    Object.assign(globalThis, { window: dom.window, document: dom.window.document, HTMLElement: dom.window.HTMLElement, FileReader: Lector, React, IS_REACT_ACT_ENVIRONMENT: true })
    dom.window.HTMLDialogElement.prototype.showModal = function () { this.open = true }
    dom.window.HTMLDialogElement.prototype.close = function () { this.open = false }
    const usuario: UsuarioIam = { id: '11111111-1111-4111-8111-111111111111', nombreCompleto: 'Prueba Sintética', email: 'prueba@example.invalid', telefono: null, avatarUrl: null,
        estado: 'activo', actualizadoEn: '2026-10-24T00:00:00.000Z', creadoEn: null, eliminadoEn: null, emailVerifiedAt: null, roles: [] }
    const original = iamApi.guardarAvatar
    let cambiosFoto = 0, cierres = 0
    iamApi.guardarAvatar = async () => { cambiosFoto++; return { ...usuario, avatarUrl: 'nueva' } }
    const raiz = createRoot(document.getElementById('root')!)
    try {
        await act(async () => raiz.render(<ModalFormularioUsuario usuario={usuario} puedeCambiarClave={false} cerrar={() => {}} guardado={() => { cierres++ }} />))
        const archivo = document.querySelector<HTMLInputElement>('input[type=file]')!
        Object.defineProperty(archivo, 'files', { value: [new dom.window.File(['png'], 'foto.png', { type: 'image/png' })] })
        await act(async () => archivo.dispatchEvent(new dom.window.Event('change', { bubbles: true })))
        const submit = document.querySelector<HTMLButtonElement>('button[type=submit]')!
        const foto = [...document.querySelectorAll('button')].find(e => e.textContent === 'Guardar foto')!
        assert.equal(submit.disabled, true); assert.equal(foto.disabled, true)
        await act(async () => completar())
        assert.equal(submit.disabled, true); assert.equal(foto.disabled, false)
        await act(async () => document.querySelector('form')!.dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true })))
        assert.equal(cierres, 0)
        await act(async () => foto.click())
        assert.equal(cambiosFoto, 1); assert.equal(submit.disabled, false)
    } finally {
        await act(async () => raiz.unmount()); iamApi.guardarAvatar = original
        Object.assign(globalThis, anteriores); dom.window.close()
    }
})

// Integración React con API sustituida: no prueba persistencia HTTP ni Storage real.
test('Usuarios: 503 de creación conserva borrador y bloquea reenvío ambiguo', async () => {
    const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost/portal/usuarios' })
    const anteriores = { window: globalThis.window, document: globalThis.document, HTMLElement: globalThis.HTMLElement }
    Object.assign(globalThis, { window: dom.window, document: dom.window.document, HTMLElement: dom.window.HTMLElement, React, IS_REACT_ACT_ENVIRONMENT: true })
    dom.window.HTMLDialogElement.prototype.showModal = function () { this.open = true }
    dom.window.HTMLDialogElement.prototype.close = function () { this.open = false }
    const original = iamApi.crearUsuario
    let intentos = 0
    let guardados = 0
    iamApi.crearUsuario = async () => { intentos++; throw new ErrorApi(503, 'Proveedor no disponible') }
    const raiz = createRoot(document.getElementById('root')!)
    try {
        await act(async () => raiz.render(<ModalFormularioUsuario puedeCambiarClave cerrar={() => {}} guardado={() => { guardados++ }} />))
        const formulario = document.querySelector('form')!
        await act(async () => formulario.dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true })))
        assert.equal(intentos, 1)
        assert.match(document.querySelector('[role="alert"]')!.textContent!, /cuenta puede haberse creado/)
        assert.equal(document.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled, true)
        await act(async () => formulario.dispatchEvent(new dom.window.Event('submit', { bubbles: true, cancelable: true })))
        assert.equal(intentos, 1)
        assert.equal(guardados, 0)
        assert.equal(document.querySelectorAll('input').length >= 4, true)
    } finally {
        await act(async () => raiz.unmount())
        iamApi.crearUsuario = original
        Object.assign(globalThis, anteriores)
        dom.window.close()
    }
})

test('Usuarios: evento de avatar no reemplaza borradores personales de edición', async () => {
    const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost/portal/usuarios' })
    const anteriores = { window: globalThis.window, document: globalThis.document, HTMLElement: globalThis.HTMLElement }
    Object.assign(globalThis, { window: dom.window, document: dom.window.document, HTMLElement: dom.window.HTMLElement, React, IS_REACT_ACT_ENVIRONMENT: true })
    dom.window.HTMLDialogElement.prototype.showModal = function () { this.open = true }
    dom.window.HTMLDialogElement.prototype.close = function () { this.open = false }
    const usuario: UsuarioIam = { id: '00000000-0000-4000-8000-000000000010', nombreCompleto: 'Sintético Inicial', email: 'sintetico@example.invalid', telefono: '000', avatarUrl: null, actualizadoEn: '2026-10-24T00:00:00.000Z', creadoEn: null, eliminadoEn: null, emailVerifiedAt: null, estado: 'activo', roles: [] }
    const raiz = createRoot(document.getElementById('root')!)
    try {
        await act(async () => raiz.render(<ModalFormularioUsuario usuario={usuario} puedeCambiarClave cerrar={() => {}} guardado={() => {}} />))
        const entradas = [...document.querySelectorAll<HTMLInputElement>('input')].filter((input) => input.type !== 'file')
        await act(async () => window.dispatchEvent(new dom.window.CustomEvent(EVENTO_PERFIL_ACTUALIZADO, {
            detail: { ...usuario, nombreCompleto: 'Nombre actualizado en servidor', telefono: '999', actualizadoEn: '2026-10-24T00:00:01.000Z' },
        })))
        assert.equal(entradas[0].value, 'Sintético Inicial')
        assert.equal(entradas[1].value, 'sintetico@example.invalid')
        assert.equal(entradas[2].value, '000')
        assert.equal(document.querySelector<HTMLButtonElement>('button[type="submit"]')!.disabled, false)
    } finally {
        await act(async () => raiz.unmount())
        Object.assign(globalThis, anteriores)
        dom.window.close()
    }
})
