// Solo HEAD: nunca descargar ni imprimir contenido de configuración o respaldos.
import assert from 'node:assert/strict'
import { readdirSync } from 'node:fs'
import { resolve } from 'node:path'
try {
  const nombre=readdirSync('backup/local').find(f=>f.endsWith('.dump'))
  if(!nombre)throw new Error('Falta respaldo local para verificar la denegación real')
  const dump='/backup/local/'+nombre
  const paths=['/.env','/.env.migracion.local','/backup/inventario-hardening.log',dump,dump.toUpperCase(),dump+'?raw',
    '/%62ackup/inventario-hardening.log','/@fs/'+resolve('.').replaceAll('\\','/')+dump]
  for(const path of paths){
    const r=await fetch('http://localhost:4174'+path,{method:'HEAD',signal:AbortSignal.timeout(10000)})
    assert.equal(r.status,403,'Archivo privado no denegado')
  }
  for(const path of ['/portal/acceso','/src/main.tsx','/api/health']){
    const r=await fetch('http://localhost:4174'+path,{method:'HEAD',signal:AbortSignal.timeout(10000)})
    assert.equal(r.status,200,'Ruta legítima no disponible')
  }
  console.log('REAL OK: 8 rutas privadas/variantes HEAD denegadas con403; página, módulo frontend y proxy200; sin leer archivos privados')
} catch {console.error('Falló la comprobación HTTP de archivos privados; conservar pendiente');process.exitCode=1}
