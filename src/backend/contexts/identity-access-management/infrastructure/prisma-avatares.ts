import { Prisma, type PrismaClient } from '../../../generated/prisma/client.js'
import type { RepositorioAvatares } from '../application/ports/avatares.js'
import { EventoAuditoria } from '../domain/evento-auditoria.js'
import { exigirPermisoEnTransaccion } from './exigir-permiso-en-transaccion.js'
import { exigirSuperAdminParaPerfil } from './exigir-super-admin-para-perfil.js'
import { insertarAuditoria } from './insertar-auditoria.js'
import { aPerfil } from './mappers/perfil.js'

export class PrismaAvatares implements RepositorioAvatares {
    constructor(private readonly db: PrismaClient) {}
    private async autorizar(tx: Prisma.TransactionClient, actor: string, destino: string, propio: boolean) {
        if (propio) {
            if (actor !== destino || !await tx.perfil.findFirst({ where: { id: actor, estado: 'activo', eliminadoEn: null }, select: { id: true } }))
                throw new Error('Acceso denegado')
        } else {
            await exigirPermisoEnTransaccion(tx, actor, 'iam.usuarios.update')
            await exigirSuperAdminParaPerfil(tx, actor, destino)
        }
        const fila = await tx.perfil.findUnique({ where: { id: destino }, include: { relUsuarioRol: true } })
        if (!fila || fila.estado === 'eliminado') throw new Error('Usuario no encontrado')
        return fila
    }
    async comprobar(actor: string, destino: string, propio: boolean) {
        return this.db.$transaction(async tx => aPerfil(await this.autorizar(tx, actor, destino, propio)))
    }
    async asociar(actor: string, destino: string, propio: boolean, referencia: string | null, version: Date) {
        return this.db.$transaction(async tx => {
            const anterior = await this.autorizar(tx, actor, destino, propio)
            const resultado = await tx.perfil.updateMany({
                where: { id: destino, actualizadoEn: version, estado: { not: 'eliminado' } }, data: { avatarUrl: referencia },
            })
            if (resultado.count !== 1) throw new Error('Perfil modificado por otra operación; vuelve a cargarlo')
            await insertarAuditoria(tx, EventoAuditoria.registrar({
                usuarioId: actor, accion: 'Edición', tablaAfectada: 'perfiles', registroId: destino,
                datosAnteriores: { conFoto: Boolean(anterior.avatarUrl) }, datosNuevos: { conFoto: referencia !== null },
                ipAddress: null, userAgent: null, metadata: { operacion: propio ? 'iam.mi_perfil.avatar' : 'iam.usuarios.avatar' }, creadoEn: new Date(),
            }))
            return aPerfil(await tx.perfil.findUniqueOrThrow({ where: { id: destino }, include: { relUsuarioRol: true } }))
        }, { isolationLevel: Prisma.TransactionIsolationLevel.Serializable })
    }
    async consultar(actor: string, ids: string[]) {
        return this.db.$transaction(async tx => {
            const ajenos = ids.some(id => id !== actor)
            if (ajenos) await exigirPermisoEnTransaccion(tx, actor, 'iam.usuarios.read')
            const superAdmin = ajenos && await tx.perfil.findFirst({ where: {
                id: actor, estado: 'activo', eliminadoEn: null,
                relUsuarioRol: { some: { estado: 'activo', rol: { slug: 'super_admin', estado: 'activo', eliminadoEn: null } } },
            }, select: { id: true } })
            // Reproduce visibilidad de ListarUsuarios: no super/eliminados a otros roles.
            return tx.perfil.findMany({ where: { id: { in: ids }, ...(superAdmin ? {} : { OR: [
                { id: actor, estado: 'activo', eliminadoEn: null },
                ...(ajenos ? [{ estado: { not: 'eliminado' as const }, relUsuarioRol: { none: { estado: 'activo' as const, rol: { slug: 'super_admin' } } } }] : []),
            ] }) }, select: { id: true, avatarUrl: true } })
        })
    }
}
