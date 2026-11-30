import type {FastifyInstance,FastifyRequest} from 'fastify'
import {readFile,stat,realpath} from 'node:fs/promises'
import {resolve,relative,extname,isAbsolute} from 'node:path'
import {cabeceraSeo,insertarCabecera,metadatosDocumento,escaparHtml,robotsPagina} from '../../../shared/publico/seo-documento.js'
import type {componerSeoPublico} from '../../composition/seo-publico.js'
import {EmpresaNoPublicada} from '../application/lectura-publica.js'
import {rechazarConfiguracion} from '../../configuracion-produccion.js'
import {esOrigenPublicoAutorizado} from '../../../shared/publico/metadatos.js'
import {cabeceraInicio} from '../../../shared/publico/inicio-documento.js'

const mime:Record<string,string>={'.js':'text/javascript','.css':'text/css','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.webp':'image/webp','.avif':'image/avif','.gif':'image/gif','.svg':'image/svg+xml','.ico':'image/x-icon','.woff':'font/woff','.woff2':'font/woff2','.ttf':'font/ttf'}
export async function registrarWebPublica(app:FastifyInstance,d:{directorio:string;base:string;publicacion:boolean;seo:ReturnType<typeof componerSeoPublico>}){
 if(!esOrigenPublicoAutorizado(d.base))rechazarConfiguracion('El documento público requiere el dominio final HTTPS autorizado')
 let root:string,html:string
 try{root=await realpath(resolve(d.directorio));html=await readFile(resolve(root,'../server/web/index.html'),'utf8')}catch{return rechazarConfiguracion('Falta la plantilla privada server/web/index.html; compila y revisa la release')}
 const limiteSitemap=app.createRateLimit({max:5,timeWindow:'1 minute',keyGenerator:req=>'sitemap:'+req.ip})
 const limiteRobots=app.createRateLimit({max:60,timeWindow:'1 minute',keyGenerator:req=>'robots:'+req.ip})
 const send=async(req:FastifyRequest,reply:import('fastify').FastifyReply)=>{
  const publicacion=d.publicacion&&req.hostname===new URL(d.base).hostname
  const raw=new URL(req.url,'http://local.invalid').pathname.replace(/^\/__cc_page(?=\/|$)/,'')||'/'
  let ruta:string;try{ruta=decodeURIComponent(raw)}catch{return reply.code(400).send('Ruta inválida')}
  if(/[\\?#]/.test(ruta)||[...ruta].some(c=>c.charCodeAt(0)<32||c.charCodeAt(0)===127)||ruta.split('/').some(p=>p==='.'||p==='..'||p.startsWith('.'))||/^\/(api|server|node_modules|backup|private)(\/|$)/i.test(ruta)||/\.(?:cjs|json|sql|log|pem|key|env|map)$/i.test(ruta))return reply.code(404).send({error:'Recurso no disponible'})
  reply.header('Cache-Control','no-store').header('X-Robots-Tag',publicacion?'index,follow':'noindex,nofollow')
  if(ruta==='/sitemap.xml'||ruta==='/robots.txt'){
   const limite=await(ruta==='/sitemap.xml'?limiteSitemap:limiteRobots)(req)
   if(!limite.isAllowed && limite.isExceeded)return reply.code(429).header('Retry-After',String(limite.ttlInSeconds)).send({error:'Demasiadas solicitudes; vuelve a intentar más tarde'})
  }
  if(ruta==='/robots.txt')return reply.type('text/plain; charset=utf-8').send('User-agent: *\nDisallow:\n# Las páginas privadas siempre se entregan con noindex; esto no es control de acceso.\n'+(publicacion?'Sitemap: '+d.base+'/sitemap.xml\n':''))
  try{
   if(ruta==='/sitemap.xml'){
    const urls=publicacion?await d.seo.sitemap():[];return reply.type('application/xml; charset=utf-8').send('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+urls.map(p=>'<url><loc>'+escaparHtml(d.base+p)+'</loc></url>').join('')+'</urlset>')
   }
   if(ruta==='/index.html')return reply.redirect('/',308)
   if(extname(ruta)&&!/^\/(products|services|applications)\//.test(ruta)){
    const tipo=mime[extname(ruta).toLowerCase()];if(!tipo)return reply.code(404).send({error:'Recurso no disponible'})
    const file=await realpath(resolve(root,'.'+ruta)).catch(()=>null);if(!file)return reply.code(404).send({error:'Recurso no disponible'})
    const rel=relative(root,file);if(rel.startsWith('..')||isAbsolute(rel)||!(await stat(file)).isFile())return reply.code(404).send({error:'Recurso no disponible'})
    reply.header('Cache-Control',/^\/assets\/.+-[a-z0-9_-]{8,}\.(js|css)$/i.test(ruta)?'public,max-age=31536000,immutable':'public,max-age=3600')
    return reply.type(tipo).send(await readFile(file))
   }
   if(ruta!=='/'&&ruta.endsWith('/'))return reply.redirect(raw.replace(/\/+$/,''),308)
   const pagina=await d.seo.pagina(ruta)
   pagina.meta.robots=robotsPagina(ruta,publicacion,pagina.status!==200)
   reply.header('X-Robots-Tag',pagina.meta.robots)
   return reply.code(pagina.status).type('text/html; charset=utf-8').send(insertarCabecera(html,cabeceraSeo(pagina.meta,publicacion,pagina.estructurados)+('inicio' in pagina&&pagina.inicio?'\n'+cabeceraInicio(pagina.inicio):'')))
  }catch(error){
   const status=error instanceof EmpresaNoPublicada?404:503
   app.log.error({evento:'error_documento_publico',status},'No se pudo preparar el documento público')
   const meta=metadatosDocumento({ruta,base:d.base,empresa:'Correas Center',nombre:status===404?'Recurso no disponible':'Contenido temporalmente no disponible',publicacion:false,ausente:true})
   reply.header('X-Robots-Tag','noindex,nofollow');if(status===503)reply.header('Retry-After','60')
   return reply.code(status).type('text/html; charset=utf-8').send(insertarCabecera(html,cabeceraSeo(meta,false,null)))
  }
 }
 app.get('/',send);app.get('/*',send)
}
