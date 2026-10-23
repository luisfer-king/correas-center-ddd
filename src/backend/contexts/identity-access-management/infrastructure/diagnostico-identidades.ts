import { AsyncLocalStorage } from 'node:async_hooks'
import { randomUUID } from 'node:crypto'
import { idDiagnosticoHttp } from '../../../diagnostico-http.js'

export type OrigenSincronizacion = 'manual' | 'usuario_crear' | 'usuario_editar' | 'usuario_estado' | 'clave_ajena' | 'clave_propia' | 'recuperacion' | 'mantenimiento'
type Etapa = 'tx' | 'solicitud_bloqueo' | 'bloqueo' | 'proveedor_inicio' | 'proveedor_fin' | 'callback_fin'
export interface MetricaIdentidad {
 evento: 'diagnostico_identidades'; diagnosticoId: string; solicitudId?: string; origen: OrigenSincronizacion
 resultado: 'correcto' | 'error'; totalMs: number; esperaInicioMs: number | null; esperaBloqueoMs: number | null
 proveedorMs: number | null; callbackMs: number | null; transaccionMs: number | null; retencionBloqueoMs: number | null
 authHttpCabecerasMs: number; authPeticiones: number
}
const contexto = new AsyncLocalStorage<MedicionIdentidad>()
/** Solo cronometraje: sin IDs de usuario, argumentos, SQL, URLs ni errores del proveedor. */
export class MedicionIdentidad {
 private readonly inicio = performance.now()
 private readonly etapas: Partial<Record<Etapa, number>> = {}
 private httpMs = 0
 private peticiones = 0
 private readonly solicitudId = idDiagnosticoHttp()
 constructor(private readonly origen: OrigenSincronizacion, private readonly emitir: (dato: MetricaIdentidad) => void) {}
 marcar(etapa: Etapa) { this.etapas[etapa] = performance.now() }
 http(ms: number) { this.httpMs += ms; this.peticiones++ }
 terminar(resultado: 'correcto' | 'error') {
  const fin = performance.now(), e = this.etapas
  const diferencia = (a?: number, b?: number) => a === undefined || b === undefined ? null : Math.round((b-a)*10)/10
  const dato: MetricaIdentidad = {evento:'diagnostico_identidades', diagnosticoId:randomUUID(), solicitudId:this.solicitudId, origen:this.origen, resultado,
   totalMs:diferencia(this.inicio,fin)!, esperaInicioMs:diferencia(this.inicio,e.tx), esperaBloqueoMs:diferencia(e.solicitud_bloqueo,e.bloqueo),
   proveedorMs:diferencia(e.proveedor_inicio,e.proveedor_fin), callbackMs:diferencia(e.tx,e.callback_fin), transaccionMs:diferencia(e.tx,fin),
   retencionBloqueoMs:diferencia(e.bloqueo,fin), authHttpCabecerasMs:Math.round(this.httpMs*10)/10, authPeticiones:this.peticiones}
  // La observación jamás altera el resultado ni el rollback de la operación observada.
  try { this.emitir(dato) } catch { /* sumidero de diagnóstico no disponible */ }
 }
}
export function iniciarMedicionIdentidad(origen: OrigenSincronizacion, emitir?: (dato: MetricaIdentidad) => void) {
 if(process.env.NODE_ENV!=='development'||process.env.DIAGNOSTICO_IDENTIDADES!=='1') return undefined
 return new MedicionIdentidad(origen, emitir ?? (dato => console.info(JSON.stringify(dato))))
}
export function medirProveedorIdentidad<T>(medicion: MedicionIdentidad | undefined, tarea: () => Promise<T>): Promise<T> {
 if(!medicion) return tarea()
 medicion.marcar('proveedor_inicio')
 return contexto.run(medicion,async()=>{try{return await tarea()}finally{medicion.marcar('proveedor_fin')}})
}
export async function medirHttpIdentidad<T>(tarea: () => Promise<T>): Promise<T> {
 const medicion=contexto.getStore()
 if(!medicion) return tarea()
 const t=performance.now()
 try{return await tarea()}finally{medicion.http(performance.now()-t)}
}
