import assert from 'node:assert/strict'
import { test } from 'node:test'
import { registerHooks } from 'node:module'
import React,{act} from 'react'
import { JSDOM } from 'jsdom'
import { ordenarElementosGama, agruparElementosGama } from '../src/shared/gamas-presentacion'
import type { Gama } from '../src/frontend/features/catalog/api/tipos-gamas'
import type { GamaPublica } from '../src/shared/publico/gamas'
registerHooks({load(url,c,next){return url.endsWith('.css')?{format:'module',source:'',shortCircuit:true}:next(url,c)}})
const dom=new JSDOM('<div id="root"></div>',{url:'http://localhost:4175'})
Object.assign(globalThis,{window:dom.window,document:dom.window.document,HTMLElement:dom.window.HTMLElement,React,IS_REACT_ACT_ENVIRONMENT:true})
Object.defineProperty(globalThis,'navigator',{value:dom.window.navigator,configurable:true})
const {createRoot}=await import('react-dom/client')
const {MemoryRouter}=await import('react-router-dom')
const {TablaValoresGama}=await import('../src/frontend/features/catalog/presentation/gamas/tabla-valores-gama')
const {TablaGamaPublica}=await import('../src/frontend/features/publico/presentation/gama-categoria-publica')
const grupos=[{id:'b',nombre:'Segundo',codigo:'B',orden:2},{id:'a',nombre:'Primero',codigo:'A',orden:1}]
const filas=Array.from({length:62},(_,i)=>({id:String(i).padStart(3,'0'),grupoId:i%2?'a':'b',codigo:'F'+i,nombre:'Fila '+i,orden:62-i,descripcion:null,enlaceDetalle:null}))
const columnas=[{id:'cb',grupoId:'b',nombre:'B',unidadMedida:null,tipoDato:'texto' as const,orden:1},{id:'ca',grupoId:'a',nombre:'A',unidadMedida:null,tipoDato:'texto' as const,orden:2}]
const gama:GamaPublica={id:'g',categoriaId:'c',productoId:'p',titulo:'Sintética E8.5',descripcion:null,imagen:null,gruposFilas:grupos,gruposColumnas:grupos,columnas,filas,valores:filas.flatMap(f=>columnas.map(c=>({filaId:f.id,columnaId:c.id,valor:f.id+':'+c.id})))}

test('filas públicas sin grupo conservan valores sin encabezado ni sustituto',async()=>{
 const sin={...filas[0]!,id:'sin',codigo:'SIN-SINTETICO',grupoId:null,orden:0}
 const muestra={...gama,filas:[filas[0]!,sin],valores:[...gama.valores,{filaId:'sin',columnaId:'ca',valor:'dato-sin-grupo'}]}
 const antes=JSON.stringify(muestra),root=createRoot(document.getElementById('root')!)
 try{
  await act(async()=>root.render(<MemoryRouter><TablaGamaPublica gama={muestra}/></MemoryRouter>))
  assert(!document.body.textContent?.includes('Sin grupo'))
  assert.deepEqual(Array.from(document.querySelectorAll('tbody [scope=rowgroup]')).map(e=>e.textContent),['Segundo'])
  assert.equal(document.querySelectorAll('tbody tr:has(td)').length,2)
  assert.equal(document.querySelectorAll('thead tr:last-child th').length,2)
  assert(document.body.textContent?.includes('SIN-SINTETICO'));assert(document.body.textContent?.includes('dato-sin-grupo'))
  const cuerpo=Array.from(document.querySelectorAll('tbody')).find(t=>t.textContent?.includes('SIN-SINTETICO'))!
  assert.equal(cuerpo.querySelector('[scope=rowgroup]'),null)
  assert.equal(JSON.stringify(muestra),antes)
 }finally{await act(async()=>root.unmount())}
})
test('orden global estable, grupo inexistente al final, sin mutar asociaciones ni perder filas',()=>{
 const elementos=[...filas,{...filas[0]!,id:'huerfana',grupoId:'desconocido',orden:0},{...filas[0]!,id:'sin',grupoId:null,orden:1}]
 const antes=JSON.stringify({elementos,grupos})
 const ordenadas=ordenarElementosGama(elementos,grupos)
 assert.equal(ordenadas.length,64);assert.ok(ordenadas.slice(0,31).every(f=>f.grupoId==='a'));assert.equal(ordenadas[62]?.id,'huerfana');assert.equal(ordenadas[63]?.id,'sin')
 assert.equal(JSON.stringify({elementos,grupos}),antes)
 assert.deepEqual(ordenarElementosGama([{id:'z',orden:1,grupoId:'a'},{id:'a',orden:1,grupoId:'a'}],grupos).map(f=>f.id),['a','z'])
 assert.deepEqual(agruparElementosGama(columnas,grupos).map(g=>g.elementos[0]?.id),['ca','cb'])
})
test('tabla pública agrupa antes de Mostrar más y filtrar, mantiene cada celda bajo su columna',async()=>{
 const root=createRoot(document.getElementById('root')!);const antes=JSON.stringify(gama)
 try{
 await act(async()=>root.render(<MemoryRouter><TablaGamaPublica gama={gama}/></MemoryRouter>))
 const filasDOM=()=>Array.from(document.querySelectorAll('tbody tr')).filter(tr=>tr.querySelector('td'))
 assert.equal(filasDOM().length,50)
 assert.deepEqual(Array.from(document.querySelectorAll('tbody')).map(t=>[t.querySelector('[scope=rowgroup]')?.textContent,t.querySelectorAll('td').length/2]),[['Primero',31],['Segundo',19]])
 const esperado=ordenarElementosGama(filas,grupos)
 for(const [i,tr] of filasDOM().entries()){
 assert.equal(tr.querySelector('strong')?.textContent,esperado[i]?.codigo)
 assert.deepEqual(Array.from(tr.querySelectorAll('td')).map(td=>td.textContent),[esperado[i]?.id+':ca',esperado[i]?.id+':cb'])
 }
 const mostrar=Array.from(document.querySelectorAll('button')).find(b=>b.textContent==='Mostrar más secciones')!
 await act(async()=>mostrar.click());assert.equal(filasDOM().length,62)
 assert.deepEqual(Array.from(document.querySelectorAll('tbody')).map(t=>t.querySelectorAll('td').length/2),[31,31])
 const input=document.querySelector('input')!
 await act(async()=>{Object.getOwnPropertyDescriptor(dom.window.HTMLInputElement.prototype,'value')!.set!.call(input,'Primero');input.dispatchEvent(new dom.window.Event('input',{bubbles:true}))})
 assert.equal(filasDOM().length,31);assert.equal(document.querySelectorAll('tbody').length,1);assert.ok(filasDOM().every(tr=>Number(tr.querySelector('strong')?.textContent?.slice(1))%2===1))
 assert.equal(JSON.stringify(gama),antes)
 }finally{await act(async()=>root.unmount())}
})

