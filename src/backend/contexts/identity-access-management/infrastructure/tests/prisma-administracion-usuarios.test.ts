import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { PrismaClient } from '../../../../generated/prisma/client.js'
import { PrismaAdministracionUsuarios } from '../prisma-administracion-usuarios.js'
import type { GestorIdentidadesAuth } from '../gestor-identidades-auth.js'

const actor = 'f1af0afb-bce1-4446-a67b-7197c2231a01'
const id = 'f1af0afb-bce1-4446-a67b-7197c2231a02'
const version = new Date('2026-10-19T00:00:00Z')
function preparar({ autorizado = true, count = 1, estado = 'eliminado', fallaAuth = false } = {}) {
    const registro: { autorizacion?: unknown; escritura?: unknown; sesion?: unknown; auditoria?: unknown[]; aislamiento?: unknown; pendiente: number; sincronizada: number } = { pendiente: 0, sincronizada: 0 }
    const tx = {
        perfil: {
            findFirst: async (args: unknown) => { registro.autorizacion = args; return autorizado ? { id: actor } : null },
            findUnique: async () => ({ estado }),
            updateMany: async (args: unknown) => { registro.escritura = args; return { count } },
        },
        usuarioRol: { findFirst: async () => null },
        sesion: { updateMany: async (args: unknown) => { registro.sesion = args; return { count: 1 } } },
        $executeRaw: async (_sql: unknown, ...args: unknown[]) => { registro.auditoria = args },
    }
    const db = { $transaction: async (fn: (value: typeof tx) => unknown, options: unknown) => { registro.aislamiento = options; return fn(tx) } } as unknown as PrismaClient
    const auth = {
        pendiente: async () => { registro.pendiente++ },
        sincronizar: async () => { registro.sincronizada++; if (fallaAuth) throw new Error('Identidad pendiente de sincronización') },
    } as unknown as GestorIdentidadesAuth
    return { repo: new PrismaAdministracionUsuarios(db, auth), registro }
}

test('restauración revalida super_admin y update en Serializable, conserva identidad y revoca sesiones', async () => {
    const { repo, registro } = preparar()
    await repo.cambiarEstado(id, 'activo', version, actor, true)
    const autorizacion = JSON.stringify(registro.autorizacion)
    assert.match(autorizacion, /iam\.usuarios\.update/)
    assert.match(autorizacion, /super_admin/)
    assert.doesNotMatch(autorizacion, /administrador/)
    assert.deepEqual(registro.aislamiento, { isolationLevel: 'Serializable' })
    assert.deepEqual(registro.escritura, { where: { id, actualizadoEn: version, estado: 'eliminado' }, data: { estado: 'activo', eliminadoEn: null } })
    assert.match(JSON.stringify(registro.sesion), /inactivo/)
    assert.match(JSON.stringify(registro.auditoria), /iam\.usuarios\.restore/)
    assert.doesNotMatch(JSON.stringify(registro.auditoria), /hash|password/)
    assert.equal(registro.pendiente, 1)
    assert.equal(registro.sincronizada, 1)
})

test('revocación de permiso o rol dentro de transacción impide restaurar', async () => {
    const { repo, registro } = preparar({ autorizado: false })
    await assert.rejects(repo.cambiarEstado(id, 'activo', version, actor, true), /Acceso denegado/)
    assert.equal(registro.escritura, undefined)
    assert.equal(registro.sincronizada, 0)
})

test('versión concurrente o estado incompatible impiden completar restauración', async () => {
    for (const opciones of [{ count: 0 }, { estado: 'inactivo' }]) {
        const { repo, registro } = preparar(opciones)
        await assert.rejects(repo.cambiarEstado(id, 'activo', version, actor, true), /modificado por otra operación|Estado de usuario incompatible/)
        assert.equal(registro.pendiente, 0)
        assert.equal(registro.sincronizada, 0)
    }
})

test('fallo de sincronización Auth se propaga sin habilitar sesiones viejas', async () => {
    const { repo, registro } = preparar({ fallaAuth: true })
    await assert.rejects(repo.cambiarEstado(id, 'activo', version, actor, true), /Identidad pendiente de sincronización/)
    assert.equal(registro.pendiente, 1)
    assert.match(JSON.stringify(registro.sesion), /inactivo/)
})
