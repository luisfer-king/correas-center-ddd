import { SelectorRemoto } from '../../../shared/seleccion/selector-remoto'
import { adaptadorEmpresasCrm } from '../api/selector-empresas'
import type { EmpresaCrm } from '../api/tipos-crm'

export function SelectorEmpresaSucursal({ valor, cambiar, bloqueado, soloLectura = false }: {
    valor: string; cambiar: (id: string, empresa?: EmpresaCrm) => void; bloqueado: boolean; soloLectura?: boolean
}) {
    return <div className="grid min-w-0 gap-2 sm:col-span-2">
        <span className="text-sm font-medium">Empresa</span>
        <SelectorRemoto valor={valor} actualizar={cambiar} obligatorio
            bloqueado={bloqueado || soloLectura} adaptador={adaptadorEmpresasCrm} />
        {soloLectura && <small>La empresa de una sucursal existente no se modifica.</small>}
    </div>
}
