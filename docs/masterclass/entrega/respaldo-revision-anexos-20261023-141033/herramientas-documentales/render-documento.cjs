const fs=require('node:fs/promises');
const path=require('node:path');
const {pathToFileURL}=require('node:url');
const {chromium}=require('C:/Users/Usuario/.cache/codex-runtimes/codex-primary-runtime/dependencies/node/node_modules/playwright');
const out=path.resolve(__dirname,'..');
(async()=>{
 const ctx=await chromium.launchPersistentContext(path.join(__dirname,'chrome-documento-'+Date.now()),{executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true,viewport:{width:900,height:1200},deviceScaleFactor:1});
 try{
 await ctx.route('**/*',r=>/^(file:|data:)/.test(r.request().url())?r.continue():r.abort());
 const page=await ctx.newPage();
 for(const name of ['arquitectura','despliegue-propuesto']){
  await page.goto('about:blank');
  await page.setContent('<!doctype html><html><body style="margin:0;background:white"></body></html>');
  await page.addScriptTag({path:path.join(__dirname,'herramientas/node_modules/mermaid/dist/mermaid.min.js')});
  const definition=await fs.readFile(path.join(out,name+'.mmd'),'utf8');
  const config=JSON.parse(await fs.readFile(path.join(__dirname,'mermaid-config.json'),'utf8'));
  const svg=await page.evaluate(async({definition,config})=>{mermaid.initialize({...config,rankSpacing:5,nodeSpacing:16,htmlLabels:false,startOnLoad:false});const result=await mermaid.render('diagrama',definition);document.body.innerHTML=result.svg;return new XMLSerializer().serializeToString(document.querySelector('svg'))},{definition,config});
  await fs.writeFile(path.join(out,name+'.svg'),svg);
  await page.goto(pathToFileURL(path.join(out,name+'.svg')).href,{waitUntil:'load'});
  const dims=await page.locator('svg').evaluate(e=>({w:Math.ceil(e.viewBox.baseVal.width),h:Math.ceil(e.viewBox.baseVal.height)}));
  await page.setViewportSize({width:Math.max(1200,dims.w+30),height:Math.max(1000,dims.h+30)});
  await page.locator('svg').screenshot({path:path.join(out,name+'.png')});
 }
 require('node:child_process').execFileSync('C:/Users/Usuario/.cache/codex-runtimes/codex-primary-runtime/dependencies/python/python.exe',[path.join(__dirname,'preparar_entrega.py')]);
 await page.setViewportSize({width:900,height:1200});
 await page.goto(pathToFileURL(path.join(out,'Trabajo-Masterclass-Correas-Center.html')).href,{waitUntil:'load'});
 await page.evaluate(()=>Promise.all([...document.images].map(i=>i.decode())));
 await page.emulateMedia({media:'print'});
 const layout=await page.evaluate(()=>[...document.querySelectorAll('.page')].map(p=>{const box=p.getBoundingClientRect(),main=p.querySelector('main').getBoundingClientRect(),foot=p.querySelector('footer').getBoundingClientRect();return{page:p.dataset.page,contentBottom:main.bottom-box.top,footerTop:foot.top-box.top,overlap:main.bottom>foot.top-5,images:[...p.querySelectorAll('img')].map(i=>({width:i.clientWidth,height:i.clientHeight,loaded:i.complete&&i.naturalWidth>0}))}}));
 await fs.writeFile(path.join(__dirname,'revision-layout.json'),JSON.stringify(layout,null,2));
 if(layout.some(x=>x.overlap))console.log('REVISAR DESBORDAMIENTO',layout.filter(x=>x.overlap));
 await page.pdf({path:path.join(out,'Trabajo-Masterclass-Correas-Center.pdf'),format:'A4',printBackground:true,preferCSSPageSize:true,displayHeaderFooter:false});
 console.log('PDF generado; páginas HTML',layout.length,'desbordamientos',layout.filter(x=>x.overlap).length);
 }finally{await ctx.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
