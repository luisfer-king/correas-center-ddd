import { GrupoGama, type DatosGrupoGama } from './grupo-gama.js'
import { enlaceGama } from './gama-values.js'
export class GrupoFilaGama extends GrupoGama {
  readonly clase = 'filas' as const
  private _imagen:string|null
  constructor(d:DatosGrupoGama & {imagen?:string|null}){super(d);this._imagen=enlaceGama(d.imagen??null)}
  get imagen(){return this._imagen}
  editarConImagen(nombre:string,imagen:string|null,cuando:Date){const valor=enlaceGama(imagen);super.editar(nombre,cuando);this._imagen=valor}
}
