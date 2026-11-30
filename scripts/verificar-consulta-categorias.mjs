/** SQL efímero real; no carga .env ni usa datos remotos. Solo sesión HTTP y auditoría de lectura usan dobles. */
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { PGlite } from '@electric-sql/pglite'
import { PGLiteSocketServer } from '@electric-sql/pglite-socket'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../src/backend/generated/prisma/client.ts'
import { PrismaCategorias } from '../src/backend/contexts/catalog-management/infrastructure/prisma-categorias.ts'
import { ConsultarCategorias } from '../src/backend/contexts/catalog-management/application/use-cases/categorias/consultar-categorias.ts'
import { rutasCategorias } from '../src/backend/contexts/catalog-management/presentation/rutas-categorias.ts'
import { registrarErroresCatalogo } from '../src/backend/contexts/catalog-management/presentation/errores-http-catalogo.ts'
import Fastify from 'fastify'
import cookie from '@fastify/cookie'
import { ExigirPermiso } from '../src/backend/contexts/identity-access-management/application/use-cases/autorizacion/exigir-permiso.ts'
import { PrismaAutorizacion } from '../src/backend/contexts/identity-access-management/infrastructure/prisma-autorizacion.ts'
const memoria = new PGlite()
let servidor, db, app
try {
  await memoria.exec(await readFile(new URL('../prisma/migrations/20260925043331_inicial_cuatro_contextos/migration.sql', import.meta.url), 'utf8'))
  await memoria.exec(await readFile(new URL('../prisma/migrations/20260925054756_estado_asignaciones_iam/migration.sql', import.meta.url), 'utf8'))
  servidor = new PGLiteSocketServer({ db: memoria, host: '127.0.0.1', port: 0, maxConnections: 1 })
  await servidor.start()
  const dir = servidor.getServerConn()
  db = new PrismaClient({ adapter: new PrismaPg({ connectionString: dir.startsWith('postgres') ? dir : 'postgresql://postgres:postgres@'+dir+'/postgres', max: 1 }) })
  const e = await db.empresa.create({ data: { nombre: 'SINTETICO C853' } })
  const p = await db.producto.create({ data: { nombre: 'SINTETICO C853', slug: 'sintetico-c853', empresaId: e.id } })
  const otro = await db.producto.create({ data: { nombre: 'SINTETICO OTRO', slug: 'sintetico-otro', empresaId: e.id } })
  await db.categoria.createMany({ data: Array.from({length:205}, (_,i) => ({ nombre: 'SINTETICO '+String(i).padStart(3,'0'), slug: 'sintetico-'+i, productoId:p.id, orden:0,
    descripcion:i===204?'Objetivo técnico acentuado, 100%_literal':null, estado:i===203?'inactivo':'activo' })) })
  await db.categoria.create({data:{nombre:'SINTETICO AJENO',slug:'sintetico-ajeno',productoId:otro.id}})
  await db.categoria.create({data:{nombre:'SINTETICO ELIMINADO',slug:'sintetico-eliminado',productoId:p.id,estado:'eliminado',creadoEn:new Date('2026-01-01'),actualizadoEn:new Date('2026-01-02'),eliminadoEn:new Date('2026-01-02')}})
  const actores={lector:'11111111-1111-4111-8111-111111111111',super:'22222222-2222-4222-8222-222222222222',denegado:'33333333-3333-4333-8333-333333333333'}
  for(const [nombre,id] of Object.entries(actores)){
    await db.usuario.create({data:{id,email:nombre+'@c853.example.invalid'}})
    await db.perfil.create({data:{id,nombreCompleto:'SINTETICO C853 '+nombre}})
  }
  const permiso=await db.permiso.create({data:{nombre:'Leer categorías',slug:'catalog.categorias.read',grupo:'sintetico'}})
  for(const nombre of ['lector','super']){
    const rol=await db.rol.create({data:{nombre:'SINTETICO '+nombre,slug:nombre==='super'?'super_admin':'sintetico_c853_lector'}})
    await db.rolPermiso.create({data:{rolId:rol.id,permisoId:permiso.id}})
    await db.usuarioRol.create({data:{usuarioId:actores[nombre],rolId:rol.id}})
  }
  const permisos=new ExigirPermiso(new PrismaAutorizacion(db))
  // El doble de sesión usa alias sintéticos; autorización y relaciones IAM se resuelven en SQL real.
  const autorizar={ejecutar:(actor,codigo)=>permisos.ejecutar(actores[actor],codigo),tieneRolActivo:(actor,slugs)=>permisos.tieneRolActivo(actores[actor],slugs),tienePermiso:(actor,codigo)=>permisos.tienePermiso(actores[actor],codigo)}
  const caso = new ConsultarCategorias(new PrismaCategorias(db), autorizar)
  const q={pagina:1,busqueda:'',estado:'todos',orden:'orden',direccion:'asc',productoId:p.id}
  const primera=await caso.ejecutar('lector',q), tercera=await caso.ejecutar('lector',{...q,pagina:3})
  assert.equal(primera.total,205);assert.equal(primera.filas.length,100);assert.equal(tercera.filas.length,5)
  const objetivo=tercera.filas.find(f=>f.nombre==='SINTETICO 204');assert(objetivo)
  const encontrada=await caso.ejecutar('lector',{...q,busqueda:'TÉCNICO',estado:'activo'})
  assert.equal(encontrada.total,1);assert.equal(encontrada.filas[0].id,objetivo.id)
  assert.equal((await caso.ejecutar('lector',{...q,busqueda:'100%_literal'})).total,1)
  assert.equal((await caso.ejecutar('lector',{...q,busqueda:'%_NO'})).total,0)
  assert.equal((await caso.ejecutar('lector',{...q,pagina:100,estado:'inactivo'})).pagina,1)
  assert.equal((await caso.ejecutar('lector',{...q,estado:'inactivo'})).total,1)
  assert.equal((await caso.ejecutar('lector',{...q,productoId:otro.id})).total,1)
  for(const orden of ['orden','nombre','id'])for(const direccion of ['asc','desc']) {
    const a=await caso.ejecutar('lector',{...q,orden,direccion}),b=await caso.ejecutar('lector',{...q,orden,direccion,pagina:2})
    assert.equal(new Set([...a.filas,...b.filas].map(f=>String(f.id))).size,200)
    assert.deepEqual((await caso.ejecutar('lector',{...q,orden,direccion})).filas.map(f=>f.id),a.filas.map(f=>f.id))
  }
  await assert.rejects(caso.ejecutar('lector',{...q,estado:'eliminado'}),/Acceso denegado/)
  await assert.rejects(caso.ejecutar('denegado',q),/Acceso denegado/)
  assert.equal((await caso.ejecutar('super',{...q,estado:'eliminado'})).total,1)
  assert.equal((await caso.ejecutar('super',q)).total,206)
  for(const invalida of [{pagina:0},{pagina:10001},{orden:'imagen'},{direccion:'sql'},{busqueda:'x'.repeat(121)}])await assert.rejects(caso.ejecutar('lector',{...q,...invalida}),/Solicitud inválida/)
  let lecturas=0
  app=Fastify();await app.register(cookie);registrarErroresCatalogo(app)
  rutasCategorias(app,{categorias:{consultar:caso},registrarLectura:{ejecutar:async()=>{lecturas++}}},{comprobar:{ejecutar:async token=>{if(!['lector','super','denegado'].includes(token))throw Error('Sesión inválida');return{usuarioId:token}}}},{origen:'http://localhost:9876',cookie:'portal',secure:false})
  const url='/api/portal/catalogo/categorias/consulta'
  const get=(query='',actor='lector')=>app.inject({method:'GET',url:url+query,headers:actor?{cookie:'portal='+actor}:{}})
  const r=await get('?busqueda=T%C3%89CNICO&estado=activo&pagina=10');assert.equal(r.statusCode,200);assert.equal(r.json().total,1);assert.equal(r.json().pagina,1);assert.equal(r.json().filas[0].id,String(objetivo.id))
  assert.equal(lecturas,1)
  assert.equal((await get('',null)).statusCode,401)
  assert.equal((await get('','denegado')).statusCode,403)
  assert.equal((await get('?estado=eliminado')).statusCode,403)
  assert.equal((await get('?estado=eliminado','super')).statusCode,200)
  for(const query of ['?orden=imagen','?pagina=0','?busqueda='+('x'.repeat(121)),'?productoId=0'])assert.equal((await get(query)).statusCode,400)
  assert.equal((await get('?busqueda=ninguno')).json().total,0)
  console.log(JSON.stringify({sql:'Prisma/Postgres efímero real',sesion:'doble explícito',permisos:'ExigirPermiso/PrismaAutorizacion con relaciones IAM SQL reales',fixtures:207,globalPosterior:true,combinaciones:true,ordenEstable:true,ajustePagina:true,eliminadosProtegidos:true,apiValidada:true,auditoriaLecturaInvocada:true}))
} finally { if(app)await app.close();if(db)await db.$disconnect();if(servidor)await servidor.stop();await memoria.close() }
