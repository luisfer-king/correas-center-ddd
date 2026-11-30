import { Prisma, type PrismaClient } from '../../../generated/prisma/client.js'
import { tablaSql } from '../../../sql-operativo.js'
import type { EstadoCMS } from '../domain/cms-values.js'
import type { ConsultaMenusAdministrativa, ConsultaListadoMenus } from '../application/ports/consulta-menus.js'
import { mapearMenu } from './mappers/menu.js'
import { paginaCms } from './operaciones-cms.js'

/** Proyección de solo lectura. Los nombres se resuelven en bloque y siempre en la empresa del menú. */
export class PrismaConsultaMenus implements ConsultaMenusAdministrativa {
  constructor(private readonly db: PrismaClient) {}
  async consultar(filtros: ConsultaListadoMenus) {
    const { take, skip } = paginaCms(filtros)
    const q = filtros.q ?? ''
    const relaciones = Prisma.sql`FROM ${tablaSql('menus')} m
      LEFT JOIN ${tablaSql('productos')} p ON m.tipo_registro='producto' AND p.id=m.registro_id AND p.empresa_id=m.empresa_id
      LEFT JOIN ${tablaSql('industrias')} i ON m.tipo_registro IN ('industria','aplicacion') AND i.id=m.registro_id AND i.empresa_id=m.empresa_id
      LEFT JOIN ${tablaSql('servicios')} s ON m.tipo_registro='servicio' AND s.id=m.registro_id AND s.empresa_id=m.empresa_id`
    const donde = Prisma.sql`WHERE (${filtros.incluirEliminados === true} OR m.eliminado_en IS NULL)
      AND (${filtros.estado ?? null}::text IS NULL OR m.estado::text=${filtros.estado ?? null})
      AND (${filtros.empresaId?.toString() ?? null}::bigint IS NULL OR m.empresa_id=${filtros.empresaId?.toString() ?? null}::bigint)
      AND (${q}='' OR position(
        translate(lower(${q}), 'áéíóúüñ', 'aeiouun') IN
        translate(lower(concat_ws(' ',m.grupo,m.id::text,m.ruta,coalesce(p.nombre,i.nombre,s.nombre))), 'áéíóúüñ', 'aeiouun'))>0)`
    return this.db.$transaction(async tx => {
      const [conteo] = await tx.$queryRaw<{ total: bigint }[]>(Prisma.sql`SELECT count(*) AS total ${relaciones} ${donde}`)
      const total = Number(conteo.total)
      const desplazamiento = Math.min(skip, Math.max(0, Math.ceil(total / take) - 1) * take)
      const pagina = await tx.$queryRaw<{ id: bigint; nombre: string | null; estado: EstadoCMS | null }[]>(Prisma.sql`
        SELECT m.id, coalesce(p.nombre,i.nombre,s.nombre) AS nombre,coalesce(p.estado::text,i.estado::text,s.estado::text) AS estado
        ${relaciones} ${donde} ORDER BY m.orden ASC,m.id ASC LIMIT ${take} OFFSET ${desplazamiento}`)
      if (!pagina.length) return { filas: [], total, limite: take, desplazamiento }
      const registros = await tx.menu.findMany({ where: { id: { in: pagina.map(p => p.id) } }, include: { relMenuItem: true } })
      const porId = new Map(registros.map(r => [r.id.toString(), r]))
      return { filas: pagina.map(p => ({ menu: mapearMenu(porId.get(p.id.toString())!), destinoNombre: p.nombre, destinoEstado: p.estado })), total, limite: take, desplazamiento }
    }, { isolationLevel: Prisma.TransactionIsolationLevel.RepeatableRead })
  }
}
