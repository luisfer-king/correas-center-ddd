import type { UnidadTrabajoGamas } from '../../ports/unidad-trabajo-gamas.js'
import type { AutorizacionCatalogo } from '../../acceso-catalogo.js'
import { escribirGama, type EdicionGama } from '../../gamas-aplicacion.js'
import { ValorTecnico, type DatoTecnico } from '../../../domain/valor-tecnico.js'
import { idGama } from '../../../domain/gama-values.js'
export type CambioValorGama = {filaId:bigint;columnaId:bigint;valor:DatoTecnico|null}
export class GuardarValoresGama {
  constructor(private readonly uow:UnidadTrabajoGamas,private readonly autorizar:AutorizacionCatalogo) {}
  ejecutar(actor:string,edicion:EdicionGama,cambios:readonly CambioValorGama[]) {
    return escribirGama(this.uow,this.autorizar,actor,edicion,async s=>{
      if (!cambios.length) throw new Error('No hay valores para guardar')
      if (cambios.length > 1000) throw new Error('Guarda como máximo 1000 celdas por lote.')
      const claves=new Set<string>()
      const preparados=cambios.map(c=>{
        const filaId=idGama(c.filaId),columnaId=idGama(c.columnaId),clave=`${filaId}:${columnaId}`
        if (claves.has(clave)) throw new Error('Celda duplicada en la operación')
        claves.add(clave)
        return {filaId,columnaId,valor:c.valor===null?null:ValorTecnico.crear(c.valor)}
      })
      await s.valores.guardarLote(preparados)
      return preparados.length
    })
  }
}
