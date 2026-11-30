import { tablaSql } from '../../../sql-operativo.js'
import { Prisma, type PrismaClient } from '../../../generated/prisma/client.js'
import type { RepositorioAuditoria } from '../application/ports/repositorio-auditoria.js'
import { EventoAuditoria } from '../domain/evento-auditoria.js'
import type { AccionAuditoria, Json } from '../domain/iam-values.js'
import { insertarAuditoria } from './insertar-auditoria.js'

export class PrismaAuditoria implements RepositorioAuditoria {
    constructor(private readonly db: PrismaClient) { }
    async registrar(evento: EventoAuditoria): Promise<void> {
        await this.db.$transaction((tx) => insertarAuditoria(tx, evento))
    }
    async listar(limite: number, antesDeId: bigint | null,
        rango: { desde: Date | null; hasta: Date | null; q?: string; accion?: string } = { desde: null, hasta: null }): Promise<readonly EventoAuditoria[]> {
        if (!Number.isSafeInteger(limite) || limite < 1 || limite > 100) throw new Error('Límite inválido')
        if (antesDeId !== null && antesDeId <= 0n) throw new Error('Cursor inválido')
        type Fila = {
            id: bigint; usuarioId: string | null; accion: AccionAuditoria
            tablaAfectada: string; registroId: string | null
            datosAnteriores: Json; datosNuevos: Json; ipAddress: string | null
            userAgent: string | null; metadata: Json; creadoEn: Date
        }
        const cursor = antesDeId === null ? Prisma.empty : Prisma.sql`AND id < ${antesDeId}`
        const desde = rango.desde === null ? Prisma.empty : Prisma.sql`AND creado_en >= ${rango.desde}`
        const hasta = rango.hasta === null ? Prisma.empty : Prisma.sql`AND creado_en < ${rango.hasta}`
        const q = rango.q?.trim() ?? ''
        const busqueda = !q ? Prisma.empty : Prisma.sql`AND position(lower(${q}) IN lower(concat_ws(' ',id::text,tabla_afectada,registro_id,usuario_id::text,metadata->>'operacion')))>0`
        const accion = rango.accion === undefined ? Prisma.empty : Prisma.sql`AND accion::text=${rango.accion}`
        // accion::text evita la conversión de enums con @map y tilde al leer.
        const filas = await this.db.$queryRaw<Fila[]>(Prisma.sql`
        SELECT id, usuario_id AS "usuarioId", accion::text AS accion,
            tabla_afectada AS "tablaAfectada", registro_id AS "registroId",
            datos_anteriores AS "datosAnteriores", datos_nuevos AS "datosNuevos",
            ip_address AS "ipAddress", user_agent AS "userAgent",
            metadata, creado_en AS "creadoEn"
        FROM ${tablaSql('auditoria')} WHERE TRUE ${cursor} ${desde} ${hasta} ${busqueda} ${accion} ORDER BY id DESC LIMIT ${limite}`)
        return filas.map((f) => EventoAuditoria.rehidratar({
            id: f.id, usuarioId: f.usuarioId,
            accion: f.accion,
            tablaAfectada: f.tablaAfectada, registroId: f.registroId,
            datosAnteriores: (f.datosAnteriores ?? null) as Json,
            datosNuevos: (f.datosNuevos ?? null) as Json,
            ipAddress: f.ipAddress, userAgent: f.userAgent,
            metadata: (f.metadata ?? {}) as Json, creadoEn: f.creadoEn,
        }))
    }
}
