import assert from 'node:assert/strict'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { act, createElement as h } from 'react'
import type { CategoriaCatalogo, CapacidadesCatalogo } from '../../src/frontend/features/catalog/api/tipos-catalogo'
import type { Gama } from '../../src/frontend/features/catalog/api/tipos-gamas'

// Integración React de la página real; APIs sustituidas. No realiza HTTP ni escribe en BD.
const dom=new JSDOM('<div id="root"></div>',{url:'http://localhost:4175'})
Object.assign(globalThis,{window:dom.window,document:dom.window.document,HTMLElement:dom.window.HTMLElement,IS_REACT_ACT_ENVIRONMENT:true})
dom.window.HTMLDialogElement.prototype.showModal=function(){this.open=true}
dom.window.HTMLDialogElement.prototype.close=function(){this.open=false}
const {createRoot}=await import('react-dom/client')
const {MemoryRouter}=await import('react-router-dom')
const {AdministracionGama}=await import('../../src/frontend/features/catalog/presentation/vista-gama-categoria')
const {categoriasApi}=await import('../../src/frontend/features/catalog/api/categorias')
const {catalogoApi}=await import('../../src/frontend/features/catalog/api/cliente-catalogo')
const {gamasApi}=await import('../../src/frontend/features/catalog/api/gamas')
const {ErrorApi}=await import('../../src/frontend/shared/api/cliente-http')
const categoria={id:'categoria-sintetica-e85',productoId:'producto-sintetico-e85',nombre:'Categoría sintética E85',estado:'activo'} as CategoriaCatalogo
const capacidades={verEliminados:false,recursos:{categorias:{leer:true,gestionar:true},'atributos-tecnicos':{leer:false,gestionar:false}}} as CapacidadesCatalogo
const gama={id:'gama-sintetica-e85',categoriaId:categoria.id,productoId:categoria.productoId,titulo:'Gama sintética E85',estado:'activo',version:'2026-10-23T00:00:00.000Z',gruposFilas:[],gruposColumnas:[],columnas:[],valores:[],filas:[{id:'fila-sintetica-e85',codigo:'fila-sintetica',nombre:'Fila sintética inicial',grupoId:null,descripcion:null,enlaceDetalle:null,estado:'activo',orden:1}]} as unknown as Gama
function boton(texto:string,raiz:ParentNode=document){const encontrado=Array.from(raiz.querySelectorAll<HTMLButtonElement>('button')).find(b=>b.textContent===texto);assert.ok(encontrado,`Botón ${texto}`);return encontrado}
function cambiar(campo:HTMLInputElement,valor:string){Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype,'value')!.set!.call(campo,valor);campo.dispatchEvent(new dom.window.Event('input',{bubbles:true}))}
async function clic(nodo:HTMLElement){await act(async()=>nodo.click())}
async function enviar(){await act(async()=>document.querySelector('dialog form')!.dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true})))}
async function abrirFila(){await clic(boton('Estructura'));const fila=Array.from(document.querySelectorAll('tr')).find(r=>r.textContent?.includes('Fila sintética inicial'));assert.ok(fila);await clic(boton('Editar',fila));return document.querySelector('dialog')!}
async function conPagina(prueba:()=>Promise<void>,preparar?:()=>void){
 const originales={categoria:categoriasApi.obtener,capacidades:catalogoApi.capacidades,gama:gamasApi.porCategoria,plantilla:gamasApi.plantilla,crear:gamasApi.crearElemento,editar:gamasApi.editarElemento}
 const root=createRoot(document.getElementById('root')!)
 categoriasApi.obtener=async()=>categoria;catalogoApi.capacidades=async()=>capacidades;gamasApi.porCategoria=async()=>structuredClone(gama);gamasApi.plantilla=async()=>null
 try{preparar?.();await act(async()=>root.render(h(MemoryRouter,null,h(AdministracionGama,{categoriaId:categoria.id}))));await prueba()}
 finally{await act(async()=>root.unmount());categoriasApi.obtener=originales.categoria;catalogoApi.capacidades=originales.capacidades;gamasApi.porCategoria=originales.gama;gamasApi.plantilla=originales.plantilla;gamasApi.crearElemento=originales.crear;gamasApi.editarElemento=originales.editar}
}

