import{randomUUID}from'node:crypto'
import type{PrismaClient}from'../../../generated/prisma/client.js'
import type{Email}from'../../../shared/domain/value-objects.js'
import type{RecepcionSuscripcionesPublicas}from'../application/ports/recepcion-suscripciones-publicas.js'
import{EnlaceSuscripcionNoDisponible,type FlujoSuscripcionesPublicas}from'../application/ports/flujo-suscripciones-publicas.js'
import{EmpresaNoPublicada}from'../../../shared/application/lectura-publica.js'
import{crearTokensSuscripcion,hashToken}from'./tokens-suscripcion.js'
import{aSuscriptor}from'./mappers/suscriptor.js'
type Intento={id:string;suscriptor_id:bigint;confirmado_en:Date|null;baja_en:Date|null;invalidado_en:Date|null;vigente:boolean;version_valida:boolean;reciente?:boolean}
export class PrismaRecepcionSuscripcionesPublicas implements RecepcionSuscripcionesPublicas,FlujoSuscripcionesPublicas{
 constructor(private readonly db:PrismaClient){}
 async recibir(empresaId:bigint,email:Email){await this.db.$transaction(async tx=>{
  await tx.$queryRaw`SELECT pg_advisory_xact_lock(hashtextextended(${'suscripcion:'+email.value},0))::text`
  const empresa=await tx.empresa.findFirst({where:{id:empresaId,estado:'activo',eliminadoEn:null},select:{nombre:true}})
  if(!empresa)throw new EmpresaNoPublicada()
  if(process.env.IAM_DATABASE_TARGET==='operativo')await tx.$queryRaw`SELECT id FROM cc_crm.suscriptores WHERE lower(email)=${email.value} FOR UPDATE`
  let s=await tx.suscriptor.findFirst({where:{email:{equals:email.value,mode:'insensitive'}}})
  if(process.env.IAM_DATABASE_TARGET!=='operativo'){
   if(!s)await tx.suscriptor.createMany({data:[{empresaId,email:email.value,estado:'inactivo',emailVerificadoEn:null}],skipDuplicates:true});return
  }
  if(s&&(s.empresaId!==empresaId||s.eliminadoEn||s.estado==='activo'))return
  if(s){
   const prev=await tx.$queryRaw<Intento[]>`SELECT i.*,i.vence_en>now() vigente,s.actualizado_en=i.version_suscriptor version_valida,i.creado_en>now()-interval '10 minutes' reciente FROM cc_crm.suscripcion_intentos i JOIN cc_crm.suscriptores s ON s.id=i.suscriptor_id WHERE i.suscriptor_id=${s.id} ORDER BY i.creado_en DESC LIMIT 1`
   // Un inactivo histórico/administrativo no obtiene autorización por solicitar un correo.
   if(s.estado==='inactivo'&&(!prev.length||prev[0].confirmado_en||prev[0].invalidado_en||!prev[0].version_valida))return
   if(prev[0]?.reciente&&!prev[0].confirmado_en&&!prev[0].baja_en&&!prev[0].invalidado_en)return
  }
  const tokens=crearTokensSuscripcion(process.env.CRM_TOKEN_KEY),id=randomUUID()
  if(!s)s=await tx.suscriptor.create({data:{empresaId,email:email.value,estado:'inactivo',emailVerificadoEn:null}})
  await tx.$executeRaw`UPDATE cc_crm.suscripcion_intentos SET invalidado_en=now() WHERE suscriptor_id=${s.id} AND invalidado_en IS NULL`
  await tx.$executeRaw`UPDATE cc_crm.crm_correos SET estado='cancelado',error_codigo='solicitud_reemplazada',actualizado_en=now() WHERE suscriptor_id=${s.id} AND estado IN ('pendiente','procesando','reintentar','bloqueado')`
  await tx.$executeRaw`INSERT INTO cc_crm.suscripcion_intentos(id,suscriptor_id,confirmar_hash,baja_hash,vence_en,version_suscriptor) SELECT ${id}::uuid,id,${tokens.confirmarHash},${tokens.bajaHash},now()+interval '24 hours',actualizado_en FROM cc_crm.suscriptores WHERE id=${s.id}`
  const datos=JSON.stringify({intentoId:id,empresa:empresa.nombre,esPrueba:empresa.nombre.startsWith('[PRUEBA E7]')})
  await tx.$executeRaw`INSERT INTO cc_crm.crm_correos(tipo,dedupe,suscriptor_id,destinatario,datos,secreto) VALUES('suscripcion_confirmar',${'suscripcion:'+id},${s.id},${email.value},${datos}::jsonb,${JSON.stringify(tokens.secreto)}::jsonb)`
  await tx.$executeRaw`INSERT INTO cc_crm.suscripcion_eventos(suscriptor_id,intento_id,accion) VALUES(${s.id},${id}::uuid,'solicitada')`
 })}
 async confirmar(token:string){await this.cambiar(token,'confirmar')}
 async baja(token:string){await this.cambiar(token,'baja')}
 private async cambiar(token:string,accion:'confirmar'|'baja'){
  if(process.env.IAM_DATABASE_TARGET!=='operativo')throw new EnlaceSuscripcionNoDisponible()
  await this.db.$transaction(async tx=>{
   // Mismo orden de bloqueo que solicitar: email antes de suscriptor/intento.
   const encontrado=await tx.$queryRaw<{email:string}[]>`SELECT s.email FROM cc_crm.suscripcion_intentos i JOIN cc_crm.suscriptores s ON s.id=i.suscriptor_id WHERE (${accion}='confirmar' AND i.confirmar_hash=${hashToken(token)}) OR (${accion}='baja' AND i.baja_hash=${hashToken(token)})`
   if(encontrado.length!==1)throw new EnlaceSuscripcionNoDisponible()
   await tx.$queryRaw`SELECT pg_advisory_xact_lock(hashtextextended(${'suscripcion:'+encontrado[0].email},0))::text`
   const rows=await tx.$queryRaw<Intento[]>`SELECT i.*,i.vence_en>now() vigente,s.actualizado_en=i.version_suscriptor version_valida FROM cc_crm.suscripcion_intentos i JOIN cc_crm.suscriptores s ON s.id=i.suscriptor_id WHERE (${accion}='confirmar' AND i.confirmar_hash=${hashToken(token)}) OR (${accion}='baja' AND i.baja_hash=${hashToken(token)}) FOR UPDATE OF s,i`
   const i=rows[0];if(!i||i.baja_en||i.invalidado_en||(accion==='confirmar'&&(i.confirmado_en||!i.vigente||!i.version_valida)))throw new EnlaceSuscripcionNoDisponible()
   const fila=await tx.suscriptor.findUnique({where:{id:i.suscriptor_id}})
   if(!fila||fila.eliminadoEn||(accion==='confirmar'&&fila.estado==='activo'))throw new EnlaceSuscripcionNoDisponible()
   const s=aSuscriptor(fila),cuando=new Date(Math.max(Date.now(),s.actualizadoEn.getTime()+1))
   if(accion==='confirmar')s.confirmarSuscripcionPublica(cuando);else s.desuscribir(cuando)
   await tx.suscriptor.update({where:{id:s.id},data:{estado:s.estado,emailVerificadoEn:s.emailVerificadoEn,actualizadoEn:s.actualizadoEn}})
   if(accion==='confirmar')await tx.$executeRaw`UPDATE cc_crm.suscripcion_intentos SET confirmado_en=now() WHERE id=${i.id}::uuid`
   else await tx.$executeRaw`UPDATE cc_crm.suscripcion_intentos SET baja_en=now(),invalidado_en=coalesce(invalidado_en,now()) WHERE suscriptor_id=${s.id}`
   await tx.$executeRaw`UPDATE cc_crm.crm_correos SET estado='cancelado',error_codigo='solicitud_resuelta',actualizado_en=now() WHERE suscriptor_id=${s.id} AND estado IN ('pendiente','procesando','reintentar','bloqueado')`
   await tx.$executeRaw`INSERT INTO cc_crm.suscripcion_eventos(suscriptor_id,intento_id,accion) VALUES(${s.id},${i.id}::uuid,${accion==='confirmar'?'confirmada':'baja'})`
  })
 }
}
