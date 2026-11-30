import assert from 'node:assert/strict'
import { test } from 'node:test'
import Fastify from 'fastify'
import cookie from '@fastify/cookie'
import { registrarInicioPortal } from '../src/backend/composition/inicio-portal.js'
import { exigirSesion } from '../src/backend/contexts/identity-access-management/presentation/seguridad-http.js'
import type { CasosIam } from '../src/backend/contexts/identity-access-management/infrastructure/componer-iam.js'
import type { CasosCrm } from '../src/backend/contexts/commercial/infrastructure/componer-crm.js'
import type { CasosCatalogo } from '../src/backend/contexts/catalog-management/infrastructure/componer-catalogo.js'
import type { CasosCms } from '../src/backend/contexts/content-management-system/infrastructure/componer-cms.js'

test('inicio agrupado valida sesión una vez, conserva auditorías y aísla fallos sin filtrar datos', async () => {
    const app = Fastify({ ajv: { customOptions: { removeAdditional: false } } }), id = '00000000-0000-4000-8000-000000000001'
    const config = { cookie: 'prueba', origen: 'http://localhost:4175', secure: false }
    let comprobaciones = 0, revocada = false, falloCrm = false
    const actores: string[] = [], auditorias: string[] = []
    const audit = (contexto: string) => ({ ejecutar: async (actor: unknown, recurso: string) => {
        actores.push(typeof actor === 'string' ? actor : (actor as { actorId: string }).actorId)
        auditorias.push(contexto + ':' + recurso)
    } })
    const casos = {
        comprobar: { ejecutar: async () => { comprobaciones++; if (revocada) throw Error('Sesión inválida'); return { usuarioId: id } } },
        miPerfil: { obtener: async (actor: string) => { actores.push(actor); return { nombreCompleto: 'Cuenta sintética', email: 'privado@example.invalid', encryptedPassword: 'valor-no-publicable' } } },
        capacidadesRoles: { ejecutar: async (actor: string) => { actores.push(actor); return { leerRoles: false } } },
        registrarLectura: audit('iam'),
    } as unknown as CasosIam
    const crm = { capacidades: { ejecutar: async (actor: string) => { actores.push(actor); if (falloCrm) throw Error('detalle privado del fallo'); return { recursos: {} } } }, registrarLectura: audit('crm') } as unknown as CasosCrm
    const catalogo = { capacidades: { ejecutar: async () => ({ recursos: {} }) }, registrarLectura: audit('catalogo') } as unknown as CasosCatalogo
    const cms = { capacidades: { ejecutar: async () => ({ recursos: {} }) }, registrarLectura: audit('cms') } as unknown as CasosCms
    await app.register(cookie)
    app.addHook('onRequest', async (req, reply) => { await exigirSesion(casos, config)(req, reply) })
    registrarInicioPortal(app, { iam: casos, crm, catalogo, cms }, config)
    const headers = { cookie: 'prueba=token-sintetico' }
    try {
        assert.equal((await app.inject('/api/portal/inicio')).statusCode, 401)
        assert.equal(comprobaciones, 0)
        const r = await app.inject({ url: '/api/portal/inicio', headers })
        assert.equal(r.statusCode, 200)
        assert.equal(comprobaciones, 1)
        assert.equal(r.headers['cache-control'], 'no-store')
        assert.deepEqual(r.json().perfil, { nombreCompleto: 'Cuenta sintética' })
        assert.deepEqual(r.json().fallos, [])
        assert.deepEqual(auditorias.sort(), ['catalogo:portal', 'cms:portal', 'crm:portal', 'iam:mi-perfil', 'iam:portal'])
        assert.ok(actores.every(actor => actor === id))
        assert.ok(!r.body.includes('privado@example.invalid') && !r.body.includes('valor-no-publicable'))
        falloCrm = true
        const parcial = await app.inject({ url: '/api/portal/inicio', headers })
        assert.equal(parcial.statusCode, 200)
        assert.equal(parcial.json().crm, null)
        assert.deepEqual(parcial.json().fallos, ['crm'])
        assert.ok(parcial.json().iam && parcial.json().perfil)
        assert.ok(!parcial.body.includes('detalle privado'))
        assert.equal((await app.inject({ url: '/api/portal/inicio?actorId=otro', headers })).statusCode, 400)
        revocada = true
        assert.equal((await app.inject({ url: '/api/portal/inicio', headers })).statusCode, 401)
    } finally { await app.close() }
})
