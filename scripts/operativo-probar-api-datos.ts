import assert from'node:assert/strict'
import{createClient}from'@supabase/supabase-js'
import{conexiones45,guardarPrivado45}from'./operativo-entorno.js'
const{cfg}=conexiones45(),sdk=createClient(cfg.url,cfg.key,{auth:{persistSession:false,autoRefreshToken:false}})
const results=[]
for(const[schema,table]of [['cc_iam','cuentas'],['cc_catalogo','productos'],['cc_cms','tipo_seccion'],['cc_crm','empresas']]){const r=await sdk.schema(schema).from(table).select('id').limit(0);assert.ok(r.error&&['42501','PGRST106'].includes(r.error.code),'Esquema privado no debe exponerse por Data API');results.push({schema,rechazado:true,codigo:r.error.code})}
guardarPrivado45('data-api.json',results);console.log('REAL: Data API rechaza los cuatro esquemas operativos incluso con credencial server; sin recuperar datos.')
