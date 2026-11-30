import assert from 'node:assert/strict'
import {test} from 'node:test'
import {runInNewContext} from 'node:vm'
import {readFileSync} from 'node:fs'
test('captura de demora no guarda cuerpos, query, email, tokens ni cabeceras privadas',async()=>{
 const respuesta={status:200,headers:new Headers({'set-cookie':'secreto','X-Diagnostico-Id':'00000000-0000-4000-8000-000000000001'})}
 const original:(...args:unknown[])=>Promise<typeof respuesta>=async()=>respuesta
 const window={fetch:original} as {fetch:typeof original;ccDemora?:{resultado:()=>string;detener:()=>void}}
 runInNewContext(readFileSync('scripts/e85-capturar-demora.js','utf8'),{window,location:{hostname:'localhost',origin:'http://localhost:4175'},performance,URL,console:{info:()=>{}},PerformanceObserver:class{observe(){}disconnect(){}}})
 const r=await window.fetch('http://localhost:4175/api/publico/privado@example.invalid?token=valor-secreto',{body:'contraseña-privada',headers:{Authorization:'Bearer privado'}} as never)
 assert.equal(r,respuesta)
 const salida=window.ccDemora!.resultado();for(const v of ['privado@example.invalid','valor-secreto','contraseña-privada','Bearer privado','set-cookie'])assert.ok(!salida.includes(v))
 assert.match(salida,/publico\/otra/);window.ccDemora!.detener();assert.equal(window.fetch,original)
})
