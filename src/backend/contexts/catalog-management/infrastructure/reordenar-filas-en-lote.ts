import { tablaSql } from '../../../sql-operativo.js'
import type { TxCatalogo } from './operaciones-catalogo.js'
import { validarPermutacion } from './operaciones-gamas.js'
import { idGama } from '../domain/gama-values.js'

/** Dentro de la UoW existente: mismas dos fases, sin dos viajes por elemento. */
export async function reordenarFilasEnLote(tx:TxCatalogo,tabla:'filas_gama'|'grupos_filas_gama',gamaId:bigint,ids:readonly bigint[],actuales:readonly {id:bigint;orden:number}[],cuando:Date):Promise<void> {
  idGama(gamaId)
  const desplazamiento=validarPermutacion(ids,actuales)
  if(!ids.length)return
  const ordenes=JSON.stringify(ids.map((id,i)=>({id:id.toString(),posicion:i+1})))
  const provisional=await tx.$executeRaw`
    UPDATE ${tablaSql(tabla)} AS e SET orden=${desplazamiento}+v.posicion
    FROM jsonb_to_recordset(${ordenes}::jsonb) AS v(id bigint,posicion integer)
    WHERE e.id=v.id AND e.gama_id=${gamaId}`
  if(provisional!==ids.length)throw new Error('Elementos modificados durante la reordenación')
  const definitivo=await tx.$executeRaw`
    UPDATE ${tablaSql(tabla)} AS e SET orden=v.posicion,actualizado_en=${cuando}
    FROM jsonb_to_recordset(${ordenes}::jsonb) AS v(id bigint,posicion integer)
    WHERE e.id=v.id AND e.gama_id=${gamaId}`
  if(definitivo!==ids.length)throw new Error('Elementos modificados durante la reordenación')
}
