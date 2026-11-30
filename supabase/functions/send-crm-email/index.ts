import pg from 'npm:pg@8.23.0'
import {crearHandlerCrm} from './handler.ts'
import {configurarConexion} from '../send-contact-email/conexion.ts'
const conectar=async()=>{
 const client=new pg.Client(configurarConexion(Deno.env.get('CONTACT_DATABASE_URL')??'',Deno.env.get('CONTACT_DATABASE_CA')))
 await client.connect();return client
}
Deno.serve(crearHandlerCrm(Deno.env,conectar,(hostname,port)=>Deno.connectTls({hostname,port})))
