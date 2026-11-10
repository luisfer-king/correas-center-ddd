import Fastify from 'fastify'
import cookie from '@fastify/cookie'
import {rutasValoresGama} from '../src/backend/contexts/catalog-management/presentation/rutas-valores-gama.ts'
import {registrarErroresCatalogo} from '../src/backend/contexts/catalog-management/presentation/errores-http-catalogo.ts'
/** BD efímera, solo migraciones de esquema + fixtures sintéticos; no lee .env ni dumps. */
import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {PGlite} from '@electric-sql/pglite'
import {PGLiteSocketServer} from '@electric-sql/pglite-socket'
import {PrismaPg} from '@prisma/adapter-pg'
import {PrismaClient} from '../src/backend/generated/prisma/client.ts'
import {PrismaUnidadTrabajoGamas} from '../src/backend/contexts/catalog-management/infrastructure/prisma-unidad-trabajo-gamas.ts'
import {GuardarValoresGama} from '../src/backend/contexts/catalog-management/application/use-cases/valores-gama/guardar-valores-gama.ts'
delete process.env.IAM_DATABASE_TARGET
const memoria=new PGlite();let servidor,base
const actor='11111111-1111-4111-8111-111111111111',fecha=new Date('2026-10-25T00:00:00.000Z')
try{
for(const carpeta of ['20260925043331_inicial_cuatro_contextos','20260925054756_estado_asignaciones_iam','20261010023000_gamas_categoria_modelo','20261025210000_categoria_marca_presentacion_gamas','20261103160000_imagen_grupo_fila'])await memoria.exec(await readFile(new URL('../prisma/migrations/'+carpeta+'/migration.sql',import.meta.url),'utf8'))
servidor=new PGLiteSocketServer({db:memoria,host:'127.0.0.1',port:0,maxConnections:1});await servidor.start();const dir=servidor.getServerConn(),connectionString=dir.startsWith('postgres')?dir:'postgresql://postgres:postgres@'+dir+'/postgres';base=new PrismaClient({adapter:new PrismaPg({connectionString,max:1}),log:[{emit:'event',level:'query'}]});
await base.usuario.create({data:{id:actor,email:'fixture-c851@example.invalid'}});await base.perfil.create({data:{id:actor,nombreCompleto:'SINTETICO C851'}});const rol=await base.rol.create({data:{nombre:'SINTETICO C851',slug:'sintetico_c851'}}),permiso=await base.permiso.create({data:{nombre:'Sintético',slug:'catalog.categorias.manage',grupo:'sintetico'}});await base.rolPermiso.create({data:{rolId:rol.id,permisoId:permiso.id}});await base.usuarioRol.create({data:{usuarioId:actor,rolId:rol.id}});
const empresa=await base.empresa.create({data:{nombre:'SINTETICO C851'}}),producto=await base.producto.create({data:{nombre:'SINTETICO C851',slug:'sintetico-c851',empresaId:empresa.id}}),categoria=await base.categoria.create({data:{nombre:'SINTETICO C851',slug:'sintetico-c851',productoId:producto.id}}),gama=await base.gamaCategoria.create({data:{categoriaId:categoria.id,productoId:producto.id,titulo:'SINTETICO C851',creadoEn:fecha,actualizadoEn:fecha}}),tipo=await base.tipoAtributo.create({data:{nombre:'SINTETICO C851',slug:'sintetico-c851'}});
const columnas=[];for(let i=0;i<25;i++){const tipoDato=['numero','texto','booleano'][i%3],a=await base.atributoTecnico.create({data:{tipoAtributoId:tipo.id,nombre:'Sintetico '+i,tipoDato}}),c=await base.columnaGama.create({data:{gamaId:gama.id,atributoId:a.id,tipoDato,orden:i+1}});columnas.push(c)}
await base.filaGama.createMany({data:Array.from({length:40},(_,i)=>({gamaId:gama.id,codigo:'sintetico-'+i,nombre:'SINTETICO '+i,orden:i+1}))});const filas=await base.filaGama.findMany({where:{gamaId:gama.id},orderBy:{orden:'asc'}})
const todos=filas.flatMap(f=>columnas.map(c=>({filaId:f.id,columnaId:c.id,valor:{tipo:c.tipoDato,valor:c.tipoDato==='numero'?'12345678901234567890.123456789':c.tipoDato==='texto'?"SINTETICO ' \" < >":false}})))
let consultas=0;const tiempos=[];base.$on('query',()=>consultas++);let retraso=75
const db=base.$extends({query:{$allOperations:async({args,query})=>{if(retraso)await new Promise(r=>setTimeout(r,retraso));return query(args)}}})
const autorizar={ejecutar:async()=>{},tienePermiso:async()=>true,tieneRolActivo:async()=>false},caso=new GuardarValoresGama(new PrismaUnidadTrabajoGamas(db),autorizar)
const tomar=async(n)=>{const anterior=await base.gamaCategoria.findUniqueOrThrow({where:{id:gama.id}});consultas=0;const t=performance.now();let resultado,error;try{resultado=await caso.ejecutar(actor,{gamaId:gama.id,version:anterior.actualizadoEn},todos.slice(0,n))}catch(e){error=e.code||e.message}const ms=Math.round(performance.now()-t),q=consultas;const posterior=await base.gamaCategoria.findUniqueOrThrow({where:{id:gama.id}});const celdas=await base.valorGama.count({where:{gamaId:gama.id}});tiempos.push({n,ms,consultas:q,error,versionAvanzo:posterior.actualizadoEn>anterior.actualizadoEn,celdas});return{resultado,error,anterior,posterior}}
for(const n of (process.argv.includes('--medir')?[72,72,72,1000,1000,1000]:[72,1000])){const r=await tomar(n);assert.equal(r.error,undefined);assert.equal(r.resultado.resultado,n)}

{
 retraso=0
 const estado=async()=>({g:await base.gamaCategoria.findUniqueOrThrow({where:{id:gama.id}}),v:await base.valorGama.findMany({where:{gamaId:gama.id},orderBy:[{filaId:'asc'},{columnaId:'asc'}]}),a:await base.eventoAuditoria.count({where:{tablaAfectada:'gamas_categoria',registroId:String(gama.id)}})})
 const anterior=await estado()
 assert.equal(anterior.v.length,1000)
 for(const dato of anterior.v){const c=columnas.find(c=>c.id===dato.columnaId);assert.equal(dato.tipoDato,c.tipoDato);assert.equal(c.tipoDato==='numero'?dato.valorNumero.toFixed():c.tipoDato==='texto'?dato.valorTexto:dato.valorBooleano,c.tipoDato==='numero'?'12345678901234567890.123456789':c.tipoDato==='texto'?"SINTETICO ' \" < >":false)}
 const edit=async()=>({gamaId:gama.id,version:(await estado()).g.actualizadoEn})
 await assert.rejects(caso.ejecutar(actor,await edit(),[todos[0],todos[0]]),/duplicada/)
 await assert.rejects(caso.ejecutar(actor,await edit(),[todos[0],{...todos[1],filaId:999999n}]),/no disponible/)
 await assert.rejects(caso.ejecutar(actor,await edit(),[todos[0],{...todos[1],valor:{tipo:'numero',valor:'1'}}]),/incompatible/)
 await assert.rejects(caso.ejecutar(actor,await edit(),[]),/No hay valores/)
 await assert.rejects(caso.ejecutar(actor,await edit(),[...todos,todos[0]]),/1000/)
 await assert.rejects(caso.ejecutar('22222222-2222-4222-8222-222222222222',await edit(),[todos[0]]),/Acceso denegado/)
 assert.deepEqual(await estado(),anterior)
 const version=(await edit()).version
 const concurrentes=await Promise.allSettled([caso.ejecutar(actor,{gamaId:gama.id,version},[todos[0]]),caso.ejecutar(actor,{gamaId:gama.id,version},[todos[0]])])
 assert.equal(concurrentes.filter(r=>r.status==='fulfilled').length,1);assert.equal(concurrentes.filter(r=>r.status==='rejected').length,1);const rechazado=concurrentes.find(r=>r.status==='rejected').reason;assert(rechazado.code==='P2034'||/modificada/.test(rechazado.message))
 const previo=await estado()
 await memoria.exec(`CREATE FUNCTION fallo_auditoria_c851() RETURNS trigger LANGUAGE plpgsql AS 'BEGIN RAISE EXCEPTION ''fallo sintetico C851''; END'; CREATE TRIGGER fallo_c851 BEFORE INSERT ON auditoria FOR EACH ROW EXECUTE FUNCTION fallo_auditoria_c851();`)
 await assert.rejects(caso.ejecutar(actor,await edit(),[{...todos[0],valor:null},{...todos[1],valor:{tipo:'texto',valor:'cambio que debe revertirse'}}]))
 assert.deepEqual(await estado(),previo)
 await memoria.exec('DROP TRIGGER fallo_c851 ON auditoria; DROP FUNCTION fallo_auditoria_c851();')
 const creados=new Map(previo.v.map(v=>[v.filaId+':'+v.columnaId,v.creadoEn.getTime()]))
 await caso.ejecutar(actor,await edit(),[{...todos[0],valor:null},{...todos[1],valor:{tipo:'texto',valor:''}}])
 const final=await estado();assert.equal(final.v.length,999);assert.equal(final.v.find(v=>v.filaId===todos[1].filaId&&v.columnaId===todos[1].columnaId).valorTexto,'');for(const v of final.v)assert.equal(v.creadoEn.getTime(),creados.get(v.filaId+':'+v.columnaId))
 const audit=await base.eventoAuditoria.findMany({where:{tablaAfectada:'gamas_categoria',registroId:String(gama.id)},orderBy:{creadoEn:'desc'},take:1});assert.equal(audit[0].datosAnteriores.valores.length,1000);assert.equal(audit[0].datosNuevos.valores.length,999)

 const app=Fastify(),origen='http://localhost:9876',headers={origin:origen,'x-portal-request':'1',cookie:'portal=sintetica'}
 await app.register(cookie);registrarErroresCatalogo(app)
 rutasValoresGama({app,casos:{valores:{guardar:caso}},iam:{comprobar:{ejecutar:async token=>{if(token!=='sintetica')throw Error('Sesión inválida');return{usuarioId:actor}}}},config:{origen,cookie:'portal',secure:false}})
 try{
  const url='/api/portal/catalogo/gamas/'+gama.id+'/valores',version=(await edit()).version.toISOString()
  const payload={version,cambios:todos.map(c=>({...c,filaId:String(c.filaId),columnaId:String(c.columnaId)}))}
  const guardado=await app.inject({method:'PUT',url,headers,payload});assert.equal(guardado.statusCode,200);assert.equal(guardado.json().resultado,1000)
  const obsoleto=await app.inject({method:'PUT',url,headers,payload});assert.equal(obsoleto.statusCode,409)
  for(const n of[0,1001]){const rechazo=await app.inject({method:'PUT',url,headers,payload:{...payload,cambios:Array.from({length:n},()=>payload.cambios[0])}});assert.equal(rechazo.statusCode,400)}
  assert.equal((await app.inject({method:'PUT',url,headers:{origin:origen,'x-portal-request':'1'},payload})).statusCode,401)
  assert.equal(await base.valorGama.count({where:{gamaId:gama.id}}),1000)
  console.log(JSON.stringify({api:'Fastify y SQL reales aislados; sesión con doble',lote1000:true,version409:true,limites400:true,sinSesion401:true}))
 }finally{await app.close()}
 console.log(JSON.stringify({negativas:'duplicados, parentesco/tipo, vacío,1001, permiso, versión concurrente, rollback por auditoría fallida',exactitud:'1000 valores/precisión/false/texto vacío; creadoEn y snapshots de auditoría preservados'}))
}
console.log(JSON.stringify({aislado:'PGlite + Prisma real; latencia artificial por operación 75ms',tiempos}))
}finally{if(base)await base.$disconnect();if(servidor)await servidor.stop();await memoria.close()}
