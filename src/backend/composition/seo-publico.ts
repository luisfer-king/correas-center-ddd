import type {CasosPublicacion} from './componer-publicacion.js'
import type {ConsultaPaginaPublica,PaginaPublica} from '../../shared/publico/comun.js'
import {paginasSeoPublicas,metadatosDocumento} from '../../shared/publico/seo-documento.js'
import {rutaCategoriaPublica,rutaProductoPublica} from '../../shared/publico/rutas.js'
import {datosEstructuradosPublicos} from '../../shared/publico/datos-estructurados.js'
import {EmpresaNoPublicada} from '../shared/application/lectura-publica.js'
import type {InicioDocumento} from '../../shared/publico/inicio-documento.js'

async function todas<T>(leer:(p:ConsultaPaginaPublica)=>Promise<PaginaPublica<T>>){
 const out:T[]=[]
 for(let d=0;d<=10000;d+=100){const p=await leer({limite:100,desplazamiento:d});out.push(...p.items);if(!p.hayMas)return out}
 throw Error('El sitemap supera su límite de consulta; no se devuelve truncado')
}
export function componerSeoPublico(c:CasosPublicacion,empresaId:bigint,base:string,publicacion:boolean){
 return {
  async pagina(ruta:string){
   if(/^\/(portal|suscripcion)(\/|$)/i.test(ruta))return {status:200,meta:metadatosDocumento({ruta,base,empresa:'Correas Center',nombre:'Portal',publicacion:false}),estructurados:null}
   const [empresa,config,secciones]=await Promise.all([c.empresa.ejecutar(empresaId,undefined),c.configuracion.ejecutar(empresaId,undefined),ruta==='/'?todas(p=>c.secciones.ejecutar(empresaId,p)):Promise.resolve([])])
   if(!empresa)throw new EmpresaNoPublicada()
   let nombre=paginasSeoPublicas.find(p=>p.ruta===ruta)?.nombre,descripcion:string|null=null,imagen:string|null=null,canonical=ruta,ausente=false
   const inicio:InicioDocumento|undefined=ruta==='/'?{empresa,configuracion:config,secciones}:undefined
   if(inicio){const primera=secciones.find(s=>s.tipo.toLowerCase()==='hero');descripcion=primera?.descripcion||primera?.subtitulo||null}
   const partes=ruta.split('/').slice(1),familia=partes[0],slug=partes[1]
   if(!nombre){
    if(familia==='products'&&partes.length===2){const p=await c.detalle_producto.ejecutar(empresaId,slug);if(p){nombre=p.nombre;imagen=p.imagen;canonical=rutaProductoPublica(p.slug)}}
    else if(familia==='products'&&partes.length===3){const p=await c.categorias.ejecutar(empresaId,{productoSlug:slug,slug:partes[2],limite:1,desplazamiento:0});const cat=p.items[0];if(cat){nombre=cat.nombre;descripcion=cat.descripcionCorta||cat.descripcion;imagen=cat.imagen;canonical=rutaCategoriaPublica(cat.producto.slug,cat.slug)}}
    else if(familia==='services'&&partes.length===2){const p=await c.detalle_servicio.ejecutar(empresaId,slug);if(p){nombre=p.nombre;descripcion=p.descripcion;imagen=p.imagen}}
    else if(familia==='applications'&&partes.length===2){const p=await c.detalle_industria.ejecutar(empresaId,slug);if(p){nombre=p.nombre;imagen=p.imagen}}
    if(!nombre){nombre='Página no encontrada';ausente=true}
   }
   const meta=metadatosDocumento({ruta:canonical,base,empresa:empresa.nombre,seo:config.seo,nombre,descripcion:descripcion?.replace(/<[^>]*>/g,' '),imagen,logo:empresa.logo,publicacion,ausente})
   const padre=paginasSeoPublicas.find(p=>p.ruta==='/'+familia)
   const migas=ruta==='/'||ausente?[]:[{nombre:'Inicio',ruta:'/'},...(slug&&padre?[{nombre:padre.nombre,ruta:padre.ruta}]:[]),{nombre,ruta:canonical}]
   const ubicaciones=ruta==='/branches'?await todas(p=>c.sucursales.ejecutar(empresaId,p)):[]
   return {status:ausente?404:200,meta,estructurados:ausente?null:datosEstructuradosPublicos({ruta:canonical,base,empresa:empresa.nombre,logo:empresa.logo,migas,ubicaciones}),canonical,inicio}
  },
  async sitemap(){
   if(!publicacion)return []
   const [productos,categorias,servicios,industrias]=await Promise.all([todas(p=>c.productos.ejecutar(empresaId,p)),todas(p=>c.categorias.ejecutar(empresaId,p)),todas(p=>c.servicios.ejecutar(empresaId,p)),todas(p=>c.industrias.ejecutar(empresaId,p))])
   return [...new Set([...paginasSeoPublicas.filter(p=>p.ruta!=='/search').map(p=>p.ruta),...productos.map(p=>rutaProductoPublica(p.slug)),...categorias.filter(c=>c.detalleDisponible).map(c=>rutaCategoriaPublica(c.producto.slug,c.slug)),...servicios.map(s=>'/services/'+encodeURIComponent(s.slug)),...industrias.map(i=>'/applications/'+encodeURIComponent(i.slug))])].sort()
  }
 }
}
