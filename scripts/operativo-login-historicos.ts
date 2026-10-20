import{readFileSync}from'node:fs'
import{parseEnv}from'node:util'
import{createClient}from'@supabase/supabase-js'
import{conexiones45,guardarPrivado45}from'./operativo-entorno.js'
const{cfg}=conexiones45(),record=JSON.parse(parseEnv(readFileSync('.env.rotacion.local','utf8')).ROTACION_JSON!)
let ok=0
try{for(const cuenta of record.cuentas){const sdk=createClient(cfg.url,cfg.key,{auth:{persistSession:false,autoRefreshToken:false,detectSessionInUrl:false}});const result=await sdk.auth.signInWithPassword({email:cuenta.email,password:cuenta.password});try{if(result.error||result.data.user?.id!==cuenta.id||!result.data.session)throw Error('Acceso histórico no confirmado');ok++}finally{if(result.data.session)await sdk.auth.signOut({scope:'local'})}}
 guardarPrivado45('login-historicos.json',{cuentas:ok,proveedorReal:true,cierre:'solo sesiones creadas por esta prueba'});console.log('REAL: '+ok+' cuentas históricas acceden con sus credenciales privadas ya rotadas; sesiones propias cerradas, sin cambiar contraseñas.')
}catch{console.error('Acceso histórico pendiente; no se modificaron credenciales.');process.exitCode=1}
