import assert from 'node:assert/strict'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { act, createElement as h } from 'react'
import type { Gama } from '../../src/frontend/features/catalog/api/tipos-gamas'
import type { EjecutarGama } from '../../src/frontend/features/catalog/presentation/gamas/controles-gamas'

const dom=new JSDOM('<div id="root"></div>',{url:'http://localhost:4175'})
Object.assign(globalThis,{window:dom.window,document:dom.window.document,HTMLElement:dom.window.HTMLElement,IS_REACT_ACT_ENVIRONMENT:true})
dom.window.HTMLDialogElement.prototype.showModal=function(){this.open=true}
dom.window.HTMLDialogElement.prototype.close=function(){this.open=false}
const {createRoot}=await import('react-dom/client')
const {FormularioElementoGama}=await import('../../src/frontend/features/catalog/presentation/gamas/formulario-elemento-gama')
const {codigoGamaValido,patronCodigoGama}=await import('../../src/frontend/features/catalog/presentation/gamas/codigo-gama')
const {useOperacionFormularioGama}=await import('../../src/frontend/features/catalog/presentation/gamas/operacion-formulario-gama')
const {gamasApi}=await import('../../src/frontend/features/catalog/api/gamas')
const gama={id:'e85-gama-sintetica',version:'2026-10-23T00:00:00.000Z',gruposFilas:[],gruposColumnas:[],columnas:[],filas:[],valores:[]} as unknown as Gama
const diferido=<T,>()=>{let resolver!:(valor:T)=>void;const promesa=new Promise<T>(r=>resolver=r);return {promesa,resolver}}
const ejecutarError:EjecutarGama=async(_accion,_mensaje,opciones)=>{opciones?.alError('Fallo sintético de guardado.');return false}

function cambiar(campo:HTMLInputElement,valor:string){Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype,'value')!.set!.call(campo,valor);campo.dispatchEvent(new dom.window.Event('input',{bubbles:true}))}

test('código técnico ASCII y patrón HTML /v conservan guiones; ñ solo en nombre',()=>{
 const patron=new RegExp(`^(?:${patronCodigoGama})$`,'v')
 for(const codigo of ['correas-trapezoidales-cuna-estrecha','grupo_1','a']){assert.equal(codigoGamaValido(codigo),true);assert.equal(patron.test(codigo),true)}
 for(const codigo of ['correas-trapezoidales-cuña-estrecha','á','_grupo','-grupo','A','a'.repeat(81),'']){assert.equal(codigoGamaValido(codigo),false);assert.equal(patron.test(codigo),false)}
})

test('código inválido muestra error de campo y conserva nombre Unicode sin llamar API',async()=>{
 const root=createRoot(document.getElementById('root')!);let llamadas=0
 const ejecutar:EjecutarGama=async()=>{llamadas++;return true}
 try{
  await act(async()=>root.render(h(FormularioElementoGama,{gama,recurso:'grupos-filas',elemento:null,atributos:[],cerrar:()=>{},ejecutar,bloqueado:false,ocupado:false})))
  const [codigo,nombre]=Array.from(document.querySelectorAll('input'))
  await act(async()=>{cambiar(codigo,'correas-cuña');cambiar(nombre,'Correas de Cuña Estrecha')})
  await act(async()=>document.querySelector('form')!.dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true})))
  assert.equal(llamadas,0);assert.equal(codigo.getAttribute('aria-invalid'),'true');assert.match(document.querySelector('[role="alert"]')!.textContent!,/sin tildes ni ñ/)
  assert.equal(nombre.value,'Correas de Cuña Estrecha');const ids=codigo.getAttribute('aria-describedby')!.split(' ');assert.equal(ids.length,2);ids.forEach(id=>assert.ok(document.getElementById(id)))
 }finally{await act(async()=>root.unmount())}
})

test('fallo de guardado conserva borrador y cerrar/reabrir no hereda error',async()=>{
 const root=createRoot(document.getElementById('root')!)
 const props={gama,recurso:'grupos-filas' as const,elemento:null,atributos:[],cerrar:()=>{},ejecutar:ejecutarError,bloqueado:false,ocupado:false}
 try{
  await act(async()=>root.render(h(FormularioElementoGama,{...props,key:'primero'})))
  const [codigo,nombre]=Array.from(document.querySelectorAll('input'))
  await act(async()=>{cambiar(codigo,'e85-sintetico');cambiar(nombre,'Cuña sintética')})
  await act(async()=>document.querySelector('form')!.dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true})))
  assert.match(document.body.textContent!,/Fallo sintético/);assert.equal(nombre.value,'Cuña sintética');assert.equal(codigo.value,'e85-sintetico')
  await act(async()=>root.render(null));await act(async()=>root.render(h(FormularioElementoGama,{...props,key:'segundo'})))
  assert.equal(document.querySelector('[role="alert"]'),null);assert.equal(document.querySelector('input')!.value,'')
 }finally{await act(async()=>root.unmount())}
})

