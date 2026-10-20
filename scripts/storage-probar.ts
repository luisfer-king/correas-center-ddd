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
const ids=[id]

import sharp from 'sharp'
import {BUCKET_IMAGENES,BUCKET_PRIVADO,URL_STORAGE,SupabaseImagenes} from '../src/backend/shared/imagenes/supabase-imagenes.js'
let app:Awaited<ReturnType<typeof createApp>>|undefined,etapa='fixture',clean=true
const objetos:string[]=[],privados:string[]=[],results:string[]=[]
let marca:bigint|undefined,tipo:bigint|undefined,contenido:bigint|undefined,empresa:bigint|undefined
const comprobar=async(url:string)=>{const r=await fetch(url,{headers:{origin:env.PORTAL_ORIGIN},signal:AbortSignal.timeout(30000)});assert.equal(r.status,200);assert.ok(r.headers.get('access-control-allow-origin'));assert.equal((await sharp(Buffer.from(await r.arrayBuffer())).metadata()).format,'png')}
try{
 await admin.connect()
 await adminPrisma.usuario.create({data:{id,email,encryptedPassword:await hash(password)}})
 await adminPrisma.perfil.create({data:{id,email,nombreCompleto:'Fixture Storage E5',emailVerifiedAt:new Date()}})
 const rol=await runtime.rol.findUniqueOrThrow({where:{slug:'super_admin'}})
 await adminPrisma.usuarioRol.create({data:{usuarioId:id,rolId:rol.id}})
 await runtime.$transaction(tx=>manager.pendiente(tx,id,true));await manager.sincronizar(id)
 app=await createApp();app.log.level='silent'
 const origin=env.PORTAL_ORIGIN
 const login=await app.inject({method:'POST',url:'/api/iam/sesion',headers:{origin,'x-portal-request':'1'},payload:{email,password}});assert.equal(login.statusCode,200)
 const headers={cookie:String(login.headers['set-cookie']).split(';')[0],origin,'x-portal-request':'1'}
 const base64=(await sharp({create:{width:7,height:4,channels:4,background:'#4477ee'}}).png().toBuffer()).toString('base64')
 const subir=async(ruta:string)=>{const r=await app!.inject({method:'POST',url:ruta,headers,payload:{base64}});assert.equal(r.statusCode,201);const url=r.json().url as string;assert.match(url,/cc-imagenes-publicas/);objetos.push(url.split('/cc-imagenes-publicas/')[1]);await comprobar(url);return url}
 etapa='permisos'
 const rutas=['/api/portal/catalogo/imagenes/marcas','/api/portal/cms/imagenes/contenidos-seccion','/api/portal/crm/empresas/logo']
 for(const url of rutas)assert.equal((await app.inject({method:'POST',url,headers:{origin,'x-portal-request':'1'},payload:{base64}})).statusCode,401)
 await admin.query('delete from cc_iam.usuario_rol where usuario_id=$1',[id])
 for(const url of rutas)assert.equal((await app.inject({method:'POST',url,headers,payload:{base64}})).statusCode,403)
 await adminPrisma.usuarioRol.create({data:{usuarioId:id,rolId:rol.id}})
 results.push('REAL: rutas de carga tres contextos rechazan sesión ausente401 y usuario sin permiso403')
 etapa='carga y referencias'
 const cat=await subir(rutas[0]),cms=await subir(rutas[1]),crm=await subir(rutas[2])
 marca=(await runtime.marca.create({data:{nombre:'Fixture Storage '+suffix,slug:'storage-'+suffix,logo:cat}})).id
 tipo=(await runtime.tipoSeccion.create({data:{slug:'storage-'+suffix,nombre:'Fixture Storage '+suffix}})).id
 empresa=(await runtime.empresa.create({data:{nombre:'Fixture Storage '+suffix,logo:crm}})).id
 contenido=(await runtime.contenidoSeccion.create({data:{empresaId:empresa,tipoSeccionId:tipo,titulo:'Fixture Storage',imagen:cms}})).id
 assert.equal((await runtime.contenidoSeccion.findUniqueOrThrow({where:{id:contenido}})).imagen,cms)
 assert.equal((await runtime.marca.findUniqueOrThrow({where:{id:marca}})).logo,cat)
 assert.equal((await runtime.empresa.findUniqueOrThrow({where:{id:empresa}})).logo,crm)
 const nuevo=await subir(rutas[0]);await runtime.marca.update({where:{id:marca},data:{logo:nuevo}})
 assert.equal((await runtime.marca.findUniqueOrThrow({where:{id:marca}})).logo,nuevo);await comprobar(cat)
 results.push('REAL: carga/verificación/lectura HTTP pública con CORS y referencias en Catálogo/CMS/CRM; sustitución conserva objeto anterior')
 etapa='validaciones'
 for(const url of rutas)assert.equal((await app.inject({method:'POST',url,headers,payload:{base64:Buffer.from('<svg/>').toString('base64')}})).statusCode,400)
 assert.equal((await app.inject({method:'POST',url:'/api/portal/catalogo/imagenes/no-permitido',headers,payload:{base64}})).statusCode,404)
 const adapter=new SupabaseImagenes('catalogo',['marcas'])
 await assert.rejects(adapter.leer('marcas','../secreto.png'))
 results.push('REAL: contenido SVG y destinos ajenos rechazados; traversal rechazado antes de red')
 etapa='fallos'
 etapa='fallo transferencia';const originalFetch=globalThis.fetch
 try{globalThis.fetch=(async(input,init)=>{if(String(input).includes('/storage/v1/'))throw Error('Fallo de transferencia simulado');return originalFetch(input,init)}) as typeof fetch
  assert.equal((await app.inject({method:'POST',url:rutas[0],headers,payload:{base64}})).statusCode,503)
 }finally{globalThis.fetch=originalFetch}
 assert.equal((await runtime.marca.findUniqueOrThrow({where:{id:marca}})).logo,nuevo)
 const huérfano=await subir(rutas[0])
 await assert.rejects(runtime.$executeRaw`UPDATE cc_catalogo.marcas SET nombre=NULL WHERE id=${marca}`)
 assert.equal((await runtime.marca.findUniqueOrThrow({where:{id:marca}})).logo,nuevo)
 await comprobar(nuevo);await comprobar(huérfano)
 results.push('MIXTA: fallo de transferencia inyectado devuelve503 y referencia real intacta; rechazo real de actualización inválida conserva referencia y objeto pendiente para reintento')
 etapa='privado y API directa'
 const key=JSON.parse(readFileSync('backup/fase5/clave-publica.json','utf8')).key
 const anonymous=createClient(URL_STORAGE,key,{auth:{persistSession:false,autoRefreshToken:false}})
 const autenticado=createClient(URL_STORAGE,key,{auth:{persistSession:false,autoRefreshToken:false}})
 const acceso=await autenticado.auth.signInWithPassword({email,password});assert.ok(acceso.data.session)
 const privateKey='pruebas/'+randomUUID()+'.png';privados.push(privateKey)
 assert.equal((await sdk.storage.from(BUCKET_PRIVADO).upload(privateKey,Buffer.from(base64,'base64'),{contentType:'image/png',upsert:false})).error,null)
 const publicoPrivado=await fetch(URL_STORAGE+'/storage/v1/object/public/'+BUCKET_PRIVADO+'/'+privateKey);assert.notEqual(publicoPrivado.status,200)
 for(const c of [anonymous,autenticado]){
  assert.ok((await c.storage.from(BUCKET_PRIVADO).download(privateKey)).error)
  for(const bucket of [BUCKET_IMAGENES,BUCKET_PRIVADO]){const intento='pruebas/'+randomUUID()+'.png';(bucket===BUCKET_IMAGENES?objetos:privados).push(intento);assert.ok((await c.storage.from(bucket).upload(intento,Buffer.from(base64,'base64'),{contentType:'image/png',upsert:false})).error)}
 }
 await autenticado.auth.signOut({scope:'local'})
 results.push('REAL: anon y usuario Auth autenticado sin privilegio no leen privado ni cargan directamente; URL pública de privado denegada')
 console.log(results.join('\n'));guardarPrivado45('storage-pruebas.json',{fecha:new Date().toISOString(),results})
}catch(error){const e=error as {code?:string;actual?:unknown;expected?:unknown};console.error(JSON.stringify({etapa,categoria:e.code??'servicio',actual:typeof e.actual==='number'?e.actual:undefined,esperado:typeof e.expected==='number'?e.expected:undefined}));process.exitCode=1}
finally{
 if(app)await app.close().catch(()=>{clean=false})
 try{
  if(contenido)await admin.query('delete from cc_cms.contenido_seccion where id=$1',[contenido.toString()]);if(tipo)await runtime.tipoSeccion.delete({where:{id:tipo}});if(marca)await runtime.marca.delete({where:{id:marca}});if(empresa)await runtime.empresa.delete({where:{id:empresa}})
  for(const userId of ids){await admin.query('delete from cc_iam.sesiones where usuario_id=$1',[userId]);await admin.query('delete from cc_iam.auditoria where usuario_id=$1',[userId]);await admin.query('delete from cc_iam.usuario_rol where usuario_id=$1',[userId]);await admin.query('delete from cc_iam.identidades where usuario_id=$1',[userId]);const r=await sdk.auth.admin.deleteUser(userId);if(r.error&&r.error.status!==404)clean=false;await admin.query('delete from cc_iam.perfiles where id=$1',[userId]);await admin.query('delete from cc_iam.cuentas where id=$1',[userId])}
  if(objetos.length&& (await sdk.storage.from(BUCKET_IMAGENES).remove(objetos)).error)clean=false
  if(privados.length&& (await sdk.storage.from(BUCKET_PRIVADO).remove(privados)).error)clean=false
 }catch{clean=false}
 console.log(clean?'Fixtures Storage propias retiradas; originales y cuentas operativas intactos':'Limpieza incompleta: detener repetición');if(!clean)process.exitCode=1
 await admin.end();await provider.dispose();await runtime.$disconnect();await adminPrisma.$disconnect()
}
