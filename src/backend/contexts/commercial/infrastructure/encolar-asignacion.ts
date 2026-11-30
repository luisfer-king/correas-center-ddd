import type{TransaccionCrm}from'./operaciones-crm.js'
export async function encolarAsignacion(tx:TransaccionCrm,lead:{id:string;empresaId:bigint;contactoId:bigint|null;responsableId:string|null;estado:string;actualizadoEn:Date},anterior:string|null){
 if(process.env.IAM_DATABASE_TARGET!=='operativo'||lead.responsableId===anterior)return
 await tx.$executeRaw`UPDATE cc_crm.crm_correos SET estado='cancelado',error_codigo='responsable_cambiado',actualizado_en=now() WHERE lead_id=${lead.id}::uuid AND estado IN ('pendiente','procesando','reintentar','bloqueado')`
 if(!lead.responsableId)return
 const perfil=await tx.perfil.findUnique({where:{id:lead.responsableId},select:{nombreCompleto:true,estado:true,eliminadoEn:true,usuario:{select:{email:true}}}})
 const empresa=await tx.empresa.findUnique({where:{id:lead.empresaId},select:{nombre:true}})
 const contacto=lead.contactoId?await tx.contactoEntrante.findUnique({where:{id:lead.contactoId},select:{nombre:true,mensaje:true}}):null
 const email=perfil?.usuario.email?.trim().toLowerCase()??null
 const valido=!!email&&email.length<=254&&/^[^\s<>@]+@[^\s<>@]+\.[^\s<>@]+$/.test(email)&&perfil?.estado==='activo'&&!perfil.eliminadoEn
 const datos=JSON.stringify({leadId:lead.id,empresa:empresa?.nombre??String(lead.empresaId),responsable:perfil?.nombreCompleto??'',estadoLead:lead.estado,contacto:contacto?.nombre??'Sin contacto asociado',mensaje:contacto?.mensaje.slice(0,500)??'',razon:anterior===null?'asignacion_inicial':'cambio_responsable',esPrueba:empresa?.nombre.startsWith('[PRUEBA E7]')??false})
 const dedupe='lead:'+lead.id+':'+lead.actualizadoEn.toISOString()+':'+lead.responsableId
 await tx.$executeRaw`INSERT INTO cc_crm.crm_correos(tipo,dedupe,lead_id,responsable_id,destinatario,datos,estado,error_codigo) VALUES('lead_asignado',${dedupe},${lead.id}::uuid,${lead.responsableId}::uuid,${valido?email:null},${datos}::jsonb,${valido?'pendiente':'bloqueado'},${valido?null:'responsable_sin_correo_valido'})`
}
