import { AsyncLocalStorage } from 'node:async_hooks'
import type {FastifyInstance} from 'fastify'
import {randomUUID} from 'node:crypto'
const contexto = new AsyncLocalStorage<{ id: string }>()
export const idDiagnosticoHttp = () => contexto.getStore()?.id
/** Opt-in de desarrollo. Sin cuerpos, SQL, identidades ni cambios en autorización. */
export function registrarDiagnosticoHttp(app:FastifyInstance){
 if(process.env.NODE_ENV!=='development'||process.env.DIAGNOSTICO_RENDIMIENTO!=='1')return
 const inicios=new WeakMap<object,{t:number;id:string}>()
 app.addHook('onRequest',(req,_reply,done)=>{const recibido=req.headers['x-diagnostico-id'];const id=typeof recibido==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(recibido)?recibido:randomUUID();const inicio={t:performance.now(),id};inicios.set(req,inicio);req.log.info({evento:'diagnostico_http_inicio',diagnosticoId:id,ruta:req.routeOptions.url},'Inicio API');contexto.run({id:inicio.id},done)})
 app.addHook('onSend',(req,reply,_payload,done)=>{
  const inicio=inicios.get(req)
  if(inicio){reply.header('Server-Timing',`app;dur=${(performance.now()-inicio.t).toFixed(1)}`);reply.header('X-Diagnostico-Id',inicio.id)}
  done()
 })
 app.addHook('onResponse',(req,reply,done)=>{
  const inicio=inicios.get(req)
  if(inicio)req.log.info({evento:'diagnostico_http',diagnosticoId:inicio.id,ruta:req.routeOptions.url,estado:reply.statusCode,ms:Math.round(performance.now()-inicio.t)},'Duración API')
  inicios.delete(req);done()
 })
}
