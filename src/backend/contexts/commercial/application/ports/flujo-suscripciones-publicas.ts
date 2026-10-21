export interface FlujoSuscripcionesPublicas { confirmar(token:string):Promise<void>; baja(token:string):Promise<void> }
export class EnlaceSuscripcionNoDisponible extends Error {constructor(){super('El enlace no es válido, venció o ya fue utilizado.')}}
