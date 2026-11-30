import { idCatalogo } from './catalog-values.js'

export type CambioMarcasCategoria = {version:string;elegibilidad:string;asignar:readonly bigint[];desasignar:readonly bigint[]}

export function validarCambioMarcasCategoria(d:CambioMarcasCategoria) {

 if(!/^[a-f0-9]{64}$/.test(d.version)||!/^[a-f0-9]{64}$/.test(d.elegibilidad)||d.asignar.length+d.desasignar.length>1000)throw new Error('Solicitud inválida')

 const ids=[...d.asignar,...d.desasignar].map(idCatalogo)

 if(new Set(ids).size!==ids.length)throw new Error('Solicitud inválida')

}


export class ConflictoMarcasCategoria extends Error {}
