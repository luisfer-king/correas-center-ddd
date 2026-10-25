import{request}from'node:http';import{randomUUID}from'node:crypto';import{monitorEventLoopDelay}from'node:perf_hooks';import{mkdir,writeFile}from'node:fs/promises';import{resolve}from'node:path';import{pathToFileURL}from'node:url';
/** Lectura sin cookies ni cuerpos guardados. El límite pertenece al cliente, no al servidor. */
export function medirLectura({puerto,limiteMs=30000,hostname=puerto===4175?'::1':'127.0.0.1',ruta='/api/publico/catalogo/categorias/4/gama'}){
 return new Promise(resolver=>{const id=randomUUID(),inicio=performance.now(),bucle=monitorEventLoopDelay({resolution:20}),datos={id,instante:new Date().toISOString(),ruta,puerto,limiteClienteMs:limiteMs,fase:'inicio',bytes:0};bucle.enable();let terminado=false;
 const terminar=extra=>{if(terminado)return;terminado=true;clearTimeout(limite);bucle.disable();resolver({...datos,...extra,totalMs:Math.round(performance.now()-inicio),bucleMaxMs:Math.round(bucle.max/1e6)})};
 const req=request({hostname,port:puerto,path:ruta,method:'GET',headers:{'X-Diagnostico-Id':id}},res=>{datos.fase='descarga';datos.cabecerasMs=Math.round(performance.now()-inicio);datos.estado=res.statusCode;datos.correlacionServidor=res.headers['x-diagnostico-id']===id;datos.serverTiming=res.headers['server-timing'];res.on('data',b=>datos.bytes+=b.length);res.on('end',()=>terminar({completo:true}));res.on('error',()=>terminar({completo:false,error:'respuesta_interrumpida'}))});
 const limite=setTimeout(()=>{terminar({completo:false,error:'limite_cliente'});req.destroy()},limiteMs);
 req.on('socket',s=>{datos.fase='conexion';datos.socketMs=Math.round(performance.now()-inicio);s.once('connect',()=>{datos.fase='cabeceras';datos.conexionMs=Math.round(performance.now()-inicio)})});req.on('finish',()=>datos.enviadoMs=Math.round(performance.now()-inicio));req.on('error',e=>terminar({completo:false,error:e.code||'error_transporte'}));req.end();
 })
}
async function ejecutar(){const muestras=[];for(const puerto of[3003,4175])muestras.push(await medirLectura({puerto}));await mkdir('backup/fase85/acanaladas',{recursive:true});const archivo='backup/fase85/acanaladas/captura-'+Date.now()+'.json';await writeFile(archivo,JSON.stringify({muestras},null,2));console.log(JSON.stringify({archivo,muestras}));}
if(process.argv[1]&&import.meta.url===pathToFileURL(resolve(process.argv[1])).href)await ejecutar();
