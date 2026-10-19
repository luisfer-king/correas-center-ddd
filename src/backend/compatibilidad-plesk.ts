import Fastify from 'fastify'
import argon2 from 'argon2'
import sharp from 'sharp'
import { Pool } from 'pg'
import { readFile } from 'node:fs/promises'
import { PrismaClient } from './generated/prisma/client.js'

export async function iniciarCompatibilidad() {
  // No business routes, credentials or database access on HTTP requests.
  const hash = await argon2.hash('dato-sintetico-compatibilidad')
  if (!await argon2.verify(hash, 'dato-sintetico-compatibilidad')) throw new Error('argon2')
  await sharp({ create: { width: 1, height: 1, channels: 3, background: '#ffffff' } }).png().toBuffer()
  if (typeof PrismaClient !== 'function') throw new Error('Prisma generado')
  const app = Fastify({ logger: false })
  app.get('/api/health', async (_req, reply) => {
    reply.header('Cache-Control', 'no-store').header('X-Content-Type-Options', 'nosniff')
    return { ok: true, modo: 'compatibilidad', nativas: true }
  })
  const port = Number(process.env.PORT ?? process.env.API_PORT ?? 3102)
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('Puerto inválido')
  await app.listen({ port, host: '127.0.0.1' })
  for (const signal of ['SIGINT', 'SIGTERM'] as const) process.once(signal, () => { void app.close() })
  console.log('Compatibilidad: dependencias cargadas y HTTP iniciado; HTTPS/Plesk aún requieren comprobación externa.')
}

// Explicit CLI-only test. Never receives connection details through HTTP.
export async function comprobarConexion() {
  const url = new URL(process.env.COMPAT_DATABASE_URL ?? '')
  if (url.protocol !== 'postgresql:' && url.protocol !== 'postgres:') throw new Error('Protocolo')
  const direct = url.hostname === 'db.waeagbxknzkygvhpijcq.supabase.co'
  const pooler = url.hostname.endsWith('.pooler.supabase.com') && decodeURIComponent(url.username).endsWith('.waeagbxknzkygvhpijcq')
  if ((!direct && !pooler) || (url.port && url.port !== '5432')) throw new Error('Proyecto o puerto incorrecto')
  if (url.searchParams.get('sslmode') !== 'verify-full') throw new Error('TLS obligatorio')
  for (const key of [...url.searchParams.keys()]) {
    if (key.toLowerCase().startsWith('ssl') || key === 'schema') url.searchParams.delete(key)
  }
  const ca = await readFile(process.env.COMPAT_CA_FILE ?? '', 'utf8')
  const pool = new Pool({ connectionString: url.toString(), ssl: { ca, rejectUnauthorized: true }, connectionTimeoutMillis: 10000, max: 1 })
  try {
    const result = await pool.query<{ seguro: boolean }>(`SELECT NOT (rolsuper OR rolbypassrls OR rolcreatedb OR rolcreaterole) AS seguro FROM pg_roles WHERE rolname = current_user`)
    if (result.rows[0]?.seguro !== true) throw new Error('Credencial excesiva')
    console.log('Conexión al proyecto nuevo con TLS verificado y rol limitado: correcta. Sin DDL ni transferencia de datos.')
  } finally { await pool.end() }
}
