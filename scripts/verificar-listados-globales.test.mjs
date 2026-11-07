// PostgreSQL efímero real; sin .env, red externa ni escrituras en el ensayo compartido.
import assert from 'node:assert/strict'
import { test } from 'node:test'
import { readFile } from 'node:fs/promises'
import { PGlite } from '@electric-sql/pglite'
import { PGLiteSocketServer } from '@electric-sql/pglite-socket'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../src/backend/generated/prisma-operativo/client.ts'
import { ConsultarListado } from '../src/backend/contexts/catalog-management/application/use-cases/consultar-listado.ts'
import { ConsultarListadoCrm } from '../src/backend/contexts/commercial/application/use-cases/consultar-listado.ts'
import { ConsultarListadoCms } from '../src/backend/contexts/content-management-system/application/use-cases/consultar-listado.ts'
import { PrismaAutorizacion } from '../src/backend/contexts/identity-access-management/infrastructure/prisma-autorizacion.ts'
import { ExigirPermiso } from '../src/backend/contexts/identity-access-management/application/use-cases/autorizacion/exigir-permiso.ts'
import { PrismaAuditoria } from '../src/backend/contexts/identity-access-management/infrastructure/prisma-auditoria.ts'
import { ListarAuditoria } from '../src/backend/contexts/identity-access-management/application/use-cases/auditoria/listar-auditoria.ts'
import Fastify from 'fastify'
import cookie from '@fastify/cookie'
import { rutaConsultaListado } from '../src/backend/contexts/catalog-management/presentation/consulta-listados-http.ts'
import { rutaConsultaCrm } from '../src/backend/contexts/commercial/presentation/consulta-listados-http.ts'
import { rutaConsultaCms } from '../src/backend/contexts/content-management-system/presentation/consulta-listados-http.ts'
import { seguridadHttpCms } from '../src/backend/contexts/content-management-system/presentation/http-cms.ts'
import { exigirSesion } from '../src/backend/contexts/identity-access-management/presentation/seguridad-http.ts'

