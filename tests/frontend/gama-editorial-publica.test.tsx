import assert from 'node:assert/strict'
import { test } from 'node:test'
import { registerHooks } from 'node:module'
import React, { act } from 'react'
import { JSDOM } from 'jsdom'
import type { GamaPublica } from '../../src/shared/publico/gamas'
registerHooks({load(url,c,next){return url.endsWith('.css')?{format:'module',source:'',shortCircuit:true}:next(url,c)}})
const dom=new JSDOM('<div id="root"></div>',{url:'http://localhost:4175'})
Object.assign(globalThis,{window:dom.window,document:dom.window.document,HTMLElement:dom.window.HTMLElement,React,IS_REACT_ACT_ENVIRONMENT:true})
Object.defineProperty(globalThis,'navigator',{value:dom.window.navigator,configurable:true})
const {createRoot}=await import('react-dom/client')
const {MemoryRouter}=await import('react-router-dom')
const {TablaGamaPublica}=await import('../../src/frontend/features/publico/presentation/gama-categoria-publica')
const {presentacionGamaPublica}=await import('../../src/frontend/features/publico/presentation/resumen-gama-publica')
const gama:GamaPublica={id:'sintetica',categoriaId:'sintetica',productoId:'sintetico',titulo:'Gama sintética',descripcion:'Introducción editorial',imagen:null,gruposColumnas:[],gruposFilas:[{id:'familia',nombre:'Familia técnica',codigo:'familia',orden:0}],columnas:[{id:'marca',grupoId:null,nombre:'Marca',unidadMedida:null,tipoDato:'texto',orden:0,rolPublico:'fabricante'},{id:'paso',grupoId:null,nombre:'Paso',unidadMedida:'mm',tipoDato:'numero',orden:1}],filas:[{id:'fila',grupoId:'familia',nombre:'Perfil sintético',codigo:'S',descripcion:null,enlaceDetalle:null,orden:0},{id:'libre',grupoId:null,nombre:'Sin asociación',codigo:'L',descripcion:null,enlaceDetalle:null,orden:1}],valores:[{filaId:'fila',columnaId:'marca',valor:'Origen conservado'},{filaId:'fila',columnaId:'paso',valor:'8'},{filaId:'libre',columnaId:'paso',valor:'14'}]}
const marcas=[{id:'m',nombre:'Marca asignada',slug:'m',logo:null,orden:0}]

function soloSeries(cantidad=61):GamaPublica{
 const filas=Array.from({length:cantidad},(_,i)=>({id:'s'+i,grupoId:i===0?null:'familia',codigo:'serie-'+i,nombre:'SERIE-'+String(i).padStart(3,'0'),descripcion:null,enlaceDetalle:null,orden:i}))
 return{...gama,columnas:[{id:'serie',grupoId:null,nombre:'Serie',unidadMedida:null,tipoDato:'texto',orden:0,rolPublico:'perfil'}],filas,valores:filas.map(f=>({filaId:f.id,columnaId:'serie',valor:f.nombre}))}
}
test('solo series exige configuración explícita y no oculta datos incompletos o adicionales',()=>{
 const s=soloSeries(2);assert(presentacionGamaPublica(s).soloSeries)
 for(const cambio of[
  {...s,columnas:s.columnas.map(c=>({...c,unidadMedida:'mm'}))},
  {...s,columnas:s.columnas.map(c=>({...c,rolPublico:'dato' as const}))},
  {...s,columnas:s.columnas.map(c=>({...c,tipoDato:'numero' as const}))},
  {...s,valores:s.valores.slice(1)},
  {...s,valores:s.valores.map(v=>({...v,valor:'Otra información'}))},
  {...s,columnas:[...s.columnas,{...s.columnas[0],id:'otro',rolPublico:'dato' as const}]},
  {...s,filas:s.filas.map(f=>({...f,descripcion:'Información que conservar'}))},
  {...s,filas:s.filas.map(f=>({...f,enlaceDetalle:'/detalle'}))},
 ])assert.equal(presentacionGamaPublica(cambio).soloSeries,false)
})
test('series sin medidas conservan orden, agrupación, búsqueda global y Mostrar más',async()=>{
 const s=soloSeries(),antes=JSON.stringify(s),root=createRoot(document.getElementById('root')!)
 try{
  await act(async()=>root.render(<MemoryRouter><TablaGamaPublica gama={s} marcas={marcas}/></MemoryRouter>))
  assert.equal(document.querySelectorAll('table,.gama-tabla-scroll,.gama-orientacion').length,0)
  assert.equal(document.querySelectorAll('.gama-series-lista li').length,61)
  assert.equal(document.querySelector('.gama-series-lista li')?.textContent,'SERIE-001')
  assert.equal(document.querySelectorAll('.gama-series-titulo').length,1)
  assert(!document.querySelector('.gama-series')?.textContent?.includes('Sin grupo'))
  assert.equal(document.querySelector('.gama-buscar')?.firstChild?.textContent,'Buscar serie')
  assert(!Array.from(document.querySelectorAll('button')).some(x=>/Mostrar más/.test(x.textContent??'')))
  const input=document.querySelector<HTMLInputElement>('.gama-buscar input')!,setter=Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype,'value')!.set!
  await act(async()=>{setter.call(input,'SERIE-060');input.dispatchEvent(new dom.window.Event('input',{bubbles:true}));input.dispatchEvent(new dom.window.Event('change',{bubbles:true}))})
  assert.deepEqual(Array.from(document.querySelectorAll('.gama-series-lista li')).map(x=>x.textContent),['SERIE-060'])
  await act(async()=>{setter.call(input,'sin-coincidencia');input.dispatchEvent(new dom.window.Event('input',{bubbles:true}))})
  assert.equal(document.querySelectorAll('.gama-series-lista li').length,0);assert.match(document.body.textContent??'',/No hay series para esta búsqueda/)
  assert.equal(JSON.stringify(s),antes)
 }finally{await act(async()=>root.unmount())}
})

