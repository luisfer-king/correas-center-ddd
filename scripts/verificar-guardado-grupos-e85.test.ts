import assert from 'node:assert/strict'
import {test} from 'node:test'
import {validarReferenciasGama} from '../src/backend/contexts/catalog-management/infrastructure/operaciones-gamas.js'
import type {TxCatalogo} from '../src/backend/contexts/catalog-management/infrastructure/operaciones-catalogo.js'
import type {GamaCompleta} from '../src/backend/contexts/catalog-management/application/ports/repositorio-gamas.js'
function preparar(){
 const consultas:{tipo:string;where:unknown}[]=[]
 let ausente=false
 const grupo=(tipo:string)=>({findMany:async({where}:{where:{id:{in:bigint[]};gamaId:bigint;estado:{not:string}}})=>{
  consultas.push({tipo,where});assert.equal(where.gamaId,9n);assert.deepEqual(where.estado,{not:'eliminado'})
  return ausente?[]:where.id.in.map(id=>({id}))
 }})
 const tx={categoria:{findFirst:async()=>({id:1n})},producto:{findFirst:async()=>({id:2n})},plantillaGamaProducto:{count:async()=>0},grupoColumnaGama:grupo('columnas'),grupoFilaGama:grupo('filas')} as unknown as TxCatalogo
 const datos={gama:{id:9n,categoriaId:1n,productoId:2n,estado:'activo'},estructura:{columnas:Array.from({length:64},()=>({estado:'activo',presentacion:{grupoId:7n}})),filas:Array.from({length:64},()=>({estado:'activo',detalle:{grupoId:8n}}))}} as unknown as GamaCompleta
 return {tx,datos,consultas,ausente:()=>{ausente=true}}
}
test('validar grupos usa conjuntos acotados sin omitir estado ni pertenencia a gama',async()=>{
 const p=preparar();await validarReferenciasGama(p.tx,p.datos)
 assert.deepEqual(p.consultas,[{tipo:'columnas',where:{id:{in:[7n]},gamaId:9n,estado:{not:'eliminado'}}},{tipo:'filas',where:{id:{in:[8n]},gamaId:9n,estado:{not:'eliminado'}}}])
})
test('un grupo ausente/eliminado/ajeno rechaza la operación',async()=>{
 const p=preparar();p.ausente();await assert.rejects(validarReferenciasGama(p.tx,p.datos),/Grupo no disponible en la gama/)
})
test('sin grupo y elementos eliminados no requieren referencias activas',async()=>{
 const p=preparar();const datos={...p.datos,estructura:{...p.datos.estructura,columnas:[{estado:'eliminado',presentacion:{grupoId:7n}}],filas:[{estado:'activo',detalle:{grupoId:null}}]}} as unknown as GamaCompleta
 await validarReferenciasGama(p.tx,datos);assert.deepEqual(p.consultas,[])
})
