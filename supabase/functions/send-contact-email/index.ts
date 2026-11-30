import pg from 'npm:pg@8.23.0'
import {crearHandler} from './handler.ts'
import {configurarConexion} from './conexion.ts'
const conectar=async()=>{
 const client=new pg.Client(configurarConexion(Deno.env.get('CONTACT_DATABASE_URL')??'',Deno.env.get('CONTACT_DATABASE_CA')))
 await client.connect();return client
}
Deno.serve(crearHandler(Deno.env,conectar,(hostname,port)=>Deno.connectTls({hostname,port})))
