// Solo fixtures propias, sin emails ni cambios de cuentas históricas.
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
import { randomUUID, randomBytes } from 'node:crypto'
import { hash, argon2id } from 'argon2'
import { createClient } from '@supabase/supabase-js'
import pg from 'pg'
import { configurarAuth, entornoAuth } from '../src/backend/contexts/identity-access-management/infrastructure/configuracion-auth.js'
import { crearClienteIam } from '../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
import { SupabaseIdentidades } from '../src/backend/contexts/identity-access-management/infrastructure/supabase-identidades.js'
import { GestorIdentidadesAuth } from '../src/backend/contexts/identity-access-management/infrastructure/gestor-identidades-auth.js'
import { createApp } from '../src/backend/app.js'
import { componerIam } from '../src/backend/contexts/identity-access-management/infrastructure/componer-iam.js'
import { entornoMigracion } from './entorno-migracion.js'

const env = {...parseEnv(readFileSync('.env','utf8')),...entornoMigracion()}, a = parseEnv(readFileSync('.env.auth.local','utf8'))
for(const url of [env.DATABASE_URL,env.MIGRATION_DATABASE_URL]) if(!url || !['localhost','127.0.0.1'].includes(new URL(url).hostname))throw new Error('Requiere aplicación y fixtures locales')
const fixtureUrl=new URL(env.MIGRATION_DATABASE_URL!),appUrl=new URL(env.DATABASE_URL!)
if(fixtureUrl.pathname!==appUrl.pathname||fixtureUrl.port!==appUrl.port)throw new Error('Fixtures requieren la misma base de aplicación')
const cfg=configurarAuth({...entornoAuth(),IAM_AUTH_PROVIDER:'supabase'})!
const adminCfg=configurarAuth({...a,IAM_AUTH_PROVIDER:'supabase',SUPABASE_AUTH_DATABASE_URL:env.SUPABASE_AUTH_ADMIN_DATABASE_URL})!
const db=crearClienteIam(env.MIGRATION_DATABASE_URL)
const runtime=crearClienteIam(env.DATABASE_URL!)
const provider=new SupabaseIdentidades(cfg,'http://localhost:4174'),manager=new GestorIdentidadesAuth(db,provider)
const sdk=createClient(cfg.url,cfg.key,{auth:{persistSession:false,autoRefreshToken:false}})
const admin=new pg.Client({connectionString:adminCfg.databaseUrl,ssl:{ca:adminCfg.ca,rejectUnauthorized:true}})
const id=randomUUID(),email=`cc-hardening-${id}@example.com`,password=randomBytes(24).toString('base64url')
let roleId:bigint|undefined,app:Awaited<ReturnType<typeof createApp>>|undefined,etapa='preparar',cleanup=true
try {
  await admin.connect()
  const clave=await hash(password,{type:argon2id,memoryCost:19456,timeCost:2,parallelism:1})
  await db.$transaction(async tx=>{
    await tx.usuario.create({data:{id,email,encryptedPassword:clave}})
    await tx.perfil.create({data:{id,email,nombreCompleto:'Fixture hardening',emailVerifiedAt:new Date()}})
    await manager.pendiente(tx,id,true)
  })
  etapa='proveedor local habitual'
  const local=componerIam(runtime,env.IAM_JWT_SECRET_B64??'',env.IAM_JWT_ISSUER??'',env.IAM_JWT_AUDIENCE??'')
  etapa='login local'
  const localToken=await local.iniciar.ejecutar(email,password)
  etapa='comprobación local'
  assert.equal((await local.comprobar.ejecutar(localToken)).usuarioId,id)
  etapa='revocación local'
  await local.cerrar.ejecutar(localToken)
  etapa='rechazo local revocado'
  await assert.rejects(local.comprobar.ejecutar(localToken),/Sesión inválida/)
  console.log('REAL OK: proveedor local habitual con runtime acotado mantiene login, comprobación y revocación')
  await manager.sincronizar(id)
  process.env.DATABASE_URL=env.DATABASE_URL;process.env.IAM_AUTH_PROVIDER='supabase';process.env.PORTAL_ORIGIN='http://localhost:4174';process.env.PUBLIC_EMPRESA_ID=env.PUBLIC_EMPRESA_ID
  app=await createApp()
  const login=await app.inject({method:'POST',url:'/api/iam/sesion',headers:{origin:'http://localhost:4174','x-portal-request':'1'},payload:{email,password}})
  assert.equal(login.statusCode,200)
  const cookie=String(login.headers['set-cookie']).split(';')[0]
  const urls=['/api/portal/iam/roles','/api/portal/catalogo/marcas','/api/portal/crm/empresas','/api/portal/cms/tipos-seccion']
  const comprobar=async(esperado:number)=>{for(const url of urls)assert.equal((await app!.inject({url,headers:{cookie}})).statusCode,esperado,url)}
  etapa='denegación inicial'
  await comprobar(403)
  const rol=await db.rol.create({data:{nombre:`Fixture ${id}`,slug:`hardening-${id}`}});roleId=rol.id
  const slugs=['iam.roles.read','catalog.marcas.read','crm.empresas.read','cms.secciones.read']
  const permisos=await db.permiso.findMany({where:{slug:{in:slugs},estado:'activo'}})
  assert.equal(permisos.length,4)
  for(const p of permisos)await db.rolPermiso.create({data:{rolId:roleId,permisoId:p.id}})
  await db.usuarioRol.create({data:{usuarioId:id,rolId:roleId}})
  etapa='accesos válidos'
  await comprobar(200)
  const catalogo=permisos.find(p=>p.slug==='catalog.marcas.read')!
  await db.rolPermiso.update({where:{rolId_permisoId:{rolId:roleId,permisoId:catalogo.id}},data:{estado:'inactivo'}})
  assert.equal((await app.inject({url:urls[1],headers:{cookie}})).statusCode,403)
  assert.equal((await app.inject({url:urls[2],headers:{cookie}})).statusCode,200)
  await db.rolPermiso.update({where:{rolId_permisoId:{rolId:roleId,permisoId:catalogo.id}},data:{estado:'activo'}})
  await db.rol.update({where:{id:roleId},data:{estado:'inactivo'}});await comprobar(403)
  await db.rol.update({where:{id:roleId},data:{estado:'activo'}})
  etapa='estado y sesiones'
  await db.perfil.update({where:{id},data:{estado:'inactivo'}});await comprobar(401)
  await db.perfil.update({where:{id},data:{estado:'activo'}})
  await db.identidadAuth.update({where:{usuarioId:id},data:{pendiente:true}});await comprobar(401)
  await db.identidadAuth.update({where:{usuarioId:id},data:{pendiente:false}})
  const sesion=await db.sesion.findFirstOrThrow({where:{usuarioId:id,estado:'activo'}})
  await db.sesion.update({where:{id:sesion.id},data:{expiraEn:new Date(Date.now()-1000)}});await comprobar(401)
  await db.sesion.update({where:{id:sesion.id},data:{expiraEn:sesion.expiraEn,estado:'inactivo',revocadaEn:new Date()}});await comprobar(401)
  console.log('REAL OK: cuatro contextos deniegan sin permiso y aceptan lectura autorizada; permiso/rol retirados se aplican sin renovar cookie; inactivo/pendiente/vencido/revocado bloqueados')
} catch (error) {
  const code=(error as {code?:string}).code
  const mensajes=new Set(['Credenciales inválidas','Sesión inválida','Cuenta no habilitada','Sesión ya revocada','Duración de sesión inválida'])
  const categoria=mensajes.has((error as Error).message)?(error as Error).message:code&&/^[A-Z_0-9]+$/.test(code)?code:'Fallo interno o aserción'
  console.error('Falló prueba de acceso real en '+etapa+' ('+categoria+')');process.exitCode=1
} finally {
  if(app)await app.close().catch(()=>{cleanup=false})
  try {
    await admin.query('DELETE FROM cc_iam.identidades WHERE usuario_id=$1 AND origen=$2',[id,'desarrollo'])
    const eliminado=await sdk.auth.admin.deleteUser(id);if(eliminado.error&&eliminado.error.status!==404)cleanup=false
  } catch {cleanup=false}
  try {
    await db.$transaction(async tx=>{
      await tx.eventoAuditoria.deleteMany({where:{usuarioId:id}})
      await tx.sesion.deleteMany({where:{usuarioId:id}})
      await tx.usuarioRol.deleteMany({where:{usuarioId:id}})
      await tx.identidadAuth.deleteMany({where:{usuarioId:id}})
      await tx.perfil.deleteMany({where:{id}});await tx.usuario.deleteMany({where:{id}})
      if(roleId){await tx.rolPermiso.deleteMany({where:{rolId:roleId}});await tx.rol.delete({where:{id:roleId}})}
    })
  } catch {cleanup=false}
  console.log(cleanup?'Limpieza exclusiva de fixtures hardening completada':'Limpieza incompleta: revisar fixture hardening antes de repetir')
  if(!cleanup)process.exitCode=1
  await admin.end().catch(()=>{});await provider.dispose();await runtime.$disconnect();await db.$disconnect()
}
