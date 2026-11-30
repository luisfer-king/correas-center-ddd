import {readFileSync} from 'node:fs'
import {parseEnv} from 'node:util'
import {createClient} from '@supabase/supabase-js'
import {Pool} from 'pg'
import {configurarAuth,entornoAuth} from '../src/backend/contexts/identity-access-management/infrastructure/configuracion-auth.js'
import {crearClienteIam} from '../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
const p=parseEnv(readFileSync('.env.auth-prueba.local','utf8'))
const env={...parseEnv(readFileSync('.env','utf8')),...process.env}
if(!p.PRUEBA_ID||!p.PRUEBA_EMAIL||!env.DATABASE_URL||!['localhost','127.0.0.1','[::1]'].includes(new URL(env.DATABASE_URL).hostname))throw new Error('Configuración privada o base local inválida')
const config=configurarAuth({...entornoAuth(),IAM_AUTH_PROVIDER:'supabase'})!
const db=crearClienteIam(env.DATABASE_URL),remote=new Pool({connectionString:config.databaseUrl,ssl:{ca:config.ca,rejectUnauthorized:true}})
const sdk=createClient(config.url,config.key,{auth:{persistSession:false,autoRefreshToken:false}})
try{
 const id=p.PRUEBA_ID
 const user=await db.usuario.findUniqueOrThrow({where:{id},select:{email:true}})
 if(user.email!==p.PRUEBA_EMAIL)throw new Error('Identidad no coincide')
 const historical=await remote.query('SELECT id FROM cc_stage_auth.users WHERE id=$1',[id])
 if(historical.rowCount)throw new Error('No se permite retirar una cuenta histórica')
 const mapping=await remote.query('SELECT origen,auth_user_id FROM cc_iam.identidades WHERE usuario_id=$1',[id])
 if(mapping.rowCount!==1||mapping.rows[0].origen!=='desarrollo'||mapping.rows[0].auth_user_id!==id)throw new Error('Vínculo de prueba no coincide')
 const account=await sdk.auth.admin.getUserById(id)
 if(account.error||account.data.user?.email!==p.PRUEBA_EMAIL||account.data.user.app_metadata.cc_iam_usuario_id!==id)throw new Error('Identidad remota no coincide')
 await db.$transaction(async tx=>{
  const others=await tx.usuarioRol.count({where:{usuarioId:{not:id},estado:'activo',rol:{slug:'super_admin',estado:'activo',eliminadoEn:null},perfil:{estado:'activo',eliminadoEn:null}}})
  if(!others)throw new Error('Se preserva el último superadministrador')
  await tx.perfil.update({where:{id},data:{estado:'eliminado',eliminadoEn:new Date()}})
  await tx.usuarioRol.updateMany({where:{usuarioId:id,estado:'activo'},data:{estado:'inactivo'}})
  await tx.sesion.deleteMany({where:{usuarioId:id}})
  await tx.eventoAuditoria.create({data:{accion:'Eliminacion',tablaAfectada:'perfiles',registroId:id,metadata:{operacion:'iam.prueba_recuperacion.retirada',autorizacion:'solicitud explícita del propietario',temporal:true,conservarAuditoria:true}}})
 },{isolationLevel:'Serializable'})
 const banned=await sdk.auth.admin.updateUserById(id,{ban_duration:'876000h'})
 if(banned.error)throw new Error('No se pudo bloquear identidad temporal')
 await remote.query('DELETE FROM cc_iam.identidades WHERE usuario_id=$1 AND origen=$2',[id,'desarrollo'])
 const deleted=await sdk.auth.admin.deleteUser(id)
 if(deleted.error)throw new Error('Retirada remota incompleta; cuenta permanece bloqueada')
 await db.identidadAuth.deleteMany({where:{usuarioId:id}})
 const counts=await remote.query('SELECT (SELECT count(*) FROM auth.users WHERE id=$1) AS users,(SELECT count(*) FROM auth.sessions WHERE user_id=$1) AS sessions,(SELECT count(*) FROM cc_iam.identidades WHERE usuario_id=$1) AS links',[id])
 const local=await db.perfil.findUniqueOrThrow({where:{id},select:{estado:true}})
 const localSessions=await db.sesion.count({where:{usuarioId:id}})
 const historicalAfter=await remote.query("SELECT count(*) AS n FROM cc_iam.identidades i JOIN cc_stage_auth.users u ON u.id=i.usuario_id WHERE i.origen='historico' AND i.auth_user_id=u.id")
 if(Object.values(counts.rows[0]).some(v=>v!=='0')||local.estado!=='eliminado'||localSessions!==0||historicalAfter.rows[0].n!=='2')throw new Error('Comprobación posterior no satisfecha')
 console.log('REAL OK: cuenta temporal eliminada lógicamente en local, rol inactivo, cero sesiones locales; identidad Auth, sesiones remotas y vínculo de prueba retirados. Dos vínculos históricos conservados; auditoría preservada.')
}catch{console.error('Retirada incompleta: revisar estado de la cuenta temporal sin revelar credenciales.');process.exitCode=1}
finally{await db.$disconnect();await remote.end()}