test('respuesta tardía de formulario desmontado no contamina siguiente operación ni la cierra',async()=>{
 const root=createRoot(document.getElementById('root')!),d=diferido<boolean>();let operacion!:ReturnType<typeof useOperacionFormularioGama>,resultado!:Promise<boolean>
 const ejecutar:EjecutarGama=async(_accion,_mensaje,opciones)=>{await d.promesa;opciones?.alError('Respuesta vieja');return true}
 function Lector(){operacion=useOperacionFormularioGama(ejecutar);return h('p',null,operacion.error||'limpio')}
 try{
  await act(async()=>root.render(h(Lector,{key:'anterior'})));await act(async()=>{resultado=operacion.guardar(async()=>{},'ok')})
  await act(async()=>root.render(h(Lector,{key:'actual'})));await act(async()=>d.resolver(true))
  assert.equal(await resultado,false);assert.equal(document.body.textContent,'limpio')
 }finally{await act(async()=>root.unmount())}
})

test('código existente no se envía en edición; opcionales vacíos son null',async()=>{
 const root=createRoot(document.getElementById('root')!),original=gamasApi.editarElemento;let cuerpo:unknown,cerrado=false
 gamasApi.editarElemento=async(_id,_version,_recurso,_elemento,payload)=>{cuerpo=payload;return {} as never}
 const ejecutar:EjecutarGama=async(accion)=>{await accion();return true}
 const fila={id:'fila-sintetica',codigo:'inmutable',nombre:'Cuña sintética',grupoId:null,descripcion:null,enlaceDetalle:null,estado:'activo' as const,orden:1,gamaId:gama.id,creadoEn:'',actualizadoEn:''}
 try{
  await act(async()=>root.render(h(FormularioElementoGama,{gama,recurso:'filas',elemento:fila,atributos:[],cerrar:()=>{cerrado=true},ejecutar,bloqueado:false,ocupado:false})))
  await act(async()=>document.querySelector('form')!.dispatchEvent(new dom.window.Event('submit',{bubbles:true,cancelable:true})))
  assert.deepEqual(cuerpo,{nombre:'Cuña sintética',grupoId:null,descripcion:null,enlaceDetalle:null});assert.equal(cerrado,true);assert.equal(document.querySelector('[role="alert"]'),null)
 }finally{await act(async()=>root.unmount());gamasApi.editarElemento=original}
})


test('un guardado correcto posterior limpia únicamente el error de su operación',async()=>{
 const root=createRoot(document.getElementById('root')!);let operacion!:ReturnType<typeof useOperacionFormularioGama>,numero=0
 const ejecutar:EjecutarGama=async(_accion,_mensaje,opciones)=>{if(++numero===1){opciones?.alError('Fallo anterior');return false}return true}
 function Lector(){operacion=useOperacionFormularioGama(ejecutar);return h('p',null,operacion.error||'limpio')}
 try{
  await act(async()=>root.render(h(Lector)))
  await act(async()=>{assert.equal(await operacion.guardar(async()=>{},'ok'),false)})
  assert.equal(document.body.textContent,'Fallo anterior')
  await act(async()=>{assert.equal(await operacion.guardar(async()=>{},'ok'),true)})
  assert.equal(document.body.textContent,'limpio')
 }finally{await act(async()=>root.unmount())}
})


test('doble submit no invalida el error de la primera solicitud en vuelo',async()=>{
 const root=createRoot(document.getElementById('root')!),d=diferido<boolean>();let operacion!:ReturnType<typeof useOperacionFormularioGama>,llamadas=0,primero!:Promise<boolean>
 const ejecutar:EjecutarGama=async(_accion,_mensaje,opciones)=>{llamadas++;await d.promesa;opciones?.alError('Fallo de la solicitud vigente');return false}
 function Lector(){operacion=useOperacionFormularioGama(ejecutar);return h('p',null,operacion.error||'limpio')}
 try{
  await act(async()=>root.render(h(Lector)))
  await act(async()=>{primero=operacion.guardar(async()=>{},'ok');assert.equal(await operacion.guardar(async()=>{},'ok'),false)})
  await act(async()=>d.resolver(false));assert.equal(await primero,false)
  assert.equal(llamadas,1);assert.equal(document.body.textContent,'Fallo de la solicitud vigente')
 }finally{await act(async()=>root.unmount())}
})
