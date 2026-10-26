import type {CambioMarcasCategoria} from '../../domain/marcas-categoria.js'
export interface SeleccionMarcasCategoria {version:string;elegibilidad:string;seleccionadas:string[];marcas:{id:string;nombre:string;logo:string|null;estado:string;seleccionable:boolean}[]}
export interface RepositorioMarcasCategoria {obtener(id:bigint):Promise<SeleccionMarcasCategoria>;actualizar(id:bigint,cambio:CambioMarcasCategoria,actor:string):Promise<void>}
