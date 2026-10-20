export function configurarConexion(url:string,ca:string|undefined){
 const u=new URL(url),ref='waeagbxknzkygvhpijcq'
 const host=u.hostname===`db.${ref}.supabase.co`||u.hostname.endsWith('.pooler.supabase.com')
 if(!['postgres:','postgresql:'].includes(u.protocol)||!host||u.port!=='5432'||u.pathname!=='/postgres'||!['cc_contact_mail','cc_contact_mail.'+ref].includes(decodeURIComponent(u.username))||u.searchParams.get('sslmode')!=='verify-full')throw Error('Configuración SQL de correo inválida')
 if(!ca)throw Error('Falta CA')
 for(const k of [...u.searchParams.keys()])if(k.startsWith('ssl'))u.searchParams.delete(k)
 return {connectionString:u.toString(),ssl:{ca,rejectUnauthorized:true},connectionTimeoutMillis:10000}
}
