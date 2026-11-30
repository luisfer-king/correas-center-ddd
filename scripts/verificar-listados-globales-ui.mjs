// Edge aislado. HTTP/Auth/escrituras simulados; SQL real se prueba por separado.
import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
const { chromium } = await import(process.env.BROWSER_TEST_MODULE ? pathToFileURL(process.env.BROWSER_TEST_MODULE).href : 'playwright-core')
const origen=process.env.UI_TEST_ORIGIN ?? 'http://127.0.0.1:4187'
const carpeta='backup/fase85/cierre-esencial/ui';await mkdir(carpeta,{recursive:true})
const uid='00000000-0000-4000-8000-000000000001',fecha='2026-01-01T00:00:00.000Z'
const permisos=names=>({verEliminados:true,recursos:Object.fromEntries(names.map(k=>[k,{leer:true,gestionar:true}]))})
const inicio={perfil:{id:uid,nombreCompleto:'SINTETICO QA',avatarUrl:null,actualizadoEn:fecha},fallos:[],
 iam:Object.fromEntries(['verEliminados','leerRoles','leerUsuarios','leerAuditoria','leerPermisos'].map(k=>[k,true])),
 catalogo:permisos(['productos','categorias','marcas','tipos-atributo','atributos-tecnicos','servicios','industrias','asignaciones-marca','asignaciones-atributo','asignaciones-industria']),
 crm:permisos(['empresas','sucursales','contactos','suscriptores','leads']),
 cms:permisos(['tipos_seccion','contenidos_seccion','menus','items_menu','elementos_footer','configuracion_sitio','pasos_wizard','registros_cms','contenidos_registro','metadata_seccion'])}
