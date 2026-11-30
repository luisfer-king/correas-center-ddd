import assert from 'node:assert/strict'
import { registerHooks } from 'node:module'
import { test } from 'node:test'
import React, { act } from 'react'
import { JSDOM } from 'jsdom'

// Dobles aislados de sesión, API y selector: prueban preservación de borradores, no HTTP ni Storage.
const dobles = {
    usuario: 'sintetico-v10-a',
    falla: false,
    notificaciones: 0,
    llamadas: [] as unknown[][],
    datos: { id: 'sintetico-v10-a', nombreCompleto: 'Persona Sintética', email: 'avatar@example.invalid', telefono: '000', avatarUrl: 'anterior', actualizadoEn: 'v1' },
}
const api = {
    miPerfil: async () => ({ ...dobles.datos, id: dobles.usuario }),
    guardarAvatar: async (...argumentos: unknown[]) => {
        dobles.llamadas.push(argumentos)
        if (dobles.falla) throw new Error('Fallo sintético')
        return { ...dobles.datos, avatarUrl: 'nueva', actualizadoEn: 'v2' }
    },
}
Object.assign(globalThis, { React, doblesAvatarPerfil: dobles, apiAvatarPerfil: api })
registerHooks({
    resolve(specifier, contexto, siguiente) {
        if (/\/(sesion-portal|cliente-iam|actualizacion-perfil|campo-avatar)$/.test(specifier)) {
            return { url: new URL(specifier + '.tsx', contexto.parentURL).href, shortCircuit: true }
        }
        return siguiente(specifier, contexto)
    },
    load(url, contexto, siguiente) {
    if (/\/sesion-portal\.tsx?$/.test(url)) return { format: 'module', shortCircuit: true, source: 'export const usarSesion=()=>({estado:{tipo:"autenticado",usuarioId:globalThis.doblesAvatarPerfil.usuario},cerrar:async()=>{throw new Error("No cerrar sesión por avatar")}})' }
    if (/\/cliente-iam\.tsx?$/.test(url)) return { format: 'module', shortCircuit: true, source: 'export const iamApi=globalThis.apiAvatarPerfil' }
    if (/\/actualizacion-perfil\.tsx?$/.test(url)) return { format: 'module', shortCircuit: true, source: 'export const notificarPerfilActualizado=()=>{globalThis.doblesAvatarPerfil.notificaciones++}' }
    if (/\/campo-avatar\.tsx?$/.test(url)) return { format: 'module', shortCircuit: true, source: 'export const CampoAvatar=p=>globalThis.React.createElement("button",{type:"button",onClick:()=>p.cambiar({base64:"sintetica",previa:"previa"}),"data-avatar":p.avatarUrl,"data-borrador":p.borrador?.base64??""},"Seleccionar sintética")' }
    return siguiente(url, contexto)
} })
const { VistaMiPerfil } = await import('../src/frontend/features/iam/presentation/vista-mi-perfil')

test('foto propia conserva borradores al fallar y al guardar; identidad nueva no hereda datos', async () => {
    const dom = new JSDOM('<div id="root"></div>', { url: 'https://correas.test/portal/mi-perfil' })
    Object.assign(globalThis, { window: dom.window, document: dom.window.document, HTMLElement: dom.window.HTMLElement, IS_REACT_ACT_ENVIRONMENT: true })
    const { createRoot } = await import('react-dom/client')
    const root = createRoot(document.getElementById('root')!)
    const click = async (elemento: Element) => act(async () => { elemento.dispatchEvent(new window.MouseEvent('click', { bubbles: true })) })
    const foto = () => document.querySelector('[data-avatar]')!
    const guardarFoto = () => Array.from(document.querySelectorAll('button')).find(b => b.textContent === 'Guardar foto')!
    try {
        await act(async () => root.render(<VistaMiPerfil />))
        const nombre = document.querySelector('input[autocomplete="name"]') as HTMLInputElement
        const clave = document.querySelector('input[autocomplete="new-password"]') as HTMLInputElement
        const cambiar = async (campo: HTMLInputElement, valor: string) => act(async () => {
            Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype, 'value')!.set!.call(campo, valor)
            campo.dispatchEvent(new window.Event('input', { bubbles: true }))
        })
        await cambiar(nombre, 'Borrador personal')
        await cambiar(clave, 'Borrador sintético de clave')
        await click(foto())
        dobles.falla = true
        await click(guardarFoto())
        assert.match(document.getElementById('error-foto-perfil')!.textContent!, /Conservamos/)
        assert.equal(foto().getAttribute('data-avatar'), 'anterior')
        assert.equal(foto().getAttribute('data-borrador'), 'sintetica')
        assert.equal(nombre.value, 'Borrador personal')
        assert.equal(clave.value, 'Borrador sintético de clave')
        dobles.falla = false
        await click(guardarFoto())
        assert.deepEqual(dobles.llamadas, [[null, 'sintetica', 'v1'], [null, 'sintetica', 'v1']])
        assert.equal(foto().getAttribute('data-avatar'), 'nueva')
        assert.equal(foto().getAttribute('data-borrador'), '')
        assert.equal(nombre.value, 'Borrador personal')
        assert.equal(clave.value, 'Borrador sintético de clave')
        assert.equal(dobles.notificaciones, 1)
        assert.equal(document.getElementById('error-foto-perfil'), null)
        dobles.usuario = 'sintetico-v10-b'
        await act(async () => root.render(<VistaMiPerfil />))
        assert.equal((document.querySelector('input[autocomplete="name"]') as HTMLInputElement).value, 'Persona Sintética')
        assert.equal((document.querySelector('input[autocomplete="new-password"]') as HTMLInputElement).value, '')
    } finally { await act(async () => root.unmount()); dom.window.close() }
})
