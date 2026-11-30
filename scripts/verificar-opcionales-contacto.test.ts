import {test} from 'node:test'
import assert from 'node:assert/strict'
import Fastify from 'fastify'
import {RecibirContactoPublico} from '../src/backend/contexts/commercial/application/use-cases/publico/recibir-contacto.js'
import {RecibirSuscripcionPublica} from '../src/backend/contexts/commercial/application/use-cases/publico/recibir-suscripcion.js'
import {registrarCaptacionPublica} from '../src/backend/contexts/commercial/presentation/rutas-captacion-publica.js'
import type {DatosNuevoContactoEntrante} from '../src/backend/contexts/commercial/application/ports/repositorio-contactos-entrantes.js'
test('API con repositorio simulado: teléfono omitido/vacío permitido, teléfono informado validado y cabeceras no elegibles',async()=>{
 const registros:DatosNuevoContactoEntrante[]=[],empresas={obtener:async()=>({id:'1',nombre:'Fixture',logo:null})}
 const contacto=new RecibirContactoPublico(empresas,{recibir:async d=>{registros.push(d)}})
 const suscripcion=new RecibirSuscripcionPublica(empresas,{recibir:async()=>{throw Error('E7 fuera de alcance')}})
 const app=Fastify({ajv:{customOptions:{removeAdditional:false}}})
 registrarCaptacionPublica(app,contacto,suscripcion,1n,'http://localhost:4175')
 const datos={nombre:'Prueba E6',email:'fixture@example.invalid',mensaje:'Consulta sintética para validación.',consentimiento:true}
 const enviar=(payload:unknown)=>app.inject({method:'POST',url:'/api/publico/commercial/contactos',headers:{origin:'http://localhost:4175','content-type':'application/json'},payload:payload as Record<string,unknown>})
 try{
  assert.equal((await enviar(datos)).statusCode,202)
  assert.equal((await enviar({...datos,telefono:''})).statusCode,202)
  assert.equal((await enviar({...datos,telefono:'000000000'})).statusCode,202)
  assert.deepEqual(registros.map(d=>d.telefono),['','','000000000']);assert.ok(registros.every(d=>d.empresaDeclarada===null))
  for(const telefono of ['123','x'.repeat(41),null,42])assert.equal((await enviar({...datos,telefono})).statusCode,400)
  for(const campo of ['to','cc','bcc','from'])assert.equal((await enviar({...datos,[campo]:'otro@example.invalid'})).statusCode,400)
  assert.equal((await enviar({...datos,email:'',telefono:'00000000'})).statusCode,202)
  assert.equal(registros.at(-1)?.email,null)
  assert.equal((await enviar({...datos,email:undefined,telefono:'12345678'})).statusCode,202)
  for(const payload of [{...datos,email:'',telefono:''},{...datos,email:'',telefono:'1234567'},{...datos,email:'mal',telefono:'12345678'},{...datos,email:null},{...datos,email:42}])assert.equal((await enviar(payload)).statusCode,400)
  assert.equal(registros.length,5)
 }finally{await app.close()}
})
