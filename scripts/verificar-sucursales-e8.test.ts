import {test} from 'node:test'
import assert from 'node:assert/strict'
import type {SucursalPublica} from '../src/shared/publico/comun.js'
import {telefonoSucursal,correoSucursal,ubicacionSucursal} from '../src/frontend/features/publico/presentation/datos-sucursales-publicas.js'
import {mapaSucursal} from '../src/frontend/features/publico/presentation/mapa-sucursal.js'
const sucursal:SucursalPublica={id:'sintetica',nombre:'Prueba',direccion:'Dirección de prueba',telefono:'',email:null,horarios:null,mapaIncrustado:null,latitud:null,longitud:null,esPrincipal:false,orden:1}
test('E8 destinos de contacto: normaliza teléfono, rechaza entradas vacías, cabeceras y esquemas arbitrarios',()=>{
 assert.equal(telefonoSucursal('+591 7 0000000'),'tel:+59170000000')
 for(const p of ['', 'sin teléfono','123','12345678;12345678','javascript:1234567','+59170000000\nBcc:otro'])assert.equal(telefonoSucursal(p),null)
 assert.equal(decodeURIComponent(correoSucursal('ventas@example.invalid')!),'mailto:ventas@example.invalid')
 for(const e of ['','sin-correo','a@example.invalid?subject=otro','a@example.invalid\r\nBcc:otro@example.invalid','a@example.invalid&bcc=otro'])assert.equal(correoSucursal(e),null)
})
test('E8 mapa: coordenadas0 válidas; vacío/fuera de rango sin destino ficticio, dirección codificada',()=>{
 assert.equal(new URL(ubicacionSucursal({...sucursal,latitud:'0',longitud:'0'})!).searchParams.get('query'),'0,0')
 for(const [latitud,longitud]of [['91','0'],['0','181'],['NaN','0'],['',''],['Infinity','0']])assert.equal(ubicacionSucursal({...sucursal,direccion:'',latitud,longitud}),null)
 assert.equal(new URL(ubicacionSucursal({...sucursal,direccion:'A & B #123'})!).searchParams.get('query'),'A & B #123')
 assert.equal(ubicacionSucursal({...sucursal,direccion:'   '}),null)
 assert.equal(mapaSucursal('<iframe src="https://www.google.com/maps/embed?pb=1"></iframe>'),'https://www.google.com/maps/embed?pb=1')
 for(const m of ['javascript:alert(1)','https://evil.invalid/maps/embed','<iframe src="https://www.google.com/otra"></iframe>'])assert.equal(mapaSucursal(m),null)
})
