import assert from 'node:assert/strict'
import { test } from 'node:test'
import React, { act } from 'react'
import { JSDOM } from 'jsdom'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import { ProveedorSesion, usarSesion } from '../src/frontend/features/iam/presentation/sesion-portal'
import { TemaPortal } from '../src/frontend/features/iam/presentation/tema-portal'
import { MarcoPortal } from '../src/frontend/features/iam/presentation/marco-portal'
import { PortalBase } from '../src/frontend/features/iam/presentation/portal-base'
import { iamApi } from '../src/frontend/features/iam/api/cliente-iam'
import { crmApi } from '../src/frontend/features/commercial/api/cliente-crm'
import { catalogoApi } from '../src/frontend/features/catalog/api/cliente-catalogo'

test('inicio usa nombre y permisos compartidos, cierra fallos y descarta otra identidad', async () => {
    const dom = new JSDOM('<div id="root"></div>', { url: 'http://localhost/portal' })
    const prev = { window: globalThis.window, document: globalThis.document, fetch: globalThis.fetch }
    Object.assign(globalThis, { window: dom.window, document: dom.window.document, React, IS_REACT_ACT_ENVIRONMENT: true })
    const originales = { iam: { ...iamApi }, crm: { ...crmApi }, catalogo: { ...catalogoApi } }
    let usuario = 'identidad-privada-A'
    let solicitudesIam = 0
    let resolverPerfil: ((valor: Awaited<ReturnType<typeof iamApi.miPerfil>>) => void) | undefined
    iamApi.comprobarSesion = async () => ({ usuarioId: usuario })
    iamApi.iniciarSesion = async () => { usuario = 'identidad-privada-B'; return { ok: true } }
    iamApi.miPerfil = async () => {
        if (usuario.endsWith('B')) return new Promise(resolve => { resolverPerfil = resolve })
        return { id: usuario, nombreCompleto: 'Ana Pérez' } as Awaited<ReturnType<typeof iamApi.miPerfil>>
    }
    iamApi.capacidadesRoles = async () => {
        solicitudesIam++
        if (usuario.endsWith('B')) throw new Error('Sin permisos disponibles')
        return { leerUsuarios: true } as Awaited<ReturnType<typeof iamApi.capacidadesRoles>>
    }
    crmApi.capacidades = async () => ({ recursos: { leads: { leer: true } } }) as Awaited<ReturnType<typeof crmApi.capacidades>>
    catalogoApi.capacidades = async () => { throw new Error('Sin conexión') }
    globalThis.fetch = async () => { throw new Error('CMS no disponible') }
    function Cambiar() { const sesion = usarSesion(); return <button onClick={() => void sesion.iniciar('b', 'clave')}>Cambiar identidad</button> }
    const { createRoot } = await import('react-dom/client')
    const root = createRoot(dom.window.document.getElementById('root')!)
    try {
        await act(async () => root.render(<MemoryRouter><ProveedorSesion><TemaPortal><Cambiar /><Routes><Route element={<MarcoPortal />}><Route path="/" element={<PortalBase />} /></Route></Routes></TemaPortal></ProveedorSesion></MemoryRouter>))
        const main = () => dom.window.document.querySelector('main')!
        assert.equal(main().querySelector('h1')?.textContent, 'Bienvenido, Ana Pérez')
        const destinos = () => Array.from(main().querySelectorAll('a')).map(a => a.getAttribute('href'))
        assert.deepEqual(destinos(), ['/portal/usuarios', '/portal/crm/leads', '/portal/mi-perfil'])
        assert.equal(solicitudesIam, 1, 'Inicio no vuelve a solicitar capacidades cargadas por MarcoPortal')
        assert.match(main().textContent!, /Solo se muestran los accesos confirmados/)
        assert.doesNotMatch(main().textContent!, /identidad-privada/)
        await act(async () => dom.window.document.querySelector<HTMLButtonElement>('button')!.click())
        assert.equal(main().querySelector('h1')?.textContent, 'Bienvenido')
        assert.ok(!destinos().includes('/portal/usuarios'))
        await act(async () => resolverPerfil!({ id: usuario, nombreCompleto: 'Bruno' } as Awaited<ReturnType<typeof iamApi.miPerfil>>))
        assert.equal(main().querySelector('h1')?.textContent, 'Bienvenido, Bruno')
        assert.equal(solicitudesIam, 2)
    } finally {
        await act(async () => root.unmount())
        Object.assign(iamApi, originales.iam); Object.assign(crmApi, originales.crm); Object.assign(catalogoApi, originales.catalogo)
        Object.assign(globalThis, prev)
        dom.window.close()
    }
})
