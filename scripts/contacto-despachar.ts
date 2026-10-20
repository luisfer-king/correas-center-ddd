import {readFileSync} from 'node:fs'
import {parseEnv} from 'node:util'
import {crearClienteIam} from '../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
import {despacharContactos} from '../src/backend/contexts/commercial/infrastructure/despachar-contactos.js'
const mail=parseEnv(readFileSync('.env.contactos.local','utf8'))
const env={...parseEnv(readFileSync('.env.operativo.local','utf8')),...Object.fromEntries(Object.entries(mail).filter(([k])=>['CONTACT_EDGE_DISPATCH_KEY','CONTACT_MAIL_DISPATCH_ENABLED'].includes(k)))}
if(process.env.NODE_ENV==='production')throw Error('Solo ensayo de desarrollo')
Object.assign(process.env,env,{NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo'})
const db=crearClienteIam(env.DATABASE_URL)
try{console.log(JSON.stringify(await despacharContactos(db)))}catch{console.error('Despacho no confirmado; revisar estados privados sin reenviar eventos ambiguos.');process.exitCode=1}finally{await db.$disconnect()}
