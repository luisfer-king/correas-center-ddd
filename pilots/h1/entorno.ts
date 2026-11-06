import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient as Operativo } from '../../src/backend/generated/prisma-operativo/client.js'
import type { PrismaClient } from '../../src/backend/generated/prisma/client.js'
import { conexionOperativa } from '../../src/backend/conexion-operativa.js'

export function entornoH1() {
    const e = parseEnv(readFileSync('.env.operativo.local', 'utf8'))
    const p = parseEnv(readFileSync('.env.h1.local', 'utf8'))
    if (process.env.NODE_ENV === 'production' || e.PUBLIC_EMPRESA_ID !== '1' || !e.DATABASE_URL || !e.OPERATIVO_CA_FILE)
        throw new Error('H1 requiere el ensayo autorizado y empresa pública 1')
    const api = 'https://waeagbxknzkygvhpijcq.supabase.co'
    if (!p.H1_PUBLISHABLE_KEY?.startsWith('sb_publishable_')) throw new Error('Falta clave publicable del piloto')
    return { api, publishableKey: p.H1_PUBLISHABLE_KEY, conexion: conexionOperativa(e.DATABASE_URL, e.OPERATIVO_CA_FILE) }
}

export function clienteH1() {
    const config = entornoH1()
    const cliente = new Operativo({ adapter: new PrismaPg(config.conexion), log: [{ level: 'query', emit: 'event' }] })
    let consultas = 0, sqlMs = 0
    cliente.$on('query', e => { consultas++; sqlMs += e.duration }) // Nunca SQL ni parámetros en logs.
    return { db: cliente as unknown as PrismaClient, config,
        metricas: () => ({ consultas, sqlMs }), reiniciar: () => { consultas = 0; sqlMs = 0 } }
}
