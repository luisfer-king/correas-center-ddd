import test from'node:test'
import assert from'node:assert/strict'
import{mkdtempSync,writeFileSync}from'node:fs'
import{tmpdir}from'node:os'
import{join}from'node:path'
import{conexionOperativa}from'./conexion-operativa.js'
import{tablaSql,tipoAuditoriaSql}from'./sql-operativo.js'

test('Destino operativo rechaza producción, proyecto antiguo y TLS degradado',()=>{
 const previous=process.env.NODE_ENV
 try{process.env.NODE_ENV='production';assert.throws(()=>conexionOperativa('postgresql://unused'),/desarrollo/)
 process.env.NODE_ENV='development'
 for(const url of ['postgresql://u:p@db.qbanemsoqugelrgrynms.supabase.co/postgres?sslmode=verify-full','postgresql://u:p@db.waeagbxknzkygvhpijcq.supabase.co/postgres?sslmode=require','postgresql://u:p@db.waeagbxknzkygvhpijcq.supabase.co:6543/postgres?sslmode=verify-full'])assert.throws(()=>conexionOperativa(url,'no-se-lee.pem'),/Destino operativo/)
 }finally{if(previous===undefined)delete process.env.NODE_ENV;else process.env.NODE_ENV=previous}
})
test('Configuración conserva verificación TLS y elimina parámetros ssl alternativos',()=>{
 const dir=mkdtempSync(join(tmpdir(),'cc-ca-')),ca=join(dir,'ca.pem');writeFileSync(ca,'CA sintética de prueba')
 const config=conexionOperativa('postgresql://u:p@db.waeagbxknzkygvhpijcq.supabase.co/postgres?sslmode=verify-full&ssl=false&sslcert=no-leer.pem',ca)
 assert.equal(config.ssl.rejectUnauthorized,true);assert.equal(new URL(config.connectionString).search,'')
})
test('SQL usa nombres fijos por entorno y rechaza identificadores arbitrarios',()=>{
 const old=process.env.IAM_DATABASE_TARGET
 try{process.env.IAM_DATABASE_TARGET='local';assert.equal(tablaSql('productos').sql,'public.productos')
 process.env.IAM_DATABASE_TARGET='operativo';assert.equal(tablaSql('productos').sql,'cc_catalogo.productos');assert.equal(tablaSql('auditoria').sql,'cc_iam.auditoria');assert.equal(tipoAuditoriaSql().sql,'cc_comun.enum_accion_auditoria');assert.throws(()=>tablaSql('productos; SELECT 1' as never),/no autorizada/)
 }finally{if(old===undefined)delete process.env.IAM_DATABASE_TARGET;else process.env.IAM_DATABASE_TARGET=old}
})
