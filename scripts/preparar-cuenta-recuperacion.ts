// Aprovisionamiento explícito de una cuenta temporal autorizada por el propietario.
// Credenciales solo desde archivo privado ignorado; no usa ni cambia producción.
import { readFileSync, writeFileSync } from 'node:fs'
import { randomUUID } from 'node:crypto'
import { parseEnv } from 'node:util'
import { hash, argon2id } from 'argon2'
import { configurarAuth, entornoAuth } from '../src/backend/contexts/identity-access-management/infrastructure/configuracion-auth.js'
import { crearClienteIam } from '../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
import { SupabaseIdentidades } from '../src/backend/contexts/identity-access-management/infrastructure/supabase-identidades.js'
import { GestorIdentidadesAuth } from '../src/backend/contexts/identity-access-management/infrastructure/gestor-identidades-auth.js'
import { componerIam } from '../src/backend/contexts/identity-access-management/infrastructure/componer-iam.js'

const path='.env.auth-prueba.local',privateText=readFileSync(path,'utf8'),p=parseEnv(privateText)
const env={...parseEnv(readFileSync('.env','utf8')),...process.env}
if(!env.DATABASE_URL || !['localhost','127.0.0.1','[::1]'].includes(new URL(env.DATABASE_URL).hostname))throw new Error('Requiere BD local')
if(!p.PRUEBA_EMAIL||!p.PRUEBA_PASSWORD)throw new Error('Falta configuración privada de la cuenta temporal')
const config=configurarAuth({...entornoAuth(),IAM_AUTH_PROVIDER:'supabase'})!
const db=crearClienteIam(env.DATABASE_URL),provider=new SupabaseIdentidades(config,'http://localhost:4174')
const auth=new GestorIdentidadesAuth(db,provider)
try{
    const existing=await db.usuario.findUnique({where:{email:p.PRUEBA_EMAIL}})
    if(existing && existing.id!==p.PRUEBA_ID)throw new Error('Existe otra cuenta con ese correo; no se modifica')
    const id=p.PRUEBA_ID||randomUUID()
    if(!p.PRUEBA_ID)writeFileSync(path,privateText+'\nPRUEBA_ID='+JSON.stringify(id)+'\n')
    if(!existing){
        const encryptedPassword=await hash(p.PRUEBA_PASSWORD,{type:argon2id,memoryCost:19456,timeCost:2,parallelism:1})
        await db.$transaction(async tx=>{
            const role=await tx.rol.findFirstOrThrow({where:{slug:'super_admin',estado:'activo',eliminadoEn:null}})
            await tx.usuario.create({data:{id,email:p.PRUEBA_EMAIL,encryptedPassword}})
            await tx.perfil.create({data:{id,email:p.PRUEBA_EMAIL,nombreCompleto:'Cuenta temporal de recuperación autorizada',emailVerifiedAt:new Date()}})
            await tx.usuarioRol.create({data:{usuarioId:id,rolId:role.id,estado:'activo'}})
            await auth.pendiente(tx,id,true)
            await tx.eventoAuditoria.create({data:{accion:'Creacion',tablaAfectada:'perfiles',registroId:id,
                metadata:{operacion:'iam.prueba_recuperacion.aprovisionamiento',autorizacion:'solicitud explícita del propietario',temporal:true}}})
        })
    }
    await auth.sincronizar(id)
    const casos=componerIam(db,'','','',provider)
    const token=await casos.iniciar.ejecutar(p.PRUEBA_EMAIL,p.PRUEBA_PASSWORD)
    if((await casos.comprobar.ejecutar(token)).usuarioId!==id)throw new Error('Identidad incorrecta')
    await casos.cerrar.ejecutar(token)
    console.log('Cuenta temporal creada/vinculada con super_admin activo. Login y cierre reales correctos. No se cambió la política normal de contraseñas.')
}catch{console.error('No se completó el aprovisionamiento de prueba; revisar sin imprimir credenciales.');process.exitCode=1}
finally{await db.$disconnect();await provider.dispose()}
