// PostgreSQL efímero real. No lee .env ni escribe en el ensayo remoto.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFile } from 'node:fs/promises'
import { PGlite } from '@electric-sql/pglite'
import { PGLiteSocketServer } from '@electric-sql/pglite-socket'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../src/backend/generated/prisma-operativo/client.ts'
import { PrismaCategorias } from '../src/backend/contexts/catalog-management/infrastructure/prisma-categorias.ts'
import { PrismaContactosEntrantes } from '../src/backend/contexts/commercial/infrastructure/prisma-contactos-entrantes.ts'

test('ámbito de categorías/contactos se aplica en SQL antes de contar y paginar', async () => {
 const mem = new PGlite(); let socket, db
 const previo = process.env.IAM_DATABASE_TARGET; process.env.IAM_DATABASE_TARGET = 'operativo'
 try {
  const ddl = await readFile('scripts/sql/fase5-entrega45-estructura.sql', 'utf8')
  await mem.exec('CREATE SCHEMA cc_catalogo; CREATE SCHEMA cc_crm; CREATE SCHEMA cc_comun;')
  for (const m of ddl.matchAll(/CREATE TYPE cc_comun\.[\s\S]*?\n\);/g)) await mem.exec(m[0])
  for (const m of ddl.matchAll(/CREATE TABLE (cc_catalogo\.categorias|cc_catalogo\.productos|cc_crm\.empresas|cc_crm\.contactos) [\s\S]*?\n\);/g)) await mem.exec(m[0])
  socket = new PGLiteSocketServer({ db: mem, host: '127.0.0.1', port: 0, maxConnections: 1 }); await socket.start()
  const addr = socket.getServerConn(), connectionString = addr.startsWith('postgres') ? addr : 'postgresql://postgres:postgres@' + addr + '/postgres'
  db = new PrismaClient({ adapter: new PrismaPg({ connectionString, max: 1 }) })
  const fechas = { creadoEn: new Date('2026-01-01T00:00:00Z'), actualizadoEn: new Date('2026-01-01T00:00:00Z') }
  await db.empresa.createMany({ data: [1n, 2n].map(id => ({ id, nombre: 'QA empresa ' + id, ...fechas })) })
  await db.producto.createMany({ data: [1n, 2n, 3n].map(id => ({ id, nombre: 'QA producto ' + id, slug: 'qa-producto-' + id, empresaId: id === 2n ? 2n : 1n, estado: id === 3n ? 'inactivo' : 'activo', orden: Number(id), ...fechas })) })
  await db.categoria.createMany({ data: Array.from({ length: 120 }, (_, i) => ({ id: BigInt(i + 1), productoId: i < 110 ? 1n : i < 115 ? 2n : 3n, nombre: i === 104 ? 'Zeta posterior' : 'QA categoría ' + String(i + 1).padStart(3, '0'), slug: 'qa/categoria-' + (i + 1), orden: i + 1, ...fechas })) })
  await db.contactoEntrante.createMany({ data: Array.from({ length: 120 }, (_, i) => ({ id: BigInt(i + 1), empresaId: i < 110 ? 1n : 2n, nombre: i === 104 ? 'Zeta posterior' : 'QA contacto ' + String(i + 1).padStart(3, '0'), email: `qa${i + 1}@example.test`, telefono: '00000000', mensaje: 'Sintético', ...(i === 109 ? { eliminadoEn: new Date('2026-01-02T00:00:00Z') } : {}), ...fechas })) })
  const categorias = new PrismaCategorias(db), contactos = new PrismaContactosEntrantes(db)
  const c = { pagina: 1, busqueda: '', estado: 'activo', orden: 'nombre', direccion: 'asc', empresaId: 1n, padresActivos: true }
  const primera = await categorias.consultar(c, false)
  assert.equal(primera.total, 110); assert.equal(primera.filas.length, 100); assert.ok(!primera.filas.some(f => f.id === 105n))
  const segunda = await categorias.consultar({ ...c, pagina: 2 }, false)
  assert.equal(segunda.filas.length, 10); assert.ok(segunda.filas.some(f => f.id === 105n))
  const encontrada = await categorias.consultar({ ...c, busqueda: 'Zeta', pagina: 999 }, false)
  assert.equal(encontrada.total, 1); assert.equal(encontrada.pagina, 1); assert.equal(encontrada.filas[0].id, 105n)
  assert.equal((await categorias.consultar({ ...c, empresaId: 2n }, false)).total, 5)
  assert.equal((await categorias.consultar({ ...c, padresActivos: false }, false)).total, 115)
  assert.equal((await categorias.consultar({ ...c, empresaId: undefined, padresActivos: undefined }, false)).total, 120)
  const q = { pagina: 1, busqueda: '', estado: 'todos', orden: 'nombre', direccion: 'asc', empresaId: '1', excluirEliminados: true }
  const contactosPrimera = await contactos.consultar(q, true)
  assert.equal(contactosPrimera.total, 109); assert.equal(contactosPrimera.filas.length, 100); assert.ok(!contactosPrimera.filas.some(f => f.id === 105n))
  assert.equal((await contactos.consultar({ ...q, pagina: 2 }, true)).filas.length, 9)
  assert.equal((await contactos.consultar({ ...q, busqueda: 'Zeta' }, true)).filas[0].id, 105n)
  assert.equal((await contactos.consultar({ ...q, empresaId: '2' }, true)).total, 10)
  assert.equal((await contactos.consultar({ ...q, excluirEliminados: undefined }, true)).total, 110)
 } finally { await db?.$disconnect(); await socket?.stop(); await mem.close(); if (previo === undefined) delete process.env.IAM_DATABASE_TARGET; else process.env.IAM_DATABASE_TARGET = previo }
})
