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
const gama:GamaPublica={id:'sintetica',categoriaId:'sintetica',productoId:'sintetico',titulo:'Gama sintética',descripcion:'Introducción editorial',imagen:null,gruposColumnas:[],gruposFilas:[{id:'familia',nombre:'Familia técnica',codigo:'familia',orden:0}],columnas:[{id:'marca',grupoId:null,nombre:'Marca',unidadMedida:null,tipoDato:'texto',orden:0,rolPublico:'fabricante'},{id:'paso',grupoId:null,nombre:'Paso',unidadMedida:'mm',tipoDato:'numero',orden:1}],filas:[{id:'fila',grupoId:'familia',nombre:'Perfil sintético',codigo:'S',descripcion:null,enlaceDetalle:null,orden:0},{id:'libre',grupoId:null,nombre:'Sin asociación',codigo:'L',descripcion:null,enlaceDetalle:null,orden:1}],valores:[{filaId:'fila',columnaId:'marca',valor:'Origen conservado'},{filaId:'fila',columnaId:'paso',valor:'8'},{filaId:'libre',columnaId:'paso',valor:'14'}]}
const marcas=[{id:'m',nombre:'Marca asignada',slug:'m',logo:null,orden:0}]
test('orden editorial explícito, marcas únicas y tabla íntegra sin resumen ni procedencia pública',async()=>{
 const antes=JSON.stringify(gama),root=createRoot(document.getElementById('root')!)
 try{await act(async()=>root.render(<MemoryRouter><TablaGamaPublica gama={gama} marcas={[...marcas,...marcas]}/></MemoryRouter>))
 const seccion=document.querySelector('.gama-publica')!
 assert.deepEqual(Array.from(seccion.children).slice(0,7).map(e=>e.className||e.tagName),['H2','gama-editorial','catalogo-marcas-categoria','gama-buscar','P','gama-orientacion','gama-tabla-scroll'])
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
