import assert from 'node:assert/strict'
import { test } from 'node:test'
import { adaptadorEmpresasCrm } from '../../src/frontend/features/commercial/api/selector-empresas'

test('selector empresas consulta una página global activa y resuelve selección por ID', async () => {
    const original = globalThis.fetch
    const solicitudes: { ruta: string; signal: AbortSignal | null | undefined }[] = []
    globalThis.fetch = async (ruta, opciones) => {
        solicitudes.push({ ruta: String(ruta), signal: opciones?.signal })
        return new Response(JSON.stringify(String(ruta).includes('/consulta?')
            ? { filas: [], total: 101, pagina: 2, tamanoPagina: 100 }
            : { id: '701', nombre: 'Empresa seleccionada', estado: 'inactivo' }), {
            headers: { 'Content-Type': 'application/json' },
        })
    }
    try {
        const control = new AbortController()
        const pagina = await adaptadorEmpresasCrm.consultar(2, 'Empresa distante', control.signal)
        assert.equal(pagina.total, 101)
        assert.equal(solicitudes.length, 1)
        const url = new URL(solicitudes[0].ruta, 'http://localhost')
        assert.equal(url.pathname, '/api/portal/crm/empresas/consulta')
        assert.equal(url.searchParams.get('pagina'), '2')
        assert.equal(url.searchParams.get('busqueda'), 'Empresa distante')
        assert.equal(url.searchParams.get('estado'), 'activo')
        assert.equal(url.searchParams.get('orden'), 'nombre')
        assert.equal(url.searchParams.get('direccion'), 'asc')
        assert.equal(solicitudes[0].signal, control.signal)
        const seleccionada = await adaptadorEmpresasCrm.obtener('701', control.signal)
        assert.equal(seleccionada.estado, 'inactivo')
        assert.equal(solicitudes[1].ruta, '/api/portal/crm/empresas/701')
        assert.equal(solicitudes[1].signal, control.signal)
    } finally { globalThis.fetch = original }
})


import { adaptadorContactosLead } from '../../src/frontend/features/commercial/api/selector-contactos'
test('contactos remotos aplican empresa en consulta y rechazan selección ajena o eliminada', async () => {
    const original = globalThis.fetch
    const llamadas: string[] = []
    let contacto = { id: '801', nombre: 'Contacto', email: 'contacto@example.invalid', empresaId: '21', estado: 'archivado', eliminadoEn: null as string | null }
    globalThis.fetch = async ruta => {
        llamadas.push(String(ruta))
        return new Response(JSON.stringify(String(ruta).includes('/consulta?') ? { filas: [contacto], total: 1, pagina: 1, tamanoPagina: 100 } : contacto), { headers: { 'Content-Type': 'application/json' } })
    }
    try {
        const signal = new AbortController().signal
        const adaptador = adaptadorContactosLead('21')
        const pagina = await adaptador.consultar(1, 'lejos', signal)
        assert.equal(pagina.filas[0].contacto.estado, 'archivado')
        const url = new URL(llamadas[0], 'http://localhost')
        assert.equal(url.searchParams.get('empresaId'), '21')
        assert.equal(url.searchParams.get('excluirEliminados'), 'true')
        assert.equal(url.searchParams.get('estado'), 'todos')
        contacto = { ...contacto, empresaId: '22' }
        await assert.rejects(adaptador.obtener('801', signal))
        contacto = { ...contacto, empresaId: '21', eliminadoEn: '2026-01-01' }
        await assert.rejects(adaptador.obtener('801', signal))
        const cantidad = llamadas.length
        await adaptadorContactosLead('').consultar(1, '', signal)
        assert.equal(llamadas.length, cantidad)
    } finally { globalThis.fetch = original }
})
