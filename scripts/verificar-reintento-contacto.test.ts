import assert from 'node:assert/strict'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { crearReintentoContacto } from '../src/frontend/features/publico/presentation/reintento-contacto'

test('contacto recupera UUID sin persistir PII, conserva reintentos y renueva al editar o completar',async()=>{
 const dom=new JSDOM('',{url:'http://localhost'})
 const previo=Object.getOwnPropertyDescriptor(globalThis,'sessionStorage')
 Object.defineProperty(globalThis,'sessionStorage',{configurable:true,value:dom.window.sessionStorage})
 try{
  const datos={nombre:'Ana privada',email:'ana@privado.test',mensaje:'Consulta privada'}
  const intento=crearReintentoContacto(),id=await intento.obtener(datos)
  assert.equal(await intento.obtener(datos),id)
  const registro=dom.window.sessionStorage.getItem('correas-contacto-reintento-v1')!
  assert.match(registro,/[a-f0-9]{64}/)
  for(const valor of Object.values(datos))assert.ok(!registro.includes(valor))
  const recargado=crearReintentoContacto()
  recargado.cambiar() // Volver a completar los campos tras recargar no pierde el intento previo.
  assert.equal(await recargado.obtener(datos),id)
  recargado.cambiar()
  const cambiado=await recargado.obtener({...datos,mensaje:'Otra consulta'})
  assert.notEqual(cambiado,id)
  recargado.limpiar()
  assert.equal(dom.window.sessionStorage.length,0)
  assert.notEqual(await recargado.obtener({...datos,mensaje:'Otra consulta'}),cambiado)
 }finally{
  if(previo)Object.defineProperty(globalThis,'sessionStorage',previo)
  else Reflect.deleteProperty(globalThis,'sessionStorage')
  dom.window.close()
 }
})

test('contacto conserva el UUID en memoria cuando sessionStorage está bloqueado',async()=>{
 const previo=Object.getOwnPropertyDescriptor(globalThis,'sessionStorage')
 Object.defineProperty(globalThis,'sessionStorage',{configurable:true,get(){throw new Error('Storage bloqueado')}})
 try{
  const intento=crearReintentoContacto(),datos={mensaje:'Consulta'}
  const id=await intento.obtener(datos)
  assert.equal(await intento.obtener(datos),id)
  intento.cambiar()
  assert.notEqual(await intento.obtener(datos),id)
 }finally{
  if(previo)Object.defineProperty(globalThis,'sessionStorage',previo)
  else Reflect.deleteProperty(globalThis,'sessionStorage')
 }
})
