import assert from 'node:assert/strict'
import {test} from 'node:test'
import {JSDOM} from 'jsdom'
import {cabeceraInicio,type InicioDocumento} from '../src/shared/publico/inicio-documento.js'
import {cargarPublico,invalidarCachePublica} from '../src/frontend/features/publico/api/cache-publica.js'

test('semilla pública se usa una vez; actualización no recupera el snapshot antiguo',async()=>{
 const d={empresa:{id:'1',nombre:'Empresa publicada'},configuracion:{analytics:{activo:false,id:''},chat:{activo:false,propertyId:'',widgetId:''}},secciones:[]} as unknown as InicioDocumento
 const dom=new JSDOM('<html><head>'+cabeceraInicio(d)+'</head><body></body></html>')
 const anterior=Object.getOwnPropertyDescriptor(globalThis,'document')
 Object.defineProperty(globalThis,'document',{value:dom.window.document,configurable:true})
 invalidarCachePublica()
 try{
  const {iniciarDatosPublicosDocumento}=await import('../src/frontend/features/publico/api/inicio-documento.js')
  iniciarDatosPublicosDocumento()
  let lecturas=0
  const leer=async()=>{lecturas++;return {id:'1',nombre:'Edición posterior'}}
  assert.equal((await cargarPublico('empresa',leer)).nombre,'Empresa publicada');assert.equal(lecturas,0)
  invalidarCachePublica();iniciarDatosPublicosDocumento()
  assert.equal((await cargarPublico('empresa',leer)).nombre,'Edición posterior');assert.equal(lecturas,1)
  assert.deepEqual(await cargarPublico('otra-clave-privada',async()=>['fuera del snapshot']),['fuera del snapshot'])
 }finally{invalidarCachePublica();if(anterior)Object.defineProperty(globalThis,'document',anterior);else Reflect.deleteProperty(globalThis,'document');dom.window.close()}
})