test('tabla administrativa delimita cada encabezado de grupo a su tbody y mantiene las celdas',async()=>{
 const comunes={estado:'activo' as const,creadoEn:'2026-10-22T00:00:00Z',actualizadoEn:'2026-10-22T00:00:00Z',eliminadoEn:null}
 const admin:Gama={...gama,...comunes,gamaOrigenId:null,version:'1',
 gruposFilas:grupos.map(g=>({...g,...comunes,gamaId:'g'})),gruposColumnas:grupos.map(g=>({...g,...comunes,gamaId:'g'})),
 filas:filas.map(f=>({...f,...comunes,gamaId:'g'})),columnas:columnas.map(c=>({...c,...comunes,gamaId:'g',atributoId:c.id,etiqueta:c.nombre})),
 valores:gama.valores.map(v=>({...v,valor:{tipo:'texto' as const,valor:String(v.valor)},creadoEn:comunes.creadoEn,actualizadoEn:comunes.actualizadoEn}))}
 const root=createRoot(document.getElementById('root')!),antes=JSON.stringify(admin)
 try{
 await act(async()=>root.render(<TablaValoresGama gama={admin} atributos={[]} editable={false} bloqueado={false} ejecutar={async()=>false} pendientes={()=>{}}/>))
 const cuerpos=Array.from(document.querySelectorAll('tbody'))
 assert.deepEqual(cuerpos.map(t=>t.querySelector('[scope=rowgroup]')?.textContent),['Primero','Segundo'])
 assert.deepEqual(cuerpos.map(t=>t.querySelectorAll('td').length/2),[31,31])
 const ordenadas=ordenarElementosGama(filas,grupos)
 const valores=Array.from(document.querySelectorAll('tbody tr')).filter(tr=>tr.querySelector('td'))
 assert.equal(valores.length,62)
 valores.forEach((tr,i)=>assert.deepEqual(Array.from(tr.querySelectorAll('td')).map(td=>td.textContent),[ordenadas[i]?.id+':ca',ordenadas[i]?.id+':cb']))
 assert.equal(JSON.stringify(admin),antes)
 }finally{await act(async()=>root.unmount())}
})

test('ilustraciones de familia: fallback aislado y nueva URL recupera imagen sin perder series',async()=>{
 const root=createRoot(document.getElementById('root')!)
 const series:GamaPublica={...gama,columnas:[{...columnas[0],id:'serie',tipoDato:'texto',rolPublico:'perfil',unidadMedida:null}],gruposFilas:grupos.map(g=>({...g,imagen:'https://ejemplo.test/'+g.id+'.png'})),filas:filas.slice(0,4).map(f=>({...f,descripcion:null,enlaceDetalle:null})),valores:filas.slice(0,4).map(f=>({filaId:f.id,columnaId:'serie',valor:f.nombre}))}
 try{
 await act(async()=>root.render(<MemoryRouter><TablaGamaPublica gama={series}/></MemoryRouter>))
 assert.equal(document.querySelectorAll('.gama-series-imagen').length,2)
 assert.equal(document.querySelectorAll('.gama-series li').length,4)
 const img=document.querySelector('.gama-series-imagen')!;const nombre=img.getAttribute('alt')
 await act(async()=>img.dispatchEvent(new dom.window.Event('error')))
 assert.equal(document.querySelectorAll('.gama-series-imagen').length,1)
 assert.equal(document.querySelector('.gama-series-titulo')?.textContent,nombre)
 await act(async()=>root.render(<MemoryRouter><TablaGamaPublica gama={{...series,gruposFilas:series.gruposFilas.map(g=>({...g,imagen:'https://ejemplo.test/nueva-'+g.id+'.png'}))}}/></MemoryRouter>))
 assert.equal(document.querySelectorAll('.gama-series-imagen').length,2)
 assert.equal(document.querySelectorAll('.gama-series li').length,4)
 }finally{await act(async()=>root.unmount())}
})
