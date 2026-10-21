import{readFileSync}from'node:fs'
import{parseEnv}from'node:util'
// Explicit selection only: never replace the usual local DATABASE_URL file.
const env=parseEnv(readFileSync('.env.operativo.local','utf8'))
try{const mail=parseEnv(readFileSync('.env.contactos.local','utf8'));for(const k of ['CONTACT_EDGE_DISPATCH_KEY','CONTACT_MAIL_DISPATCH_ENABLED','CRM_TOKEN_KEY','CRM_MAIL_DISPATCH_ENABLED'])if(mail[k]!==undefined)process.env[k]=mail[k]}catch(error){if((error as NodeJS.ErrnoException).code!=='ENOENT')throw new Error('No se pudo leer configuración privada de contacto',{cause:error})}
const keys=['DATABASE_URL','OPERATIVO_CA_FILE','IAM_AUTH_PROVIDER','IAM_DATABASE_TARGET','API_PORT','PORTAL_ORIGIN','SUPABASE_URL','SUPABASE_SECRET_KEY','SUPABASE_AUTH_DATABASE_URL','SUPABASE_AUTH_CA_FILE','PUBLIC_EMPRESA_ID','CATALOGO_IMAGENES_DIR','CMS_IMAGENES_DIR','CRM_LOGOS_DIR']
if(process.env.NODE_ENV==='production')throw new Error('Ensayo operativo exclusivo de desarrollo')
for(const key of keys)if(env[key]!==undefined)process.env[key]=env[key]
process.env.NODE_ENV='development'
process.env.IAM_DATABASE_TARGET='operativo'
process.env.IAM_AUTH_PROVIDER='supabase'
process.env.API_PORT??='3003'
process.env.PORTAL_ORIGIN??='http://localhost:4175'
await import('../src/backend/main.js')
