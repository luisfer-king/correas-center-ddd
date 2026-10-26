import { agruparElementosGama, ordenarElementosGama } from '../../../../shared/gamas-presentacion'
import type { ColumnaGamaPublica, FilaGamaPublica, GamaPublica } from '../../../../shared/publico/gamas'

const texto = (valor: string | boolean | null | undefined) => typeof valor === 'string' ? valor.trim() : ''
const unicos = (valores: string[]) => [...new Set(valores.filter(Boolean))]

/** La semántica procede de configuración explícita, nunca de IDs ni encabezados. */
export function presentacionGamaPublica(gama: GamaPublica) {
 const valores = new Map(gama.valores.map(v => [v.filaId + ':' + v.columnaId, v.valor]))
 const todasColumnas = ordenarElementosGama(gama.columnas, gama.gruposColumnas)
 const perfiles = todasColumnas.filter(c => c.rolPublico === 'perfil')
 const fabricantes = todasColumnas.filter(c => c.rolPublico === 'fabricante')
 const columnas = todasColumnas.filter(c => c.rolPublico !== 'fabricante')
 const perfilFila = (fila: FilaGamaPublica) => unicos(perfiles.map(c => texto(valores.get(fila.id + ':' + c.id)))).join(' · ')
 const nombreFila = (fila: FilaGamaPublica) => perfiles.length ? (fila.nombre.trim() && fila.nombre.trim() !== fila.codigo ? fila.nombre.trim() : perfilFila(fila) || fila.codigo) : fila.codigo || fila.nombre.trim()
 const textoBusquedaFila = (fila: FilaGamaPublica) => [fila.codigo, fila.nombre, perfilFila(fila), gama.gruposFilas.find(g => g.id === fila.grupoId)?.nombre ?? ''].join(' ')
 const filas = ordenarElementosGama(gama.filas, gama.gruposFilas)
 const elementos = filas.map(f => ({ id: f.id, nombre: nombreFila(f), grupo: gama.gruposFilas.find(g => g.id === f.grupoId)?.nombre ?? null }))
 const grupos = agruparElementosGama(filas, gama.gruposFilas).flatMap(g => g.grupo ? [g.grupo.nombre] : [])
 const medidas = columnas.filter(c => c.rolPublico !== 'perfil').map(c => ({ id: c.id, nombre: c.nombre, unidad: c.unidadMedida, descripcion: c.descripcion?.trim() || null }))
 const referencias = filas.flatMap(f => {
  const procedencias = fabricantes.flatMap(c => {
   const valor = texto(valores.get(f.id + ':' + c.id))
   return valor ? [{ etiqueta: fabricantes.length > 1 ? c.nombre : null, valor }] : []
  })
  return procedencias.length ? [{ id: f.id, nombre: nombreFila(f), grupo: gama.gruposFilas.find(g => g.id === f.grupoId)?.nombre ?? null, procedencias }] : []
 })
 return { columnas, valores, nombreFila, textoBusquedaFila, elementos, grupos, medidas, referencias }
}

export function cabecerasVisibles(columnas: ColumnaGamaPublica[], gama: GamaPublica) {
 return agruparElementosGama(columnas, gama.gruposColumnas).map(({ grupo, elementos }) => ({ id: grupo?.id ?? null, nombre: grupo?.nombre ?? 'Características', columnas: elementos }))
}
