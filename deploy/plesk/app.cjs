// Launcher candidate: hosting compatibility must be established on the isolated site.
import('./server/backend/main.js').catch(() => {
  console.error('No se pudo iniciar la API compilada. Revisa la configuración privada.');
  process.exitCode = 1;
});
