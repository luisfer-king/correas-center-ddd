import{readFileSync,writeFileSync,existsSync}from'node:fs'
import{chromium}from'../backup/fase6/herramientas/node_modules/playwright-core/index.mjs'
const carpeta='backup/fase6/',marker=carpeta+'intento-formulario.json'
if(existsSync(marker))throw Error('Ya existe un intento: revisar persistencia antes de volver a enviar')
const datos=JSON.parse(readFileSync(carpeta+'prueba-autorizada.json','utf8'))
if(datos.nombre!=='Prueba E6'||datos.consentimiento!==true)throw Error('Plan privado no coincide con prueba autorizada')
const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--no-first-run','--no-default-browser-check']})
try{
 const context=await browser.newContext({viewport:{width:1440,height:1000}}),page=await context.newPage()
 let solicitudes=0
 page.on('request',req=>{if(req.method()==='POST'&&new URL(req.url()).pathname==='/api/publico/commercial/contactos'){solicitudes++;const d=req.postDataJSON();writeFileSync(carpeta+'solicitud-formulario.json',JSON.stringify({solicitudId:d.solicitudId,fecha:new Date().toISOString()}),{flag:'wx',mode:0o600})}})
 await page.goto('http://localhost:4175/',{waitUntil:'domcontentloaded'})
 const form=page.locator('form.captacion-formulario');await form.waitFor({state:'visible',timeout:45000})
 if(await form.count()!==1)throw Error('Formulario de Inicio no es único')
 for(const k of ['nombre','empresaDeclarada','telefono','email','mensaje'])await form.locator('[name="'+k+'"]').fill(datos[k])
 await form.locator('input[type="checkbox"]').check()
 writeFileSync(marker,JSON.stringify({fecha:new Date().toISOString(),estado:'un único clic autorizado'}),{flag:'wx',mode:0o600})
 const [respuesta]=await Promise.all([page.waitForResponse(r=>r.request().method()==='POST'&&new URL(r.url()).pathname==='/api/publico/commercial/contactos'),form.getByRole('button',{name:'Enviar mensaje',exact:true}).click()])
 if(respuesta.status()!==202)throw Error('Consulta no confirmada por API')
 await form.getByRole('status').waitFor({state:'visible'})
 const mensaje=await form.getByRole('status').innerText();if(!mensaje.includes('Tu consulta quedó registrada'))throw Error('No se mostró confirmación de persistencia')
 if(solicitudes!==1)throw Error('Número inesperado de solicitudes')
 await form.scrollIntoViewIfNeeded();await page.screenshot({path:carpeta+'inicio-contacto-confirmado.png'})
 await page.setViewportSize({width:390,height:844});await form.scrollIntoViewIfNeeded();await page.screenshot({path:carpeta+'inicio-contacto-movil.png'})
 const resultado={fecha:new Date().toISOString(),navegador:'Microsoft Edge aislado/headless; no Chrome ni perfil del usuario',ruta:'http://localhost:4175/',solicitudes,status:respuesta.status(),confirmacionVisible:true,correo:'todavía no procesado'}
 writeFileSync(carpeta+'resultado-formulario.json',JSON.stringify(resultado,null,2),{flag:'wx',mode:0o600});console.log(JSON.stringify(resultado))
 await context.close()
}catch{console.error('Recorrido no completado: revisar los archivos privados del intento y SQL antes de repetir. No se imprimieron datos del visitante.');process.exitCode=1}finally{await browser.close()}
