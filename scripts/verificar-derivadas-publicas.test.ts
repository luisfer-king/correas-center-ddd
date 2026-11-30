import assert from 'node:assert/strict'
import { test } from 'node:test'
import sharp from 'sharp'
import Fastify from 'fastify'
import { crearDerivadasPublicas, registrarDerivadasPublicas } from '../src/backend/shared/imagenes/derivadas-publicas.js'
import { derivadaInicial } from '../src/frontend/features/publico/presentation/derivada-inicial.js'
const nombre='00000000-0000-4000-8000-000000000001.png'

test('sharp real: WebP proporcionado, original intacto; concurrencia deduplicada y caché',async()=>{
 const original=await sharp({create:{width:1664,height:798,channels:3,background:'#b00020'}}).png().toBuffer(),copia=Buffer.from(original)
 let llamadas=0
 const leer=crearDerivadasPublicas((async(url,opciones)=>{
  llamadas++;assert.equal(String(url),'https://waeagbxknzkygvhpijcq.supabase.co/storage/v1/object/public/cc-imagenes-publicas/cms/contenidos-seccion/'+nombre)
  assert.equal(opciones?.redirect,'error');assert(!opciones?.headers)
  return new Response(original,{headers:{'content-type':'image/png'}})
 }) as typeof fetch)
 const [a,b]=await Promise.all([leer('banner',960,nombre),leer('banner',960,nombre)])
 assert.deepEqual(a,b);assert.equal(llamadas,1)
 const meta=await sharp(a).metadata();assert.equal(meta.format,'webp');assert.equal(meta.width,960);assert(Math.abs(meta.height!/960-798/1664)<0.002)
 await leer('banner',960,nombre);assert.equal(llamadas,1);assert.deepEqual(original,copia)
})

test('no SSRF ni privado; ancho/código/tipo limitados; fallos no se guardan como imagen',async()=>{
 let llamadas=0
 const leer=crearDerivadasPublicas((async()=>{llamadas++;return new Response('fallo',{status:503})}) as typeof fetch)
 for(const [tipo,w,n]of [['avatar',320,nombre],['banner',99999,nombre],['banner',960,'../clave'],['banner',960,'https://privado.invalid/a.png'],['banner',960,nombre+'?token=secreto']] as const)await assert.rejects(leer(tipo,w,n))
 assert.equal(llamadas,0)
 await assert.rejects(leer('banner',960,nombre));await assert.rejects(leer('banner',960,nombre));assert.equal(llamadas,2)
 const grande=crearDerivadasPublicas((async()=>new Response('x',{headers:{'content-length':String(9*1024*1024)}})) as typeof fetch)
 await assert.rejects(grande('banner',960,nombre),e=>(e as {status:number}).status===413)
 const corrupta=crearDerivadasPublicas((async()=>new Response('no es imagen')) as typeof fetch)
 await assert.rejects(corrupta('banner',960,nombre))
})

test('HTTP: devuelve WebP/cache solo en éxito; fallback no se convierte en 200 engañoso',async()=>{
 const app=Fastify();registrarDerivadasPublicas(app,crearDerivadasPublicas((async()=>new Response('ausente',{status:404})) as typeof fetch))
 try{const r=await app.inject('/api/publico/imagenes/banner/960/'+nombre);assert.equal(r.statusCode,404);assert.equal(r.headers['cache-control'],'no-store');assert(!r.body.includes('supabase'))}finally{await app.close()}
 const base='https://waeagbxknzkygvhpijcq.supabase.co/storage/v1/object/public/cc-imagenes-publicas/'
 assert.match(derivadaInicial(base+'cms/contenidos-seccion/'+nombre,'banner',960),/^\/api\/publico\/imagenes\/banner\/960\//)
 assert.equal(derivadaInicial(base+'cc-archivos-privados/'+nombre,'banner',960),base+'cc-archivos-privados/'+nombre)
 assert.equal(derivadaInicial('https://otra.invalid/imagen.png','banner',960),'https://otra.invalid/imagen.png')
})

test('límite de trabajo: una transformación activa, tres esperas; exceso rechazado sin descargar',async()=>{
 const original=await sharp({create:{width:32,height:16,channels:3,background:'#fff'}}).png().toBuffer()
 let abrir!:()=>void,descargas=0,activas=0,maximo=0
 const bloqueo=new Promise<void>(r=>{abrir=r})
 const leer=crearDerivadasPublicas((async()=>{descargas++;activas++;maximo=Math.max(maximo,activas);await bloqueo;activas--;return new Response(original)}) as typeof fetch)
 const nombres=Array.from({length:5},(_,i)=>`00000000-0000-4000-8000-${String(i).padStart(12,'0')}.png`)
 const primeras=nombres.slice(0,4).map(n=>leer('banner',960,n))
 await assert.rejects(leer('banner',960,nombres[4]),e=>(e as {status:number}).status===503)
 abrir();await Promise.all(primeras)
 assert.equal(descargas,4);assert.equal(maximo,1)
})