test('familias completas, filtro combinado y búsqueda de series fuera del bloque inicial',async()=>{
 const base=soloSeries(90),grupos=Array.from({length:10},(_,i)=>({id:'familia'+i,nombre:'Familia '+i,codigo:'familia-'+i,orden:i})),s:GamaPublica={...base,gruposFilas:grupos,filas:base.filas.map((f,i)=>({...f,grupoId:grupos[Math.floor(i/9)].id}))},antes=JSON.stringify(s),root=createRoot(document.getElementById('root')!)
 const cambiar=async(input:HTMLInputElement,valor:string)=>act(async()=>{Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype,'value')!.set!.call(input,valor);input.dispatchEvent(new dom.window.Event('input',{bubbles:true}))})
 try{
  await act(async()=>root.render(<MemoryRouter><TablaGamaPublica gama={s}/></MemoryRouter>))
  assert.equal(document.querySelectorAll('.gama-series-grupo').length,8)
  assert.equal(document.querySelectorAll('.gama-series-lista li').length,72)
  assert(Array.from(document.querySelectorAll('.gama-series-lista')).every(l=>l.children.length===9))
  const input=document.querySelector<HTMLInputElement>('.gama-buscar input')!,select=document.querySelector('select')!
  assert(select);assert.equal(select.getAttribute('aria-label'),'Familia');assert.equal(select.options.length,11)
  await cambiar(input,'SERIE-089');assert.deepEqual(Array.from(document.querySelectorAll('.gama-series-lista li')).map(x=>x.textContent),['SERIE-089'])
  await act(async()=>{select.value='familia0';select.dispatchEvent(new dom.window.Event('change',{bubbles:true}))})
  assert.equal(document.querySelectorAll('.gama-series-lista li').length,0)
  await cambiar(input,'');assert.equal(document.querySelectorAll('.gama-series-lista li').length,9)
  await act(async()=>{select.value='';select.dispatchEvent(new dom.window.Event('change',{bubbles:true}))})
  assert.equal(document.querySelectorAll('.gama-series-lista li').length,72)
  const mas=Array.from(document.querySelectorAll('button')).find(x=>x.textContent==='Mostrar más familias')!;assert(mas)
  await act(async()=>mas.click());assert.equal(document.querySelectorAll('.gama-series-lista li').length,90)
  assert.equal(JSON.stringify(s),antes)
 }finally{await act(async()=>root.unmount())}
})

