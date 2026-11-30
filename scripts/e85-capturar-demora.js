// Ejecutar como Snippet de DevTools ANTES del recorrido lento. Solo memoria de esta pestaña.
(()=>{
 if(!['localhost','127.0.0.1'].includes(location.hostname))throw Error('Solo desarrollo local')
 if(window.ccDemora)throw Error('Ya hay una captura; usa ccDemora.detener() y recarga para otra')
 const inicio=performance.now(),eventos=[],pendientes=new Map(),original=window.fetch
 const ruta=value=>{try{const u=new URL(value,location.origin);if(u.origin!==location.origin)return 'externa';const p=u.pathname;if(p.startsWith('/api/publico/'))return ['/api/publico/commercial/empresa','/api/publico/commercial/sucursales','/api/publico/cms/registros','/api/publico/cms/configuracion','/api/publico/cms/navigation','/api/publico/cms/footer'].includes(p)?p:'/api/publico/otra';if(p.startsWith('/api/portal/'))return '/api/portal/privada';if(p.startsWith('/api/iam/'))return '/api/iam/privada';if(p.startsWith('/src/')||p.startsWith('/node_modules/')||p.startsWith('/@'))return 'modulo-dev';return 'recurso-local'}catch{return 'desconocida'}}
 const anotar=e=>{if(eventos.length<500)eventos.push(e)}
 let id=0
 const capturar=async function(input,opciones){const n=++id,t=performance.now(),r=ruta(typeof input==='string'||input instanceof URL?String(input):input.url);pendientes.set(n,{ruta:r,inicioMs:Math.round(t-inicio)});try{const response=await original.call(this,input,opciones);const correlacion=response.headers.get('X-Diagnostico-Id');anotar({tipo:'fetch',ruta:r,inicioMs:Math.round(t-inicio),ms:Math.round(performance.now()-t),estado:response.status,diagnosticoId:/^[0-9a-f-]{36}$/.test(correlacion??'')?correlacion:undefined});return response}catch(error){anotar({tipo:'fetch',ruta:r,inicioMs:Math.round(t-inicio),ms:Math.round(performance.now()-t),fallo:error?.name==='AbortError'?'abortado':'red'});throw error}finally{pendientes.delete(n)}}
 window.fetch=capturar
 const observer=new PerformanceObserver(lista=>{for(const e of lista.getEntries())anotar(e.entryType==='longtask'?{tipo:'tarea-larga',ms:Math.round(e.duration)}:{tipo:'recurso',ruta:ruta(e.name),ms:Math.round(e.duration),ttfbMs:Math.round(e.responseStart-e.startTime),bytes:e.transferSize,servidorMs:e.serverTiming?.find(t=>t.name==='app')?.duration})})
 observer.observe({entryTypes:['resource','longtask']})
 window.ccDemora={resultado:()=>JSON.stringify({entorno:'desarrollo; sin cuerpos/URLs privadas',transcurridoMs:Math.round(performance.now()-inicio),eventos,pendientes:[...pendientes.values()]},null,2),detener:()=>{observer.disconnect();if(window.fetch===capturar)window.fetch=original}}
 console.info('Captura activa. Reproduce sin recargar la pestaña. ccDemora.resultado() devuelve datos saneados; ccDemora.detener() detiene la captura.')
})()
