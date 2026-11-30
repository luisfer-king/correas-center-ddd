import type { Menu } from '../../domain/menu.js'
import type { EstadoCMS } from '../../domain/cms-values.js'
export type ConsultaListadoMenus = Readonly<{ q?: string; empresaId?: bigint; estado?: EstadoCMS; incluirEliminados?: boolean; limite?: number; desplazamiento?: number }>
export type FilaListadoMenu = Readonly<{ menu: Menu; destinoNombre: string | null; destinoEstado: EstadoCMS | null }>
export type PaginaListadoMenus = Readonly<{ filas: readonly FilaListadoMenu[]; total: number; limite: number; desplazamiento: number }>
export interface ConsultaMenusAdministrativa { consultar(filtros: ConsultaListadoMenus): Promise<PaginaListadoMenus> }