test('tabla compacta para nueve o diez columnas visibles conserva cabeceras, grupos y valores',async()=>{
 const root=createRoot(document.getElementById('root')!)
 try{
  for(const cantidad of [8,9,10,11]){
   const columnas:GamaPublica['columnas']=Array.from({length:cantidad},(_,i)=>({id:'dato'+i,grupoId:'medidas',nombre:'Medida '+i,unidadMedida:'mm',tipoDato:i===0?'texto':'numero',orden:i}))
   const ejemplo:GamaPublica={...gama,columnas,gruposColumnas:[{id:'medidas',nombre:'Medidas técnicas',codigo:'medidas',orden:0}],valores:columnas.map((c,i)=>({filaId:'fila',columnaId:c.id,valor:String(i)}))}
   await act(async()=>root.render(<MemoryRouter><TablaGamaPublica gama={ejemplo}/></MemoryRouter>))
   const tabla=document.querySelector('table')!
   const compacta=cantidad===9||cantidad===10
   assert.equal(tabla.classList.contains('gama-tabla-compacta'),compacta)
   assert.equal(tabla.querySelectorAll('colgroup').length,0)
   assert.equal(tabla.querySelector('thead th.gama-columna-seccion')?.textContent,'Sección')
   assert.equal(tabla.firstElementChild?.tagName,'CAPTION')
   assert.equal(tabla.querySelector('caption')?.textContent,gama.titulo+' · Especificaciones técnicas')
   assert.equal(tabla.querySelector('th[scope="colgroup"]')?.getAttribute('colspan'),String(cantidad))
   assert.equal(tabla.querySelector('th[scope="rowgroup"]')?.getAttribute('colspan'),String(cantidad+1))
   assert.equal(tabla.querySelectorAll('.gama-unidad').length,cantidad)
   assert.deepEqual(Array.from(tabla.querySelectorAll('tbody tr:has(td)')).map(f=>Array.from(f.querySelectorAll('td')).map(c=>c.textContent)),[columnas.map((_,i)=>String(i)),columnas.map(()=>'—')])
  }
 }finally{await act(async()=>root.unmount())}
})
test('orden editorial explícito, marcas únicas y tabla íntegra sin resumen ni procedencia pública',async()=>{
 const antes=JSON.stringify(gama),root=createRoot(document.getElementById('root')!)
 try{await act(async()=>root.render(<MemoryRouter><TablaGamaPublica gama={gama} marcas={[...marcas,...marcas]}/></MemoryRouter>))
 const seccion=document.querySelector('.gama-publica')!
 assert.deepEqual(Array.from(seccion.children).slice(0,7).map(e=>e.className||e.tagName),['H2','gama-editorial','catalogo-marcas-categoria','gama-buscar','P','gama-orientacion','gama-tabla-scroll'])
 assert.equal(document.querySelector('caption>.gama-tabla-titulo')?.textContent,gama.titulo+' · Especificaciones técnicas')
 assert.equal(document.querySelectorAll('.catalogo-marcas-categoria li').length,1)
 assert.equal(document.querySelectorAll('.gama-resumen,.gama-referencia').length,0)
 for(const texto of ['elementos publicados en esta gama','Perfiles y elementos','Familias y grupos','Datos, medidas y unidades','Referencia técnica','Origen conservado','Sin grupo'])assert(!document.body.textContent?.includes(texto))
 assert.equal(document.querySelectorAll('tbody tr:has(td)').length,2)
 assert.deepEqual(Array.from(document.querySelectorAll('tbody td')).map(e=>e.textContent),['8','14'])
 assert(document.body.textContent?.includes('Familia técnica'));assert.equal(JSON.stringify(gama),antes)
 }finally{await act(async()=>root.unmount())}
})
test('descripción enriquecida vacía y marcas ausentes no crean contenedores de relleno',async()=>{
 const root=createRoot(document.getElementById('root')!)
 try{await act(async()=>root.render(<MemoryRouter><TablaGamaPublica gama={{...gama,descripcion:'<p> &nbsp; <br></p>'}}/></MemoryRouter>))
 assert.equal(document.querySelectorAll('.gama-editorial,.catalogo-marcas-categoria').length,0)
 assert.equal(document.querySelector('.gama-publica')?.children[1].className,'gama-buscar')
 }finally{await act(async()=>root.unmount())}
})


test('controles horizontales reflejan límites, cambios de ancho y limpian el observador',async()=>{
 const root=createRoot(document.getElementById('root')!)
 let desconectados=0
 const observados:Element[]=[]
 let medir=()=>{}
 class ObservadorSintetico {
  constructor(callback:()=>void){medir=callback}
  observe(elemento:Element){observados.push(elemento)}
  disconnect(){desconectados++}
 }
 Object.defineProperty(globalThis,'ResizeObserver',{value:ObservadorSintetico,configurable:true})
 try{
  await act(async()=>root.render(<MemoryRouter><TablaGamaPublica gama={gama}/></MemoryRouter>))
  const region=document.querySelector<HTMLDivElement>('.gama-tabla-scroll')!
  assert.equal(document.querySelectorAll('.gama-tabla-controles').length,0)
  assert.deepEqual(observados,[region,region.querySelector('table')])
  let ancho=300
  Object.defineProperties(region,{clientWidth:{get:()=>ancho},scrollWidth:{get:()=>1000}})
  region.scrollBy=({left}:ScrollToOptions)=>{
   region.scrollLeft=Math.max(0,Math.min(1000-ancho,region.scrollLeft+(left??0)))
   region.dispatchEvent(new window.Event('scroll'))
  }
  await act(async()=>medir())
  const izquierda=()=>document.querySelector<HTMLButtonElement>('[aria-label="Desplazar tabla a la izquierda"]')!
  const derecha=()=>document.querySelector<HTMLButtonElement>('[aria-label="Desplazar tabla a la derecha"]')!
  assert.equal(izquierda().disabled,true);assert.equal(derecha().disabled,false)
  assert.equal(derecha().getAttribute('aria-controls'),region.id)
  await act(async()=>{derecha().click();derecha().click();derecha().click()})
  assert.equal(region.scrollLeft,700)
  assert.equal(izquierda().disabled,false);assert.equal(derecha().disabled,true)
  await act(async()=>izquierda().click())
  assert.equal(region.scrollLeft,460);assert.equal(derecha().disabled,false)
  assert.deepEqual(Array.from(document.querySelectorAll('tbody td')).map(e=>e.textContent),['8','14'])
  ancho=1000;region.scrollLeft=0
  await act(async()=>window.dispatchEvent(new window.Event('resize')))
  assert.equal(document.querySelectorAll('.gama-tabla-controles').length,0)
 }finally{
  await act(async()=>root.unmount())
  assert.equal(desconectados,1)
  Reflect.deleteProperty(globalThis,'ResizeObserver')
 }
})
