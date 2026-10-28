import assert from 'node:assert/strict'
import { test } from 'node:test'
import { registerHooks } from 'node:module'
import React, { act } from 'react'
import { JSDOM } from 'jsdom'
registerHooks({load(url,c,next){return url.endsWith('.css')?{format:'module',source:'',shortCircuit:true}:next(url,c)}})
const dom=new JSDOM('<button id="fuera">Fuera</button><div id="root"></div>',{url:'http://localhost:4175',pretendToBeVisual:true})
Object.assign(globalThis,{window:dom.window,document:dom.window.document,HTMLElement:dom.window.HTMLElement,React,IS_REACT_ACT_ENVIRONMENT:true})
Object.defineProperty(globalThis,'navigator',{value:dom.window.navigator,configurable:true})
dom.window.HTMLDialogElement.prototype.showModal=function(){this.open=true;this.querySelector('button')?.focus()}
dom.window.HTMLDialogElement.prototype.close=function(){this.open=false}
const {createRoot}=await import('react-dom/client')
const {MemoryRouter}=await import('react-router-dom')
const {ListadoCms}=await import('../../src/frontend/features/cms/presentation/listado-cms')
const {ProveedorCapacidadesCms}=await import('../../src/frontend/features/cms/presentation/capacidades-cms')
import type { ConfiguracionVistaCms } from '../../src/frontend/features/cms/presentation/listado-cms'
import type { CapacidadesCms } from '../../src/frontend/features/cms/api/modelos-cms'
const recursos=['tipos_seccion','contenidos_seccion','metadata_seccion','menus','items_menu','elementos_footer','configuracion_sitio','pasos_wizard','registros_cms','contenidos_registro']
const capacidades:CapacidadesCms={verEliminados:false,recursos:Object.fromEntries(recursos.map(r=>[r,{leer:true,gestionar:true}])) as CapacidadesCms['recursos']}
const fila={id:'prueba-foco',nombre:'Registro sintético',estado:'activo',orden:1,actualizadoEn:'2026-10-28T12:00:00.000Z'}
function boton(nombre:string){const b=Array.from(document.querySelectorAll('button')).find(e=>e.textContent===nombre);assert(b,'Falta '+nombre);return b}
async function siguienteFrame(){await act(async()=>new Promise<void>(r=>window.requestAnimationFrame(()=>r())))}
async function montar(obtener:ConfiguracionVistaCms['api']['obtener']){
 const root=createRoot(document.getElementById('root')!)
 const config:ConfiguracionVistaCms={recurso:'menus',ruta:'prueba-foco',titulo:'Prueba de foco',crear:[],editar:[],filtros:[],api:{listar:async()=>[fila],obtener,crear:async()=>fila,editar:async()=>fila,accion:async()=>fila}}
 await act(async()=>root.render(<MemoryRouter><ProveedorCapacidadesCms datos={capacidades}><ListadoCms configuracion={config}/></ProveedorCapacidadesCms></MemoryRouter>))
 return root
}
test('edición asíncrona devuelve foco al disparador tras perderlo al deshabilitarse',async()=>{
 let resolver!:(valor:typeof fila)=>void
 const root=await montar(()=>new Promise(r=>{resolver=r}))
 try{
  const editar=boton('Editar');editar.focus()
  await act(async()=>editar.click());assert(editar.disabled);editar.blur()
  await act(async()=>resolver(fila));assert(document.querySelector('dialog[open]'));assert.equal(document.activeElement?.textContent,'✕')
  await act(async()=>boton('Cancelar').click());await siguienteFrame();assert.equal(document.querySelector('dialog'),null);assert.equal(document.activeElement,editar)
 }finally{await act(async()=>root.unmount())}
})
test('fallo de apertura no deja el foco perdido ni abre un formulario',async()=>{
 let rechazar!:(e:Error)=>void
 const root=await montar(()=>new Promise((_,r)=>{rechazar=r}))
 try{const editar=boton('Editar');editar.focus();await act(async()=>editar.click());editar.blur();await act(async()=>rechazar(new Error('Fallo sintético de lectura')));await siguienteFrame();assert.equal(document.querySelector('dialog'),null);assert.equal(document.activeElement,editar);assert.match(document.querySelector('[role=alert]')?.textContent??'',/Fallo sintético/)}finally{await act(async()=>root.unmount())}
})
test('desmontaje con apertura pendiente no roba el foco a la pantalla siguiente',async()=>{
 let resolver!:(valor:typeof fila)=>void
 const root=await montar(()=>new Promise(r=>{resolver=r}))
 const editar=boton('Editar');editar.focus();await act(async()=>editar.click());editar.blur();await act(async()=>root.unmount());const fuera=document.getElementById('fuera')!;fuera.focus();await act(async()=>resolver(fila));assert.equal(document.activeElement,fuera);assert.equal(document.querySelector('dialog'),null)
})
test('crear y cancelar conservan el foco del botón de creación',async()=>{
 const root=await montar(async()=>fila)
 try{const crear=boton('Crear nuevo');crear.focus();await act(async()=>crear.click());assert(document.querySelector('dialog[open]'));await act(async()=>boton('Cancelar').click());await siguienteFrame();assert.equal(document.activeElement,crear)}finally{await act(async()=>root.unmount())}
})
test('cerrar no roba foco que el usuario ya movió a otro control',async()=>{
 const root=await montar(async()=>fila)
 try{const editar=boton('Editar');editar.focus();await act(async()=>editar.click());await act(async()=>boton('Cancelar').click());const buscar=document.querySelector<HTMLInputElement>('input[type=search]')!;buscar.focus();await siguienteFrame();assert.equal(document.activeElement,buscar)}finally{await act(async()=>root.unmount())}
})
