import { useId, useState } from 'react'
import { ModalPortal } from '../../../iam/presentation/modal-portal'
import { CampoImagen } from '../../../../shared/imagenes/campo-imagen'
import type { Gama,RecursoGama,GrupoGama,ColumnaGama,FilaGama } from '../../api/tipos-gamas'
import type { AtributoTecnicoCatalogo } from '../../api/tipos-catalogo'
import { gamasApi } from '../../api/gamas'
import { Campo,entrada,boton,primario,opcional,type EjecutarGama } from './controles-gamas'
import { useOperacionFormularioGama } from './operacion-formulario-gama'

import { patronCodigoGama,mensajeCodigoGama,codigoGamaValido } from './codigo-gama'

type Elemento=GrupoGama|ColumnaGama|FilaGama
export function FormularioElementoGama({gama,recurso,elemento,atributos,cerrar,ejecutar,bloqueado,ocupado}:{gama:Gama;recurso:RecursoGama;elemento:Elemento|null;atributos:AtributoTecnicoCatalogo[];cerrar:()=>void;ejecutar:EjecutarGama;bloqueado:boolean;ocupado:boolean}) {
 const [datos,setDatos]=useState<Record<string,string>>(()=>Object.fromEntries(Object.entries(elemento??{}).map(([k,v])=>[k,v===null?'':String(v)]))),[buscar,setBuscar]=useState('')
 const operacion=useOperacionFormularioGama(ejecutar),codigoAyudaId=useId(),codigoErrorId=useId(),[errorCodigo,setErrorCodigo]=useState(''),[imagenPendiente,setImagenPendiente]=useState(false)
 const campo=(k:string,v:string)=>setDatos(d=>({...d,[k]:v})),columna=recurso==='columnas',fila=recurso==='filas',grupo=!columna&&!fila,grupoFilas=recurso==='grupos-filas'
 const opciones=atributos.filter(a=>a.estado==='activo'&&!gama.columnas.some(c=>c.atributoId===a.id&&c.estado!=='eliminado')&&(a.nombre.toLowerCase().includes(buscar.toLowerCase())||a.id===datos.atributoId))
 const grupos=columna?gama.gruposColumnas:gama.gruposFilas
 async function guardar(){
  if(imagenPendiente)return
  if(!columna&&!elemento&&!codigoGamaValido(datos.codigo??'')){setErrorCodigo(mensajeCodigoGama);return}
  setErrorCodigo('')
  let payload:Record<string,unknown>
  if(grupo)payload={nombre:datos.nombre,...(!elemento?{codigo:datos.codigo}:{}),...(grupoFilas?{imagen:opcional(datos.imagen)}:{})}
  else if(fila)payload={nombre:datos.nombre,grupoId:opcional(datos.grupoId),descripcion:opcional(datos.descripcion),enlaceDetalle:opcional(datos.enlaceDetalle),...(!elemento?{codigo:datos.codigo}:{})}
  else {const atributo=atributos.find(a=>a.id===datos.atributoId);if(!elemento&&!atributo)return;payload={grupoId:opcional(datos.grupoId),etiqueta:opcional(datos.etiqueta),unidadMedida:opcional(datos.unidadMedida),rolPublico:datos.rolPublico??'dato',...(!elemento?{atributoId:atributo!.id,tipoDato:atributo!.tipoDato}:{})}}
  if(await operacion.guardar(()=>elemento?gamasApi.editarElemento(gama.id,gama.version,recurso,elemento.id,payload):gamasApi.crearElemento(gama.id,gama.version,recurso,payload),'Estructura guardada.'))cerrar()
 }
 const input=(k:string,nombre:string,required=false,maxLength=255)=><Campo nombre={nombre}><input className={entrada} required={required} maxLength={maxLength} value={datos[k]??''} onChange={e=>{campo(k,e.target.value);if(k==='codigo')setErrorCodigo('')}} pattern={k==='codigo'?patronCodigoGama:undefined} aria-describedby={k==='codigo'?`${codigoAyudaId}${errorCodigo?` ${codigoErrorId}`:''}`:undefined} aria-invalid={k==='codigo'&&!!errorCodigo?true:undefined} onInvalid={e=>{if(k==='codigo'){e.preventDefault();setErrorCodigo(mensajeCodigoGama);e.currentTarget.focus()}}}/></Campo>
 return <ModalPortal titulo={`${elemento?'Editar':'Crear'} · ${recurso.replaceAll('-',' ')}`} cerrar={cerrar} bloqueado={ocupado||imagenPendiente}>
 <form className="space-y-4" onSubmit={e=>{e.preventDefault();void guardar()}}><fieldset disabled={bloqueado} className="space-y-4">
 {!columna&&!elemento&&<>{input('codigo','Código',true,80)}<p id={codigoAyudaId} className="text-sm">Letras minúsculas a–z, números, guion y guion bajo; sin tildes ni ñ. El nombre sí admite esos caracteres.</p>{errorCodigo&&<p id={codigoErrorId} role="alert" className="text-red-700">{errorCodigo}</p>}</>}
 {!columna&&input('nombre','Nombre',true)}
 {grupoFilas&&<><CampoImagen etiqueta="Imagen de la familia (opcional)" valor={datos.imagen??''} actualizar={valor=>campo('imagen',valor)} endpoint="/api/portal/catalogo/imagenes/categorias" actividad={setImagenPendiente} bloqueado={bloqueado}/>{datos.imagen&&<button type="button" className={boton} disabled={bloqueado||imagenPendiente} onClick={()=>campo('imagen','')}>Quitar imagen</button>}</>}
 {columna&&!elemento&&<><Campo nombre="Buscar atributo"><input className={entrada} type="search" value={buscar} onChange={e=>setBuscar(e.target.value)}/></Campo><Campo nombre="Atributo técnico"><select required className={entrada} value={datos.atributoId??''} onChange={e=>campo('atributoId',e.target.value)}><option value="">Seleccionar…</option>{opciones.map(a=><option key={a.id} value={a.id}>{a.nombre} · {a.tipoDato}</option>)}</select></Campo><p className="text-sm">Si falta un atributo, créalo en Catálogo → Atributos técnicos y actualiza esta vista.</p></>}
 {!grupo&&<Campo nombre="Grupo"><select className={entrada} value={datos.grupoId??''} onChange={e=>campo('grupoId',e.target.value)}><option value="">Sin grupo</option>{grupos.filter(g=>g.estado!=='eliminado').map(g=><option key={g.id} value={g.id}>{g.nombre}{g.estado==='inactivo'?' (inactivo)':''}</option>)}</select></Campo>}
 {columna&&<>{input('etiqueta','Etiqueta personalizada (opcional)')}{input('unidadMedida','Unidad personalizada (opcional)',false,80)}</>}
 {columna&&<Campo nombre="Uso en la presentación pública"><select className={entrada} value={datos.rolPublico??'dato'} onChange={e=>campo('rolPublico',e.target.value)}><option value="dato">Dato técnico</option><option value="fabricante">Procedencia del fabricante: fuera de la tabla pública</option><option value="perfil">Perfil legible</option></select></Campo>}
 {fila&&<><Campo nombre="Descripción (opcional)"><textarea className={entrada} value={datos.descripcion??''} onChange={e=>campo('descripcion',e.target.value)}/></Campo>{input('enlaceDetalle','Enlace de detalle (ruta /… o HTTPS)',false,2048)}</>}
 {!elemento&&<p className="text-sm text-neutral-500">El orden se asigna automáticamente al final.</p>}
 </fieldset>{operacion.error&&<p role="alert" className="text-red-700">{operacion.error}</p>}<div className="flex justify-end gap-2"><button type="button" className={boton} disabled={ocupado||imagenPendiente} onClick={cerrar}>Cancelar</button><button className={primario} disabled={bloqueado||imagenPendiente}>Guardar</button></div></form></ModalPortal>
}
