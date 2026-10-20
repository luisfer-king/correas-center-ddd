import{existsSync,writeFileSync,mkdirSync}from'node:fs'
import{randomBytes}from'node:crypto'
import{conexiones45}from'./operativo-entorno.js'
if(existsSync('.env.contactos.local')||existsSync('backup/fase6/edge-secrets.env'))throw Error('Configuración privada existente: no sobrescribir ni rotar sin revisar')
const{remote,cfg}=conexiones45()
try{await remote.connect();const r=(await remote.query("select rolcanlogin,rolsuper,rolbypassrls from pg_roles where rolname='cc_contact_mail'")).rows[0];if(!r||r.rolcanlogin||r.rolsuper||r.rolbypassrls)throw Error('Rol inesperado')
 const password=randomBytes(40).toString('base64url'),key=randomBytes(48).toString('base64url'),url=new URL(cfg.databaseUrl)
 url.username=url.hostname.endsWith('.pooler.supabase.com')?'cc_contact_mail.waeagbxknzkygvhpijcq':'cc_contact_mail';url.password=password;url.searchParams.set('sslmode','verify-full')
 mkdirSync('backup/fase6',{recursive:true})
 // Guardar primero: una interrupción no debe perder la nueva credencial.
 writeFileSync('backup/fase6/edge-secrets.env',Object.entries({CONTACT_EDGE_DISPATCH_KEY:key,CONTACT_DATABASE_URL:url.toString(),CONTACT_DATABASE_CA:cfg.ca,CONTACT_MAIL_MODE:'prueba'}).map(([k,v])=>k+'='+JSON.stringify(v)).join('\n')+'\n',{flag:'wx',mode:0o600})
 writeFileSync('.env.contactos.local','CONTACT_MAIL_DISPATCH_ENABLED="0"\nCONTACT_EDGE_DISPATCH_KEY='+JSON.stringify(key)+'\n',{flag:'wx',mode:0o600})
 // El secreto generado solo contiene caracteres base64url; no imprimir sentencia ni error original.
 await remote.query("ALTER ROLE cc_contact_mail LOGIN PASSWORD '"+password+"'")
 console.log('Rol exclusivo Edge habilitado; configuración privada guardada, despacho DESACTIVADO. SMTP/destinatarios pendientes.')
}catch{console.error('Provisión de contacto incompleta; conservar archivos privados y revisar sin repetir a ciegas.');process.exitCode=1}finally{await remote.end()}
