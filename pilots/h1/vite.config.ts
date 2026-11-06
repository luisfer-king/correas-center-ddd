import { defineConfig } from 'vite'
import { resolve } from 'node:path'
export default defineConfig({
    root: resolve('backup/fase85/h1-20261106/web'),
    publicDir: 'public',
    build: { outDir: resolve('backup/fase85/h1-20261106/web-dist'), emptyOutDir: true },
    server: { host: '127.0.0.1', port: 4186, strictPort: true },
    preview: { host: '127.0.0.1', port: 4186, strictPort: true },
})
