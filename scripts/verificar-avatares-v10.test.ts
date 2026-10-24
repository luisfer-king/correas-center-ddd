import assert from 'node:assert/strict'
import { test } from 'node:test'
import sharp from 'sharp'
import { Avatares } from '../src/backend/contexts/identity-access-management/application/use-cases/perfil/avatares.js'
import type { RepositorioAvatares } from '../src/backend/contexts/identity-access-management/application/ports/avatares.js'
import { normalizarAvatar } from '../src/backend/contexts/identity-access-management/infrastructure/almacen-avatares.js'
import { inicialesPerfil, crearColaAvatares } from '../src/frontend/features/iam/presentation/cola-avatares.js'
import { Perfil } from '../src/backend/contexts/identity-access-management/domain/perfil.js'

const id = '11111111-1111-4111-8111-111111111111'
const otro = '22222222-2222-4222-8222-222222222222'
const fecha = new Date('2026-10-24T00:00:00.000Z')
const perfil = () => new Perfil({ id, nombreCompleto: 'Ángela Núñez', telefono: null, avatarUrl: 'anterior', email: null,
    emailVerifiedAt: null, estado: 'activo', roles: [], fechas: { creadoEn: fecha, actualizadoEn: fecha, eliminadoEn: null } })

test('iniciales: nombre completo real libre, acentos, espacios, un nombre e icono neutral', () => {
    assert.equal(inicialesPerfil('  Ángela   Núñez  Rojas '), 'ÁN')
    assert.equal(inicialesPerfil('Édgar'), 'É')
    assert.equal(inicialesPerfil('     '), '')
    assert.equal(inicialesPerfil('123 --'), '')
})
test('cola: agrupa lecturas y deduplica por referencia; instancia nueva aísla sesión', async () => {
    const llamadas: string[][] = []
    const cargar = async (ids: string[]) => { llamadas.push(ids); return { imagenes: ids.map(usuarioId => ({ usuarioId, referencia: 'r', base64: 'AA==' })) } }
    const cola = crearColaAvatares(cargar)
    const a = cola(id, 'r'), b = cola(id, 'r'), c = cola(otro, 'r')
    assert.equal(a, b)
    assert.deepEqual(await Promise.all([a, b, c]), Array(3).fill('data:image/png;base64,AA=='))
    assert.equal(llamadas.length, 1)
    await crearColaAvatares(cargar)(id, 'r')
    assert.equal(llamadas.length, 2)
})
test('normalización real: decodifica formato, reduce dimensiones, rechaza tipo/tamaño/bomba', async () => {
    const png = await sharp({ create: { width: 800, height: 400, channels: 3, background: '#c90825' } }).png().toBuffer()
    const normal = await normalizarAvatar(png.toString('base64'))
    const meta = await sharp(normal).metadata()
    assert.equal(meta.width, 256); assert.equal(meta.height, 128); assert.equal(meta.format, 'png')
    await assert.rejects(normalizarAvatar(Buffer.from('<svg></svg>').toString('base64')))
    await assert.rejects(normalizarAvatar(Buffer.alloc(2 * 1024 * 1024 + 1).toString('base64')), /2 MB/)
    const gigante = await sharp({ create: { width: 5000, height: 5000, channels: 3, background: '#fff' } }).png().toBuffer()
    await assert.rejects(normalizarAvatar(gigante.toString('base64')), /24 megapíxeles/)
})
test('permiso antes de transferir; fallo Storage no asocia ni retiene SQL', async () => {
    let subidas = 0, escrituras = 0
    const repo: RepositorioAvatares = { comprobar: async () => { throw Error('Acceso denegado') },
        asociar: async () => { escrituras++; return perfil() }, consultar: async () => [] }
    const archivos = { guardar: async () => { subidas++; throw Error('Fallo aislado') }, leer: async () => '' }
    const casos = new Avatares(repo, archivos)
    await assert.rejects(casos.guardar(id, otro, false, 'AA==', fecha.toISOString()), /Acceso denegado/)
    assert.equal(subidas, 0)
    repo.comprobar = async () => perfil()
    await assert.rejects(casos.guardar(id, id, true, 'AA==', fecha.toISOString()), /Fallo aislado/)
    assert.equal(escrituras, 0)
})
test('concurrencia al terminar upload y fallo persistencia conservan asociación anterior; retirar no borra Storage', async () => {
    let referencia: string | null = 'anterior', subidas = 0
    const repo: RepositorioAvatares = { comprobar: async () => perfil(), consultar: async () => [],
        asociar: async () => { throw Error('Perfil modificado por otra operación; vuelve a cargarlo') } }
    const casos = new Avatares(repo, { guardar: async () => { subidas++; return 'nuevo' }, leer: async () => '' })
    await assert.rejects(casos.guardar(id, id, true, 'AA==', fecha.toISOString()), /modificado/)
    assert.equal(referencia, 'anterior')
    repo.asociar = async (_a, _d, _p, ref) => { referencia = ref; return perfil() }
    await casos.guardar(id, id, true, null, fecha.toISOString())
    assert.equal(referencia, null); assert.equal(subidas, 1)
})
