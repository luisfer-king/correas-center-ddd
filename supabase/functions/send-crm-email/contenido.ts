import { presentarCorreoMarca } from '../send-contact-email/smtp.ts'

function safeText(valor:unknown,campo:string,max:number,respaldo?:string):string{
 if(valor===undefined||valor===null){if(respaldo!==undefined)return respaldo;throw new Error('Falta '+campo)}
 if(typeof valor!=='string'||valor.length>max)throw new Error('Texto inválido: '+campo)
 const texto=valor.trim()
 if(!texto){if(respaldo!==undefined)return respaldo;throw new Error('Falta '+campo)}
 return texto
}

function enlaceObligatorio(valor:unknown,campo:string){
 const texto=safeText(valor,campo,4096),url=new URL(texto)
 if(url.protocol!=='https:'&&url.origin!=='http://localhost:4175')throw new Error('Enlace no permitido: '+campo)
 if(url.username||url.password)throw new Error('Enlace no permitido: '+campo)
 return url.toString()
}

export function contenidoCorreoCrm(tipo:'lead_asignado'|'suscripcion_confirmar',d:Record<string,unknown>,enlaces:{portal?:string;confirmar?:string;baja?:string}){
 const empresa=safeText(d.empresa,'empresa',200)
 if(tipo==='lead_asignado'){
  const razon=safeText(d.razon,'razon',30)
  if(razon!=='asignacion_inicial'&&razon!=='cambio_responsable')throw new Error('Razón de asignación inválida')
  const asunto=razon==='asignacion_inicial'?'Nuevo lead asignado · Correas Center':'Cambio de responsable del lead · Correas Center'
  const titulo=razon==='asignacion_inicial'?'Nuevo lead asignado':'Cambio de responsable del lead'
  const campos=[
   ['Lead',safeText(d.leadId,'leadId',128)],['Empresa',empresa],
   ['Responsable',safeText(d.responsable,'responsable',200)],
   ['Estado',safeText(d.estadoLead,'estadoLead',120)],
   ['Contacto',safeText(d.contacto,'contacto',254,'No especificado')],
  ]
  const resumen=safeText(d.mensaje,'mensaje',5000,'Sin resumen disponible.')
  const aviso='Para abrir el lead debes iniciar sesión y contar con los permisos correspondientes. Consulta la asignación actual en el portal.'
  const mensaje=resumen+'\n\n'+aviso
  const portal=enlaceObligatorio(enlaces.portal,'portal')
  const texto=titulo+'\n\n'+campos.map(([k,v])=>k+': '+v).join('\n')+'\n\nResumen del lead:\n'+mensaje+'\n\nAbrir lead en portal: '+portal
  return {asunto,texto,html:presentarCorreoMarca(titulo,campos,mensaje,[{texto:'Abrir lead en portal',url:portal}],'Resumen del lead','Datos del lead','Aviso generado por la administración de leads de Correas Center.')}
 }
 if(tipo!=='suscripcion_confirmar')throw new Error('Tipo de correo inválido')
 const asunto='Confirma tu suscripción · Correas Center',titulo='Confirma tu suscripción'
 const confirmar=enlaceObligatorio(enlaces.confirmar,'confirmar'),baja=enlaceObligatorio(enlaces.baja,'baja')
 const mensaje='Confirma tu suscripción a '+empresa+' mediante el botón de abajo. El enlace de confirmación es válido durante 24 horas. Tu suscripción no se activará hasta que la confirmes.\n\nSi no solicitaste esta suscripción, puedes darla de baja mediante el enlace incluido.'
 const acciones=[{texto:'Confirmar suscripción',url:confirmar},{texto:'Dar de baja',url:baja}]
 const texto=titulo+'\n\nEmpresa: '+empresa+'\n\n'+mensaje+'\n\nConfirmar suscripción: '+confirmar+'\nDar de baja: '+baja
 return {asunto,texto,html:presentarCorreoMarca(titulo,[['Empresa',empresa]],mensaje,acciones,'Confirma tu solicitud','Datos de la suscripción','Este correo responde a una solicitud de suscripción en el sitio web de Correas Center.')}
}
