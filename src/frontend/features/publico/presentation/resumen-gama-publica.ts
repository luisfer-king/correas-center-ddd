import { agruparElementosGama, ordenarElementosGama } from '../../../../shared/gamas-presentacion'
import type { ColumnaGamaPublica, FilaGamaPublica, GamaPublica } from '../../../../shared/publico/gamas'

const texto = (valor: string | boolean | null | undefined) => typeof valor === 'string' ? valor.trim() : ''
const unicos = (valores: string[]) => [...new Set(valores.filter(Boolean))]

/** La semántica procede de configuración explícita, nunca de IDs ni encabezados. */
export function presentacionGamaPublica(gama: GamaPublica) {
 const valores = new Map(gama.valores.map(v => [v.filaId + ':' + v.columnaId, v.valor]))
 const todasColumnas = ordenarElementosGama(gama.columnas, gama.gruposColumnas)
 const perfiles = todasColumnas.filter(c => c.rolPublico === 'perfil')
 const columnas = todasColumnas.filter(c => c.rolPublico !== 'fabricante')
 const perfilFila = (fila: FilaGamaPublica) => unicos(perfiles.map(c => texto(valores.get(fila.id + ':' + c.id)))).join(' · ')
 const nombreFila = (fila: FilaGamaPublica) => perfiles.length ? (fila.nombre.trim() && fila.nombre.trim() !== fila.codigo ? fila.nombre.trim() : perfilFila(fila) || fila.codigo) : fila.codigo || fila.nombre.trim()
 const textoBusquedaFila = (fila: FilaGamaPublica) => [fila.codigo, fila.nombre, perfilFila(fila), gama.gruposFilas.find(g => g.id === fila.grupoId)?.nombre ?? ''].join(' ')
 return { columnas, valores, nombreFila, textoBusquedaFila }
}

export function cabecerasVisibles(columnas: ColumnaGamaPublica[], gama: GamaPublica) {
 return agruparElementosGama(columnas, gama.gruposColumnas).map(({ grupo, elementos }) => ({ id: grupo?.id ?? null, nombre: grupo?.nombre ?? 'Características', columnas: elementos }))
}
