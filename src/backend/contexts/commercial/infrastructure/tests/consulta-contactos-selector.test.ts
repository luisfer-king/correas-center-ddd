import assert from 'node:assert/strict'
import { test } from 'node:test'
import { ConsultarListadoCrm } from '../../application/use-cases/consultar-listado.js'
import type { AutorizacionCrm } from '../../application/acceso-crm.js'
import type { ConsultaListadoCrm } from '../../application/ports/consulta-listados.js'
const consulta: ConsultaListadoCrm = { pagina: 2, busqueda: '', estado: 'todos', orden: 'nombre', direccion: 'asc', empresaId: '21', excluirEliminados: true }
const auth: AutorizacionCrm = { ejecutar: async () => {}, tienePermiso: async () => true, tieneRolActivo: async () => true }
test('scope contactos valida empresa, recurso y permiso antes del repositorio', async () => {
    let llamadas = 0
    const repo = { consultar: async (c: ConsultaListadoCrm) => { llamadas++; assert.equal(c.empresaId, '21'); return { filas: [], total: 0, pagina: 1, tamanoPagina: 100 } } }
    const caso = new ConsultarListadoCrm(repo, auth, 'contactos')
    await caso.ejecutar('actor', consulta)
    for (const empresaId of ['0', '-1', 'abc', '9223372036854775808']) await assert.rejects(caso.ejecutar('actor', { ...consulta, empresaId }))
    await assert.rejects(caso.ejecutar('actor', { ...consulta, estado: 'eliminado' }))
    await assert.rejects(new ConsultarListadoCrm(repo, auth, 'empresas').ejecutar('actor', consulta))
    const denegado = { ...auth, ejecutar: async () => { throw new Error('Acceso denegado') } }
    await assert.rejects(new ConsultarListadoCrm(repo, denegado, 'contactos').ejecutar('actor', consulta))
    assert.equal(llamadas, 1)
})
import Fastify from 'fastify'
import { rutaConsultaCrm } from '../../presentation/consulta-listados-http.js'
import { registrarErroresCrm } from '../../presentation/errores-http-crm.js'
import type { exigirSesion } from '../../../identity-access-management/presentation/seguridad-http.js'
test('ruta contactos responde HTTP 400 para bigint desbordado y filtros contradictorios', async () => {
    const app = Fastify()
    registrarErroresCrm(app)
    let consultas = 0
    const repo = { consultar: async () => { consultas++; return { filas: [], total: 0, pagina: 1, tamanoPagina: 100 } } }
    const sesion = (async () => 'actor') as unknown as ReturnType<typeof exigirSesion>
    rutaConsultaCrm(app, '/contactos', 'contactos', sesion, new ConsultarListadoCrm(repo, auth, 'contactos'), fila => fila, async () => {})
    try {
        for (const query of ['empresaId=9223372036854775808', 'estado=eliminado&excluirEliminados=true']) {
            const respuesta = await app.inject({ url: `/contactos/consulta?${query}` })
            assert.equal(respuesta.statusCode, 400)
            assert.equal(respuesta.json().error, 'Solicitud inválida')
        }
        assert.equal(consultas, 0)
    } finally { await app.close() }
})
