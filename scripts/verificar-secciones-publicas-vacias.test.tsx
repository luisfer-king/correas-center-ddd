import assert from 'node:assert/strict'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import React, { act } from 'react'
import { createRoot } from 'react-dom/client'
import { renderToStaticMarkup } from 'react-dom/server'
import { MemoryRouter } from 'react-router-dom'
import { registerHooks } from 'node:module'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
import type { CategoriaPublica } from '../src/shared/publico/catalogo'
import type { DatosMarcoPublico } from '../src/frontend/features/publico/api/cliente-marco-publico'

registerHooks({ load(url, context, next) { return url.endsWith('.css') ? { format:'module', source:'', shortCircuit:true } : next(url,context) } })
const dom=new JSDOM('<div id="raiz"></div>',{url:'http://localhost/'})
Object.assign(globalThis,{React,window:dom.window,document:dom.window.document,HTMLElement:dom.window.HTMLElement,IS_REACT_ACT_ENVIRONMENT:true})
const fuente=(f:string)=>pathToFileURL(resolve(process.env.CC_PRUEBA_FUENTES||'.','src/frontend/features/publico/presentation',f)).href
const { hayHtmlCms, HtmlCms }=await import(fuente('html-cms.tsx'))
const { atributosConContenido }=await import(fuente('contenido-publicable.ts'))
const { CategoriaCatalogo }=await import(fuente('detalle-catalogo-publico.tsx'))
const { BloqueCatalogoInicio }=await import(fuente('bloque-catalogo-inicio.tsx'))
const datos={empresa:{nombre:'Empresa sintética',logo:null},menus:[],configuracion:{whatsapp:{activo:false,numero:'',mensaje:''}}} as unknown as DatosMarcoPublico
const categoria={id:'1',nombre:'Categoría sintética',slug:'sintetica',imagen:null,descripcion:'<p>&nbsp;<br></p>',descripcionCorta:null,uso:'  ',orden:0,producto:{id:'2',nombre:'Producto',slug:'producto',imagen:null,orden:0},atributos:[]} as CategoriaPublica
const atributo=(valor:string|boolean|null)=>({id:'3',nombre:'Dato real de prueba',descripcion:null,tipoDato:'texto' as const,valor,unidadMedida:null,orden:0,tipo:{nombre:'Tipo',slug:'tipo',icono:null}})

test('HTML visualmente vacío no genera wrapper; contenido seguro se conserva',()=>{
 for(const html of [null,'','   ','<p>&nbsp;<br></p>','<span>\u200b</span>','<script>alert(1)</script>']){assert.equal(hayHtmlCms(html),false);assert.equal(renderToStaticMarkup(<HtmlCms html={html}/>),'')}
 assert(hayHtmlCms('<p>Contenido <strong>real</strong></p>'))
 assert.match(renderToStaticMarkup(<HtmlCms html='<p>Texto<img src=x onerror=alert(1)></p>'/>),/Texto/)
})
test('ausencia de valor no oculta cero ni falso',()=>{
 assert.deepEqual(atributosConContenido([atributo(null),atributo(' '),atributo(''),atributo('0'),atributo(false)]).map((a:{valor:unknown})=>a.valor),['0',false])
})
test('categoría sin atributos no muestra título/aviso ni columna vacía',()=>{
 const html=renderToStaticMarkup(<MemoryRouter><CategoriaCatalogo categoria={categoria} datos={datos}/></MemoryRouter>)
 assert(!html.includes('Características generales'));assert(!html.includes('No hay características'));assert(!html.includes('Descripción general'));assert(!html.includes('catalogo-detalle-grid'))
})
test('categoría con contenido preserva título, valor y descripción',()=>{
 const c={...categoria,descripcion:'<p>Descripción publicada</p>',atributos:[atributo('0')]}
 const html=renderToStaticMarkup(<MemoryRouter><CategoriaCatalogo categoria={c} datos={datos}/></MemoryRouter>)
 assert.match(html,/Características generales/);assert.match(html,/>0</);assert.match(html,/Descripción publicada/)
})
test('bloque asíncrono distingue carga, vacío correcto y error',async()=>{
 for(const caso of ['vacio','error','contenido']){
  const div=document.createElement('div');document.body.append(div);const root=createRoot(div)
  let resolver!:(v:{id:string;nombre:string;slug:string}[])=>void,rechazar!:(e:Error)=>void
  const promesa=new Promise<{id:string;nombre:string;slug:string}[]>((ok,no)=>{resolver=ok;rechazar=no})
  const leer=()=>promesa
  await act(async()=>{root.render(<MemoryRouter><BloqueCatalogoInicio titulo="Sección sintética" subtitulo="Prueba" tipo="producto" lista="/products" leer={leer} datos={datos}/></MemoryRouter>)})
  assert(div.querySelector('[role=status]'))
  await act(async()=>{if(caso==='error')rechazar(new Error('Fallo sintético'));else resolver(caso==='contenido'?[{id:'1',nombre:'Elemento de prueba',slug:'prueba'}]:[])})
  if(caso==='vacio'){assert.equal(div.querySelector('section'),null);assert.equal(div.textContent,'')}
  if(caso==='error'){assert(div.querySelector('[role=alert]'));assert.match(div.textContent!,/Reintentar/)}
  if(caso==='contenido')assert.match(div.textContent!,/Elemento de prueba/)
  await act(async()=>root.unmount());div.remove()
 }
})
