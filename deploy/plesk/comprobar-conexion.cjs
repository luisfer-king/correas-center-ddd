import('./server/backend/compatibilidad-plesk.js').then(({ comprobarConexion }) => comprobarConexion())
  .catch(() => { console.error('Conexión no aprobada; revisa rol limitado, proyecto, CA y TLS.'); process.exitCode = 1; });
