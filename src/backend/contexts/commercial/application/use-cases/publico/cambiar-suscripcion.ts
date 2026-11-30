import{EnlaceSuscripcionNoDisponible,type FlujoSuscripcionesPublicas}from'../../ports/flujo-suscripciones-publicas.js'
export class CambiarSuscripcionPublica{
 constructor(private readonly flujo:FlujoSuscripcionesPublicas){}
 async ejecutar(accion:'confirmar'|'baja',token:string){
  if(typeof token!=='string'||!/^[-_A-Za-z0-9]{43}$/.test(token))throw new EnlaceSuscripcionNoDisponible()
  await this.flujo[accion](token);return{resultado:accion==='confirmar'?'confirmada':'baja'}
 }
}
