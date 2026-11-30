import { ordenarElementosGama, ordenarGruposGama } from '../../../../../shared/gamas-presentacion'
import { useState } from 'react'
import { ModalPortal } from '../../../iam/presentation/modal-portal'
import type { Gama,RecursoGama,GrupoGama,ColumnaGama,FilaGama,EstadoGama } from '../../api/tipos-gamas'
import type { AtributoTecnicoCatalogo } from '../../api/tipos-catalogo'
import { gamasApi } from '../../api/gamas'
import { boton,primario,entrada,type EjecutarGama } from './controles-gamas'
import { useOperacionFormularioGama } from './operacion-formulario-gama'
import { FormularioElementoGama } from './formulario-elemento-gama'
type Elemento=GrupoGama|ColumnaGama|FilaGama
type AccionElemento={recurso:RecursoGama;elemento:Elemento;tipo:EstadoGama|'orden'}
const recursos:[RecursoGama,string,keyof Pick<Gama,'gruposColumnas'|'gruposFilas'|'columnas'|'filas'>][]=[['grupos-columnas','Grupos de columnas','gruposColumnas'],['columnas','Columnas','columnas'],['grupos-filas','Grupos de filas','gruposFilas'],['filas','Filas / variantes','filas']]
export function EstructuraGama({gama,atributos,editable,bloqueado,ocupado,ejecutar}:{gama:Gama;atributos:AtributoTecnicoCatalogo[];editable:boolean;bloqueado:boolean;ocupado:boolean;ejecutar:EjecutarGama}) {
 const [form,setForm]=useState<{recurso:RecursoGama;elemento:Elemento|null}|null>(null),[accion,setAccion]=useState<AccionElemento|null>(null)
 const nombre=(e:Elemento)=>'nombre'in e?e.nombre:e.etiqueta??atributos.find(a=>a.id===e.atributoId)?.nombre??`Atributo #${e.atributoId}`
 return <div className="min-w-0 w-full max-w-7xl space-y-8">{recursos.map(([recurso,titulo,clave])=><section key={recurso} className="min-w-0 rounded-lg border p-4"><div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4"><h2 className="text-xl font-semibold">{titulo}</h2>{editable&&<button disabled={bloqueado} className={primario} onClick={()=>setForm({recurso,elemento:null})}>Agregar {recurso==='columnas'?'columna':recurso==='filas'?'fila':'grupo'}</button>}</div>
 {!gama[clave].length?<p className="mt-3 text-sm">No hay registros.</p>:<div className="mt-4 min-w-0">
 <p className="mb-2 text-sm text-neutral-600 dark:text-neutral-300 lg:hidden">Desplaza la tabla horizontalmente para ver todas las columnas.</p>
 <div role="region" aria-label={`${titulo}: tabla desplazable`} tabIndex={0} className="max-w-full overflow-x-auto rounded border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 dark:focus-visible:outline-red-400">
 <table className="w-full min-w-4xl table-fixed text-left text-sm">
 <caption className="sr-only">{titulo} de {gama.titulo}: orden, nombre, estado y acciones</caption>
 <colgroup><col className="w-20"/><col/><col className="w-28"/><col className="w-88"/></colgroup>
 <thead className="bg-neutral-100 text-neutral-900 dark:bg-neutral-800 dark:text-neutral-100"><tr><th scope="col" className="p-3 font-semibold">Orden</th><th scope="col" className="p-3 font-semibold">Nombre</th><th scope="col" className="p-3 font-semibold">Estado</th><th scope="col" className="p-3 font-semibold">Acciones</th></tr></thead><tbody>{(clave==='columnas'?ordenarElementosGama(gama.columnas,gama.gruposColumnas):clave==='filas'?ordenarElementosGama(gama.filas,gama.gruposFilas):ordenarGruposGama(gama[clave])).map(e=><tr key={e.id} className="border-t align-top"><td className="p-3 tabular-nums">{e.orden}</td><th scope="row" className="p-3 font-medium leading-6 whitespace-normal [overflow-wrap:anywhere]">{nombre(e)}{'grupoId'in e&&<small className="block font-medium">Grupo: {(clave==='columnas'?gama.gruposColumnas:gama.gruposFilas).find(g=>g.id===e.grupoId)?.nombre??'Sin grupo'}</small>}<small className="block font-normal text-neutral-600 dark:text-neutral-300">{'codigo'in e?e.codigo:e.tipoDato}</small></th><td className="p-3">{e.estado}</td><td className="p-3"><div className="flex flex-wrap gap-2">{editable&&e.estado!=='eliminado'&&<><button className={boton} disabled={bloqueado} onClick={()=>setForm({recurso,elemento:e})}>Editar</button><button className={boton} disabled={bloqueado} onClick={()=>setAccion({recurso,elemento:e,tipo:'orden'})}>Orden</button>{([e.estado==='activo'?'inactivar':'activar','eliminar'] as EstadoGama[]).map(tipo=><button className={boton} disabled={bloqueado} key={tipo} onClick={()=>setAccion({recurso,elemento:e,tipo})}>{tipo==='activar'?'Activar':tipo==='inactivar'?'Inactivar':'Eliminar'}</button>)}</>}</div></td></tr>)}</tbody></table></div></div>}</section>)}
 {form&&<FormularioElementoGama key={`${form.recurso}:${form.elemento?.id??'nuevo'}`} gama={gama} {...form} atributos={atributos} cerrar={()=>setForm(null)} ejecutar={ejecutar} bloqueado={bloqueado} ocupado={ocupado}/>}
 {accion&&<ConfirmacionElementoGama key={`${accion.recurso}:${accion.elemento.id}:${accion.tipo}`} gama={gama} accion={accion} nombre={nombre(accion.elemento)} cerrar={()=>setAccion(null)} ocupado={ocupado} bloqueado={bloqueado} ejecutar={ejecutar}/>}

 </div>
}

function ConfirmacionElementoGama({gama,accion,nombre,cerrar,ocupado,bloqueado,ejecutar}:{gama:Gama;accion:AccionElemento;nombre:string;cerrar:()=>void;ocupado:boolean;bloqueado:boolean;ejecutar:EjecutarGama}) {
 const [posicion,setPosicion]=useState(String(accion.elemento.orden)),operacion=useOperacionFormularioGama(ejecutar)
 async function confirmar(){const {recurso,elemento,tipo}=accion
  if(await operacion.guardar(()=>tipo==='orden'?gamasApi.mover(gama.id,gama.version,recurso,elemento.id,Number(posicion)):gamasApi.estadoElemento(gama.id,gama.version,recurso,elemento.id,tipo),'Cambio aplicado.'))cerrar()
 }
 return <ModalPortal titulo={accion.tipo==='orden'?'Cambiar posición':'Confirmar estado'} cerrar={cerrar} bloqueado={ocupado}><form onSubmit={e=>{e.preventDefault();void confirmar()}} className="space-y-4"><p>{nombre}</p>{accion.tipo==='orden'?<label>Nueva posición<input className={entrada} aria-label="Nueva posición" type="number" required min="1" max={gama[recursos.find(r=>r[0]===accion.recurso)![2]].filter(e=>e.estado!=='eliminado').length} step="1" value={posicion} onChange={e=>setPosicion(e.target.value)}/></label>:<p>¿Confirmas {accion.tipo}? {accion.tipo==='eliminar'?'Se conservará el historial mediante baja lógica.':''}</p>}{operacion.error&&<p role="alert" className="text-red-700">{operacion.error}</p>}<button disabled={bloqueado} className={primario}>Confirmar</button></form></ModalPortal>
}
