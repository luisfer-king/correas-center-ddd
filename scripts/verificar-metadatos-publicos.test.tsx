import assert from 'node:assert/strict'
import {test} from 'node:test'
import React,{act} from 'react'
import {JSDOM} from 'jsdom'
import {createRoot} from 'react-dom/client'
import {MemoryRouter,useNavigate} from 'react-router-dom'
import {resolve} from 'node:path'
import {pathToFileURL} from 'node:url'
const base=process.env.CC_PRUEBA_FUENTES||'.'
const {urlMetadatos,leerSeoPublico}=await import(pathToFileURL(resolve(base,'src/shared/publico/metadatos.ts')).href)
const {MetadatosPublicos}=await import(pathToFileURL(resolve(base,'src/frontend/features/publico/presentation/metadatos-publicos.tsx')).href)
test('URLs SEO rechazan destinos locales, credenciales y objetos firmados',()=>{
 for(const s of['http://localhost:4175/a','https://localhost/a','https://127.0.0.1/a','https://usuario:clave@example.com','javascript:alert(1)','https://example.com/storage/v1/object/sign/a','https://example.com/img?token=privado'])assert.equal(urlMetadatos(s),null)
 assert.equal(urlMetadatos('/products/a','https://correascenter.com'),'https://correascenter.com/products/a')
})
test('configuración CMS expone solo campos SEO declarados, sin valores privados',()=>{
 const s=leerSeoPublico(new Map([['smtp_password','no-publicar'],['seo_url_sitio','https://correascenter.com'],['seo_paginas',JSON.stringify({'/products':{titulo:'Título configurado',descripcion:'Texto real',password:'no-publicar'},'/portal':{titulo:'No'},'/PORTAL/acceso':{titulo:'Tampoco'}})]]))
 assert.equal(s.urlSitio,'https://correascenter.com');assert.equal(s.paginas['/products'].titulo,'Título configurado');assert(!JSON.stringify(s).includes('no-publicar'));assert(!s.paginas['/portal']);assert(!s.paginas['/PORTAL/acceso'])
 assert.equal(leerSeoPublico(new Map([['seo_paginas','{inválido']])),undefined)
})
test('etiquetas únicas, actuales y sin datos de la ruta anterior al navegar',async()=>{
 const dom=new JSDOM('<html lang="en"><head><meta name="description" content="anterior"><meta name="description" content="duplicada"><meta name="robots" content="index,follow"></head><body><main id="contenido-publico" data-meta-ruta="/products/a" data-meta-empresa="Correas Center"><header><h1>Producto A</h1><p>Descripción A</p><img src="/a.png"></header></main><div id="root"></div></body></html>',{url:'http://localhost:4175/products/a'})
 Object.assign(globalThis,{React,window:dom.window,document:dom.window.document,MutationObserver:dom.window.MutationObserver,IS_REACT_ACT_ENVIRONMENT:true})
 let navegar!:(s:string)=>void
 function Navegacion(){navegar=useNavigate();return null}
 const root=createRoot(document.getElementById('root')!)
 try{
  await act(async()=>root.render(<MemoryRouter initialEntries={['/products/a']}><MetadatosPublicos/><Navegacion/></MemoryRouter>))
  assert.equal(document.head.querySelectorAll('meta[name=description]').length,1);assert.equal(document.title,'Producto A | Correas Center')
  assert.equal(document.head.querySelector('link[rel=canonical]')?.getAttribute('href'),'https://correascenter.com/products/a')
  assert.equal(document.head.querySelector('meta[property="og:image"]')?.getAttribute('content'),'https://correascenter.com/a.png')
  assert.equal(document.documentElement.lang,'es-BO');assert.match(document.head.querySelector('meta[name=robots]')!.getAttribute('content')!,/noindex/)
  await act(async()=>navegar('/services/b'))
  assert(!document.title.includes('Producto A'));assert.equal(document.head.querySelector('meta[name=description]'),null);assert.equal(document.head.querySelector('meta[property="og:image"]'),null)
  await act(async()=>{const main=document.getElementById('contenido-publico')!;main.dataset.metaRuta='/services/b';main.querySelector('h1')!.textContent='Servicio B';main.querySelector('p')!.textContent='Descripción B';main.querySelector('img')!.remove();await Promise.resolve()})
  assert.equal(document.title,'Servicio B | Correas Center');assert.equal(document.head.querySelector('meta[name=description]')?.getAttribute('content'),'Descripción B')
  await act(async()=>{const main=document.getElementById('contenido-publico')!;main.innerHTML='<section class="catalogo-vacio"><h2>Recurso no disponible</h2></section>';await Promise.resolve()})
  assert.equal(document.head.querySelector('link[rel=canonical]'),null);assert.equal(document.head.querySelector('meta[property="og:url"]'),null)
  await act(async()=>navegar('/PORTAL/acceso?recuperacion=1&code=sintetico'))
  assert.equal(document.head.querySelector('link[rel=canonical]'),null);assert.equal(document.head.querySelector('meta[property="og:url"]'),null);assert.equal(document.head.querySelector('meta[name=description]'),null);assert.equal(document.head.querySelector('meta[name=robots]')?.getAttribute('content'),'noindex,nofollow')
  assert(!document.head.innerHTML.includes('code='));assert(!document.head.innerHTML.includes('Descripción B'))
 }finally{await act(async()=>root.unmount());dom.window.close()}
})
