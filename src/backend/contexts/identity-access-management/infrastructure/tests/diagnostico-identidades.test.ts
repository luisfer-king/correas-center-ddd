import Fastify from 'fastify'
import { registrarDiagnosticoHttp } from '../../../../diagnostico-http.js'
import { Sha256HuellaToken } from '../sha256-huella-token.js'
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { setTimeout as pausa } from 'node:timers/promises'
import type { PrismaClient } from '../../../../generated/prisma/client.js'
import type { ProveedorIdentidades } from '../../application/ports/proveedor-identidades.js'
import { GestorIdentidadesAuth } from '../gestor-identidades-auth.js'
import { medirHttpIdentidad, type MetricaIdentidad } from '../diagnostico-identidades.js'
import { SesionesSupabase } from '../sesiones-supabase.js'

const id='10000000-0000-4000-8000-000000000001'
async function diagnostico(prueba:()=>Promise<void>){const entorno=process.env.NODE_ENV,flag=process.env.DIAGNOSTICO_IDENTIDADES;process.env.NODE_ENV='development';process.env.DIAGNOSTICO_IDENTIDADES='1';try{await prueba()}finally{if(entorno===undefined)delete process.env.NODE_ENV;else process.env.NODE_ENV=entorno;if(flag===undefined)delete process.env.DIAGNOSTICO_IDENTIDADES;else process.env.DIAGNOSTICO_IDENTIDADES=flag}}
function entorno(){
 let version=1,pendiente=true,txAbierta=false,bloqueo=false,rollback=0,timeout=0,cola:Promise<void>=Promise.resolve()
 const tx={ $queryRaw:async()=>{await pausa(10);bloqueo=true;return[]},identidadAuth:{findUniqueOrThrow:async()=>({pendiente,version,sincronizarClave:false}),updateMany:async({where}:{where:{version:number}})=>{if(where.version!==version)return{count:0};pendiente=false;return{count:1}}},usuario:{findUniqueOrThrow:async()=>({email:'sintetico@example.invalid',encryptedPassword:null,relPerfil:{email:'sintetico@example.invalid',estado:'activo',emailVerifiedAt:new Date()}})}}
 const transaccion=async<T>(fn:(t:typeof tx)=>Promise<T>,opciones?:{timeout?:number})=>{const anterior=cola;let liberar!:()=>void;cola=new Promise<void>(r=>{liberar=r});await anterior;txAbierta=true;timeout=opciones?.timeout??timeout;try{return await fn(tx)}catch(error){rollback++;throw error}finally{await pausa(5);txAbierta=false;bloqueo=false;liberar()}}
 return{db:{$transaction:transaccion}as unknown as PrismaClient,transaccion,estado:()=>({pendiente,version,txAbierta,bloqueo,rollback,timeout}),cambiarVersion:()=>{version++}}
}

test('I1: espera de proveedor mantiene transacción/lock y retrasa otro trabajo en pool aislado de1',async()=>diagnostico(async()=>{
 const e=entorno(),metricas:MetricaIdentidad[]=[];let terminoProveedor=0,entroLectura=0
 const proveedor={sincronizar:()=>medirHttpIdentidad(async()=>{assert(e.estado().txAbierta&&e.estado().bloqueo);await pausa(80);assert(e.estado().txAbierta&&e.estado().bloqueo);terminoProveedor=performance.now()})}as unknown as ProveedorIdentidades
 await Promise.all([new GestorIdentidadesAuth(e.db,proveedor,m=>metricas.push(m)).sincronizar(id,undefined,'usuario_editar'),e.transaccion(async()=>{entroLectura=performance.now()})])
 assert(entroLectura>=terminoProveedor);assert.equal(e.estado().timeout,120000);assert.equal(e.estado().pendiente,false)
 const m=metricas[0];assert(m.proveedorMs!>=65);assert(m.callbackMs!>=m.proveedorMs!);assert(m.transaccionMs!>=m.callbackMs!);assert(m.retencionBloqueoMs!>=m.proveedorMs!);assert.equal(m.authPeticiones,1);assert(m.authHttpCabecerasMs>=65)
 assert(!JSON.stringify(m).includes(id));assert(!JSON.stringify(m).includes('sintetico@'))
 console.log(JSON.stringify({escenario:'DOBLE pool1/latencia80ms, NO Supabase real',...m,lecturaEsperandoProveedor:entroLectura>=terminoProveedor}))
}))

test('I1: fallo externo conserva pendiente y rollback; diagnóstico no registra detalle privado',async()=>diagnostico(async()=>{
 const e=entorno(),metricas:MetricaIdentidad[]=[]
 const proveedor={sincronizar:()=>medirHttpIdentidad(async()=>{await pausa(30);throw Error('detalle_privado_sintetico')})}as unknown as ProveedorIdentidades
 await assert.rejects(new GestorIdentidadesAuth(e.db,proveedor,m=>metricas.push(m)).sincronizar(id),/pendiente de sincronización/)
 assert.equal(e.estado().pendiente,true);assert.equal(e.estado().rollback,1);assert.equal(e.estado().txAbierta,false);assert.equal(metricas[0].resultado,'error');assert.equal(metricas[0].authPeticiones,1);assert(!JSON.stringify(metricas).includes('detalle_privado'))
}))

