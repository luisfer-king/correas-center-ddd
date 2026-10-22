import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {chromium} from '../backup/fase6/herramientas/node_modules/playwright-core/index.mjs'
const base='http://localhost:4175',carpeta='backup/fase8/',corte=JSON.parse(readFileSync(carpeta+'referencias-publicas.json','utf8')).datos
const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--no-first-run','--no-default-browser-check']})
const resultados=[],errores=[],fallosExternos=[];let etapa='inicio',mutaciones=0,externasBloqueadas=0
try{
 const context=await browser.newContext({viewport:{width:1440,height:1000}})
 await context.route('**/*',r=>{if(!['GET','HEAD'].includes(r.request().method())){const url=new URL(r.request().url());if(url.origin===base){mutaciones++;return r.abort()}if(!/(^|\.)(google\.com|googleapis\.com|gstatic\.com|googleusercontent\.com)$/.test(url.hostname)){externasBloqueadas++;return r.abort()}}return r.continue()})
 const page=await context.newPage();page.setDefaultTimeout(45000)
 page.on('pageerror',e=>errores.push(e.message));page.on('requestfailed',r=>{if(!r.url().startsWith(base))fallosExternos.push(new URL(r.url()).hostname)})
 const sinOverflow=async()=>assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
 etapa='sucursales reales'
 await page.goto(base+'/branches',{waitUntil:'domcontentloaded'});await page.locator('.sucursales-publicas summary').first().waitFor()
 assert.equal(await page.locator('h1').innerText(),'Sucursales');assert.equal(await page.locator('vite-error-overlay').count(),0)
 const sucursales=corte.sucursales;assert.equal(await page.locator('.sucursales-publicas details').count(),sucursales.length)
 assert.deepEqual(await page.locator('.sucursales-publicas summary h2').allTextContents(),sucursales.map(s=>s.nombre))
 assert.equal(await page.locator('.sucursales-publicas iframe').count(),0)
 const resumen=page.locator('.sucursales-publicas summary').first(),detalle=page.locator('.sucursales-publicas details').first()
 await resumen.focus();await page.keyboard.press('Enter');await page.waitForFunction(()=>document.querySelector('.sucursales-publicas details')?.open)
 await page.locator('.sucursales-publicas iframe').first().waitFor();assert.equal(await resumen.evaluate(e=>e===document.activeElement),true)
 const foco=await resumen.evaluate(e=>({visible:e.matches(':focus-visible'),ancho:getComputedStyle(e).outlineWidth}));assert.equal(foco.visible,true);assert.notEqual(foco.ancho,'0px')
 assert.ok(await detalle.locator('a[href^="tel:"]').count());assert.ok(await detalle.locator('a[href^="mailto:"]').count())
 assert.equal(new URL(await detalle.getByRole('link',{name:'Abrir mapa'}).getAttribute('href')).protocol,'https:')
 assert.equal(new URL(await detalle.locator('iframe').getAttribute('src')).hostname,'www.google.com')
 await sinOverflow();await page.screenshot({path:carpeta+'sucursales-escritorio.png',fullPage:true})
 await resumen.focus();await page.keyboard.press('Space');await page.waitForFunction(()=>!document.querySelector('.sucursales-publicas details')?.open)
 assert.equal(await detalle.locator('iframe').count(),0)
 await page.locator('.sucursales-publicas summary').nth(1).click();await page.locator('.sucursales-publicas summary').nth(2).click();assert.equal(await page.locator('.sucursales-publicas details[open]').count(),2)
 for(const [width,height]of [[390,844],[320,568]]){await page.setViewportSize({width,height});await page.evaluate(()=>scrollTo(0,0));await sinOverflow();await page.screenshot({path:carpeta+'sucursales-'+width+'.png'})}
 await page.getByRole('link',{name:'Contáctanos',exact:true}).filter({has:page.locator('span')}).last().click();await page.locator('form.captacion-formulario').waitFor();assert.equal(new URL(page.url()).pathname,'/contact')
 resultados.push('REAL Edge/API: cuatro sucursales y orden iguales a CRM; Enter/Espacio expande/contrae, foco visible y dos detalles abiertos independientes; iframe montado solo abierto, tel/mail/maps válidos y retorno Contacto;1440/390/320 sin overflow')
 etapa='nosotros reales'
 await page.setViewportSize({width:1440,height:1000});await page.goto(base+'/about',{waitUntil:'domcontentloaded'});await page.locator('.institucional-nosotros [role=tab]').first().waitFor()
 const grupos=corte.registros.filter(r=>['estadisticas','filosofia','timeline','porque_elegirnos'].includes(r.identificador)).sort((a,b)=>a.orden-b.orden)
 assert.deepEqual(await page.locator('.institucional-nosotros [role=tab]').allTextContents(),grupos.map(g=>g.nombre))
 const logo=page.locator('.institucional-identidad img');if(corte.empresa.logo){await logo.waitFor();await page.waitForFunction(()=>{const i=document.querySelector('.institucional-identidad img');return i?.complete&&i.naturalWidth>0});assert.equal(await logo.getAttribute('alt'),corte.empresa.nombre)}
 await sinOverflow();await page.screenshot({path:carpeta+'nosotros-escritorio.png',fullPage:true})
 const tabs=page.locator('.institucional-nosotros [role=tab]');await tabs.first().focus();await page.keyboard.press('ArrowRight');assert.equal(await tabs.nth(1).getAttribute('aria-selected'),'true');await page.keyboard.press('End');assert.equal(await tabs.last().getAttribute('aria-selected'),'true');await page.keyboard.press('Home');assert.equal(await tabs.first().getAttribute('aria-selected'),'true')
 await page.keyboard.press('Tab');assert.equal(await page.locator('[role=tabpanel]:not([hidden])').evaluate(e=>e===document.activeElement),true)
 for(let i=0;i<grupos.length;i++){
  await tabs.nth(i).click();const panel=page.locator('[role=tabpanel]:not([hidden])');assert.equal(await panel.getAttribute('aria-labelledby'),'tab-'+grupos[i].identificador)
  assert.deepEqual(await panel.locator('h3').allTextContents(),[...grupos[i].contenidos].sort((a,b)=>a.orden-b.orden).filter(c=>c.titulo).map(c=>c.titulo))
  if(grupos[i].identificador==='timeline')assert.equal(await panel.locator('ol > li').count(),grupos[i].contenidos.length)
 }
 for(const [width,height]of [[390,844],[320,568]]){await page.setViewportSize({width,height});await page.evaluate(()=>scrollTo(0,0));await sinOverflow();await page.screenshot({path:carpeta+'nosotros-'+width+'.png'})}
 resultados.push('REAL Edge/API: títulos y contenido de cuatro grupos coinciden con CMS; tabs con flechas/Home/End, foco a panel, historia ol, logo real cargado y1440/390/320 sin overflow')
 etapa='estados sintéticos sin datos ni destinos'
 const rutaSuc='**/api/publico/commercial/sucursales?*',rutaCms='**/api/publico/cms/registros?*',pagina=items=>({items,limite:100,desplazamiento:0,hayMas:false})
 await page.route(rutaSuc,r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(pagina([]))}))
 await page.goto(base+'/branches');await page.locator('.sucursales-publicas').getByRole('status').filter({hasText:'No hay sucursales publicadas'}).waitFor();await page.unroute(rutaSuc)
 const incompleta={id:'sintetica',nombre:'Sucursal sintética',direccion:'',telefono:'javascript:alert(1)',email:'x@example.invalid?bcc=otro',horarios:null,mapaIncrustado:'https://evil.invalid/maps/embed',latitud:'999',longitud:'999',esPrincipal:false,orden:1}
 await page.route(rutaSuc,r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(pagina([incompleta]))}))
 await page.goto(base+'/branches');await page.locator('.sucursales-publicas summary').click();assert.equal(await page.locator('.sucursales-publicas details a,.sucursales-publicas iframe').count(),0);await page.unroute(rutaSuc)
 await page.route(rutaCms,r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify(pagina([]))}))
 await page.goto(base+'/about');await page.locator('.institucional-nosotros').getByRole('status').filter({hasText:'No hay contenido institucional'}).waitFor();await page.unroute(rutaCms)
 resultados.push('SIMULADA red/REAL UI: sucursales y CMS vacíos, contacto/mapa inválidos no crean enlaces ni iframe; sin modificaciones BD')
 etapa='error y reintento'
 await page.route(rutaSuc,r=>r.fulfill({status:503,contentType:'application/json',body:'{"error":"Fallo sintético"}'}))
 await page.goto(base+'/branches');await page.locator('.sucursales-publicas [role=alert]').waitFor();await page.unroute(rutaSuc);await page.locator('.sucursales-publicas').getByRole('button',{name:'Reintentar'}).click();await page.locator('.sucursales-publicas summary').first().waitFor()
 await page.route(rutaCms,r=>r.fulfill({status:503,contentType:'application/json',body:'{"error":"Fallo sintético"}'}))
 await page.goto(base+'/about');await page.locator('.institucional-nosotros [role=alert]').waitFor();await page.unroute(rutaCms);await page.locator('.institucional-nosotros').getByRole('button',{name:'Reintentar'}).click();await page.locator('.institucional-nosotros [role=tab]').first().waitFor()
 resultados.push('MIXTA red503 inducida y UI real: errores y reintento recuperan los datos reales en ambas vistas')
 etapa='imagen ausente'
 const rutaEmpresa='**/api/publico/commercial/empresa'
 await page.route(rutaEmpresa,r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({...corte.empresa,logo:'/e8-imagen-sintetica-ausente.png'})}))
 await page.route('**/e8-imagen-sintetica-ausente.png',r=>r.fulfill({status:404,body:''}))
 const imagenFallida=page.waitForResponse(r=>r.url().endsWith('/e8-imagen-sintetica-ausente.png')&&r.status()===404)
 await page.goto(base+'/about');await imagenFallida;await page.waitForFunction(()=>document.querySelector('.institucional-nosotros')&&!document.querySelector('.institucional-identidad'));assert.equal(await page.locator('.institucional-nosotros h1').count(),1)
 resultados.push('SIMULADA red/REAL UI: logo inexistente404 retira contenedor y conserva contenido; no se modificó imagen real ni Storage')
 assert.deepEqual(errores,[]);assert.equal(mutaciones,0)
 writeFileSync(carpeta+'pruebas-browser.json',JSON.stringify({fecha:new Date().toISOString(),navegador:'Edge aislado/headless, no Chrome; runtime Browser no disponible',resultados,erroresPagina:errores,mutaciones,externasBloqueadas,fallosExternos:[...new Set(fallosExternos)],mapa:'iframe y destino verificados; no se interactuó con Google Maps ni se garantizan sus tiles'},null,2),{mode:0o600});console.log(resultados.join('\n'))
}catch(e){console.error('Revisión E8 no confirmada en etapa: '+etapa);writeFileSync(carpeta+'error-browser.json',JSON.stringify({etapa,mensaje:e.message},null,2),{mode:0o600});process.exitCode=1}finally{await browser.close()}
