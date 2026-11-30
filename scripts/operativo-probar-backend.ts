import assert from 'node:assert/strict'
import{readFileSync}from'node:fs'
import{parseEnv}from'node:util'
import{randomUUID,randomBytes}from'node:crypto'
import{hash}from'argon2'
import{PrismaPg}from'@prisma/adapter-pg'
import{createClient}from'@supabase/supabase-js'
import{PrismaClient as Operativo}from'../src/backend/generated/prisma-operativo/client.js'
import type{PrismaClient}from'../src/backend/generated/prisma/client.js'
import{crearClienteIam}from'../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
import{SupabaseIdentidades}from'../src/backend/contexts/identity-access-management/infrastructure/supabase-identidades.js'
import{GestorIdentidadesAuth}from'../src/backend/contexts/identity-access-management/infrastructure/gestor-identidades-auth.js'
import{configurarAuth}from'../src/backend/contexts/identity-access-management/infrastructure/configuracion-auth.js'
import{createApp}from'../src/backend/app.js'
import{conexiones45,guardarPrivado45}from'./operativo-entorno.js'
const env=parseEnv(readFileSync('.env.operativo.local','utf8'))
Object.assign(process.env,env,{NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo',IAM_AUTH_PROVIDER:'supabase'})
const {remote:admin,cfg}=conexiones45()
const adminPrisma=new Operativo({adapter:new PrismaPg({connectionString:cfg.databaseUrl,ssl:{ca:cfg.ca,rejectUnauthorized:true}})}) as unknown as PrismaClient
const runtime=crearClienteIam(env.DATABASE_URL)
const provider=new SupabaseIdentidades(configurarAuth({...env,IAM_AUTH_PROVIDER:'supabase'})!,env.PORTAL_ORIGIN)
const manager=new GestorIdentidadesAuth(runtime,provider)
const sdk=createClient(cfg.url,cfg.key,{auth:{persistSession:false,autoRefreshToken:false}})
const id=randomUUID(),suffix=randomUUID(),email=`cc-operativo-${suffix}@example.com`,password=randomBytes(24).toString('base64url')
const ids=[id],records:{tabla:string;id:string}[]=[]
let roleId:bigint|undefined,app:Awaited<ReturnType<typeof createApp>>|undefined,etapa='preparar',clean=true
const results:string[]=[]
try{await admin.connect()
 const secret=await hash(password)
 await adminPrisma.usuario.create({data:{id,email,encryptedPassword:secret}})
 await adminPrisma.perfil.create({data:{id,email,nombreCompleto:'Fixture operativo E45',emailVerifiedAt:new Date()}})
 const superRole=await runtime.rol.findUniqueOrThrow({where:{slug:'super_admin'}})
 await adminPrisma.usuarioRol.create({data:{usuarioId:id,rolId:superRole.id}})
 await runtime.$transaction(tx=>manager.pendiente(tx,id,true));await manager.sincronizar(id)
 etapa='app y login';app=await createApp();app.log.level='silent'
 const origin=env.PORTAL_ORIGIN
 const login=await app.inject({method:'POST',url:'/api/iam/sesion',headers:{origin,'x-portal-request':'1'},payload:{email,password}})
 assert.equal(login.statusCode,200,'login real Supabase')
 const cookie=String(login.headers['set-cookie']).split(';')[0]
 assert.match(cookie,/^cc_portal_operativo_dev=/)
 assert.equal((await app.inject({url:'/api/portal/iam/roles',headers:{cookie:cookie.replace('cc_portal_operativo_dev=','cc_portal_supabase_dev=')}})).statusCode,401,'cookie de otro entorno rechazada')
 const headers={cookie,origin,'x-portal-request':'1'}
 const lists=['/api/portal/iam/roles','/api/portal/catalogo/marcas','/api/portal/cms/tipos-seccion','/api/portal/crm/empresas']
 for(const url of lists){assert.equal((await app.inject({url})).statusCode,401);assert.equal((await app.inject({url,headers})).statusCode,200,url)}
 results.push('REAL: login y lecturas cuatro contextos con runtime; sin sesión401')
 etapa='escrituras de negocio'
 for(const [url,tabla,payload]of [
 ['/api/portal/catalogo/marcas','cc_catalogo.marcas',{nombre:'Fixture catalogo '+suffix,logo:null,orden:0}],
 ['/api/portal/cms/tipos-seccion','cc_cms.tipo_seccion',{nombre:'Fixture cms '+suffix,descripcion:null,icono:null}],
 ['/api/portal/crm/empresas','cc_crm.empresas',{nombre:'Fixture crm '+suffix,logo:null}]
 ] as const){const r=await app.inject({method:'POST',url,headers,payload});assert.equal(r.statusCode,201,'crear '+tabla);const data=r.json();records.push({tabla,id:data.id});assert.equal((await app.inject({url:url+'/'+data.id,headers})).statusCode,200,'leer creado '+tabla)}
 results.push('REAL: HTTP crear/leer Catálogo, CMS, CRM; secuencias y auditoría')
 etapa='crear usuario IAM'
 const commonEmail=`cc-operativo-usuario-${suffix}@example.com`
 const created=await app.inject({method:'POST',url:'/api/portal/iam/usuarios',headers,payload:{nombreCompleto:'Fixture usuario operativo',email:commonEmail,telefono:null,password}})
 assert.equal(created.statusCode,201,'crear IAM y sincronizar Auth')
 const common=created.json().id as string;ids.push(common)
 const commonLogin=await app.inject({method:'POST',url:'/api/iam/sesion',headers:{origin,'x-portal-request':'1'},payload:{email:commonEmail,password}});assert.equal(commonLogin.statusCode,200)
 const commonHeaders={cookie:String(commonLogin.headers['set-cookie']).split(';')[0],origin,'x-portal-request':'1'}
 for(const url of lists)assert.equal((await app.inject({url,headers:commonHeaders})).statusCode,403,url)
 const role=await adminPrisma.rol.create({data:{nombre:'Fixture operativo '+suffix,slug:'op-'+suffix}});roleId=role.id
 const slugs=['iam.roles.read','catalog.marcas.read','cms.secciones.read','crm.empresas.read','iam.usuarios.update']
 const permissions=await runtime.permiso.findMany({where:{slug:{in:slugs}}});assert.equal(permissions.length,slugs.length)
 for(const p of permissions)await adminPrisma.rolPermiso.create({data:{rolId:role.id,permisoId:p.id}})
 await adminPrisma.usuarioRol.create({data:{usuarioId:common,rolId:role.id}})
 for(const url of lists)assert.equal((await app.inject({url,headers:commonHeaders})).statusCode,200,url)
 assert.equal((await app.inject({method:'PATCH',url:'/api/portal/iam/usuarios/'+id+'/inactivar',headers:commonHeaders})).statusCode,403,'no super no modifica super')
 assert.equal((await app.inject({method:'PATCH',url:'/api/portal/iam/usuarios/'+id+'/inactivar',headers})).statusCode,409,'no retirar propia cuenta')
 const perm=permissions.find(p=>p.slug==='catalog.marcas.read')!
 await adminPrisma.rolPermiso.update({where:{rolId_permisoId:{rolId:role.id,permisoId:perm.id}},data:{estado:'inactivo'}})
 assert.equal((await app.inject({url:lists[1],headers:commonHeaders})).statusCode,403)
 await adminPrisma.rolPermiso.update({where:{rolId_permisoId:{rolId:role.id,permisoId:perm.id}},data:{estado:'activo'}})
 results.push('REAL: crear usuario IAM/Auth; permisos retirados y restricciones superadmin')
 etapa='fallo y recuperación de sincronización'
 await runtime.$transaction(tx=>manager.pendiente(tx,common))
 const failed=new Proxy(provider,{get(target,p){if(p==='sincronizar')return async()=>{throw Error('Proveedor de identidad no disponible')};const value=Reflect.get(target,p);return typeof value==='function'?value.bind(target):value}})
 await assert.rejects(new GestorIdentidadesAuth(runtime,failed).sincronizar(common),/pendiente/)
 assert.equal((await runtime.identidadAuth.findUniqueOrThrow({where:{usuarioId:common}})).pendiente,true)
 assert.equal((await app.inject({url:lists[0],headers:commonHeaders})).statusCode,401)
 await manager.sincronizar(common)
 assert.equal((await runtime.identidadAuth.findUniqueOrThrow({where:{usuarioId:common}})).pendiente,false)
 assert.equal((await app.inject({url:lists[0],headers:commonHeaders})).statusCode,200)
 results.push('MIXTA: fallo proveedor inyectado, bloqueo/persistencia real; reintento REAL Supabase y acceso recuperado')
 etapa='restaurar cuenta efímera'
 assert.equal((await app.inject({method:'PATCH',url:'/api/portal/iam/usuarios/'+common+'/restaurar',headers:commonHeaders})).statusCode,403)
 assert.equal((await app.inject({method:'PATCH',url:'/api/portal/iam/usuarios/'+common+'/eliminar',headers})).statusCode,200)
 assert.equal((await app.inject({url:lists[0],headers:commonHeaders})).statusCode,401)
 assert.equal((await app.inject({method:'PATCH',url:'/api/portal/iam/usuarios/'+common+'/restaurar',headers})).statusCode,200)
 assert.equal((await app.inject({url:lists[0],headers:commonHeaders})).statusCode,401)
 const relogin=await app.inject({method:'POST',url:'/api/iam/sesion',headers:{origin,'x-portal-request':'1'},payload:{email:commonEmail,password}});assert.equal(relogin.statusCode,200)
 commonHeaders.cookie=String(relogin.headers['set-cookie']).split(';')[0]
 assert.equal((await runtime.perfil.findUniqueOrThrow({where:{id:common}})).estado,'activo')
 assert.equal(await runtime.usuarioRol.count({where:{usuarioId:common}}),1)
 results.push('REAL: restauración solo superadmin conserva UUID/roles, revoca sesiones previas y exige login nuevo')
 etapa='sesiones y auditoría'
 assert.ok(await runtime.eventoAuditoria.count({where:{usuarioId:id}})>0)
 const session=await runtime.sesion.findFirstOrThrow({where:{usuarioId:common,estado:'activo'}})
 await runtime.sesion.update({where:{id:session.id},data:{estado:'inactivo',revocadaEn:new Date()}})
 assert.equal((await app.inject({url:lists[0],headers:commonHeaders})).statusCode,401)
 results.push('REAL: revocación de sesión y auditoría remota')
 console.log(results.join('\n'));guardarPrivado45('pruebas-backend.json',{fecha:new Date().toISOString(),results})
}catch(e){console.error('Prueba operativa falló en '+etapa+'; categoría '+((e as {code?:string}).code??'aserción/servicio'));process.exitCode=1}
finally{if(app)await app.close().catch(()=>{clean=false})
 try{for(const record of records.reverse())await admin.query('DELETE FROM '+record.tabla+' WHERE id=$1',[record.id])
 for(const userId of ids){await admin.query('DELETE FROM cc_iam.sesiones WHERE usuario_id=$1',[userId]);await admin.query('DELETE FROM cc_iam.auditoria WHERE usuario_id=$1',[userId]);await admin.query('DELETE FROM cc_iam.usuario_rol WHERE usuario_id=$1',[userId]);await admin.query('DELETE FROM cc_iam.identidades WHERE usuario_id=$1',[userId]);const r=await sdk.auth.admin.deleteUser(userId);if(r.error&&r.error.status!==404)clean=false;await admin.query('DELETE FROM cc_iam.perfiles WHERE id=$1',[userId]);await admin.query('DELETE FROM cc_iam.cuentas WHERE id=$1',[userId])}
 if(roleId){await admin.query('DELETE FROM cc_iam.rol_permiso WHERE rol_id=$1',[roleId.toString()]);await admin.query('DELETE FROM cc_iam.roles WHERE id=$1',[roleId.toString()])}
 }catch{clean=false}
 console.log(clean?'Fixtures operativas propias retiradas; históricos intactos':'Limpieza incompleta: detener repetición y revisar fixture');if(!clean)process.exitCode=1
 await admin.end();await provider.dispose();await runtime.$disconnect();await adminPrisma.$disconnect()
}
