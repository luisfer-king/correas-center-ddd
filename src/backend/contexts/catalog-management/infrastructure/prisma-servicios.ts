import type { ConsultaListado } from '../application/ports/consulta-listados.js'
import { Prisma, type PrismaClient } from '../../../generated/prisma/client.js'
import type { DatosNuevoServicio, RepositorioServicios } from '../application/ports/repositorio-servicios.js'
import type { Servicio } from '../domain/servicio.js'
import { idCatalogo } from '../domain/catalog-values.js'
import { aServicio } from './mappers/servicio.js'
import { auditarCatalogo, paginaCatalogo, permitirCatalogo, referenciaActiva, sinEliminados, transaccionCatalogo, versionCatalogo } from './operaciones-catalogo.js'

export class PrismaServicios implements RepositorioServicios {
  constructor(private readonly db: PrismaClient) {}

  async consultar(c: ConsultaListado, incluirEliminados: boolean) {
    const texto = c.busqueda.replace(/[\\%_]/g, '\\$&')
    const where: Prisma.ServicioWhereInput = {
      ...sinEliminados(incluirEliminados),
      ...(c.filtros.empresaId === undefined ? {} : { empresaId: c.filtros.empresaId }),
      ...(c.estado === 'todos' ? {} : { estado: c.estado }),
      ...(texto ? { OR: [{ nombre: { contains: texto, mode: 'insensitive' as const } }, { descripcion: { contains: texto, mode: 'insensitive' as const } }, ...(/^[1-9][0-9]{0,18}$/.test(c.busqueda) && BigInt(c.busqueda)<=9223372036854775807n ? [{ id: BigInt(c.busqueda) }] : [])] } : {}),
    }
    return this.db.$transaction(async tx => {
      const total = await tx.servicio.count({ where })
      const pagina = Math.min(c.pagina, Math.min(10000, Math.max(1, Math.ceil(total / 100))))
      const filas = await tx.servicio.findMany({ where,
        orderBy: c.orden === 'id' ? [{ id: c.direccion }] : [{ [c.orden]: c.direccion }, { id: 'asc' }],
        skip: (pagina - 1) * 100, take: 100 })
      return { filas: filas.map(aServicio), total, pagina, tamanoPagina: 100 }
    }, { isolationLevel: Prisma.TransactionIsolationLevel.RepeatableRead })
  }
  async buscarPorId(id: bigint, incluirEliminados: boolean): Promise<Servicio | null> {
    const fila = await this.db.servicio.findFirst({ where: { id: idCatalogo(id), ...sinEliminados(incluirEliminados) } })
    return fila ? aServicio(fila) : null
  }
  async listar(pagina: number, incluirEliminados: boolean, empresaId?: bigint): Promise<readonly Servicio[]> {
    const filas = await this.db.servicio.findMany({ where: { ...sinEliminados(incluirEliminados), ...( empresaId === undefined ? {} : { empresaId: idCatalogo(empresaId) }), }, orderBy: [{ orden: 'asc' }, { id: 'asc' }], skip: paginaCatalogo(pagina), take: 100 })
    return filas.map(aServicio)
  }
  async crear(datos: DatosNuevoServicio, actorId: string): Promise<Servicio> {
    return transaccionCatalogo(this.db, async tx => {
      await permitirCatalogo(tx, actorId, 'servicios')
      await referenciaActiva(tx, 'empresa', datos.empresaId)
      const ahora = new Date()
      const fila = await tx.servicio.create({ data: { nombre: datos.nombre, empresaId: datos.empresaId, descripcion: datos.descripcion, imagen: datos.imagen, orden: datos.orden.value, estado: 'activo', creadoEn: ahora, actualizadoEn: ahora } })
      const resultado = aServicio(fila)
      await auditarCatalogo(tx, actorId, 'servicios', fila.id, null, resultado.estado)
      return resultado
    })
  }
  async guardar(registro: Servicio, versionAnterior: Date, actorId: string): Promise<void> {
    await transaccionCatalogo(this.db, async tx => {
      await permitirCatalogo(tx, actorId, 'servicios')
      await referenciaActiva(tx, 'empresa', registro.empresaId)
      const anterior = await tx.servicio.findUnique({ where: { id: registro.id }, select: { estado: true, eliminadoEn: true } })
      if (!anterior || anterior.eliminadoEn !== null) throw new Error('Registro no disponible')
      const cambio = await tx.servicio.updateMany({ where: { id: registro.id, actualizadoEn: versionCatalogo(versionAnterior), eliminadoEn: null },
        data: { nombre: registro.nombre, descripcion: registro.descripcion, imagen: registro.imagen, orden: registro.orden.value, estado: registro.estado, eliminadoEn: registro.eliminadoEn, actualizadoEn: registro.actualizadoEn } })
      if (cambio.count !== 1) throw new Error('Registro modificado por otra operación')
      await auditarCatalogo(tx, actorId, 'servicios', registro.id, anterior.estado, registro.estado)
    })
  }
}
