import {test} from 'node:test'
import assert from 'node:assert/strict'
import Fastify from 'fastify'
import rateLimit from '@fastify/rate-limit'
import {mkdtemp,writeFile,mkdir,readFile} from 'node:fs/promises'
import {tmpdir} from 'node:os'
import {join} from 'node:path'
import {componerSeoPublico} from '../src/backend/composition/seo-publico.js'
import type {CasosPublicacion} from '../src/backend/composition/componer-publicacion.js'
import {registrarWebPublica} from '../src/backend/shared/presentation/web-publica.js'
import {metadatosDocumento,cabeceraSeo,insertarCabecera} from '../src/shared/publico/seo-documento.js'
import {cabeceraInicio,type InicioDocumento} from '../src/shared/publico/inicio-documento.js'
const base='https://correascenter.com'
function casos(){let llamadas=0;const leer=<T>(d:T)=>({ejecutar:async()=>{llamadas++;return d}}),pagina=<T>(items:T[])=>({items,limite:100,desplazamiento:0,hayMas:false})
 const producto={id:'1',nombre:'Producto real sintético',slug:'producto',imagen:null,orden:1},cat={id:'2',nombre:'Categoría sintética',slug:'producto/categoria',producto,detalleDisponible:true,descripcion:'Descripción editable',imagen:null}
 return {llamadas:()=>llamadas,c:{empresa:leer({id:'1',nombre:'Correas Center',logo:null}),configuracion:leer({seo:{descripcion:'Descripción CMS',paginas:{'/products':{titulo:'Título CMS'}}}}),secciones:leer(pagina([])),detalle_producto:leer(producto),categorias:leer(pagina([cat])),detalle_servicio:leer(null),detalle_industria:leer(null),sucursales:leer(pagina([])),productos:leer(pagina([producto])),servicios:leer(pagina([])),industrias:leer(pagina([]))} as unknown as CasosPublicacion}
}
test('head inicial seguro, etiquetas únicas y sin valores del documento anterior',()=>{
 const m=metadatosDocumento({ruta:'/products',base,empresa:'Empresa <sintética>',nombre:'Productos',descripcion:'Texto " con <script>',imagen:'http://localhost/x',publicacion:false})
 const h=insertarCabecera('<html><head><title>viejo</title><meta name="description" content="viejo"><meta property="og:title" content="viejo"></head></html>',cabeceraSeo(m,false,{'dato':'</script><script>incorrecto</script>'}))
 assert.equal((h.match(/<title>/g)||[]).length,1);assert.equal((h.match(/property="og:title"/g)||[]).length,1);assert(!h.includes('viejo'));assert(!h.includes('http://localhost'));assert(!h.includes('</script><script>incorrecto'))
 assert(h.includes('noindex,follow'));assert(h.includes('&lt;script&gt;'));assert(h.includes('\\u003c'))
})
test('composición reutiliza contratos publicados: CMS, categoría, ausencia y privado sin consulta',async()=>{
 const d=casos(),s=componerSeoPublico(d.c,1n,base,false)
 const portal=await s.pagina('/portal/acceso');assert.equal(d.llamadas(),0);assert.equal(portal.meta.robots,'noindex,nofollow');assert.equal(portal.meta.canonical,null)
 assert.equal((await s.pagina('/products')).meta.titulo,'Título CMS | Correas Center')
 assert.equal((await s.pagina('/products/producto/categoria')).meta.canonical,base+'/products/producto/categoria')
 assert.equal((await s.pagina('/services/no-publicado')).status,404)
 assert.equal((await s.pagina('/ruta-no-existe')).status,404)
 assert.deepEqual(await s.sitemap(),[])
 const urls=await componerSeoPublico(d.c,1n,base,true).sitemap();assert(urls.includes('/products/producto/categoria'));assert(!urls.some(x=>/portal|suscripcion|search/.test(x)))
})
test('sitemap no devuelve una respuesta truncada ni convierte fallo de consulta en vacío',async()=>{
 const d=casos();d.c.productos.ejecutar=async()=>{throw Error('error privado sintético')};await assert.rejects(componerSeoPublico(d.c,1n,base,true).sitemap())
 d.c.productos.ejecutar=async()=>({items:[],limite:100,desplazamiento:0,hayMas:true});await assert.rejects(componerSeoPublico(d.c,1n,base,true).sitemap(),/límite de consulta/)
})
test('HTTP real de Fastify: metatags en HTML, 404/503, robots/sitemap y archivos privados denegados',async t=>{
 const carpeta=await mkdtemp(join(tmpdir(),'cc-seo-http-')),dir=join(carpeta,'public');await mkdir(join(dir,'assets'),{recursive:true});await mkdir(join(carpeta,'server/web'),{recursive:true});await writeFile(join(carpeta,'server/web/index.html'),'<html lang="es-BO"><head><title>Inicial</title><meta name="robots" content="noindex,nofollow"></head><body><div id="root"></div></body></html>');await writeFile(join(dir,'assets','demo-12345678.js'),'/* sintético */');await writeFile(join(dir,'.env'),'secreto-no-publicar')
 const d=casos(),app=Fastify();t.after(()=>app.close());await app.register(rateLimit,{global:false});await registrarWebPublica(app,{directorio:dir,base,publicacion:true,seo:componerSeoPublico(d.c,1n,base,true)})
 const h={host:'correascenter.com'},r=await app.inject({url:'/products',headers:h});assert.equal(r.statusCode,200);assert(r.body.includes('Título CMS'));assert(r.body.includes('index,follow'));assert(!r.body.includes('noindex'));assert(r.body.includes('cc-indexacion" content="publico'))
 const preview=await app.inject('/products');assert(preview.body.includes('noindex,follow'));assert(preview.body.includes('cc-indexacion" content="prueba'))
 const privado=await app.inject({url:'/portal/acceso?code=NO_PUBLICAR',headers:h});assert.equal(privado.statusCode,200);assert(privado.body.includes('noindex,nofollow'));assert(!privado.body.includes('NO_PUBLICAR'));assert(!privado.body.includes('rel="canonical"'))
 const inicio=await app.inject({url:'/',headers:h});assert.equal(inicio.statusCode,200);assert(inicio.body.includes('cc-inicio-publico'));assert(inicio.body.includes('rel="canonical"'));assert(!privado.body.includes('cc-inicio-publico'))
 for(const ruta of ['/.env','/.htaccess','/server/config.js','/server/web/index.html','/package.json','/api/inexistente','/assets/no-existe.js'])assert.equal((await app.inject(ruta)).statusCode,404,ruta)
 assert.equal((await app.inject('/ruta-inexistente')).statusCode,404)
 assert.equal((await app.inject('/__cc_page/ruta-inexistente')).statusCode,404)
 assert.match((await app.inject('/assets/demo-12345678.js')).headers['cache-control']!,/immutable/)
 assert.equal((await app.inject('/index.html')).statusCode,308)
 const robots=await app.inject({url:'/robots.txt',headers:h});assert.equal(robots.statusCode,200);assert(robots.body.includes(base+'/sitemap.xml'));assert(!(await app.inject('/robots.txt')).body.includes('Sitemap:'))
 const sitemap=await app.inject({url:'/sitemap.xml',headers:h});assert(sitemap.body.includes(base+'/products/producto/categoria'));assert(!(await app.inject('/sitemap.xml')).body.includes('<loc>'))
 for(let i=0;i<3;i++)assert.equal((await app.inject('/__cc_page/sitemap.xml')).statusCode,200)
 assert.equal((await app.inject('/sitemap.xml')).statusCode,429)
 d.c.configuracion.ejecutar=async()=>{throw Error('secreto-no-publicar')};const fallo=await app.inject({url:'/products',headers:h});assert.equal(fallo.statusCode,503);assert.equal(fallo.headers['retry-after'],'60');assert(!fallo.body.includes('secreto-no-publicar'));assert(fallo.body.includes('noindex,nofollow'))
 assert.equal(await readFile(join(dir,'.env'),'utf8'),'secreto-no-publicar')
})

test('datos iniciales públicos: JSON seguro, preload limitado y exceso omite sin truncar',()=>{
 const d={empresa:{id:'1',nombre:'</script><script>NO_EJECUTAR</script>'},configuracion:{},secciones:[{id:'1',tipo:'hero',imagen:'https://waeagbxknzkygvhpijcq.supabase.co/storage/v1/object/public/cc-imagenes-publicas/cms/contenidos-seccion/00000000-0000-4000-8000-000000000001.png',metadata:{},descripcion:'Texto CMS'}]} as unknown as InicioDocumento
 const h=cabeceraInicio(d);assert(!h.includes('</script><script>NO_EJECUTAR'))
 assert(h.includes('as="image"'));assert(h.includes('/api/publico/imagenes/banner/960/'))
 const json=h.match(/<script[^>]+id="cc-inicio-publico">([\s\S]*)<\/script>/)![1]
 assert.equal(JSON.parse(json).empresa.nombre,d.empresa.nombre)
 assert.equal(cabeceraInicio({...d,empresa:{...d.empresa,nombre:'x'.repeat(140*1024)}}),'')
})
