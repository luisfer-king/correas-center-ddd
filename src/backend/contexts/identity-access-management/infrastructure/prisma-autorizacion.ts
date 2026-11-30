import type { PrismaClient } from '../../../generated/prisma/client.js'
import type { ConsultaAutorizacion } from '../application/ports/consulta-autorizacion.js'
import { uuid } from '../domain/iam-values.js'
import { lecturaPorSolicitud } from '../../../shared/infrastructure/lecturas-por-solicitud.js'

export class PrismaAutorizacion implements ConsultaAutorizacion {
    constructor(private readonly db: PrismaClient) { }
    async tieneRolActivo(usuarioId: string, slugs: readonly string[]): Promise<boolean> {
        if (slugs.length === 0) return false
        const perfil = await this.db.perfil.findFirst({
            where: {
                id: uuid(usuarioId), estado: 'activo', eliminadoEn: null,
                relUsuarioRol: {
                    some: {
                        estado: 'activo', rol: {
                            slug: { in: [...slugs] }, estado: 'activo', eliminadoEn: null,
                        }
                    }
                },
            }, select: { id: true }
        })
        return perfil !== null
    }
    async permisosEfectivos(usuarioId: string): Promise<ReadonlySet<string>> {
        const id = uuid(usuarioId)
        return lecturaPorSolicitud(this.db, `iam.permisos:${id}`, () => this.leerPermisos(id))
    }
    private async leerPermisos(usuarioId: string): Promise<ReadonlySet<string>> {
        // Partir del permiso permite resolver los filtros de relaciones mediante EXISTS
        // en una consulta, sin materializar perfil → asignaciones → roles → permisos.
        const permisos = await this.db.permiso.findMany({
            where: {
                estado: 'activo', eliminadoEn: null,
                relRolPermiso: { some: {
                    estado: 'activo', rol: {
                        estado: 'activo', eliminadoEn: null,
                        relUsuarioRol: { some: {
                            usuarioId, estado: 'activo',
                            perfil: { estado: 'activo', eliminadoEn: null },
                        } },
                    },
                } },
            }, select: { slug: true },
        })
        return new Set(permisos.map(p => p.slug))
    }
}
