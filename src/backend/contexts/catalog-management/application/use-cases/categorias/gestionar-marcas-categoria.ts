import {idCatalogo} from '../../../domain/catalog-values.js'
import {validarCambioMarcasCategoria,type CambioMarcasCategoria} from '../../../domain/marcas-categoria.js'
import type {RepositorioMarcasCategoria} from '../../ports/repositorio-marcas-categoria.js'
import {exigirLectura,exigirGestion,type AutorizacionCatalogo} from '../../acceso-catalogo.js'
export class GestionarMarcasCategoria {
 constructor(private readonly repositorio:RepositorioMarcasCategoria,private readonly autorizar:AutorizacionCatalogo){}
 async obtener(actor:string,id:bigint){for(const r of ['categorias','marcas','asignaciones-marca'] as const)await exigirLectura(this.autorizar,actor,r);return this.repositorio.obtener(idCatalogo(id))}
 async actualizar(actor:string,id:bigint,cambio:CambioMarcasCategoria){await exigirGestion(this.autorizar,actor,'categorias');await exigirGestion(this.autorizar,actor,'asignaciones-marca');validarCambioMarcasCategoria(cambio);await this.repositorio.actualizar(idCatalogo(id),cambio,actor)}
}