const fila=(id,nombre='SINTETICO '+id)=>({id:String(id),nombre,slug:'sintetico-'+id,imagen:null,logo:null,empresaId:'1',orden:id,estado:'activo',creadoEn:fecha,actualizadoEn:fecha,eliminadoEn:null,identificador:'registro-'+id,descripcion:null})
const navegador=await chromium.launch({channel:'msedge',headless:true}),resultados=[],errores=[]
try{
 const ctx=await navegador.newContext();const page=await ctx.newPage();page.on('pageerror',e=>errores.push(e.message))
 const solicitudes=[]
 await ctx.route('**/api/**',async route=>{
  const req=route.request(),u=new URL(req.url()),path=u.pathname;const send=(json,status=200)=>route.fulfill({status,contentType:'application/json',body:JSON.stringify(json)})
  if(!path.startsWith('/api/'))return route.continue()
  if(path==='/api/iam/sesion')return send({usuarioId:uid})
  if(path==='/api/portal/inicio')return send(inicio)
  if(path.includes('/capacidades'))return send(path.includes('/cms/')?inicio.cms:path.includes('/crm/')?inicio.crm:path.includes('/catalogo/')?inicio.catalogo:inicio.iam)
  if(req.method()!=='GET')return send({error:'Conflicto sintético: conserva el borrador'},409)
  if(path.endsWith('/consulta')){
   solicitudes.push({path,q:u.searchParams.get('q')??u.searchParams.get('busqueda'),pagina:u.searchParams.get('pagina'),estado:u.searchParams.get('estado'),orden:u.searchParams.get('orden')})
   const q=u.searchParams.get('q')??u.searchParams.get('busqueda')??''
   if(q==='ANTERIOR')await new Promise(r=>setTimeout(r,450))
   const rows=q?[fila(205,q==='ANTERIOR'?'RESULTADO VIEJO':'ENCONTRABLE FUERA')]:Array.from({length:100},(_,i)=>fila(i+1))
   const response=path.includes('/cms/')?{filas:rows,total:q?1:205,limite:25,desplazamiento:0}:{filas:rows,total:q?1:205,pagina:Number(u.searchParams.get('pagina')??1),tamanoPagina:100}
   try{return await send(response)}catch{return}
  }
  if(/\/api\/portal\/(catalogo|crm)\/[^/]+\/\d+$/.test(path))return send(fila(1))
  if(path==='/api/portal/catalogo/empresas'||path==='/api/portal/crm/empresas'||path==='/api/portal/catalogo/productos')return send([fila(1)])
  if(path.startsWith('/api/publico/')){
   if(path.endsWith('/empresa'))return send({id:'1',nombre:'SINTETICO QA',logo:null})
   if(path.endsWith('/configuracion'))return send({whatsapp:{numero:'59170000000',mensaje:'Consulta sintética',activo:true},analytics:{id:'',activo:false},chat:{propertyId:'',widgetId:'',activo:false}})
   return send({items:[],limite:100,desplazamiento:0,hayMas:false})
  }
  return send([])
 })
 const rutas=['/portal/catalogo/productos','/portal/crm/empresas','/portal/cms/registros-cms']
 if(!process.env.UI_TEST_PUBLIC_ONLY){
 for(const tema of ['claro','oscuro'])for(const width of [320,390,1440,1920])for(const ruta of rutas){
  await page.setViewportSize({width,height:900});await page.goto(origen+'/portal/acceso');await page.evaluate(t=>localStorage.setItem('cc_portal_tema',t),tema)
  await page.goto(origen+ruta);const buscar=page.getByRole('searchbox',{name:'Buscar en todo el listado',exact:true});await buscar.waitFor({timeout:30000});await buscar.fill('ENCONTRABLE');await page.getByText('ENCONTRABLE FUERA',{exact:true}).first().waitFor()
  assert.equal(await buscar.inputValue(),'ENCONTRABLE')
  assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),true,`${tema}/${width}/${ruta}: desborde`)
  await buscar.focus();assert.equal(await buscar.evaluate(e=>document.activeElement===e),true)
  await buscar.fill('ANTERIOR');await new Promise(r=>setTimeout(r,280));await buscar.fill('ACTUAL');await page.getByText('ENCONTRABLE FUERA',{exact:true}).first().waitFor();await new Promise(r=>setTimeout(r,500));assert.equal(await page.getByText('RESULTADO VIEJO',{exact:true}).count(),0)
  if(width===390)await page.screenshot({path:`${carpeta}/${tema}-${ruta.split('/').slice(-2).join('-')}.png`,fullPage:true})
  resultados.push({tema,width,ruta,busqueda:true,respuestaTardiaDescartada:true,contencion:true,teclado:true})
 }
 await page.setViewportSize({width:390,height:900});await page.goto(origen+'/portal/catalogo/productos');await page.getByRole('searchbox',{name:'Buscar en todo el listado',exact:true}).waitFor();await page.getByRole('button',{name:'inactivar',exact:true}).first().click();await page.getByRole('button',{name:'Confirmar',exact:true}).click();await page.getByRole('dialog').getByRole('alert').waitFor();assert.equal(await page.getByRole('alert').count(),1);await page.getByRole('button',{name:'Cancelar',exact:true}).click();assert.equal(await page.getByRole('alert').count(),0)
 await page.getByRole('button',{name:'Editar',exact:true}).first().click();const nombre=page.getByRole('dialog').getByLabel('Nombre',{exact:true});await nombre.fill('BORRADOR CONSERVADO');await page.getByRole('dialog').getByRole('button',{name:'Guardar',exact:true}).click();await page.getByRole('dialog').getByRole('alert').waitFor();assert.equal(await nombre.inputValue(),'BORRADOR CONSERVADO');await page.keyboard.press('Escape')
 resultados.push({ruta:rutas[0],errorOperacionAislado:true,borradorConservadoCon409Simulado:true})
 }
 for(const width of [320,390,1440,1920]){
  await page.setViewportSize({width,height:900});await page.goto(origen+'/contact');const wa=page.locator('a.publico-whatsapp');await wa.waitFor();assert.equal(await page.getByRole('link',{name:'Mapa del Sitio',exact:true}).count(),0);assert.equal(await page.getByRole('link',{name:'Sucursales',exact:true}).last().getAttribute('href'),'/branches')
  if(width<=800)assert.equal(await wa.evaluate(e=>getComputedStyle(e).position),'static')
  resultados.push({ruta:'/contact',width,etiquetaDestino:true,whatsappSinSuperposicionMovil:width<=800})
 }
 assert.equal(errores.length,0,JSON.stringify(errores));if(!process.env.UI_TEST_PUBLIC_ONLY)assert.ok(solicitudes.some(r=>r.path.includes('/crm/')&&r.q==='ENCONTRABLE'))
 await writeFile(carpeta+(process.env.UI_TEST_PUBLIC_ONLY?'/resultado-publico.json':'/resultado.json'),JSON.stringify({navegador:'Edge aislado',api:'simulada',sql:'verificar-listados-globales.test.mjs, separado',resultados,errores},null,2));console.log(JSON.stringify({comprobaciones:resultados.length,pageErrors:errores.length,evidencia:carpeta}))
 await ctx.close()
}catch(e){await writeFile(carpeta+'/fallo.json',JSON.stringify({mensaje:e.message,resultados,errores},null,2));throw e}finally{await navegador.close()}
