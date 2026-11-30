import { createServer } from 'vite'
import { esperarApi } from './iniciar-frontend.mjs'

// Entorno de ensayo explícito: no cambia el proxy ni los comandos habituales.
await esperarApi(new URL('/api/health','http://127.0.0.1:3002'))
const server = await createServer({server:{port:4174,strictPort:true,proxy:{'/api':{target:'http://127.0.0.1:3002',changeOrigin:true}}}})
await server.listen()
server.printUrls()
