/** Prisma/SQL reales efímeros; proveedor Auth doble. Sin red remota, correo, credenciales ni datos reales. */
import assert from 'node:assert/strict'
import {registerHooks} from 'node:module'
import {readFile} from 'node:fs/promises'
import {PGlite} from '@electric-sql/pglite'
import {PGLiteSocketServer} from '@electric-sql/pglite-socket'
import {PrismaPg} from '@prisma/adapter-pg'
import {PrismaClient as ClienteLocal} from '../src/backend/generated/prisma/client.ts'
import {PrismaClient as ClienteOperativo} from '../src/backend/generated/prisma-operativo/client.ts'
import {AdministrarUsuarios} from '../src/backend/contexts/identity-access-management/application/use-cases/usuarios/administrar-usuarios.ts'
import {PrismaAdministracionUsuarios} from '../src/backend/contexts/identity-access-management/infrastructure/prisma-administracion-usuarios.ts'
import {PrismaPerfiles} from '../src/backend/contexts/identity-access-management/infrastructure/prisma-perfiles.ts'
import {PrismaAutorizacion} from '../src/backend/contexts/identity-access-management/infrastructure/prisma-autorizacion.ts'
import {ExigirPermiso} from '../src/backend/contexts/identity-access-management/application/use-cases/autorizacion/exigir-permiso.ts'
import {GestorIdentidadesAuth} from '../src/backend/contexts/identity-access-management/infrastructure/gestor-identidades-auth.ts'
import {PrismaMiPerfil} from '../src/backend/contexts/identity-access-management/infrastructure/prisma-mi-perfil.ts'
import {revisionClaveAuth,hashLocal,verificarLocal} from '../src/backend/contexts/identity-access-management/infrastructure/claves-iam.ts'
import {esRevisionClaveAuth} from '../src/backend/contexts/identity-access-management/domain/revision-clave-auth.ts'
import {aUsuario} from '../src/backend/contexts/identity-access-management/infrastructure/mappers/usuario.ts'
let bloquearNativo=true,intentosNativos=0
const hook=registerHooks({resolve(s,c,next){if(bloquearNativo&&(s==='argon2'||s.includes('/argon2/'))){intentosNativos++;throw Error('El flujo Supabase intentó cargar argon2')}return next(s,c)}})
const operativo=process.argv.includes('--operativo')
if(operativo)process.env.IAM_DATABASE_TARGET='operativo';else delete process.env.IAM_DATABASE_TARGET
const memoria=new PGlite();let servidor,db
const actor='11111111-1111-4111-8111-111111111111',sinPermisos='22222222-2222-4222-8222-222222222222',clave='ClaveSinteticaLarga123!',nueva='OtraClaveSintetica456!'
try{
 for(const m of ['20260925043331_inicial_cuatro_contextos','20260925054756_estado_asignaciones_iam','20261019000100_iam_identidades_supabase_desarrollo'])await memoria.exec(await readFile(new URL('../prisma/migrations/'+m+'/migration.sql',import.meta.url),'utf8'))
 if(operativo){await memoria.exec('CREATE SCHEMA cc_iam;CREATE SCHEMA cc_comun;ALTER TABLE auth.users SET SCHEMA cc_iam;ALTER TABLE cc_iam.users RENAME TO cuentas;ALTER TYPE public.enum_estado SET SCHEMA cc_comun;ALTER TYPE public.enum_accion_auditoria SET SCHEMA cc_comun;ALTER TYPE public.enum_estado_asignacion SET SCHEMA cc_comun;');for(const tabla of['perfiles','roles','permisos','rol_permiso','usuario_rol','auditoria','sesiones','iam_identidades_auth'])await memoria.exec('ALTER TABLE public.'+tabla+' SET SCHEMA cc_iam');await memoria.exec("ALTER TABLE cc_iam.iam_identidades_auth RENAME TO identidades;ALTER TABLE cc_iam.identidades ALTER COLUMN auth_user_id DROP NOT NULL;ALTER TABLE cc_iam.identidades ADD COLUMN origen text NOT NULL DEFAULT 'desarrollo'")}
 servidor=new PGLiteSocketServer({db:memoria,host:'127.0.0.1',port:0,maxConnections:1});await servidor.start();const addr=servidor.getServerConn(),url=addr.startsWith('postgres')?addr:'postgresql://postgres:postgres@'+addr+'/postgres';db=new (operativo?ClienteOperativo:ClienteLocal)({adapter:new PrismaPg({connectionString:url,max:1})})
 for(const id of[actor,sinPermisos]){await db.usuario.create({data:{id,email:id+'@example.invalid'}});await db.perfil.create({data:{id,nombreCompleto:'SINTETICO AUTH',email:id+'@example.invalid',emailVerifiedAt:new Date()}})}
 const rol=await db.rol.create({data:{nombre:'SINTETICO SUPER',slug:'super_admin'}});await db.usuarioRol.create({data:{usuarioId:actor,rolId:rol.id}})
 for(const slug of['iam.usuarios.create','iam.usuarios.update','iam.usuarios.delete']){const p=await db.permiso.create({data:{nombre:slug,slug,grupo:'qa'}});await db.rolPermiso.create({data:{rolId:rol.id,permisoId:p.id}})}
 let txActual;const transaction=db.$transaction.bind(db);db.$transaction=(fn,options)=>transaction(async tx=>{txActual=tx;try{return await fn(tx)}finally{txActual=undefined}},options)
 const remoto=new Map();let fallo=false,ultima,ambigua=false,recuperarId,consumos=0
 const proveedor={sincronizar:async d=>{ultima={...d};if(fallo)throw Error('detalle_privado_no_exponer');if(d.password)remoto.set(d.id,d.password);if(operativo)await txActual.identidadAuth.update({where:{usuarioId:d.id},data:{authUserId:d.id}});if(ambigua)throw Error('respuesta remota perdida')},verificarClave:async(id,_email,p)=>remoto.get(id)===p,comprobarRecuperacion:async()=>{consumos++;return recuperarId}}
 const auth=new GestorIdentidadesAuth(db,proveedor),repo=new PrismaAdministracionUsuarios(db,auth),perfiles=new PrismaPerfiles(db),aut=new ExigirPermiso(new PrismaAutorizacion(db)),casos=new AdministrarUsuarios(perfiles,repo,aut,undefined,async p=>revisionClaveAuth(p))
 const datos={nombreCompleto:'SINTETICO USUARIO',email:'qa-auth@example.invalid',telefono:null,password:clave}
 await assert.rejects(casos.crear(sinPermisos,datos),/Acceso denegado/)
 await assert.rejects(casos.crear(actor,{...datos,password:'ñ'.repeat(37)}),/72 bytes/);assert.equal(await db.usuario.count({where:{email:datos.email}}),0)
 const p=await casos.crear(actor,datos);assert(esRevisionClaveAuth((await db.usuario.findUniqueOrThrow({where:{id:p.id}})).encryptedPassword));assert.equal(ultima.password,clave);assert.equal(ultima.hash,undefined);assert(await auth.preparada(p.id));assert.equal(remoto.get(p.id),clave)
 const revision=(await db.usuario.findUniqueOrThrow({where:{id:p.id}})).encryptedPassword
 ultima=undefined;const sinClave=await casos.editar(actor,p.id,{nombreCompleto:'SINTETICO EDITADO',email:datos.email,telefono:'000'});assert.equal((await db.usuario.findUniqueOrThrow({where:{id:p.id}})).encryptedPassword,revision);assert.equal(ultima,undefined)
 const desfasada=await perfiles.buscarPorId(p.id);await repo.actualizar(p.id,{nombreCompleto:'SINTETICO VERSION',email:datos.email,telefono:null},desfasada.actualizadoEn,actor);await assert.rejects(repo.actualizar(p.id,{nombreCompleto:'No sobrescribir',email:datos.email,telefono:null},desfasada.actualizadoEn,actor),/modificado por otra/)
 await db.sesion.create({data:{id:'33333333-3333-4333-8333-333333333333',usuarioId:p.id,huellaToken:'sintetica',expiraEn:new Date(Date.now()+60000)}})
 await casos.editar(actor,p.id,{nombreCompleto:'SINTETICO CLAVE',email:datos.email,telefono:null,password:nueva});assert.equal(remoto.get(p.id),nueva);assert.equal((await db.sesion.findUniqueOrThrow({where:{id:'33333333-3333-4333-8333-333333333333'}})).estado,'inactivo')
 const despachoPrevio=ultima;await auth.sincronizar(p.id,clave,'clave_ajena',revision);assert.equal(ultima,despachoPrevio) // preparada: no vuelve a despachar
 const perfilPropio=new PrismaMiPerfil(db,auth);await assert.rejects(perfilPropio.cambiarClave(p.id,'incorrecta',clave),/Contraseña actual incorrecta/);await perfilPropio.cambiarClave(p.id,nueva,clave);assert.equal(remoto.get(p.id),clave)
 recuperarId=p.id;await auth.completarRecuperacion('codigo-sintetico','verificador-sintetico',nueva);assert.equal(remoto.get(p.id),nueva)
 const antesConsumos=consumos;await assert.rejects(auth.completarRecuperacion('codigo','verificador','a'.repeat(73)),/72 bytes/);assert.equal(consumos,antesConsumos)
 const cuenta=await db.usuario.findUniqueOrThrow({where:{id:p.id}});assert.equal(aUsuario(cuenta).tieneClaveLocal,false);assert.equal(await aUsuario(cuenta).verificarClave(clave,{verificar:async()=>{throw Error('No usar referencia como hash')}}),false) // no se convierte en hash local
 fallo=true;await assert.rejects(casos.editar(actor,p.id,{nombreCompleto:'SINTETICO PENDIENTE',email:datos.email,telefono:null,password:clave}),/pendiente de sincronización/);assert(!await auth.preparada(p.id));const pendiente=await db.usuario.findUniqueOrThrow({where:{id:p.id}});assert(esRevisionClaveAuth(pendiente.encryptedPassword));assert(!pendiente.encryptedPassword.includes(clave));await assert.rejects(auth.sincronizar(p.id),/pendiente de sincronización/)
 fallo=false;await assert.rejects(auth.sincronizar(p.id,clave,'clave_ajena',revision),/pendiente de sincronización/);assert(!await auth.preparada(p.id));await auth.sincronizar(p.id,clave,'clave_ajena',pendiente.encryptedPassword);assert(await auth.preparada(p.id))
 ambigua=true;await assert.rejects(casos.editar(actor,p.id,{nombreCompleto:'SINTETICO AMBIGUO',email:datos.email,telefono:null,password:nueva}),/pendiente de sincronización/);assert.equal(remoto.get(p.id),nueva);assert(!await auth.preparada(p.id));ambigua=false;const revisionAmbigua=(await db.usuario.findUniqueOrThrow({where:{id:p.id}})).encryptedPassword;await auth.sincronizar(p.id,nueva,'clave_ajena',revisionAmbigua);assert(await auth.preparada(p.id));assert.equal(remoto.get(p.id),nueva)
 await perfilPropio.cambiarClave(p.id,nueva,clave)
 const perfilAntes=await db.perfil.findUniqueOrThrow({where:{id:p.id}});await memoria.exec(`CREATE FUNCTION public.qa_fallar_auth() RETURNS trigger LANGUAGE plpgsql AS $$ BEGIN RAISE EXCEPTION 'fallo sintetico'; END $$;CREATE TRIGGER qa_fallar_auth BEFORE INSERT ON ${operativo?'cc_iam':'public'}.auditoria FOR EACH ROW EXECUTE FUNCTION public.qa_fallar_auth()`)
 await assert.rejects(casos.editar(actor,p.id,{nombreCompleto:'NO GUARDAR',email:datos.email,telefono:null,password:nueva}));assert.equal((await db.perfil.findUniqueOrThrow({where:{id:p.id}})).nombreCompleto,perfilAntes.nombreCompleto);assert.equal(remoto.get(p.id),clave);await memoria.exec('DROP TRIGGER qa_fallar_auth ON '+(operativo?'cc_iam':'public')+'.auditoria')
 const audit=JSON.stringify(await db.eventoAuditoria.findMany(),(_k,v)=>typeof v==='bigint'?String(v):v);assert(!audit.includes(clave)&&!audit.includes(nueva)&&!audit.includes('supabase:v1:'));assert.equal(intentosNativos,0)
 assert.equal((await db.sesion.count({where:{usuarioId:p.id,estado:'activo'}})),0)
 bloquearNativo=false;const local=await hashLocal(clave);assert(local.startsWith('$argon2id$'));assert(await verificarLocal(local,clave));assert(!await verificarLocal(local,nueva));assert(!await verificarLocal(pendiente.encryptedPassword,clave))
 console.log((operativo?'SQL cc_iam representativo':'SQL local')+' efímero real: altas/ediciones/clave propia/recuperación, permisos, límites, conflicto, pendiente/reintento y rollback aprobados; Auth es DOBLE; 0 imports argon2 en flujo Supabase; local Argon2 real conservado')
}finally{hook.deregister();await db?.$disconnect();await servidor?.stop();await memoria.close()}
