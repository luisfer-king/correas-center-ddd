import assert from 'node:assert/strict'
import { test } from 'node:test'
import Fastify from 'fastify'
import cookie from '@fastify/cookie'
import { SesionesSupabase } from '../sesiones-supabase.js'
import { GestorIdentidadesAuth } from '../gestor-identidades-auth.js'
import { PrismaMiPerfil } from '../prisma-mi-perfil.js'
import { Sha256HuellaToken } from '../sha256-huella-token.js'
import { rutasRecuperacion } from '../../presentation/rutas-recuperacion.js'
import { registrarErroresIam } from '../../presentation/errores-http.js'
import { configurarAuth } from '../configuracion-auth.js'
import { normalizarHashArgon2 } from '../normalizar-hash-argon2.js'
import { hash, verify, argon2id } from 'argon2'
import { createHash } from 'node:crypto'
import { SupabaseIdentidades } from '../supabase-identidades.js'
import type { PrismaClient } from '../../../../generated/prisma/client.js'
import type { CasosIam } from '../componer-iam.js'
import type { ProveedorIdentidades } from '../../application/ports/proveedor-identidades.js'

const id='af24bb48-2653-41e6-9a44-f464917b8542',sid='af24bb48-2653-41e6-9a44-f464917b8543'
const now=new Date(), token='token-supabase-ficticio'
test('normalización PHC conserva contraseña, parámetros, sal y digest',async()=>{
    const original=await hash('ClaveSintetica123!',{type:argon2id,memoryCost:19456,timeCost:2,parallelism:1})
    const historico=original.replace('m=19456,t=2,p=1','m=19456,p=1,t=2')
    const normalized=normalizarHashArgon2(historico)
    assert.equal(normalized.split('$')[3],'m=19456,t=2,p=1')
    assert.deepEqual(normalized.split('$').slice(4),original.split('$').slice(4))
    assert.equal(await verify(normalized,'ClaveSintetica123!'),true)
    assert.equal(await verify(normalized,'incorrecta'),false)
    assert.throws(()=>normalizarHashArgon2('$argon2id$incompleto'),/no compatible/)
})
function entorno({pendiente=false,inactivo=false,revocada=false,historica=false}={}) {
    let guardada: Record<string,unknown>|null=null
    const db={
        perfil:{findUnique:async()=>({id,nombreCompleto:'Prueba',telefono:null,avatarUrl:null,email:'test@example.com',emailVerifiedAt:now,
            estado:inactivo?'inactivo':'activo',eliminadoEn:null,creadoEn:now,actualizadoEn:now,relUsuarioRol:[]}),findFirst:async()=>({id})},
        identidadAuth:{findUnique:async()=>({usuarioId:id,authUserId:id,proyecto:'waeagbxknzkygvhpijcq',pendiente})},
        sesion:{findUnique:async()=>historica?null:({id:sid,usuarioId:id,huellaToken:new Sha256HuellaToken().calcular(token),
            expiraEn:new Date(Date.now()+60000),revocadaEn:revocada?now:null,estado:revocada?'inactivo':'activo',
            creadoEn:now,actualizadoEn:now,eliminadoEn:null}),create:async({data}:{data:Record<string,unknown>})=>{guardada=data},updateMany:async()=>({count:1})},
        eventoAuditoria:{create:async()=>({})},
        $executeRaw:async()=>1,
        $transaction:async(fn:(tx:unknown)=>Promise<unknown>)=>fn(db),
    } as unknown as PrismaClient
    const proveedor={comprobar:async()=>({usuarioId:id,sesionId:sid,emitidoEn:now,expiraEn:new Date(Date.now()+3600000)}),
        iniciar:async()=>({token,claims:{usuarioId:id,sesionId:sid,emitidoEn:now,expiraEn:new Date(Date.now()+3600000)},email:'test@example.com'}),cerrar:async()=>{},
    } as unknown as ProveedorIdentidades
    return {db,proveedor,guardada:()=>guardada,casos:new SesionesSupabase(db,new GestorIdentidadesAuth(db,proveedor))}
}
test('Auth no acepta JWT remoto sin registro de sesión del portal (incluye históricas)',async()=>{
    await assert.rejects(entorno({historica:true}).casos.comprobar(token),/Sesión inválida/)
})
for(const estado of [{pendiente:true},{inactivo:true},{revocada:true}]) test('Auth bloquea estado '+JSON.stringify(estado),async()=>{
    await assert.rejects(entorno(estado).casos.comprobar(token),/Sesión inválida/)
})
test('Auth limita sesión remota a 15 minutos y conserva actor',async()=>{
    const e=entorno();assert.equal(await e.casos.iniciar('test@example.com','clave'),token)
    assert.equal(e.guardada()?.usuarioId,id)
    assert.ok((e.guardada()?.expiraEn as Date).getTime()<=Date.now()+900000)
})
test('fallo remoto impide reutilizar sesión local previamente vigente',async()=>{
    const e=entorno();e.proveedor.comprobar=async()=>{throw new Error('Sesión inválida')}
    await assert.rejects(e.casos.comprobar(token),/Sesión inválida/)
})
test('sincronización fallida no marca lista una identidad',async()=>{
    let ready=false
    const db={$transaction:async(fn:(tx:unknown)=>Promise<unknown>)=>fn({$queryRaw:async()=>[],
        identidadAuth:{findUniqueOrThrow:async()=>({pendiente:true,version:1,sincronizarClave:true}),updateMany:async()=>{ready=true;return {count:1}}},
        usuario:{findUniqueOrThrow:async()=>({email:'test@example.com',encryptedPassword:'hash',relPerfil:{email:'test@example.com',estado:'activo',emailVerifiedAt:now}})},
    })} as unknown as PrismaClient
    const provider={sincronizar:async()=>{throw new Error('sin red')}} as unknown as ProveedorIdentidades
    await assert.rejects(new GestorIdentidadesAuth(db,provider).sincronizar(id),/pendiente de sincronización/);assert.equal(ready,false)
})
test('cambio de clave concurrente invalida la comprobación remota previa',async()=>{
    let escritura=false
    const db={usuario:{findUnique:async()=>({email:'test@example.com',encryptedPassword:'hash-inicial'})},
        $transaction:async(fn:(tx:unknown)=>Promise<unknown>)=>fn({usuario:{findUnique:async()=>({encryptedPassword:'hash-cambiado',relPerfil:{estado:'activo'}}),
            update:async()=>{escritura=true}},sesion:{updateMany:async()=>({count:1})}}),
    } as unknown as PrismaClient
    const auth={preparada:async()=>true,proveedor:{verificarClave:async()=>true}} as unknown as GestorIdentidadesAuth
    await assert.rejects(new PrismaMiPerfil(db,auth).cambiarClave(id,'anterior','NuevaClaveLarga123!'),/Contraseña actual incorrecta/)
    assert.equal(escritura,false)
})
test('configuración rechaza producción incompleta y proyecto antiguo',()=>{
    assert.throws(()=>configurarAuth({IAM_AUTH_PROVIDER:'supabase',NODE_ENV:'production'}),/destino operativo y clave privada/)
    assert.throws(()=>configurarAuth({IAM_AUTH_PROVIDER:'supabase',SUPABASE_URL:'https://qbanemsoqugelrgrynms.supabase.co',SUPABASE_SECRET_KEY:'ficticia'}),/proyecto nuevo/)
})
test('PKCE: desafía/verifica, firma comprobante, rechaza alteración y revoca sesión de recuperación (HTTP simulado)',async()=>{
    const original=globalThis.fetch
    let challenge='',revocada=false,consumido=false
    const payload={sub:id,session_id:sid,iss:'https://waeagbxknzkygvhpijcq.supabase.co/auth/v1',aud:'authenticated',role:'authenticated',iat:Math.floor(Date.now()/1000),exp:Math.floor(Date.now()/1000)+3600}
    const jwt=Buffer.from('{}').toString('base64url')+'.'+Buffer.from(JSON.stringify(payload)).toString('base64url')+'.ficticio'
    globalThis.fetch=async(input,init)=>{
        const url=String(input),body=JSON.parse(String(init?.body??'{}'))
        if(url.includes('/recover')){challenge=body.code_challenge;assert.equal(body.code_challenge_method,'s256');return new Response('{}',{status:200})}
        if(url.includes('/token')){
            if(consumido)return new Response(JSON.stringify({code:'flow_state_not_found',msg:'Código ya consumido'}),{status:400})
            assert.equal(createHash('sha256').update(body.code_verifier).digest('base64url'),challenge)
            consumido=true
            return new Response(JSON.stringify({access_token:jwt,refresh_token:'refresh-ficticio',token_type:'bearer',expires_in:3600,
                user:{id,email:'test@example.com',email_confirmed_at:now.toISOString(),aud:'authenticated',app_metadata:{},user_metadata:{},created_at:now.toISOString()}}),{status:200})
        }
        if(url.includes('/logout')){revocada=true;return new Response(null,{status:204})}
        throw new Error('URL inesperada de prueba')
    }
    const provider=new SupabaseIdentidades({url:'https://waeagbxknzkygvhpijcq.supabase.co',key:'secret-ficticia',databaseUrl:'postgresql://localhost/test',ca:'ficticia'},'http://localhost:3000')
    try {
        const proof=provider.protegerRecuperacion(await provider.solicitarRecuperacion('test@example.com'))
        const fake=provider.protegerRecuperacion('ficticio')
        assert.equal(proof.length,fake.length);assert.match(proof,/^[A-Za-z0-9_-]+$/);assert.match(fake,/^[A-Za-z0-9_-]+$/)
        assert.ok(proof.length<3000);assert.ok(challenge)
        await assert.rejects(provider.comprobarRecuperacion('code',proof+'x'),/Recuperación inválida/)
        const reloj=Date.now
        try {
            Date.now=()=>reloj()+3600001
            await assert.rejects(provider.comprobarRecuperacion('code',proof),/Recuperación inválida/)
            assert.equal(consumido,false)
        }finally{Date.now=reloj}
        assert.equal(await provider.comprobarRecuperacion('code',proof),id)
        assert.equal(revocada,true)
        await assert.rejects(provider.comprobarRecuperacion('code',proof),/Recuperación inválida/)
    }finally{globalThis.fetch=original;await provider.dispose()}
})
test('recuperación HTTP exige origen y verificador HttpOnly, no autentica al completar',async()=>{
    const app=Fastify();await app.register(cookie);registrarErroresIam(app)
    let completada=false
    rutasRecuperacion(app,{recuperacion:{solicitarRecuperacion:async()=> 'comprobante-privado',completarRecuperacion:async(code:string,v:string)=>{
        assert.equal(code,'code-ficticio');assert.equal(v,'comprobante-privado');completada=true
    }}} as unknown as CasosIam,{origen:'http://localhost:3000',cookie:'cc_test',secure:false})
    const headers={origin:'http://localhost:3000','x-portal-request':'1'}
    try {
        assert.equal((await app.inject({method:'POST',url:'/api/iam/recuperacion',payload:{email:'test@example.com'}})).statusCode,403)
        const r=await app.inject({method:'POST',url:'/api/iam/recuperacion',headers,payload:{email:'test@example.com'}})
        assert.equal(r.statusCode,200);assert.match(String(r.headers['set-cookie']),/HttpOnly/);assert.doesNotMatch(r.body,/comprobante/)
        const missing=await app.inject({method:'POST',url:'/api/iam/recuperacion/completar',headers,payload:{code:'code-ficticio',password:'NuevaClaveLarga123!'}})
        assert.equal(missing.statusCode,401)
        assert.equal(missing.json().error,'Falta el comprobante del navegador')
        const done=await app.inject({method:'POST',url:'/api/iam/recuperacion/completar',headers:{...headers,cookie:'cc_test_recovery=comprobante-privado'},payload:{code:'code-ficticio',password:'NuevaClaveLarga123!'}})
        assert.equal(done.statusCode,200);assert.equal(completada,true);assert.match(String(done.headers['set-cookie']),/Max-Age=0|Expires=Thu, 01 Jan 1970/)
    } finally {await app.close()}
})
