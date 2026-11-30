// Prueba de integración real, con cuentas efímeras propias. No envía correos.
import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
import { randomUUID, randomBytes } from 'node:crypto'
import assert from 'node:assert/strict'
import { argon2id, hash } from 'argon2'
import { createClient } from '@supabase/supabase-js'
import pg from 'pg'
import { configurarAuth, entornoAuth } from '../src/backend/contexts/identity-access-management/infrastructure/configuracion-auth.js'
import { SupabaseIdentidades } from '../src/backend/contexts/identity-access-management/infrastructure/supabase-identidades.js'
import { GestorIdentidadesAuth } from '../src/backend/contexts/identity-access-management/infrastructure/gestor-identidades-auth.js'
import { crearClienteIam } from '../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
import { componerIam } from '../src/backend/contexts/identity-access-management/infrastructure/componer-iam.js'
import { createApp } from '../src/backend/app.js'
import { entornoMigracion } from './entorno-migracion.js'

const env={...parseEnv(readFileSync('.env','utf8')),...entornoMigracion(),...process.env}
if (!env.DATABASE_URL || !['localhost','127.0.0.1','[::1]'].includes(new URL(env.DATABASE_URL).hostname)) throw new Error('Requiere base local')
const fixtureUrl=new URL(env.MIGRATION_DATABASE_URL??env.DATABASE_URL),appUrl=new URL(env.DATABASE_URL)
if(!['localhost','127.0.0.1','[::1]'].includes(fixtureUrl.hostname)||fixtureUrl.pathname!==appUrl.pathname||fixtureUrl.port!==appUrl.port)throw new Error('Fixtures requieren la misma base local que la aplicación')
const cfg=configurarAuth({...entornoAuth(),IAM_AUTH_PROVIDER:'supabase'})!
if (new URL(cfg.url).hostname !== 'waeagbxknzkygvhpijcq.supabase.co') throw new Error('Requiere proyecto Auth de desarrollo autorizado')
const db=crearClienteIam(env.MIGRATION_DATABASE_URL ?? env.DATABASE_URL)
const provider=new SupabaseIdentidades(cfg,env.PORTAL_ORIGIN??'http://localhost:3000')
const manager=new GestorIdentidadesAuth(db,provider)
const sdk=createClient(cfg.url,cfg.key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}})
const privadoAuth=parseEnv(readFileSync('.env.auth.local','utf8'))
const adminCfg=configurarAuth({...entornoAuth(),IAM_AUTH_PROVIDER:'supabase',SUPABASE_AUTH_DATABASE_URL:env.SUPABASE_AUTH_ADMIN_DATABASE_URL??privadoAuth.SUPABASE_AUTH_DATABASE_URL})!
// Solo el montaje/limpieza de fixtures usa administración; el proveedor usa cfg limitado.
const remote=new pg.Client({connectionString:adminCfg.databaseUrl,ssl:{ca:adminCfg.ca,rejectUnauthorized:true},connectionTimeoutMillis:15000})
const ids:string[]=[],tokens:string[]=[]
const emailsPropios:string[]=[]
const password=randomBytes(24).toString('base64url')
const clave=await hash(password,{type:argon2id,memoryCost:19456,timeCost:2,parallelism:1})
const casos=componerIam(db,'','','',provider)
let cleanup=true
let etapa='preparación'
try {
    await remote.connect()
    const role=await db.rol.findUniqueOrThrow({where:{slug:'super_admin'}})
    const preparar=async(superAdmin:boolean)=>{
        const id=randomUUID(),email=`cc-auth-test-${id}@example.com`;ids.push(id)
        await db.$transaction(async tx=>{
            await tx.usuario.create({data:{id,email,encryptedPassword:clave}})
            await tx.perfil.create({data:{id,email,nombreCompleto:'Prueba efímera Auth',emailVerifiedAt:new Date()}})
            if(superAdmin)await tx.usuarioRol.create({data:{usuarioId:id,rolId:role.id}})
            await manager.pendiente(tx,id,true)
        })
        await manager.sincronizar(id)
        return {id,email}
    }
    const admin=await preparar(true),comun=await preparar(false)
    const login=await casos.iniciar.ejecutar(admin.email,password);tokens.push(login)
    assert.equal((await casos.comprobar.ejecutar(login)).usuarioId,admin.id)
    assert.equal(await provider.verificarClave(admin.id,admin.email,password),true)
    console.log('REAL OK: contraseña Argon2 importada, login y comprobación de sesión Auth/IAM')
    etapa='composición HTTP'
    process.env.DATABASE_URL=env.DATABASE_URL;process.env.IAM_AUTH_PROVIDER='supabase';process.env.PORTAL_ORIGIN='http://localhost:4174'
    process.env.PUBLIC_EMPRESA_ID=env.PUBLIC_EMPRESA_ID
    const http=await createApp()
    try {
        assert.equal((await http.inject({method:'GET',url:'/api/iam/autenticacion'})).json().recuperacion,true)
        const response=await http.inject({method:'POST',url:'/api/iam/sesion',headers:{origin:'http://localhost:4174','x-portal-request':'1'},payload:{email:admin.email,password}})
        assert.equal(response.statusCode,200);assert.deepEqual(response.json(),{ok:true})
        const setCookie=String(response.headers['set-cookie']);assert.match(setCookie,/HttpOnly/);assert.match(setCookie,/cc_portal_supabase_dev=/)
        const cookie=setCookie.split(';')[0]
        assert.equal((await http.inject({method:'GET',url:'/api/iam/sesion',headers:{cookie}})).json().usuarioId,admin.id)
        assert.equal((await http.inject({method:'POST',url:'/api/iam/sesion/cerrar',headers:{cookie,origin:'http://localhost:4174','x-portal-request':'1'}})).statusCode,204)
        assert.equal((await http.inject({method:'GET',url:'/api/iam/sesion',headers:{cookie}})).statusCode,401)
        console.log('REAL OK: composición Fastify, login/cookie HttpOnly independiente, comprobación y logout HTTP')
    }finally{await http.close()}
    await assert.rejects(casos.obtenerUsuario.ejecutar(comun.id,admin.id),/Acceso denegado|Usuario no encontrado/)
    await assert.rejects(casos.administrarUsuarios.editar(comun.id,admin.id,{nombreCompleto:'No permitido',email:admin.email,telefono:null,password:'NoDebeAplicarse123!'}),/Acceso denegado/)
    console.log('REAL OK: cuenta común no consulta ni modifica superadministrador')
    const nueva=randomBytes(24).toString('base64url')
    etapa='cambio de clave'
    await casos.miPerfil.cambiarClave(admin.id,password,nueva)
    await assert.rejects(casos.comprobar.ejecutar(login),/Sesión inválida/)
    await assert.rejects(casos.iniciar.ejecutar(admin.email,password),/Credenciales inválidas/)
    const login2=await casos.iniciar.ejecutar(admin.email,nueva);tokens.push(login2)
    console.log('REAL OK: cambio de contraseña y revocación de sesiones anteriores')
    etapa='alta administrativa'
    const emailCreacion=`cc-auth-test-${randomUUID()}@example.com`;emailsPropios.push(emailCreacion)
    const creado=await casos.administrarUsuarios.crear(admin.id,{nombreCompleto:'Cuenta efímera administrada',email:emailCreacion,telefono:null,password})
    ids.push(creado.id)
    const cuenta=await db.usuario.findUniqueOrThrow({where:{id:creado.id}})
    const sesion=await casos.iniciar.ejecutar(cuenta.email!,password);tokens.push(sesion)
    const actualizada=`cc-auth-test-${randomUUID()}@example.com`
    emailsPropios.push(actualizada);etapa='cambio de correo'
    await casos.administrarUsuarios.editar(admin.id,creado.id,{nombreCompleto:'Cuenta efímera administrada',email:actualizada,telefono:null})
    await assert.rejects(casos.iniciar.ejecutar(cuenta.email!,password),/Credenciales inválidas/)
    const cambiada=await casos.iniciar.ejecutar(actualizada,password);tokens.push(cambiada)
    console.log('REAL OK: alta administrativa y cambio de correo sincronizados')
    etapa='estados y cierre'
    await casos.administrarUsuarios.estado(admin.id,creado.id,'inactivar')
    await assert.rejects(casos.comprobar.ejecutar(cambiada),/Sesión inválida/)
    await assert.rejects(casos.iniciar.ejecutar(actualizada,password),/Credenciales inválidas/)
    await casos.administrarUsuarios.estado(admin.id,creado.id,'activar')
    const reactivada=await casos.iniciar.ejecutar(actualizada,password);tokens.push(reactivada)
    await casos.cerrar.ejecutar(reactivada)
    await assert.rejects(provider.comprobar(reactivada),/Sesión inválida/)
    console.log('REAL OK: baja lógica, reactivación y cierre revocan acceso correctamente')
    // Generar/verificar prueba de recuperación con la API admin; no se envía email.
    const link=await sdk.auth.admin.generateLink({type:'recovery',email:actualizada})
    assert.equal(link.error,null);assert.ok(link.data.properties.hashed_token)
    const recovery=await sdk.auth.verifyOtp({type:'recovery',token_hash:link.data.properties.hashed_token})
    assert.equal(recovery.error,null);assert.equal(recovery.data.user?.id,creado.id)
    if(recovery.data.session)tokens.push(recovery.data.session.access_token)
    console.log('REAL OK: comprobante de recuperación emitido y validado sin enviar correo; PKCE se prueba aparte con dobles')
    const reutilizado=await sdk.auth.verifyOtp({type:'recovery',token_hash:link.data.properties.hashed_token})
    assert.ok(reutilizado.error)
    console.log('REAL OK: la API rechaza reutilizar el mismo comprobante de recuperación; no demuestra recepción de email ni vencimiento por tiempo')
    // Auth sin registro de sesión del portal nunca concede acceso IAM.
    await assert.rejects(casos.comprobar.ejecutar(recovery.data.session!.access_token),/Sesión inválida/)
    // Solo se añaden vínculos a la cuenta efímera; los roles globales permanecen intactos.
    const rolesPrueba=await db.rol.findMany({where:{slug:{not:'super_admin'},estado:'activo',eliminadoEn:null},orderBy:{id:'asc'},take:2,select:{id:true}})
    assert.equal(rolesPrueba.length,2,'Se requieren dos roles existentes para verificar preservación de asignaciones')
    await db.usuarioRol.createMany({data:[
        {usuarioId:creado.id,rolId:rolesPrueba[0].id,estado:'activo'},
        {usuarioId:creado.id,rolId:rolesPrueba[1].id,estado:'inactivo'},
    ]})
    const rolesAntes=await db.usuarioRol.findMany({where:{usuarioId:creado.id},orderBy:{rolId:'asc'}})
    await casos.administrarUsuarios.estado(admin.id,creado.id,'eliminar')
    assert.equal((await db.perfil.findUniqueOrThrow({where:{id:creado.id}})).estado,'eliminado')
    console.log('REAL OK: eliminación lógica conserva datos y bloquea autenticación')
    etapa='restauración exclusiva superadmin'
    await assert.rejects(casos.iniciar.ejecutar(actualizada,password),/Credenciales inválidas/)
    await assert.rejects(casos.administrarUsuarios.estado(comun.id,creado.id,'restaurar'),/Acceso denegado/)
    await assert.rejects(casos.administrarUsuarios.estado(admin.id,creado.id,'activar'),/Estado de usuario incompatible/)
    const httpRestaurar=await createApp()
    try {
        const respuesta=await httpRestaurar.inject({method:'POST',url:'/api/iam/sesion',headers:{origin:'http://localhost:4174','x-portal-request':'1'},payload:{email:admin.email,password:nueva}})
        assert.equal(respuesta.statusCode,200)
        const cookie=String(respuesta.headers['set-cookie']).split(';')[0]
        const capacidades=await httpRestaurar.inject({method:'GET',url:'/api/portal/iam/capacidades-roles',headers:{cookie}})
        assert.equal(capacidades.statusCode,200);assert.equal(capacidades.json().restaurarUsuario,true)
        const restauracion=await httpRestaurar.inject({method:'PATCH',url:`/api/portal/iam/usuarios/${creado.id}/restaurar`,headers:{cookie,origin:'http://localhost:4174','x-portal-request':'1'}})
        assert.equal(restauracion.statusCode,200);assert.deepEqual(restauracion.json(),{ok:true})
        assert.equal((await httpRestaurar.inject({method:'POST',url:'/api/iam/sesion/cerrar',headers:{cookie,origin:'http://localhost:4174','x-portal-request':'1'}})).statusCode,204)
    }finally{await httpRestaurar.close()}
    const restaurada=await db.perfil.findUniqueOrThrow({where:{id:creado.id}})
    assert.equal(restaurada.id,creado.id);assert.equal(restaurada.estado,'activo');assert.equal(restaurada.eliminadoEn,null)
    assert.deepEqual(await db.usuarioRol.findMany({where:{usuarioId:creado.id},orderBy:{rolId:'asc'}}),rolesAntes)
    const auditoria=await db.eventoAuditoria.findMany({where:{usuarioId:admin.id,registroId:creado.id,metadata:{path:['operacion'],equals:'iam.usuarios.restore'}},select:{datosAnteriores:true,datosNuevos:true,metadata:true}})
    assert.equal(auditoria.length,1)
    assert.deepEqual(auditoria[0].datosAnteriores,{estado:'eliminado'})
    assert.deepEqual(auditoria[0].datosNuevos,{estado:'activo'})
    assert.doesNotMatch(JSON.stringify(auditoria),/password|encryptedPassword|argon2id/)
    await assert.rejects(casos.comprobar.ejecutar(cambiada),/Sesión inválida/)
    await assert.rejects(casos.comprobar.ejecutar(reactivada),/Sesión inválida/)
    assert.equal(await db.sesion.count({where:{usuarioId:creado.id,estado:'activo'}}),0)
    const nuevaSesion=await casos.iniciar.ejecutar(actualizada,password);tokens.push(nuevaSesion)
    assert.equal((await casos.comprobar.ejecutar(nuevaSesion)).usuarioId,creado.id)
    console.log('REAL OK: restauración superadmin conserva UUID y roles, rechaza sesiones anteriores y exige login nuevo')
} catch(error) {
    const code=(error as {code?:string}).code
    console.error('Falló prueba de integración real en '+etapa+(code&&/^[A-Z_0-9]+$/.test(code)?` (${code})`:''));process.exitCode=1
} finally {
    // Un alta puede confirmar localmente y fallar antes de devolver su UUID.
    const pendientes=await db.usuario.findMany({where:{email:{in:emailsPropios}},select:{id:true}}).catch(()=>{cleanup=false;return []})
    for(const u of pendientes)if(!ids.includes(u.id))ids.push(u.id)
    for(const token of tokens)await provider.cerrar(token).catch(()=>{})
    // Solo cuentas creadas por esta ejecución, identificadas por UUID aleatorios.
    for(const id of ids){
        try {
            await remote.query('DELETE FROM cc_iam.identidades WHERE usuario_id=$1 AND origen=$2',[id,'desarrollo'])
            const result=await sdk.auth.admin.deleteUser(id)
            if(result.error&&result.error.status!==404)cleanup=false
        } catch {cleanup=false}
    }
    try {
        await db.$transaction(async tx=>{
            await tx.eventoAuditoria.deleteMany({where:{usuarioId:{in:ids}}})
            await tx.sesion.deleteMany({where:{usuarioId:{in:ids}}})
            await tx.usuarioRol.deleteMany({where:{usuarioId:{in:ids}}})
            await tx.identidadAuth.deleteMany({where:{usuarioId:{in:ids}}})
            await tx.perfil.deleteMany({where:{id:{in:ids}}})
            await tx.usuario.deleteMany({where:{id:{in:ids}}})
        })
    } catch {cleanup=false}
    console.log(cleanup?'Limpieza de cuentas efímeras propia completada; usuarios históricos intactos':'Limpieza incompleta: revisar cuentas de prueba antes de repetir')
    if(!cleanup)process.exitCode=1
    await remote.end().catch(()=>{});await provider.dispose();await db.$disconnect()
}
