import { iniciarCachePublica } from './cache-publica'
import type { InicioDocumento } from '../../../../shared/publico/inicio-documento'
let utilizado=false
export function iniciarDatosPublicosDocumento(){
 if(utilizado||typeof document==='undefined')return
 utilizado=true
 const elemento=document.getElementById('cc-inicio-publico')
 if(!elemento?.textContent||elemento.textContent.length>128*1024)return
 try{
  const d=JSON.parse(elemento.textContent) as InicioDocumento&{version:number}
  if(d.version!==1||!d.empresa||typeof d.empresa.nombre!=='string'||!d.configuracion?.analytics||!d.configuracion.chat||!Array.isArray(d.secciones)||d.secciones.some(s=>!s||typeof s.tipo!=='string'||typeof s.id!=='string'||!s.metadata))return
  iniciarCachePublica('empresa',d.empresa);iniciarCachePublica('configuracion',d.configuracion);iniciarCachePublica('secciones',d.secciones)
 }catch{/* Documento incompleto: utilizar las API existentes, sin fingir datos vacíos. */}
}
