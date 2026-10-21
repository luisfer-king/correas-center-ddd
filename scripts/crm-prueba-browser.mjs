import assert from 'node:assert/strict'
import {readFileSync,writeFileSync} from 'node:fs'
import {parseEnv} from 'node:util'
import {randomUUID} from 'node:crypto'
import {chromium} from '../backup/fase6/herramientas/node_modules/playwright-core/index.mjs'
import {conexiones45} from './operativo-entorno.ts'
import {crearClienteIam} from '../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.ts'
import {PrismaRecepcionSuscripcionesPublicas} from '../src/backend/contexts/commercial/infrastructure/prisma-recepcion-suscripciones-publicas.ts'
import {Email} from '../src/backend/shared/domain/value-objects.ts'
import {abrirTokens} from '../supabase/functions/send-crm-email/crypto.ts'
const env=parseEnv(readFileSync('.env.operativo.local','utf8')),mail=parseEnv(readFileSync('.env.contactos.local','utf8'))
assert.equal(mail.CRM_MAIL_DISPATCH_ENABLED,'0');assert.equal(mail.CONTACT_MAIL_DISPATCH_ENABLED,'0')
Object.assign(process.env,env,{NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo',CRM_TOKEN_KEY:mail.CRM_TOKEN_KEY})
const {remote:admin}=conexiones45(),db=crearClienteIam(env.DATABASE_URL),receptor=new PrismaRecepcionSuscripcionesPublicas(db)
const browser=await chromium.launch({executablePath:'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true,args:['--no-first-run','--no-default-browser-check']})
let empresa,publicoId,etapa='fixture';const resultados=[],errores=[]
try{
 await admin.connect();empresa=await db.empresa.create({data:{nombre:'[PRUEBA E7] Navegador '+randomUUID()}})
 const email='e7-browser-'+randomUUID()+'@example.invalid'
 await receptor.recibir(empresa.id,Email.create(email))
 const leerTokens=async()=>{const r=(await admin.query("SELECT c.secreto FROM cc_crm.crm_correos c JOIN cc_crm.suscriptores s ON s.id=c.suscriptor_id WHERE s.email=$1 ORDER BY c.creado_en DESC LIMIT 1",[email])).rows[0];return abrirTokens(mail.CRM_TOKEN_KEY,r.secreto)}
 const t=await leerTokens(),context=await browser.newContext({viewport:{width:1440,height:1000}}),page=await context.newPage()
 let posts=0
 page.on('pageerror',e=>errores.push(e.message));page.on('request',r=>{if(r.method()==='POST'&&r.url().includes('/api/publico/commercial/suscripcion/'))posts++})
 const abrir=async(accion,token)=>{await page.goto('http://localhost:4175/suscripcion#accion='+accion+'&token='+token,{waitUntil:'networkidle'});await page.locator('.accion-suscripcion').waitFor();assert.equal(new URL(page.url()).hash,'');assert.equal(await page.locator('vite-error-overlay').count(),0)}
 etapa='visual y teclado'
 await abrir('confirmar',t.confirmar);assert.equal(posts,0)
 for(const [ancho,alto]of [[1440,1000],[390,844],[320,568]]){
  await page.setViewportSize({width:ancho,height:alto})
  for(const tema of ['claro','oscuro']){
   const actual=await page.locator('[data-portal-theme]').getAttribute('data-portal-theme');if(actual!==tema)await page.getByRole('button',{name:tema==='claro'?'Tema claro':'Tema oscuro',exact:true}).click()
   assert.equal(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),true)
   await page.screenshot({path:'backup/fase7/suscripcion-'+ancho+'-'+tema+'.png',fullPage:true})
  }
 }
 await page.setViewportSize({width:390,height:844});await page.locator('body').click({position:{x:4,y:4}})
 await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement?.matches('button')),true)
 const foco=await page.evaluate(()=>({visible:document.activeElement.matches(':focus-visible'),ancho:getComputedStyle(document.activeElement).outlineWidth}));assert.equal(foco.visible,true);assert.notEqual(foco.ancho,'0px')
 await page.keyboard.press('Tab');assert.equal(await page.evaluate(()=>document.activeElement?.textContent),'Confirmar suscripción')
 resultados.push('REAL Edge aislado: /suscripcion con URL limpia, ningún POST al abrir; ambos temas a1440/390/320 sin desbordamiento, Tab y foco visible')
 etapa='confirmar, reutilización y baja'
 await page.getByRole('button',{name:'Confirmar suscripción',exact:true}).evaluate(b=>{b.click();b.click()})
 await page.getByRole('status').filter({hasText:'Suscripción confirmada'}).waitFor();assert.equal(posts,1)
 assert.equal((await db.suscriptor.findUniqueOrThrow({where:{email}})).estado,'activo')
 await abrir('confirmar',t.confirmar);await page.getByRole('button',{name:'Confirmar suscripción',exact:true}).click();await page.getByRole('alert').filter({hasText:'ya fue utilizado'}).waitFor()
 await abrir('baja',t.baja);await page.getByRole('button',{name:'Dar de baja',exact:true}).click();await page.getByRole('status').filter({hasText:'Tu baja quedó registrada'}).waitFor()
 assert.equal((await db.suscriptor.findUniqueOrThrow({where:{email}})).estado,'desuscrito')
 resultados.push('REAL navegador/API/SQL: doble clic un solo POST, confirmación activa, enlace usado muestra410 comprensible y baja desuscribe')
 etapa='reintento UI y expiración inducida'
 await receptor.recibir(empresa.id,Email.create(email));const nuevo=await leerTokens()
 await abrir('confirmar',nuevo.confirmar)
 await page.route('**/api/publico/commercial/suscripcion/confirmar',r=>r.fulfill({status:503,contentType:'application/json',body:'{"error":"fallo sintético"}'}))
 await page.getByRole('button',{name:'Confirmar suscripción',exact:true}).click();await page.getByRole('alert').filter({hasText:'Intenta nuevamente'}).waitFor();assert.equal((await db.suscriptor.findUniqueOrThrow({where:{email}})).estado,'desuscrito')
 await page.unroute('**/api/publico/commercial/suscripcion/confirmar');await page.getByRole('button',{name:'Confirmar suscripción',exact:true}).click();await page.getByRole('status').filter({hasText:'Suscripción confirmada'}).waitFor()
 await receptor.baja(nuevo.baja);await receptor.recibir(empresa.id,Email.create(email));const vencido=await leerTokens()
 await admin.query("UPDATE cc_crm.suscripcion_intentos SET vence_en=now()-interval '1 second' WHERE suscriptor_id=(SELECT id FROM cc_crm.suscriptores WHERE email=$1) AND confirmado_en IS NULL",[email])
 await abrir('confirmar',vencido.confirmar);await page.getByRole('button',{name:'Confirmar suscripción',exact:true}).click();await page.getByRole('alert').filter({hasText:'venció'}).waitFor()
 await page.goto('http://localhost:4175/suscripcion');await page.getByRole('alert').filter({hasText:'Solicita un enlace nuevo'}).waitFor()
 resultados.push('MIXTA: 503 interceptado solo para comprobar mensaje/reintento UI, después confirmación real; fecha fixture alterada provoca rechazo real por vencimiento; sin token muestra orientación')
 etapa='solicitud desde formulario'
 const emailPublico='e7-formulario-'+randomUUID()+'@example.invalid'
 await page.goto('http://localhost:4175/',{waitUntil:'domcontentloaded'});const form=page.locator('form.suscripcion-publica');await form.waitFor({state:'visible',timeout:45000});await form.scrollIntoViewIfNeeded()
 await form.getByRole('button',{name:'Suscribirme'}).click();assert.equal(await form.locator('input[type=email]').evaluate(e=>e.validity.valueMissing),true)
 await form.locator('input[type=email]').fill(emailPublico);await form.locator('input[type=checkbox]').check()
 const [r]=await Promise.all([page.waitForResponse(r=>r.request().method()==='POST'&&r.url().endsWith('/suscripciones')),form.getByRole('button',{name:'Suscribirme'}).click()]);assert.equal(r.status(),202)
 await form.getByRole('status').filter({hasText:'confirmar tu suscripción'}).waitFor()
 const publico=await db.suscriptor.findUniqueOrThrow({where:{email:emailPublico}});publicoId=publico.id;assert.equal(publico.estado,'inactivo');assert.equal(publico.emailVerificadoEn,null)
 assert.equal((await admin.query('SELECT count(*)::int n FROM cc_crm.crm_correos WHERE suscriptor_id=$1 AND estado=$2',[String(publico.id),'pendiente'])).rows[0].n,1)
 resultados.push('REAL Inicio/formulario/API/SQL: obligatorio validado, solicitud202 y mensaje neutral, un suscriptor inactivo+intento+cola; ningún SMTP habilitado')
 assert.deepEqual(errores,[])
 writeFileSync('backup/fase7/pruebas-browser.json',JSON.stringify({fecha:new Date().toISOString(),navegador:'Microsoft Edge/headless/perfil temporal; no Chrome',motivo:'Runtime Browser no disponible; se conserva restricción del usuario de no controlar Chrome',resultados,errores},null,2),{mode:0o600});console.log(resultados.join('\n'))
}catch(e){console.error('Revisión navegador no confirmada en etapa: '+etapa);writeFileSync('backup/fase7/error-browser.json',JSON.stringify({etapa,mensaje:e.message.replace(/[-_A-Za-z0-9]{43}/g,'[token omitido]')},null,2),{mode:0o600});process.exitCode=1}
finally{
 for(const s of [...(empresa?await db.suscriptor.findMany({where:{empresaId:empresa.id},select:{id:true}}):[]),...(publicoId?[{id:publicoId}]:[])]){await admin.query('DELETE FROM cc_crm.crm_correos WHERE suscriptor_id=$1',[String(s.id)]);await admin.query('DELETE FROM cc_crm.suscripcion_intentos WHERE suscriptor_id=$1',[String(s.id)]);await admin.query('DELETE FROM cc_crm.suscriptores WHERE id=$1',[String(s.id)])}
 if(empresa)await db.empresa.delete({where:{id:empresa.id}})
 await browser.close();await admin.end();await db.$disconnect();console.log('Retiradas solo fixtures navegador; auditoría conservada. No se consumieron enlaces del correo del propietario.')
}
