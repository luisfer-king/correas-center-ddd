import assert from 'node:assert/strict'
import { test } from 'node:test'
import type { GamaPublica } from '../../src/shared/publico/gamas.js'
import { presentacionGamaPublica } from '../../src/frontend/features/publico/presentation/resumen-gama-publica.js'

const crear = (): GamaPublica => ({
 id: '1', categoriaId: '1', productoId: '1', titulo: 'Sintético', descripcion: null, imagen: null,
 gruposColumnas: [], gruposFilas: [{ id: '1', codigo: 'familia', nombre: 'Familia original', orden: 1 }],
 columnas: [
  { id: '1', grupoId: null, nombre: 'Origen', unidadMedida: null, tipoDato: 'texto', orden: 1, rolPublico: 'fabricante' },
  { id: '2', grupoId: null, nombre: 'Perfil', unidadMedida: null, tipoDato: 'texto', orden: 2, rolPublico: 'perfil' },
  { id: '3', grupoId: null, nombre: 'Paso', unidadMedida: 'mm', tipoDato: 'numero', orden: 3 },
 ],
 filas: [1, 2].map(i => ({ id: String(i), grupoId: '1', codigo: 'interno-' + i, nombre: 'Nombre ' + i, descripcion: null, enlaceDetalle: null, orden: i })),
 valores: [
  { filaId: '1', columnaId: '1', valor: 'Fabricante A' }, { filaId: '2', columnaId: '1', valor: 'Fabricante B' },
  { filaId: '1', columnaId: '2', valor: 'Perfil J' }, { filaId: '2', columnaId: '2', valor: 'Perfil PK' },
 ],
})

test('semántica explícita conserva procedencia mixta sin modificar datos', () => {
 const g = crear(), anterior = structuredClone(g), p = presentacionGamaPublica(g)
 assert.deepEqual(p.columnas.map(c => c.id), ['2', '3'])
 assert.equal(p.referencias.length, 2)
 assert.equal(p.referencias[0].procedencias[0].valor, 'Fabricante A')
 assert.equal(p.referencias[1].procedencias[0].valor, 'Fabricante B')
 assert.equal(p.nombreFila(g.filas[0]), 'Nombre 1')
 assert.deepEqual(g, anterior)
})

test('no oculta por encabezado y conserva códigos técnicos sin rol', () => {
 const g = crear(); g.columnas.forEach(c => { delete c.rolPublico }); g.columnas[0].nombre = 'Marca'; g.filas[0].codigo = '3VX'
 const p = presentacionGamaPublica(g)
 assert.equal(p.columnas.length, 3); assert.equal(p.nombreFila(g.filas[0]), '3VX'); assert.equal(p.referencias.length, 0)
})

test('resumen completo y búsqueda por perfil legible sin perder código ni grupo', () => {
 const g = crear(), p = presentacionGamaPublica(g)
 assert.equal(p.elementos.length, 2); assert.deepEqual(p.grupos, ['Familia original']); assert.equal(p.medidas[0].unidad, 'mm')
 for (const texto of ['Perfil PK', 'interno-2', 'Familia original']) assert(p.textoBusquedaFila(g.filas[1]).includes(texto))
})
