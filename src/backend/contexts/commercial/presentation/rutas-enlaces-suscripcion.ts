import type{FastifyInstance}from'fastify'
import{EnlaceSuscripcionNoDisponible}from'../application/ports/flujo-suscripciones-publicas.js'
import type{CambiarSuscripcionPublica}from'../application/use-cases/publico/cambiar-suscripcion.js'
export function registrarEnlacesSuscripcion(app:FastifyInstance,caso:CambiarSuscripcionPublica,origen:string){
 for(const accion of ['confirmar','baja'] as const)app.post<{Body:{token:string}}>('/api/publico/commercial/suscripcion/'+accion,{
  bodyLimit:1024,config:{rateLimit:{max:10,timeWindow:'10 minutes'}},schema:{body:{type:'object',additionalProperties:false,required:['token'],properties:{token:{type:'string',pattern:'^[-_A-Za-z0-9]{43}$'}}}},
  onRequest:async(req,reply)=>{reply.header('Cache-Control','no-store');reply.header('Referrer-Policy','no-referrer');if(req.headers.origin!==origen||!req.headers['content-type']?.startsWith('application/json'))return reply.code(403).send({error:'Origen o formato no permitido'})}
 },async(req,reply)=>{try{return await caso.ejecutar(accion,req.body.token)}catch(e){if(e instanceof EnlaceSuscripcionNoDisponible)return reply.code(410).send({error:e.message});req.log.error('No se pudo procesar enlace de suscripción');return reply.code(503).send({error:'No se pudo procesar la solicitud. Inténtalo más tarde.'})}})
}
