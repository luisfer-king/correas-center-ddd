import{readFileSync,writeFileSync}from'node:fs'
import{parseEnv}from'node:util'
import assert from'node:assert/strict'
import{crearClienteIam}from'../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
const env=parseEnv(readFileSync('.env.operativo.local','utf8'))
if(process.env.NODE_ENV==='production')throw Error('Solo ensayo de desarrollo')
Object.assign(process.env,env,{NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo'})
const {solicitudId}=JSON.parse(readFileSync('backup/fase6/solicitud-formulario.json','utf8')),esperado=JSON.parse(readFileSync('backup/fase6/prueba-autorizada.json','utf8'))
const db=crearClienteIam(env.DATABASE_URL)
try{
 const r=await db.$queryRaw<{contacto:string;lead:string;evento:string;estado:string;datos:Record<string,unknown>;leads:bigint;correos:bigint}[]>`SELECT s.contacto_id::text contacto,l.id::text lead,o.id::text evento,o.estado,o.datos,(select count(*) from cc_crm.leads x where x.contacto_id=s.contacto_id) leads,(select count(*) from cc_crm.contacto_correos x where x.contacto_id=s.contacto_id) correos FROM cc_crm.contacto_solicitudes s JOIN cc_crm.contactos c ON c.id=s.contacto_id AND c.empresa_id=s.empresa_id JOIN cc_crm.contacto_correos o ON o.contacto_id=c.id JOIN cc_crm.leads l ON l.id=o.lead_id AND l.contacto_id=c.id WHERE s.solicitud_id=${solicitudId}::uuid`
 assert.equal(r.length,1);assert.equal(r[0].leads,1n);assert.equal(r[0].correos,1n)
 for(const k of ['nombre','empresaDeclarada','telefono','email','mensaje'])assert.equal(r[0].datos[k],esperado[k])
 const resultado={fecha:new Date().toISOString(),solicitudId,contacto:r[0].contacto,lead:r[0].lead,evento:r[0].evento,estado:r[0].estado,contactos:1,leads:1,eventos:1,contenidoCoincide:true}
 writeFileSync('backup/fase6/resultado-persistencia-prueba.json',JSON.stringify(resultado,null,2),{mode:0o600});console.log(JSON.stringify(resultado))
}catch{console.error('Persistencia de prueba no verificada; revisar sin repetir el formulario ni imprimir datos privados.');process.exitCode=1}finally{await db.$disconnect()}
