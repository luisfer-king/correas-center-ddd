import { mkdir, copyFile, writeFile } from 'node:fs/promises'
import { entornoH1 } from './entorno.js'
const { api, publishableKey } = entornoH1()
const carpeta = 'backup/fase85/h1-20261106/web'
await mkdir(carpeta + '/public', { recursive: true })
for (const f of ['index.html', 'cliente.js']) await copyFile('pilots/h1/' + f, carpeta + '/' + f)
await writeFile(carpeta + '/public/config.json', JSON.stringify({ api, publishableKey, node: 'http://127.0.0.1:3016' }))
console.log('Frontend estático H1 preparado fuera del sitio habitual; solo clave publicable')
