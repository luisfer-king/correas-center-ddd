import { solicitarApi } from '../../../shared/api/cliente-http'
import type { CapacidadesRoles } from './tipos-iam'
import type { CapacidadesCrm } from '../../commercial/api/cliente-crm'
import type { CapacidadesCatalogo } from '../../catalog/api/tipos-catalogo'
import type { CapacidadesCms } from '../../cms/api/modelos-cms'

export interface DatosInicioPortal {
    perfil: { id?: string; nombreCompleto: string; avatarUrl?: string | null; actualizadoEn?: string } | null
    iam: CapacidadesRoles | null
    crm: CapacidadesCrm | null
    catalogo: CapacidadesCatalogo | null
    cms: CapacidadesCms | null
    fallos: ('perfil' | 'iam' | 'crm' | 'catalogo' | 'cms')[]
}

export const inicioPortalApi = {
    obtener: (opciones?: { signal?: AbortSignal }) => solicitarApi<DatosInicioPortal>('/api/portal/inicio', opciones),
}
