import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../../../generated/prisma/client.js'
import { PrismaClient as ClienteOperativo } from '../../../generated/prisma-operativo/client.js'
import { conexionOperativa } from '../../../conexion-operativa.js'

export function crearClienteIam(databaseUrl: string): PrismaClient {
    if(process.env.IAM_DATABASE_TARGET==='operativo') {
        // Same logical API; only schema/table names differ. Both schemas are generated/checked at build.
        return new ClienteOperativo({adapter:new PrismaPg(conexionOperativa(databaseUrl))}) as unknown as PrismaClient
    }
    if(process.env.IAM_DATABASE_TARGET && process.env.IAM_DATABASE_TARGET!=='local')throw new Error('Destino IAM inválido')
    const url = new URL(databaseUrl)
    if (url.protocol !== 'postgresql:' && url.protocol !== 'postgres:') throw new Error('DATABASE_URL debe usar PostgreSQL')
    if (!['localhost','127.0.0.1','[::1]'].includes(url.hostname) || !url.pathname || url.pathname === '/') throw new Error('Destino local debe ser explícitamente local')
    return new PrismaClient({ adapter: new PrismaPg({ connectionString: databaseUrl }) })
}
