import assert from 'node:assert/strict'
import {test} from 'node:test'
import {GrupoFilaGama} from '../../domain/grupo-fila-gama.js'
import {EditarGrupoFilaGama} from '../use-cases/grupos-filas-gama/editar-grupo-fila-gama.js'
import type {UnidadTrabajoGamas} from '../ports/unidad-trabajo-gamas.js'
import type {AutorizacionCatalogo} from '../acceso-catalogo.js'
const fecha=new Date('2026-11-03T00:00:00Z'),url='https://ejemplo.test/nu.png'
const grupo=()=>new GrupoFilaGama({id:1n,gamaId:2n,codigo:'nu',nombre:'Libres',orden:1,estado:'activo',imagen:url,fechas:{creadoEn:fecha,actualizadoEn:fecha,eliminadoEn:null}})
test('imagen opcional valida antes de mutar nombre y conserva referencia ante error',()=>{const g=grupo();assert.throws(()=>g.editarConImagen('Nuevo','javascript:alert(1)',fecha));assert.equal(g.nombre,'Libres');assert.equal(g.imagen,url);g.editarConImagen('Nuevo',null,fecha);assert.equal(g.imagen,null);assert.equal(g.nombre,'Nuevo')})
test('edición sin imagen conserva referencia; null la retira, permiso y versión atraviesan UoW',async()=>{const g=grupo();let escrituras=0,autorizaciones=0;const uow={editar:async(id:bigint,v:Date,a:string,fn:(s:unknown)=>Promise<unknown>)=>{assert.equal(id,2n);assert.equal(v.getTime(),fecha.getTime());assert.equal(a,'actor');return fn({cuando:fecha,gruposFilas:{listar:async()=>[g],guardar:async()=>{escrituras++}}})}} as unknown as UnidadTrabajoGamas;const auth={ejecutar:async()=>{autorizaciones++}} as unknown as AutorizacionCatalogo;const caso=new EditarGrupoFilaGama(uow,auth);await caso.ejecutar('actor',{gamaId:2n,version:fecha},1n,'Renombrado');assert.equal(g.imagen,url);await caso.ejecutar('actor',{gamaId:2n,version:fecha},1n,'Renombrado',null);assert.equal(g.imagen,null);assert.equal(escrituras,2);assert.equal(autorizaciones,2)})
test('denegación impide asociar imagen sin entrar en persistencia',async()=>{const auth={ejecutar:async()=>{throw Error('Acceso denegado')}} as unknown as AutorizacionCatalogo;await assert.rejects(new EditarGrupoFilaGama({} as UnidadTrabajoGamas,auth).ejecutar('sin-permiso',{gamaId:2n,version:fecha},1n,'Nombre',url),/Acceso denegado/)})
