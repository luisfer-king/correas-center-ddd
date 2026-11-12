import type { PrismaClient } from '../../../generated/prisma/client.js'
import type { RecepcionContactosPublicos } from '../application/ports/recepcion-contactos-publicos.js'
import type { DatosNuevoContactoEntrante } from '../application/ports/repositorio-contactos-entrantes.js'
import { EmpresaNoPublicada } from '../../../shared/application/lectura-publica.js'
import {createHash} from 'node:crypto'
import {CaptacionInvalida} from '../application/use-cases/publico/validar-captacion.js'
export class PrismaRecepcionContactosPublicos implements RecepcionContactosPublicos {
 constructor(private readonly db:PrismaClient,private readonly correo=process.env.IAM_DATABASE_TARGET==='operativo'){}
 async recibir(d:DatosNuevoContactoEntrante,solicitudId?:string){await this.db.$transaction(async tx=>{
  const huella=createHash('sha256').update(JSON.stringify({...d,empresaId:String(d.empresaId),email:(d.email?.value ?? '')})).digest('hex')
  // Orden fijo: clave técnica antes del bloqueo de la regla de duplicados existente.
  if(this.correo&&solicitudId){
   await tx.$queryRaw`SELECT pg_advisory_xact_lock(hashtextextended(${String(d.empresaId)+':solicitud:'+solicitudId},0))::text`
   const prev=await tx.$queryRaw<{huella:string}[]>`SELECT huella FROM cc_crm.contacto_solicitudes WHERE empresa_id=${d.empresaId} AND solicitud_id=${solicitudId}::uuid`
   if(prev.length){if(prev[0].huella!==huella)throw new CaptacionInvalida('La solicitud cambió. Vuelve a enviar el formulario.');return}
  }
  await tx.$queryRaw`SELECT pg_advisory_xact_lock(hashtextextended(${String(d.empresaId)+':contacto:'+(d.email?.value ?? 'tel:'+d.telefono.replace(/\D/g,''))},0))::text`
  if(!await tx.empresa.findFirst({where:{id:d.empresaId,estado:'activo',eliminadoEn:null},select:{id:true}}))throw new EmpresaNoPublicada()
  const datos={...d,email:(d.email?.value ?? '')}
  const repetido=await tx.contactoEntrante.findFirst({where:{...datos,eliminadoEn:null,creadoEn:{gte:new Date(Date.now()-120000)}},select:{id:true}})
  if(repetido){if(this.correo&&solicitudId)await tx.$executeRaw`INSERT INTO cc_crm.contacto_solicitudes(empresa_id,solicitud_id,huella,contacto_id) VALUES(${d.empresaId},${solicitudId}::uuid,${huella},${repetido.id})`;return}
  const contacto=await tx.contactoEntrante.create({data:datos,select:{id:true}})
  const lead=await tx.lead.create({data:{empresaId:d.empresaId,contactoId:contacto.id,estado:'nuevo'}})
  if(this.correo){
   // La consulta, su lead y el aviso pendiente se confirman juntos; ningún proveedor se llama aquí.
   const payload=JSON.stringify({...datos,empresaId:String(d.empresaId),contactoId:String(contacto.id),leadId:String(lead.id)})
   await tx.$executeRaw`INSERT INTO cc_crm.contacto_correos(contacto_id,lead_id,datos) VALUES(${contacto.id},${lead.id}::uuid,${payload}::jsonb)`
   if(solicitudId)await tx.$executeRaw`INSERT INTO cc_crm.contacto_solicitudes(empresa_id,solicitud_id,huella,contacto_id) VALUES(${d.empresaId},${solicitudId}::uuid,${huella},${contacto.id})`
  }
 })}
}
