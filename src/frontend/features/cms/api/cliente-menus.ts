import { clienteRecursoCms } from './operaciones-cms'
import type { PaginaCms, VersionCms } from './modelos-cms'
import type { MenuDto, CrearMenu, EditarMenu, ConsultaMenus, MenuConsultaDto } from './tipos-menus'
import { solicitarApi } from '../../../shared/api/cliente-http'
const base = clienteRecursoCms<MenuDto, CrearMenu, EditarMenu>('menus', false)
export const menusApi = { ...base,
consultar: (consulta: ConsultaMenus = {}, signal?: AbortSignal) => {
 const query = new URLSearchParams()
 for (const [clave, valor] of Object.entries(consulta)) if (valor !== undefined) query.set(clave, String(valor))
 return solicitarApi<PaginaCms<MenuConsultaDto>>(`/api/portal/cms/menus/consulta?${query}`, { signal })
},
activar: (id: string, version: VersionCms) => base.accion(id, version, 'activar'),
inactivar: (id: string, version: VersionCms) => base.accion(id, version, 'inactivar'),
eliminar: (id: string, version: VersionCms) => base.accion(id, version, 'eliminar'),
reordenar: (id: string, version: VersionCms, orden: number) => base.accion(id, version, 'reordenar', { orden }),
fijarVisibilidad: (id: string, version: VersionCms, mostrar: boolean) => base.accion(id, version, 'visibilidad', { mostrar }),
}
