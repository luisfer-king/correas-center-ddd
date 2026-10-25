import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  // Solo la entrada real de la aplicación: no rastrear HTML de respaldos/documentos.
  optimizeDeps: { entries: ['index.html'] },
  server: {
    port: 4173,
    strictPort: true,
    watch: {
      // No son fuentes de la aplicación; pueden contener perfiles de navegador bloqueados.
      ignored: ['**/docs/**', '**/backup/**', '**/release/**'],
    },
    fs: {
      // Mantener las denegaciones nativas y cerrar artefactos privados del proyecto.
      deny: ['.env', '.env.*', '*.{crt,pem,key,p12,pfx,cer,der}', '.npmrc', '.yarnrc.yml', '**/.git/**',
        '**/backup/**', '**/*.dump', '**/*.sql', '**/*.log', '**/*.{key,p12,pfx}'],
    },
    proxy: {
      '/api': {
        target: 'http://127.0.0.1:3001',
        changeOrigin: true,
      },
    },
  },
})
