import type { AdaptadorSelector } from '../../../shared/seleccion/selector-remoto'
import { empresasApi } from './empresas'
import type { EmpresaCrm } from './tipos-crm'

export const adaptadorEmpresasCrm: AdaptadorSelector<EmpresaCrm> = {
    plural: 'empresas',
    singular: 'empresa',
    placeholder: 'Buscar empresa por nombre',
    consultar: (pagina, busqueda, signal) => empresasApi.consultar({
        pagina, busqueda, estado: 'activo', orden: 'nombre', direccion: 'asc',
    }, { signal }),
    obtener: (id, signal) => empresasApi.obtener(id, { signal }),
}
