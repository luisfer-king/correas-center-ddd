import Fastify from 'fastify'
import cookie from '@fastify/cookie'
import {rutasCategorias} from '../src/backend/contexts/catalog-management/presentation/rutas-categorias.ts'
import {registrarErroresCatalogo} from '../src/backend/contexts/catalog-management/presentation/errores-http-catalogo.ts'
/** SQL/Prisma efimeros: no lee .env ni datos reales. */
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {PGlite} from '@electric-sql/pglite'
import {PGLiteSocketServer} from '@electric-sql/pglite-socket'
import {PrismaPg} from '@prisma/adapter-pg'
import {PrismaClient} from '../src/backend/generated/prisma/client.ts'
import {PrismaMarcasCategoria} from '../src/backend/contexts/catalog-management/infrastructure/prisma-marcas-categoria.ts'
import {PrismaMarcasProducto} from '../src/backend/contexts/catalog-management/infrastructure/prisma-marcas-producto.ts'
import {PrismaAsignacionesMarca} from '../src/backend/contexts/catalog-management/infrastructure/prisma-asignaciones-marca.ts'
import {PrismaPublicoCategorias} from '../src/backend/contexts/catalog-management/infrastructure/prisma-publico-categorias.ts'
import {GestionarMarcasCategoria} from '../src/backend/contexts/catalog-management/application/use-cases/categorias/gestionar-marcas-categoria.ts'
import {validarCambioMarcasCategoria} from '../src/backend/contexts/catalog-management/domain/marcas-categoria.ts'
delete process.env.IAM_DATABASE_TARGET
const mem=new PGlite();let server,db
const actor='11111111-1111-4111-8111-111111111111';let controles=0
try{
 for(const carpeta of ['20260925043331_inicial_cuatro_contextos','20260925054756_estado_asignaciones_iam','20261010023000_gamas_categoria_modelo','20261025210000_categoria_marca_presentacion_gamas'])await mem.exec(await readFile(new URL('../prisma/migrations/'+carpeta+'/migration.sql',import.meta.url),'utf8'))
 server=new PGLiteSocketServer({db:mem,host:'127.0.0.1',port:0,maxConnections:1});await server.start();const dir=server.getServerConn();db=new PrismaClient({adapter:new PrismaPg({connectionString:dir.startsWith('postgres')?dir:'postgresql://postgres:postgres@'+dir+'/postgres',max:1})})
 await db.usuario.create({data:{id:actor,email:'c852@example.invalid'}});await db.perfil.create({data:{id:actor,nombreCompleto:'SINTETICO C852'}})
 const rol=await db.rol.create({data:{nombre:'SINTETICO C852',slug:'sintetico_c852'}});for(const slug of ['catalog.categorias.manage','catalog.asignaciones_marca.manage']){const p=await db.permiso.create({data:{nombre:slug,slug,grupo:'sintetico'}});await db.rolPermiso.create({data:{rolId:rol.id,permisoId:p.id}})}await db.usuarioRol.create({data:{usuarioId:actor,rolId:rol.id}})
 const empresa=await db.empresa.create({data:{nombre:'SINTETICO C852'}}),producto=await db.producto.create({data:{nombre:'SINTETICO C852',slug:'c852',empresaId:empresa.id}}),cat=await db.categoria.create({data:{nombre:'SINTETICO C852',slug:'c852',productoId:producto.id}})
 const marca=await db.marca.create({data:{nombre:'SINTETICO C852',slug:'c852'}}),ajena=await db.marca.create({data:{nombre:'SINTETICO AJENA',slug:'c852-ajena'}}),pm=await db.productoMarca.create({data:{productoId:producto.id,marcaId:marca.id}})
 const repo=new PrismaMarcasCategoria(db),cambio=async(asignar=[],desasignar=[])=>({...await repo.obtener(cat.id),asignar,desasignar})
 assert.equal((await repo.obtener(cat.id)).seleccionadas.length,0);controles++
 await assert.rejects(repo.actualizar(cat.id,await cambio([ajena.id]),actor),/elegible/);assert.equal(await db.categoriaMarca.count(),0);controles++
 await assert.rejects(repo.actualizar(cat.id,await cambio([marca.id]),'22222222-2222-4222-8222-222222222222'),/denegado/);controles++
 const viejo=await cambio([marca.id]);await repo.actualizar(cat.id,viejo,actor);assert.deepEqual((await repo.obtener(cat.id)).seleccionadas,[String(marca.id)]);controles++
 await assert.rejects(repo.actualizar(cat.id,viejo,actor),/cambiaron/);controles++
 await assert.rejects(new PrismaMarcasProducto(db).actualizar(producto.id,[],[marca.id],actor),/dependientes/);assert.equal((await db.productoMarca.findUnique({where:{id:pm.id}})).estado,'activo');controles++
 // Trigger also protects writers that bypass the application use case.
 await assert.rejects(mem.query("UPDATE public.producto_marca SET estado='inactivo' WHERE id=$1",[String(pm.id)]));controles++
 const [fila]=await new PrismaAsignacionesMarca(db).listar(1,false,producto.id);fila.inactivar(new Date());await assert.rejects(new PrismaAsignacionesMarca(db).guardar(fila,pm.actualizadoEn,actor),/dependientes/);controles++
 const pagina={limite:20,desplazamiento:0};const consulta=new PrismaPublicoCategorias(db);assert.equal((await consulta.obtener(empresa.id,pagina)).items[0].marcas.length,1);controles++
 const antesCambio=await cambio([]);await db.marca.update({where:{id:marca.id},data:{estado:'inactivo',actualizadoEn:new Date()}})
 await assert.rejects(repo.actualizar(cat.id,antesCambio,actor),/cambiaron/);assert.equal((await consulta.obtener(empresa.id,pagina)).items[0].marcas.length,0);assert.equal((await repo.obtener(cat.id)).seleccionadas.length,1);controles++
 await repo.actualizar(cat.id,await cambio([],[marca.id]),actor);assert.equal((await db.categoriaMarca.findFirst()).estado,'inactivo');await new PrismaMarcasProducto(db).actualizar(producto.id,[],[marca.id],actor);controles++
 const revision=await cambio([marca.id]);await db.productoMarca.update({where:{id:pm.id},data:{estado:'activo'}});await db.marca.update({where:{id:marca.id},data:{estado:'activo'}});await assert.rejects(repo.actualizar(cat.id,revision,actor),/cambiaron/);controles++
 await mem.exec("CREATE FUNCTION fallo_c852() RETURNS trigger LANGUAGE plpgsql AS 'BEGIN RAISE EXCEPTION ''fallo sintetico''; END';CREATE TRIGGER fallo_c852 BEFORE INSERT ON auditoria FOR EACH ROW EXECUTE FUNCTION fallo_c852();")
 const previo=await repo.obtener(cat.id);await assert.rejects(repo.actualizar(cat.id,await cambio([marca.id]),actor));assert.deepEqual(await repo.obtener(cat.id),previo);controles++
 await mem.exec('DROP TRIGGER fallo_c852 ON auditoria;DROP FUNCTION fallo_c852();')
 const version=await cambio([marca.id]);const carreras=await Promise.allSettled([repo.actualizar(cat.id,version,actor),repo.actualizar(cat.id,version,actor)]);assert.equal(carreras.filter(c=>c.status==='fulfilled').length,1);controles++
 assert.throws(()=>validarCambioMarcasCategoria({...version,asignar:[marca.id,marca.id]}));controles++
 const sinPermisos={ejecutar:async()=>{throw Error('Acceso denegado')},tienePermiso:async()=>false,tieneRolActivo:async()=>false};await assert.rejects(new GestionarMarcasCategoria(repo,sinPermisos).obtener(actor,cat.id),/denegado/);controles++
 assert.equal(await db.categoriaMarca.count(),1);const audit=await db.eventoAuditoria.findMany({where:{tablaAfectada:'categoria_marca'}});assert(audit.length>=3);assert(audit.every(a=>a.datosNuevos.marcaId===String(marca.id)));controles++
 await db.marca.update({where:{id:marca.id},data:{estado:'eliminado',eliminadoEn:new Date()}});const historico=await repo.obtener(cat.id);assert.equal(historico.marcas[0].logo,null);assert(historico.marcas[0].nombre.startsWith('Marca asignada no disponible'));await db.marca.update({where:{id:marca.id},data:{estado:'activo',eliminadoEn:null}});controles++;
 const app=Fastify();await app.register(cookie);registrarErroresCatalogo(app)
 const autorizacion={ejecutar:async()=>{},tienePermiso:async()=>true,tieneRolActivo:async()=>false}
 rutasCategorias(app,{categorias:{},marcasCategoria:new GestionarMarcasCategoria(repo,autorizacion),registrarLectura:{ejecutar:async()=>{}}},{comprobar:{ejecutar:async t=>{if(t!=='sintetica')throw Error('Sesion invalida');return {usuarioId:actor}}}},{origen:'http://localhost:9876',cookie:'portal',secure:false})
 const url='/api/portal/catalogo/categorias/'+cat.id+'/marcas',headers={origin:'http://localhost:9876','x-portal-request':'1',cookie:'portal=sintetica'}
 try{
 assert.equal((await app.inject({method:'GET',url})).statusCode,401)
 const get=await app.inject({method:'GET',url,headers});assert.equal(get.statusCode,200);const cuerpo=get.json()
 const payload={version:cuerpo.version,elegibilidad:cuerpo.elegibilidad,asignar:[],desasignar:[String(marca.id)]}
 assert.equal((await app.inject({method:'PATCH',url,headers,payload})).statusCode,200)
 assert.equal((await app.inject({method:'PATCH',url,headers,payload})).statusCode,409)
 assert.equal((await app.inject({method:'PATCH',url,headers,payload:{...payload,asignar:['-1']}})).statusCode,400)
 assert.equal((await app.inject({method:'PATCH',url,headers,payload:{...payload,asignar:[String(marca.id)],desasignar:[String(marca.id)]}})).statusCode,400)
 controles+=5
 }finally{await app.close()}
 console.log(JSON.stringify({controles,resultado:'SQL y Prisma reales efimeros, integridad, permisos, elegibilidad/version, carreras, rollback y auditoria; sin BD activa'}))
}finally{if(db)await db.$disconnect();if(server)await server.stop();await mem.close()}
