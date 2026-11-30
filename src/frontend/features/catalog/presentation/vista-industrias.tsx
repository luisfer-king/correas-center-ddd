import { industriasApi } from '../api/industrias'
import type { IndustriaCatalogo } from '../api/tipos-catalogo'
import type { ConfiguracionCatalogo } from './configuracion-catalogo'
import { ListadoCatalogo } from './listado-catalogo'
const config: ConfiguracionCatalogo<IndustriaCatalogo> = {
  recurso: 'industrias', titulo: 'Industrias', descripcion: 'Industrias en las que trabaja cada empresa.',
  columnas: [{ clave: 'imagen', etiqueta: 'Imagen' }, { clave: 'nombre', etiqueta: 'Nombre' }, { clave: 'slug', etiqueta: 'Slug' }, { clave: 'empresaId', etiqueta: 'Empresa id' }, { clave: 'orden', etiqueta: 'Orden' }],
  campos: [{ clave: 'empresaId', etiqueta: 'Empresa', obligatorio: true, referencia: 'empresas', soloCrear: true }, { clave: 'nombre', etiqueta: 'Nombre', obligatorio: true }, { clave: 'slug', etiqueta: 'Slug', obligatorio: true, soloCrear: true, ayuda: 'Identificador de URL; no se puede modificar después de crear.' }, { clave: 'imagen', etiqueta: 'URL de imagen' }, { clave: 'orden', etiqueta: 'Orden', tipo: 'number', obligatorio: true, soloCrear: true }],
  filtro: { clave: 'empresaId', etiqueta: 'Empresa', referencia: 'empresas' },
  listar: industriasApi.listar, consultar: industriasApi.consultar, obtener: industriasApi.obtener, crear: industriasApi.crear,
  editar: industriasApi.editar, reordenar: industriasApi.reordenar, cambiar: industriasApi.cambiar,
}
export function VistaIndustrias() { return <ListadoCatalogo config={config} /> }
