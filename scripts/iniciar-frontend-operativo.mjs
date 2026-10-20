import{createServer}from'vite'
import{esperarApi}from'./iniciar-frontend.mjs'
await esperarApi(new URL('/api/health','http://127.0.0.1:3003'))
const server=await createServer({server:{port:4175,strictPort:true,proxy:{'/api':{target:'http://127.0.0.1:3003',changeOrigin:true}}}})
await server.listen();server.printUrls()
