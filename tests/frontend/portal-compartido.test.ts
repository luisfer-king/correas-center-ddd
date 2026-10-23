import assert from 'node:assert/strict'
import { test } from 'node:test'
import { JSDOM } from 'jsdom'
import { act, createElement as h, StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { useDatoPorUsuario } from '../../src/frontend/features/iam/presentation/datos-inicio-portal'
import { ContextoLecturasPortal, useCapacidadesPortal } from '../../src/frontend/features/iam/presentation/capacidades-portal'
import { ProveedorSesion, usarSesion } from '../../src/frontend/features/iam/presentation/sesion-portal'
import { iamApi } from '../../src/frontend/features/iam/api/cliente-iam'
import { ErrorApi } from '../../src/frontend/shared/api/cliente-http'
import type { DatosInicioPortal } from '../../src/frontend/features/iam/api/cliente-inicio-portal'

const dom = new JSDOM('<!doctype html><div id="root"></div>', { url: 'http://localhost' })
Object.assign(globalThis, { window: dom.window, document: dom.window.document, IS_REACT_ACT_ENVIRONMENT: true })
const diferido = <T,>() => { let resolve!: (value: T) => void; let reject!: (error: Error) => void; const promise = new Promise<T>((a,b) => {resolve=a;reject=b}); return {promise,resolve,reject} }
const vacio: DatosInicioPortal = {perfil:null,iam:null,crm:null,catalogo:null,cms:null,fallos:[]}
const raiz = () => createRoot(document.getElementById('root')!)

test('bootstrap compartido: StrictMode no inicia trabajo cancelado ni multiplica lectores', async () => {
 const root=raiz();let llamadas=0
 const cargar=async()=>{llamadas++;return vacio}
 function Consumidor(){const c=useCapacidadesPortal('cms');return h('span',null,c.cargando?'cargando':c.error?'error':'listo')}
 function Arbol(){const inicio=useDatoPorUsuario('A',cargar);return h(ContextoLecturasPortal.Provider,{value:inicio},h(Consumidor),h(Consumidor))}
 try{await act(async()=>{root.render(h(StrictMode,null,h(Arbol)))});assert.equal(llamadas,1);assert.equal(document.body.textContent,'listolisto')}finally{await act(async()=>root.unmount())}
})

test('cambio de usuario: ocultar snapshot previo y descartar respuesta tardía cancelada', async () => {
 const root=raiz(),a=diferido<DatosInicioPortal>(),b=diferido<DatosInicioPortal>();let dato:ReturnType<typeof useDatoPorUsuario<DatosInicioPortal>>
 const cargarA=()=>a.promise,cargarB=()=>b.promise
 function Lector({usuario}:{usuario:string}){dato=useDatoPorUsuario(usuario,usuario==='A'?cargarA:cargarB);return h('span',null,dato.datos?.perfil?.nombreCompleto??'sin datos')}
 try{await act(async()=>root.render(h(Lector,{usuario:'A'})));await act(async()=>root.render(h(Lector,{usuario:'B'})));assert.equal(document.body.textContent,'sin datos');await act(async()=>b.resolve({...vacio,perfil:{nombreCompleto:'B'}}));await act(async()=>a.resolve({...vacio,perfil:{nombreCompleto:'A'}}));assert.equal(document.body.textContent,'B')}finally{await act(async()=>root.unmount())}
})

test('fallos de sección no se convierten en permisos', async () => {
 const root=raiz();let c:ReturnType<typeof useCapacidadesPortal<'cms'>>
 function Lector(){c=useCapacidadesPortal('cms');return h('span',null,c.error?'error':c.datos?'datos':'sin datos')}
 try{await act(async()=>root.render(h(ContextoLecturasPortal.Provider,{value:{datos:{...vacio,fallos:['cms']},cargando:false,error:false,recargar:()=>{}}},h(Lector))));assert.equal(c!.datos,null);assert.equal(c!.error,true)}finally{await act(async()=>root.unmount())}
})

async function conSesion(prueba:(get:()=>ReturnType<typeof usarSesion>,tick:()=>void)=>Promise<void>){
 const comprobar=iamApi.comprobarSesion,cerrar=iamApi.cerrarSesion,intervalo=window.setInterval;let tick=()=>{},ctx:ReturnType<typeof usarSesion>;const root=raiz()
 window.setInterval=((fn:()=>void)=>{tick=fn;return 0}) as typeof window.setInterval
 iamApi.comprobarSesion=async()=>({usuarioId:'A'});iamApi.cerrarSesion=async()=>{}
 function Lector(){ctx=usarSesion();return h('span',null,ctx.estado.tipo)}
 try{await act(async()=>root.render(h(StrictMode,null,h(ProveedorSesion,null,h(Lector)))));await prueba(()=>ctx,()=>tick())}finally{await act(async()=>root.unmount());iamApi.comprobarSesion=comprobar;iamApi.cerrarSesion=cerrar;window.setInterval=intervalo}
}

test('focus e intervalo comparten solo la petición en vuelo; nueva comprobación al terminar',async()=>conSesion(async(get,tick)=>{
 const d=diferido<{usuarioId:string}>();let llamadas=0;iamApi.comprobarSesion=()=>{llamadas++;return d.promise}
 await act(async()=>{window.dispatchEvent(new dom.window.Event('focus'));tick();window.dispatchEvent(new dom.window.Event('focus'))});assert.equal(llamadas,1)
 await act(async()=>d.resolve({usuarioId:'A'}));assert.equal(get().revision,1)
 await act(async()=>window.dispatchEvent(new dom.window.Event('focus')));assert.equal(llamadas,2)
}))

test('logout descarta comprobación tardía y401 invalida la sesión',async()=>conSesion(async(get,tick)=>{
 const d=diferido<{usuarioId:string}>();iamApi.comprobarSesion=()=>d.promise
 await act(async()=>tick());await act(async()=>get().cerrar());await act(async()=>d.resolve({usuarioId:'A'}));assert.equal(get().estado.tipo,'anonimo')
}))

test('revocación401 se aplica y cambio de identidad comprobada reemplaza usuario',async()=>conSesion(async(get,tick)=>{
 iamApi.comprobarSesion=async()=>({usuarioId:'B'});await act(async()=>tick());assert.deepEqual(get().estado,{tipo:'autenticado',usuarioId:'B'})
 iamApi.comprobarSesion=async()=>{throw new ErrorApi(401,'Sesión inválida')};await act(async()=>tick());assert.equal(get().estado.tipo,'anonimo')
}))


test('revalidar snapshot y fallar retira el resultado anterior y permite reintento explícito',async()=>{
 const root=raiz();let dato:ReturnType<typeof useDatoPorUsuario<DatosInicioPortal>>,llamadas=0
 const cargar=async()=>{llamadas++;if(llamadas===2)throw Error('sin conexión');return vacio}
 function Lector({revision}:{revision:number}){dato=useDatoPorUsuario('A',cargar,revision);return h('span',null,dato.error?'error':dato.datos?'datos':'cargando')}
 try{await act(async()=>root.render(h(Lector,{revision:0})));assert.equal(document.body.textContent,'datos');await act(async()=>root.render(h(Lector,{revision:1})));assert.equal(dato!.datos,undefined);assert.equal(document.body.textContent,'error');await act(async()=>dato!.recargar());assert.equal(llamadas,3);assert.equal(document.body.textContent,'datos')}finally{await act(async()=>root.unmount())}
})
