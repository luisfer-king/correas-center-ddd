import type { Prisma } from '../../../../generated/prisma/client.js'
import { GrupoFilaGama } from '../../domain/grupo-fila-gama.js'
export type FilaGrupoFilaGama = Prisma.GrupoFilaGamaGetPayload<{}>
export function aGrupoFilaGama(f: Omit<FilaGrupoFilaGama,'imagen'> & {imagen?:string|null}): GrupoFilaGama {
  return new GrupoFilaGama({ ...f, fechas: { creadoEn: f.creadoEn, actualizadoEn: f.actualizadoEn, eliminadoEn: f.eliminadoEn } })
}
export function datosGrupoFilaGama(e: GrupoFilaGama) {
  return { ...{ codigo: e.codigo, nombre: e.nombre, imagen:e.imagen }, orden: e.orden, estado: e.estado, eliminadoEn: e.eliminadoEn }
}