const catalogo = [
 ['productos','producto','PrismaProductos','empresas','empresaId'], ['marcas','marca','PrismaMarcas'],
 ['tipos-atributo','tipoAtributo','PrismaTiposAtributo'], ['atributos-tecnicos','atributoTecnico','PrismaAtributosTecnicos',null,'tipoAtributoId'],
 ['industrias','industria','PrismaIndustrias',null,'empresaId'], ['servicios','servicio','PrismaServicios',null,'empresaId'],
 ['asignaciones-marca','productoMarca','PrismaAsignacionesMarca',null,'productoId'],
 ['asignaciones-atributo','categoriaAtributo','PrismaAsignacionesAtributo',null,'categoriaId'],
 ['asignaciones-industria','industriaAsignacion','PrismaAsignacionesIndustria',null,'industriaId'],
]
const crm = [['empresas','empresa','PrismaEmpresas'],['sucursales','sucursal','PrismaSucursales'],['contactos','contactoEntrante','PrismaContactosEntrantes'],['suscriptores','suscriptor','PrismaSuscriptores'],['leads','lead','PrismaLeads']]
const cms = [
 ['tipos-seccion','tipoSeccion','PrismaTiposSeccion','tipo-seccion'],['contenidos-seccion','contenidoSeccion','PrismaContenidosSeccion','contenido-seccion'],
 ['items-menu','menuItem','PrismaItemsMenu','menu-item'],['elementos-footer','footerElemento','PrismaElementosFooter','footer-elemento'],
 ['configuracion-sitio','configuracionSitio','PrismaConfiguracionesSitio','configuracion-sitio'],['pasos-wizard','pasoWizard','PrismaPasosWizard','paso-wizard'],
 ['registros-cms','registroCMS','PrismaRegistrosCMS','registro-cms'],['contenidos-registro','contenidoRegistro','PrismaContenidosRegistro','contenido-registro'],
]
const uuid=n=>`00000000-0000-4000-8000-${String(n).padStart(12,'0')}`
const label=n=>n===105?'ENCONTRABLE FUERA PAGINA':'SINTETICO '+String(n).padStart(3,'0')
const datos = (m,n) => {
 const texto=label(n),id=BigInt(n),base={id,creadoEn:new Date('2026-01-01T00:00:00Z'),actualizadoEn:new Date('2026-01-01T00:00:00Z')}
 const d={
  empresa:{nombre:texto},producto:{empresaId:1n,nombre:texto,slug:'p-'+n,orden:n},marca:{nombre:texto,slug:'m-'+n,orden:n},
  tipoAtributo:{nombre:texto,slug:'t-'+n,orden:n,permiteDescripcion:true,permiteValorNumerico:true,permiteUnidadMedida:true},
  atributoTecnico:{nombre:texto,tipoAtributoId:1n,descripcion:texto,tipoDato:'numero',orden:n},
  industria:{nombre:texto,slug:'i-'+n,empresaId:1n,orden:n},servicio:{nombre:texto,descripcion:texto,empresaId:1n,orden:n},
  productoMarca:{productoId:1n,marcaId:id,orden:n},categoriaAtributo:{categoriaId:1n,atributoId:id,tipoDato:'texto',valorTexto:texto,orden:n},
  industriaAsignacion:{industriaId:1n,tipoRegistro:'categoria',registroId:id,orden:n},
  sucursal:{empresaId:1n,nombre:texto,direccion:texto,telefono:'00000000',orden:n},
  contactoEntrante:{empresaId:1n,nombre:texto,telefono:'00000000',email:`sintetico${n}@example.test`,mensaje:texto},
  suscriptor:{empresaId:1n,nombre:texto,email:`sintetico${n}@example.test`},lead:{id:uuid(n),empresaId:1n,contactoId:id},
  tipoSeccion:{nombre:texto,slug:'seccion-'+n,orden:n,camposMetadata:[]},
  contenidoSeccion:{empresaId:1n,tipoSeccionId:1n,titulo:texto,orden:n,metadata:{}},
  menuItem:{menuId:1n,nombre:texto,ruta:'/prueba-'+n,orden:n},footerElemento:{empresaId:1n,tipo:'red_social',titulo:texto,orden:n},
  configuracionSitio:{id:n,empresaId:1n,clave:'clave-'+n,descripcion:texto,valor:'valor-sintetico'},
  pasoWizard:{empresaId:1n,identificador:'paso-'+n,titulo:texto,descripcion:texto,fuenteDatos:'catalogo.productos',orden:n},
  registroCMS:{identificador:'registro-'+n,nombre:texto,orden:n},contenidoRegistro:{empresaId:1n,registroId:1n,titulo:texto,orden:n},
 }[m]
 return {...base,...d}
}

