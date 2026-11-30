/** Solo BD efímera y fixtures propios; no .env, red remota ni datos del propietario. */
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {PGlite} from '@electric-sql/pglite'
import {PGLiteSocketServer} from '@electric-sql/pglite-socket'
import {PrismaPg} from '@prisma/adapter-pg'
import {PrismaClient} from '../src/backend/generated/prisma/client.ts'
import {PrismaUnidadTrabajoGamas} from '../src/backend/contexts/catalog-management/infrastructure/prisma-unidad-trabajo-gamas.ts'
import {cargarGama} from '../src/backend/contexts/catalog-management/infrastructure/operaciones-gamas.ts'
import {copiarEstructuraGama} from '../src/backend/contexts/catalog-management/application/copiar-estructura-gama.ts'
delete process.env.IAM_DATABASE_TARGET
const memoria=new PGlite(),actor='11111111-1111-4111-8111-111111111111',fecha=new Date('2026-10-01T00:00:00Z');let servidor,base
try{
 for(const m of ['20260925043331_inicial_cuatro_contextos','20260925054756_estado_asignaciones_iam','20261010023000_gamas_categoria_modelo','20261025210000_categoria_marca_presentacion_gamas','20261103160000_imagen_grupo_fila'])await memoria.exec(await readFile(new URL('../prisma/migrations/'+m+'/migration.sql',import.meta.url),'utf8'))
 servidor=new PGLiteSocketServer({db:memoria,host:'127.0.0.1',port:0,maxConnections:1});await servidor.start();const dir=servidor.getServerConn(),url=dir.startsWith('postgres')?dir:'postgresql://postgres:postgres@'+dir+'/postgres'
 base=new PrismaClient({adapter:new PrismaPg({connectionString:url,max:1}),log:[{emit:'event',level:'query'}]});let consultas=0; base.$on('query',()=>consultas++)
 await base.usuario.create({data:{id:actor,email:'copia@example.invalid'}});await base.perfil.create({data:{id:actor,nombreCompleto:'SINTETICO COPIA'}});const rol=await base.rol.create({data:{nombre:'SINTETICO COPIA',slug:'qa_copia'}}),permiso=await base.permiso.create({data:{nombre:'Copia',slug:'catalog.categorias.manage',grupo:'qa'}});await base.rolPermiso.create({data:{rolId:rol.id,permisoId:permiso.id}});await base.usuarioRol.create({data:{usuarioId:actor,rolId:rol.id}})
 const empresa=await base.empresa.create({data:{nombre:'SINTETICO COPIA'}}),producto=await base.producto.create({data:{empresaId:empresa.id,nombre:'SINTETICO COPIA',slug:'qa-copia'}}),tipo=await base.tipoAtributo.create({data:{nombre:'SINTETICO',slug:'qa-copia'}}),resultados=[]
 for(const [n,cols,delay] of [[72,4,75],[1000,25,20],[1008,24,0],[6,3,0]]){
  const categoria=await base.categoria.create({data:{nombre:'ORIGEN '+n,slug:'qa-origen-'+n,productoId:producto.id}}),destino=await base.categoria.create({data:{nombre:'DESTINO '+n,slug:'qa-destino-'+n,productoId:producto.id}}),gama=await base.gamaCategoria.create({data:{categoriaId:categoria.id,productoId:producto.id,titulo:'SINTETICO',descripcion:'',creadoEn:fecha,actualizadoEn:fecha}})
  const columnas=[];for(let i=0;i<cols;i++){const a=await base.atributoTecnico.create({data:{tipoAtributoId:tipo.id,nombre:'Q'+n+'-'+i,tipoDato:'numero'}});columnas.push(await base.columnaGama.create({data:{gamaId:gama.id,atributoId:a.id,tipoDato:'numero',orden:i+1}}))}
  await base.filaGama.createMany({data:Array.from({length:n/cols},(_,i)=>({gamaId:gama.id,codigo:'qa-'+i,nombre:'SINTETICO '+i,orden:i+1}))});const filas=await base.filaGama.findMany({where:{gamaId:gama.id},orderBy:{orden:'asc'}})
  await base.valorGama.createMany({data:filas.flatMap(f=>columnas.map(c=>({gamaId:gama.id,filaId:f.id,columnaId:c.id,tipoDato:'numero',valorNumero:'12345678901234567890.123456789'})))})
  const db=base.$extends({query:{$allOperations:async({args,query})=>{await new Promise(r=>setTimeout(r,delay));return query(args)}}}),uow=new PrismaUnidadTrabajoGamas(db),version=gama.actualizadoEn
  const ejecutar=()=>uow.crear({categoriaId:destino.id,titulo:'COPIA',descripcion:'',imagen:null,gamaOrigenId:gama.id},actor,s=>copiarEstructuraGama(s,{copiarFilas:true,copiarValores:true,copiarEnlaces:true}),{origen:{gamaId:gama.id,version}})
  consultas=0;const t=performance.now();let r,error;try{r=await ejecutar()}catch(e){error=e.code||e.message}resultados.push({celdas:n,latenciaInyectadaMs:delay,ms:Math.round(performance.now()-t),consultas,error})
  assert.equal(error,undefined);const copia=await cargarGama(base,r.gamaId);assert.equal(copia.estructura.valores.length,n);assert.equal(copia.gama.descripcion,'');assert(copia.estructura.valores.every(v=>v.valor.datos.valor==='12345678901234567890.123456789'));assert(copia.estructura.filas.every(f=>!filas.some(o=>o.id===f.id)))
  await assert.rejects(ejecutar(),/ya tiene una gama/)
  const d2=await base.categoria.create({data:{nombre:'ROLLBACK '+n,slug:'qa-rollback-'+n,productoId:producto.id}})
  await memoria.exec("CREATE FUNCTION qa_fallo_copia() RETURNS trigger LANGUAGE plpgsql AS 'BEGIN RAISE EXCEPTION ''FALLO SINTETICO''; END'; CREATE TRIGGER qa_fallo_copia BEFORE INSERT ON auditoria FOR EACH ROW EXECUTE FUNCTION qa_fallo_copia();")
  await assert.rejects(new PrismaUnidadTrabajoGamas(base).crear({categoriaId:d2.id,titulo:'ROLLBACK',descripcion:'',imagen:null,gamaOrigenId:gama.id},actor,s=>copiarEstructuraGama(s,{copiarFilas:true,copiarValores:true}),{origen:{gamaId:gama.id,version}}));assert.equal(await base.gamaCategoria.count({where:{categoriaId:d2.id}}),0)
  await memoria.exec('DROP TRIGGER qa_fallo_copia ON auditoria; DROP FUNCTION qa_fallo_copia();')
  await assert.rejects(new PrismaUnidadTrabajoGamas(base).crear({categoriaId:d2.id,titulo:'VERSION',descripcion:'',imagen:null,gamaOrigenId:gama.id},actor,s=>copiarEstructuraGama(s,{}),{origen:{gamaId:gama.id,version:new Date(version.getTime()-1)}}),/Origen modificado/)
  assert.equal(await base.gamaCategoria.count({where:{categoriaId:d2.id}}),0)
  if(n===6){
   await new PrismaUnidadTrabajoGamas(base).crear({categoriaId:d2.id,titulo:'ORDEN AISLADO',descripcion:'',imagen:null},actor,async s=>{
    const entradas=[['gruposColumnas',i=>({codigo:'qa-'+i,nombre:'SINTETICO'})],['gruposFilas',i=>({codigo:'qa-'+i,nombre:'SINTETICO',imagen:null})],['columnas',i=>({atributoId:columnas[i-1].atributoId,tipoDato:'numero',grupoId:null,etiqueta:null,unidadMedida:null})],['filas',i=>({codigo:'qa-'+i,nombre:'SINTETICO',grupoId:null,descripcion:'',enlaceDetalle:null})]]
    for(const [clave,datos]of entradas){const repo=s[clave],a=await repo.crear(datos(1)),b=await repo.crear(datos(2));assert.equal(a.orden,1);assert.equal(b.orden,2);b.eliminar(s.cuando);await repo.guardar(b);const c=await repo.crear(datos(3));assert.equal(c.orden,2);await repo.reordenar([c.id,a.id]);const finales=await repo.listar();assert.deepEqual(finales.map(x=>x.id),[c.id,a.id]);assert.deepEqual(finales.map(x=>x.orden),[1,2])}
   })
   resultados.push({ordenTransaccional:'crear/guardar/eliminar/reordenar: cuatro adaptadores',sinCacheEntreSolicitudes:true})
  }
 }
 console.log(JSON.stringify({SQLrealAislado:true,resultados}))
}finally{await base?.$disconnect();await servidor?.stop();await memoria.close()}
