// Launcher candidate: hosting compatibility must be established on the isolated site.
process.env.WEB_PUBLIC_DIR ??= require('node:path').join(__dirname,'public');
import('./server/backend/main.js').catch(() => {
  console.error('No se pudo iniciar la API compilada. Revisa la configuración privada.');
  process.exitCode = 1;
});