test('22 listados: búsqueda global, filtro, orden, página corregida y ausencia real sobre SQL efímero', async t => {
 const mem = new PGlite(); let socket, db
 const anteriorDestino = process.env.IAM_DATABASE_TARGET; process.env.IAM_DATABASE_TARGET = 'operativo'
 try {
  const ddl=await readFile('scripts/sql/fase5-entrega45-estructura.sql','utf8')
  await mem.exec('CREATE SCHEMA cc_catalogo;CREATE SCHEMA cc_cms;CREATE SCHEMA cc_crm;CREATE SCHEMA cc_comun;CREATE SCHEMA cc_iam;')
  for(const m of ddl.matchAll(/CREATE TYPE cc_comun\.[\s\S]*?\n\);/g))await mem.exec(m[0])
  for(const m of ddl.matchAll(/CREATE TABLE (cc_catalogo|cc_cms|cc_crm|cc_iam)\.[\s\S]*?\n\);/g))await mem.exec(m[0])
  await mem.exec('ALTER TABLE cc_cms.menu_item ADD COLUMN IF NOT EXISTS nombre varchar(255), ADD COLUMN IF NOT EXISTS categoria_id bigint;')
  socket=new PGLiteSocketServer({db:mem,host:'127.0.0.1',port:0,maxConnections:1});await socket.start()
  const addr=socket.getServerConn(),connectionString=addr.startsWith('postgres')?addr:'postgresql://postgres:postgres@'+addr+'/postgres'
  db=new PrismaClient({adapter:new PrismaPg({connectionString,max:1})})
  for(const m of [...new Set([...catalogo,...crm,...cms].map(s=>s[1]))])await db[m].createMany({data:Array.from({length:105},(_,i)=>datos(m,i+1))})
  for(const [resource,model,klass,,parent] of catalogo)await t.test('Catálogo '+resource,async()=>{
   const { [klass]: Repo }=await import(`../src/backend/contexts/catalog-management/infrastructure/prisma-${resource}.ts`)
   const repo=new Repo(db),filters=parent?{[parent]:1n}:{},c={pagina:1,busqueda:'',estado:'todos',orden:'id',direccion:'asc',filtros:filters}
   assert.equal((await repo.consultar(c,false)).filas.length,100)
   const q=resource.startsWith('asignaciones-')?'105':'ENCONTRABLE FUERA'
   const r=await repo.consultar({...c,busqueda:q,pagina:999},false);assert.equal(r.total,1);assert.equal(r.pagina,1);assert.equal(r.filas[0].id,105n)
   const desc=await repo.consultar({...c,direccion:'desc'},false);assert.equal(desc.filas[0].id,105n)
   if(parent)assert.equal((await repo.consultar({...c,filtros:{[parent]:999n}},false)).total,0)
   const estado=await repo.consultar({...c,estado:'inactivo'},false);assert.equal(estado.total,0)
   assert.equal((await repo.consultar({...c,busqueda:'%_\\'},false)).total,0)
   const cambio={estado:'eliminado',actualizadoEn:new Date('2026-01-02T00:00:00Z'),...(resource.startsWith('asignaciones-')?{}:{eliminadoEn:new Date('2026-01-02T00:00:00Z')})}
   await db[model].update({where:{id:105n},data:cambio})
   assert.equal((await repo.consultar({...c,busqueda:'105'},false)).total,0)
   assert.equal((await repo.consultar({...c,busqueda:'105',estado:'eliminado'},true)).total,1)
  })
  for(const [resource,model,klass] of crm)await t.test('CRM '+resource,async()=>{
   const { [klass]: Repo }=await import(`../src/backend/contexts/commercial/infrastructure/prisma-${resource==='contactos'?'contactos-entrantes':resource}.ts`)
   const repo=new Repo(db),c={pagina:1,busqueda:'',estado:'todos',orden:'id',direccion:'asc'}
   assert.equal((await repo.consultar(c,false)).filas.length,100)
   const r=await repo.consultar({...c,busqueda:resource==='leads'?uuid(105):'ENCONTRABLE FUERA',pagina:999},false);assert.equal(r.total,1);assert.equal(r.pagina,1)
   assert.equal(String(r.filas[0].id),resource==='leads'?uuid(105):'105')
   assert.equal((await repo.consultar({...c,busqueda:'NO EXISTE'},false)).total,0)
   assert.equal((await repo.consultar({...c,direccion:'desc'},false)).filas[0].id,resource==='leads'?uuid(105):105n)
   await db[model].update({where:{id:resource==='leads'?uuid(105):105n},data:{eliminadoEn:new Date('2026-01-02T00:00:00Z'),actualizadoEn:new Date('2026-01-02T00:00:00Z'),...(['empresas','sucursales'].includes(resource)?{estado:'eliminado'}:{})}})
   assert.equal((await repo.consultar({...c,busqueda:resource==='leads'?uuid(105):'ENCONTRABLE FUERA'},false)).total,0)
   assert.equal((await repo.consultar({...c,estado:'eliminado'},true)).total,1)
  })
  for(const [resource,model,klass,file] of cms)await t.test('CMS '+resource,async()=>{
   const { [klass]: Repo }=await import(`../src/backend/contexts/content-management-system/infrastructure/prisma-${file}.ts`)
   const repo=new Repo(db),c={limite:25,desplazamiento:0,orden:'id',direccion:'asc',incluirEliminados:false}
   assert.equal((await repo.consultar(c)).filas.length,25)
   const r=await repo.consultar({...c,q:'ENCONTRABLE FUERA',desplazamiento:1000});assert.equal(r.total,1);assert.equal(r.desplazamiento,0);assert.equal(String(r.filas[0].id),'105')
   assert.equal((await repo.consultar({...c,q:'NO EXISTE'})).total,0)
   assert.equal(String((await repo.consultar({...c,direccion:'desc'})).filas[0].id),'105')
   if(resource==='configuracion-sitio') {
    await db[model].update({where:{id:105},data:{activo:null,empresaId:null}})
    assert.equal((await repo.consultar({...c,activo:true,q:'ENCONTRABLE FUERA'})).total,0)
    assert.equal((await repo.consultar({...c,activo:null,empresaId:null,q:'ENCONTRABLE FUERA'})).total,1)
   } else {
    await db[model].update({where:{id:105n},data:{estado:'eliminado',eliminadoEn:new Date('2026-01-02T00:00:00Z'),actualizadoEn:new Date('2026-01-02T00:00:00Z')}})
    assert.equal((await repo.consultar({...c,q:'ENCONTRABLE FUERA'})).total,0)
    assert.equal((await repo.consultar({...c,q:'ENCONTRABLE FUERA',estado:'eliminado',incluirEliminados:true})).total,1)
   }
  })
  await t.test('HTTP y permisos IAM reales en SQL; sesión HTTP y registro de lectura con dobles explícitos',async()=>{
   await db.perfil.createMany({data:[{id:uuid(1),nombreCompleto:'LECTOR SINTETICO'},{id:uuid(2),nombreCompleto:'SIN PERMISO SINTETICO'}]})
   await db.rol.create({data:{id:1n,nombre:'LECTOR SINTETICO',slug:'sintetico'}})
   await db.usuarioRol.create({data:{usuarioId:uuid(1),rolId:1n}})
   for(const [i,slug] of ['catalog.productos.read','crm.contactos.read','cms.registros.read','iam.auditoria.read'].entries()){
    await db.permiso.create({data:{id:BigInt(i+1),nombre:slug,slug,grupo:'SINTETICO'}})
    await db.rolPermiso.create({data:{rolId:1n,permisoId:BigInt(i+1)}})
   }
   const auth=new ExigirPermiso(new PrismaAutorizacion(db))
   const {PrismaProductos}=await import('../src/backend/contexts/catalog-management/infrastructure/prisma-productos.ts')
   const {PrismaContactosEntrantes}=await import('../src/backend/contexts/commercial/infrastructure/prisma-contactos-entrantes.ts')
   const {PrismaRegistrosCMS}=await import('../src/backend/contexts/content-management-system/infrastructure/prisma-registro-cms.ts')
   const productCase=new ConsultarListado(new PrismaProductos(db),auth,'productos','empresaId')
   const crmCase=new ConsultarListadoCrm(new PrismaContactosEntrantes(db),auth,'contactos')
   const cmsCase=new ConsultarListadoCms(new PrismaRegistrosCMS(db),auth,'registros_cms',[])
   await assert.rejects(productCase.ejecutar(uuid(2),{pagina:1,busqueda:'',estado:'todos',orden:'id',direccion:'asc',filtros:{}}),/denegado/)
   const app=Fastify({ajv:{customOptions:{removeAdditional:false}}});await app.register(cookie)
   app.setErrorHandler((e,_req,reply)=>reply.code(e.validation?400:e.message==='Acceso denegado'?403:500).send({error:e.validation?'Solicitud inválida':e.message}))
   const iam={comprobar:{ejecutar:async token=>{if(!['lector','denegado'].includes(token))throw Error('Sesión inválida');return{usuarioId:uuid(token==='lector'?1:2)}}}}
   const seguridad={origen:'http://localhost:9998',cookie:'portal',secure:false},session=exigirSesion(iam,seguridad)
   let lecturas=0;const auditar=async()=>{lecturas++};const dto=f=>({id:String(f.id)})
   rutaConsultaListado(app,'/catalogo',{},session,productCase,dto,auditar,'empresaId')
   rutaConsultaCrm(app,'/crm','contactos',session,crmCase,dto,auditar)
   await app.register(async scope=>{seguridadHttpCms(scope,iam,seguridad);rutaConsultaCms(scope,'/cms',{registrarLectura:{ejecutar:auditar}},'registros_cms',cmsCase,dto,[])})
   try {
    for(const path of ['/catalogo','/crm','/cms']){
     const r=await app.inject({url:path+'/consulta',headers:{cookie:'portal=lector'}});assert.equal(r.statusCode,200,r.body);assert.ok(r.json().total>0)
     assert.equal((await app.inject({url:path+'/consulta',headers:{cookie:'portal=denegado'}})).statusCode,403)
     assert.equal((await app.inject({url:path+'/consulta'})).statusCode,401)
     assert.equal((await app.inject({url:path+'/consulta?orden=imagen',headers:{cookie:'portal=lector'}})).statusCode,400)
    }
    assert.equal(lecturas,3)
    await db.rolPermiso.update({where:{rolId_permisoId:{rolId:1n,permisoId:1n}},data:{estado:'inactivo'}})
    assert.equal((await app.inject({url:'/catalogo/consulta',headers:{cookie:'portal=lector'}})).statusCode,403,'Revocación reflejada sin caché entre solicitudes')
    await mem.exec(`INSERT INTO cc_iam.auditoria(id,accion,tabla_afectada,creado_en) SELECT n,'Lectura',CASE WHEN n=1 THEN 'OBJETIVO FUERA PAGINA' ELSE 'SINTETICO' END,'2026-01-01' FROM generate_series(1,105)n`)
    const audit=new ListarAuditoria(new PrismaAuditoria(db),auth),rango={desde:null,hasta:null}
    assert.equal((await audit.ejecutar(uuid(1),50,null,rango)).length,50)
    const encontrada=await audit.ejecutar(uuid(1),50,null,{...rango,q:'OBJETIVO FUERA',accion:'Lectura'});assert.equal(encontrada.length,1);assert.equal(encontrada[0].id,1n)
    assert.equal((await audit.ejecutar(uuid(1),50,null,{...rango,q:'OBJETIVO FUERA',accion:'Edición'})).length,0)
    await assert.rejects(audit.ejecutar(uuid(2),50,null,rango),/denegado/)
   } finally { await app.close() }
  })
 } finally { await db?.$disconnect();await socket?.stop();await mem.close();if(anteriorDestino===undefined)delete process.env.IAM_DATABASE_TARGET;else process.env.IAM_DATABASE_TARGET=anteriorDestino }
})

