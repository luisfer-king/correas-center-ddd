import assert from'node:assert/strict'
import{writeFileSync}from'node:fs'
import{chromium}from'../backup/fase6/herramientas/node_modules/playwright-core/index.mjs'
const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--no-first-run','--no-default-browser-check']})
try{
 const context=await browser.newContext({locale:'es-ES',viewport:{width:1440,height:1000}}),page=await context.newPage(),resultados=[];let posts=0
 await page.route('**/api/publico/commercial/contactos',r=>{posts++;return r.abort()})
 for(const ruta of ['/','/contact']){
  await page.goto('http://localhost:4175'+ruta,{waitUntil:'domcontentloaded'})
  const f=page.locator('form.captacion-formulario');await f.waitFor({state:'visible',timeout:45000})
  const telefono=f.locator('[name="telefono"]'),nombre=f.locator('[name="nombre"]'),email=f.locator('[name="email"]')
  assert.equal(await telefono.getAttribute('required'),null);assert.equal(await telefono.getAttribute('minlength'),'5');assert.equal(await telefono.getAttribute('maxlength'),'40')
  assert.equal(await telefono.evaluate(e=>e.checkValidity()),true);await telefono.fill('123');assert.equal(await telefono.evaluate(e=>e.checkValidity()),false);await telefono.fill('')
  await email.fill('no-es-correo');assert.equal(await email.evaluate(e=>e.checkValidity()),false);await email.fill('')
  await f.getByRole('button',{name:'Enviar mensaje',exact:true}).click();assert.equal(await nombre.evaluate(e=>e===document.activeElement),true)
  await page.keyboard.press('Tab');assert.equal(await f.locator('[name="empresaDeclarada"]').evaluate(e=>e===document.activeElement),true)
  const foco=await f.locator('[name="empresaDeclarada"]').evaluate(e=>{const c=getComputedStyle(e);return{outline:c.outlineStyle,sombra:c.boxShadow,borde:c.borderColor,visible:e.matches(':focus-visible')}})
  assert.ok(foco.visible);assert.ok(foco.outline!=='none'||foco.sombra!=='none')
  await page.setViewportSize({width:390,height:844});const sinDesborde=await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth);assert.ok(sinDesborde)
  resultados.push({ruta,telefonoOpcional:true,telefonoCortoRechazado:true,emailInvalidoRechazado:true,envioVacioBloqueado:true,tabCorrecto:true,focoVisible:true,movil390SinDesborde:sinDesborde})
  await page.setViewportSize({width:1440,height:1000})
 }
 assert.equal(posts,0)
 writeFileSync('backup/fase6/resultado-validaciones-browser.json',JSON.stringify({fecha:new Date().toISOString(),posts,resultados},null,2),{flag:'wx',mode:0o600});console.log(JSON.stringify({posts,resultados}));await context.close()
}catch{console.error('Validación visual/DOM no plenamente verificada; no se envió correo adicional.');process.exitCode=1}finally{await browser.close()}
