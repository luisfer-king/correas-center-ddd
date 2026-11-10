import type { AdaptadorSelector } from '../../../shared/seleccion/selector-remoto'
import { contactosApi } from './contactos'
import type { ContactoCrm } from './tipos-crm'

export type ContactoRemoto = { id: string; nombre: string; estado: string; contacto: ContactoCrm }
export function adaptadorContactosLead(empresaId: string): AdaptadorSelector<ContactoRemoto> {
    function opcion(contacto: ContactoCrm): ContactoRemoto {
        if (contacto.empresaId !== empresaId || contacto.eliminadoEn) throw new Error('Contacto no disponible para esta empresa')
        // Los contactos no tienen estado activo: todos sus estados de negocio son elegibles.
        return { id: contacto.id, nombre: `${contacto.nombre} · ${contacto.email}`, estado: 'activo', contacto }
    }
    return {
        plural: 'contactos', singular: 'contacto', placeholder: 'Buscar contactos de esta empresa',
        consultar: async (pagina, busqueda, signal) => {
            if (!empresaId) return { filas: [], total: 0, pagina: 1, tamanoPagina: 100 }
            const datos = await contactosApi.consultar({ pagina, busqueda, estado: 'todos', orden: 'nombre', direccion: 'asc', empresaId, excluirEliminados: true }, { signal })
            return { ...datos, filas: datos.filas.map(opcion) }
        },
        obtener: async (id, signal) => opcion(await contactosApi.obtener(id, { signal })),
    }
}