test('página real: fallo de formulario no aparece en página ni se hereda al abrir otra edición',async()=>conPagina(async()=>{
 await clic(boton('Estructura'))
 const seccion=Array.from(document.querySelectorAll('section')).find(s=>s.querySelector('h2')?.textContent==='Grupos de filas');assert.ok(seccion)
 await clic(boton('Agregar grupo',seccion))
 const [codigo,nombre]=Array.from(document.querySelectorAll<HTMLInputElement>('dialog input'))
 await act(async()=>{cambiar(codigo,'e85-sintetico');cambiar(nombre,'Cuña sintética E85')});await enviar()
 const dialogo=document.querySelector('dialog')!;assert.equal(dialogo.querySelector('[role="alert"]')?.textContent,'Fallo sintético exclusivo del formulario')
 assert.equal(Array.from(document.querySelectorAll('[role="alert"]')).filter(n=>!dialogo.contains(n)).length,0)
 assert.equal(nombre.value,'Cuña sintética E85');assert.equal(codigo.value,'e85-sintetico')
 await clic(boton('Cancelar',dialogo));assert.equal(document.querySelector('[role="alert"]'),null)
 const fila=Array.from(document.querySelectorAll('tr')).find(r=>r.textContent?.includes('Fila sintética inicial'));assert.ok(fila);await clic(boton('Editar',fila))
 assert.equal(document.querySelector('[role="alert"]'),null);assert.equal(document.querySelector<HTMLInputElement>('dialog input')!.value,'Fila sintética inicial')
},()=>{gamasApi.crearElemento=async()=>{throw new ErrorApi(400,'Fallo sintético exclusivo del formulario')}}))

test('página real: conflicto409 conserva borrador y bloquea nuevas escrituras hasta recargar',async()=>{
 let escrituras=0
 await conPagina(async()=>{
  const dialogo=await abrirFila(),nombre=dialogo.querySelector<HTMLInputElement>('input')!
  await act(async()=>cambiar(nombre,'Nombre de borrador tras conflicto'));await enviar()
  assert.ok(document.querySelector('dialog'));assert.equal(nombre.value,'Nombre de borrador tras conflicto')
  assert.equal(dialogo.querySelector('fieldset')?.disabled,true);assert.equal(boton('Guardar',dialogo).disabled,true)
  assert.match(document.querySelector('main > [role="alert"]')!.textContent!,/Versión sintética en conflicto.*Recarga la gama/)
  assert.equal(escrituras,1);assert.equal(boton('Recargar').disabled,false)
 },()=>{gamasApi.editarElemento=async()=>{escrituras++;throw new ErrorApi(409,'Versión sintética en conflicto')}})
})

test('página real: escritura exitosa y recarga fallida avisan persistencia sin repetir escritura',async()=>{
 let lecturas=0,escrituras=0
 await conPagina(async()=>{
  const dialogo=await abrirFila();await act(async()=>cambiar(dialogo.querySelector<HTMLInputElement>('input')!,'Nombre sintético guardado'));await enviar()
  assert.equal(document.querySelector('dialog'),null)
  const alerta=document.querySelector('main > [role="alert"]')!.textContent!
  assert.equal(alerta,'El cambio se guardó, pero no se pudo actualizar la vista. Recarga antes de continuar.')
  assert.equal(document.body.textContent?.includes('Detalle sintético de lectura'),false)
  assert.equal(escrituras,1);assert.equal(lecturas,2);assert.equal(boton('Editar gama').disabled,true)
  await clic(boton('Editar gama'));assert.equal(escrituras,1);assert.equal(document.querySelector('dialog'),null)
 },()=>{gamasApi.editarElemento=async()=>{escrituras++;return {} as never};gamasApi.porCategoria=async()=>{if(++lecturas>1)throw new ErrorApi(503,'Detalle sintético de lectura');return structuredClone(gama)}})
})

test('página real: error inicial de carga permanece separado y se limpia al recargar con éxito',async()=>{
 let lecturas=0
 await conPagina(async()=>{
  assert.equal(document.querySelector('main > [role="alert"]')?.textContent,'Fallo sintético de carga inicial')
  assert.equal(document.querySelector('dialog'),null)
  await clic(boton('Recargar'));assert.equal(document.querySelector('[role="alert"]'),null)
  assert.ok(boton('Editar gama'));assert.equal(lecturas,2)
 },()=>{categoriasApi.obtener=async()=>{if(++lecturas===1)throw new ErrorApi(503,'Fallo sintético de carga inicial');return categoria}})
})
