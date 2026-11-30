import{readFileSync}from'node:fs'
import{parseEnv}from'node:util'
import{crearClienteIam}from'../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
import{SupabaseIdentidades}from'../src/backend/contexts/identity-access-management/infrastructure/supabase-identidades.js'
import{GestorIdentidadesAuth}from'../src/backend/contexts/identity-access-management/infrastructure/gestor-identidades-auth.js'
import{configurarAuth}from'../src/backend/contexts/identity-access-management/infrastructure/configuracion-auth.js'
if(process.env.NODE_ENV==='production')throw Error('Sincronización operativa solo desarrollo')
const env=parseEnv(readFileSync('.env.operativo.local','utf8'));Object.assign(process.env,env,{NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo'})
const id=process.argv[2];if(!id||!/^[0-9a-f-]{36}$/i.test(id))throw Error('Indica UUID de cuenta pendiente, sin contraseñas en CLI')
const db=crearClienteIam(env.DATABASE_URL),provider=new SupabaseIdentidades(configurarAuth({...env,IAM_AUTH_PROVIDER:'supabase'})!,env.PORTAL_ORIGIN)
try{const pending=await db.identidadAuth.findUnique({where:{usuarioId:id}});if(!pending?.pendiente)throw Error('No hay identidad pendiente para esta cuenta');await new GestorIdentidadesAuth(db,provider).sincronizar(id);console.log('Identidad sincronizada; no se reactivaron sesiones históricas.')}
catch{console.error('Identidad sigue pendiente. Si cambió la clave, reingresarla por el formulario autorizado; nunca por CLI.');process.exitCode=1}
finally{await provider.dispose();await db.$disconnect()}
