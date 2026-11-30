// Separate diagnostic entry point; never enables the operational API.
import('./server/backend/compatibilidad-plesk.js').then(({ iniciarCompatibilidad }) => iniciarCompatibilidad())
  .catch(() => { console.error('Falló la prueba de compatibilidad; revisa configuración y dependencias.'); process.exitCode = 1; });
