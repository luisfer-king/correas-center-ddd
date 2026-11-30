import {esOrigenPublicoAutorizado} from '../../../../shared/publico/metadatos.js'
export function validarDespacho(env:Record<string,string|undefined>){
 if(env.IAM_DATABASE_TARGET!=='operativo')throw Error('El correo requiere el entorno operativo autorizado')
 if(!['prueba','operativo'].includes(env.CONTACT_MAIL_MODE??''))throw Error('Configura CONTACT_MAIL_MODE explícitamente')
 if(env.NODE_ENV==='production'&&(env.CONTACT_MAIL_MODE!=='operativo'||!esOrigenPublicoAutorizado(env.WEB_PUBLIC_URL??'')||env.WEB_PUBLIC_URL!==env.PORTAL_ORIGIN))throw Error('Despacho de producción requiere modo operativo y origen público HTTPS autorizado')
 const desde=env.MAIL_DISPATCH_FROM
 if(env.NODE_ENV==='production'&&(!desde||!/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(desde)||!Number.isFinite(Date.parse(desde))))throw Error('Configura MAIL_DISPATCH_FROM como fecha UTC de activación; la cola anterior no se envía automáticamente')
 if(desde&&!Number.isFinite(Date.parse(desde)))throw Error('MAIL_DISPATCH_FROM inválido')
 return desde?new Date(desde):new Date(0)
}
