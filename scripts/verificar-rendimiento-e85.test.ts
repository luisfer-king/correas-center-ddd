import assert from 'node:assert/strict'
import { test } from 'node:test'
import Fastify from 'fastify'
import { registrarLecturasPorSolicitud, lecturaPorSolicitud } from '../src/backend/shared/infrastructure/lecturas-por-solicitud.js'
import { PrismaAutorizacion } from '../src/backend/contexts/identity-access-management/infrastructure/prisma-autorizacion.js'
import type { PrismaClient } from '../src/backend/generated/prisma/client.js'

test('permisos: deduplicar por GET sin compartir entre actores, peticiones ni escrituras', async () => {
    const app = Fastify()
    registrarLecturasPorSolicitud(app)
    const a = '00000000-0000-4000-8000-000000000001', b = '00000000-0000-4000-8000-000000000002'
    let consultas = 0, activo = true
    const db = { permiso: { findMany: async ({ where }: { where: { relRolPermiso: { some: { rol: { relUsuarioRol: { some: { usuarioId: string } } } } } } }) => {
        consultas++
        await new Promise(resolve => setTimeout(resolve, 5))
        return activo && where.relRolPermiso.some.rol.relUsuarioRol.some.usuarioId === a ? [{ slug: 'catalogo.productos.read' }] : []
    } } } as unknown as PrismaClient
    const auth = new PrismaAutorizacion(db)
    const handler = async (id: string) => Promise.all(Array.from({ length: 20 }, () => auth.permisosEfectivos(id))).then(r => r.map(s => [...s]))
    app.get<{ Params: { id: string } }>('/:id', req => handler(req.params.id))
    app.post<{ Params: { id: string } }>('/:id', req => handler(req.params.id))
    try {
        const [permitido, denegado] = await Promise.all([app.inject('/' + a), app.inject('/' + b)])
        assert.equal(consultas, 2)
        assert.ok(permitido.json().every((s: string[]) => s.includes('catalogo.productos.read')))
        assert.ok(denegado.json().every((s: string[]) => s.length === 0))
        activo = false
        assert.ok((await app.inject('/' + a)).json().every((s: string[]) => s.length === 0))
        assert.equal(consultas, 3, 'una nueva solicitud observa la revocación')
        await app.inject({ method: 'POST', url: '/' + a })
        assert.equal(consultas, 23, 'las escrituras no usan el snapshot de lectura')
        await auth.permisosEfectivos(a); await auth.permisosEfectivos(a)
        assert.equal(consultas, 25, 'sin contexto HTTP no hay caché')
    } finally { await app.close() }
})

test('un fallo no queda almacenado y distintas fuentes no comparten lecturas', async () => {
    const app = Fastify(), fuente = {}, otra = {}
    registrarLecturasPorSolicitud(app)
    app.get('/', async () => {
        await assert.rejects(lecturaPorSolicitud(fuente, 'clave', async () => { throw Error('fallo sintético') }))
        return Promise.all([lecturaPorSolicitud(fuente, 'clave', async () => 1), lecturaPorSolicitud(otra, 'clave', async () => 2)])
    })
    try { assert.deepEqual((await app.inject('/')).json(), [1, 2]) } finally { await app.close() }
})

test('el contexto deja de reutilizar lecturas al terminar la respuesta', async () => {
    const app = Fastify(), fuente = {}
    registrarLecturasPorSolicitud(app)
    let consultas = 0
    let terminar: (() => void) | undefined
    const terminado = new Promise<void>(resolve => { terminar = resolve })
    const leer = () => lecturaPorSolicitud(fuente, 'clave', async () => ++consultas)
    app.get('/', async () => {
        await leer()
        setTimeout(() => { void (async () => { await leer(); await leer(); terminar?.() })() }, 30)
        return { ok: true }
    })
    try {
        await app.inject('/')
        await terminado
        assert.equal(consultas, 3)
    } finally { await app.close() }
})
