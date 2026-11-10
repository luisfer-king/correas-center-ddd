import { solicitarApi } from '../../../shared/api/cliente-http'
import type { CapacidadesCrm, RecursoCrm } from './tipos-crm'
export type { CapacidadesCrm, RecursoCrm } from './tipos-crm'

export const baseCrm = '/api/portal/crm'
export const idCrm = (valor: string) => {
  if (!/^[1-9]\d*$/.test(valor)) throw new Error('ID de CRM inválido')
  return encodeURIComponent(valor)
}
export const idLeadCrm = (valor: string) => {
  if (!/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(valor))
    throw new Error('ID de lead inválido')
  return encodeURIComponent(valor)
}
export const paginaCrm = (valor: number) => {
  if (!Number.isInteger(valor) || valor < 1 || valor > 10000) throw new Error('Página inválida')
  return valor
}
export type ConsultaCrm = { signal?: AbortSignal }
export type ConsultaListadoCrm = { pagina: number; busqueda: string; estado: string; orden: string; direccion: 'asc' | 'desc'; empresaId?: string; excluirEliminados?: boolean }
export type PaginaListadoCrm<T> = { filas: T[]; total: number; pagina: number; tamanoPagina: number }
export const consultarListadoCrm = <T>(recurso: RecursoCrm) => (c: ConsultaListadoCrm, opciones?: ConsultaCrm) => {
  const q = new URLSearchParams({ busqueda: c.busqueda, estado: c.estado, orden: c.orden, direccion: c.direccion, pagina: String(paginaCrm(c.pagina)), ...(c.empresaId !== undefined ? { empresaId: idCrm(c.empresaId) } : {}), ...(c.excluirEliminados !== undefined ? { excluirEliminados: String(c.excluirEliminados) } : {}) })
  return solicitarApi<PaginaListadoCrm<T>>(`${rutaCrm(recurso)}/consulta?${q}`, opciones)
}
export const crmApi = {
  capacidades: (opciones?: ConsultaCrm) => solicitarApi<CapacidadesCrm>(`${baseCrm}/capacidades`, opciones),
}
export const rutaCrm = (recurso: RecursoCrm) => `${baseCrm}/${recurso}`