test('autorización y validaciones preceden las consultas; eliminados no se filtran solo en React',async()=>{
 let calls=0;const repo={consultar:async()=>{calls++;return{filas:[],total:0,pagina:1,tamanoPagina:100}}}
 const auth={ejecutar:async()=>{},tienePermiso:async()=>true,tieneRolActivo:async()=>false}
 const c={pagina:1,busqueda:'',estado:'todos',orden:'id',direccion:'asc',filtros:{}}
 const cat=new ConsultarListado(repo,auth,'productos','empresaId')
 await assert.rejects(cat.ejecutar(uuid(1),{...c,estado:'eliminado'}),/Acceso denegado/)
 await assert.rejects(cat.ejecutar(uuid(1),{...c,filtros:{productoId:1n}}),/inválida/)
 await assert.rejects(cat.ejecutar(uuid(1),{...c,filtros:{empresaId:9223372036854775808n}}),/inválida/)
 const crmCase=new ConsultarListadoCrm(repo,auth,'contactos')
 await assert.rejects(crmCase.ejecutar(uuid(1),{...c,estado:'activo'}),/inválida/)
 const cmsCase=new ConsultarListadoCms(repo,auth,'registros_cms',[])
 await assert.rejects(cmsCase.ejecutar(uuid(1),{incluirEliminados:true}),/denegado/)
 await assert.rejects(cmsCase.ejecutar(uuid(1),{empresaId:2n}),/inválido/)
 const deny={...auth,ejecutar:async()=>{throw Error('Acceso denegado')}}
 await assert.rejects(new ConsultarListado(repo,deny,'productos').ejecutar(uuid(1),c),/denegado/)
 await assert.rejects(new ConsultarListadoCrm(repo,deny,'leads').ejecutar(uuid(1),c),/denegado/)
 await assert.rejects(new ConsultarListadoCms(repo,deny,'registros_cms',[]).ejecutar(uuid(1),{}),/denegado/)
 assert.equal(calls,0)
})