test('I1: versión concurrente no se marca preparada aunque haya terminado el proveedor',async()=>diagnostico(async()=>{
 const e=entorno(),metricas:MetricaIdentidad[]=[];let llamadas=0
 const proveedor={sincronizar:async()=>{llamadas++;e.cambiarVersion()}}as unknown as ProveedorIdentidades
 await assert.rejects(new GestorIdentidadesAuth(e.db,proveedor,m=>metricas.push(m)).sincronizar(id),/pendiente de sincronización/)
 assert.equal(llamadas,1);assert.equal(e.estado().version,2);assert.equal(e.estado().pendiente,true);assert.equal(metricas[0].resultado,'error')
 // El doble comprueba la guarda optimista, no demuestra rollback/aislamiento PostgreSQL real.
}))

test('I1: diagnóstico apagado o production no emite y fallo del observador no altera sincronización',async()=>diagnostico(async()=>{
 let cantidad=0;const p={sincronizar:async()=>{}}as unknown as ProveedorIdentidades
 delete process.env.DIAGNOSTICO_IDENTIDADES;await new GestorIdentidadesAuth(entorno().db,p,()=>cantidad++).sincronizar(id);assert.equal(cantidad,0)
 process.env.DIAGNOSTICO_IDENTIDADES='1';process.env.NODE_ENV='production';await new GestorIdentidadesAuth(entorno().db,p,()=>cantidad++).sincronizar(id);assert.equal(cantidad,0)
 process.env.NODE_ENV='development';const e=entorno();await new GestorIdentidadesAuth(e.db,p,()=>{throw Error('observador roto')}).sincronizar(id);assert.equal(e.estado().pendiente,false)
}))

test('I1: login y comprobación válidos solo consultan preparada, no sincronizan',async()=>{
 const sid='10000000-0000-4000-8000-000000000002',token='token-sintetico-I1',ahora=new Date()
 let sincronizaciones=0,preparadas=0
 const claims={usuarioId:id,sesionId:sid,emitidoEn:ahora,expiraEn:new Date(Date.now()+3600000)}
 const db={perfil:{findUnique:async()=>({id,nombreCompleto:'Sintético I1',telefono:null,avatarUrl:null,email:'sintetico@example.invalid',emailVerifiedAt:ahora,estado:'activo',eliminadoEn:null,creadoEn:ahora,actualizadoEn:ahora,relUsuarioRol:[]}),findFirst:async()=>({id})},
 sesion:{findUnique:async()=>({id:sid,usuarioId:id,huellaToken:new Sha256HuellaToken().calcular(token),expiraEn:new Date(Date.now()+60000),revocadaEn:null,estado:'activo',creadoEn:ahora,actualizadoEn:ahora,eliminadoEn:null}),create:async()=>({})},eventoAuditoria:{create:async()=>({})},$executeRaw:async()=>1,
 $transaction:async(fn:(tx:unknown)=>Promise<unknown>)=>fn(db)}as unknown as PrismaClient
 const auth={proveedor:{iniciar:async()=>({token,claims,email:'sintetico@example.invalid'}),comprobar:async()=>claims,cerrar:async()=>{}},preparada:async()=>{preparadas++;return true},sincronizar:async()=>{sincronizaciones++}}as unknown as GestorIdentidadesAuth
 const casos=new SesionesSupabase(db,auth);assert.equal(await casos.iniciar('sintetico@example.invalid','ficticia'),token);assert.equal((await casos.comprobar(token)).usuarioId,id);assert.equal(sincronizaciones,0);assert.equal(preparadas,2)
})

test('I1: correlación HTTP aislada y sin datos de identidad en dos solicitudes',async()=>diagnostico(async()=>{
 const flag=process.env.DIAGNOSTICO_RENDIMIENTO;process.env.DIAGNOSTICO_RENDIMIENTO='1';const app=Fastify(),metricas:MetricaIdentidad[]=[],e=entorno(),p={sincronizar:async()=>{}}as unknown as ProveedorIdentidades
 try{registrarDiagnosticoHttp(app);app.get('/i1-sintetico',async()=>{await new GestorIdentidadesAuth(e.db,p,m=>metricas.push(m)).sincronizar(id);return{ok:true}})
 const respuestas=await Promise.all([app.inject('/i1-sintetico'),app.inject('/i1-sintetico')]);assert(respuestas.every(r=>r.statusCode===200));const ids=respuestas.map(r=>r.headers['x-diagnostico-id']);assert.equal(new Set(ids).size,2);assert.deepEqual(new Set(metricas.map(m=>m.solicitudId)),new Set(ids))
 }finally{await app.close();if(flag===undefined)delete process.env.DIAGNOSTICO_RENDIMIENTO;else process.env.DIAGNOSTICO_RENDIMIENTO=flag}
}))
