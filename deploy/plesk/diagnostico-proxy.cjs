'use strict';

// Temporal: copiar a la raíz privada de aplicación, nunca a public.
// No usa secretos, no consulta BD y no registra cookies ni IP del visitante.
(async () => {
  const Fastify = require('fastify');
  const fs = require('node:fs/promises');
  const path = require('node:path');
  const net = require('node:net');
  const carpeta = path.join(__dirname, 'private');
  const archivo = path.join(carpeta, 'diagnostico-proxy.json');
  const resultado = { version: 2, iniciado: new Date().toISOString(), muestras: [] };
  const lista = valor => (Array.isArray(valor) ? valor : [valor ?? ''])
    .flatMap(v => String(v).split(',')).map(v => v.trim()).slice(0, 8);
  const protocolo = valor => valor === undefined ? 'ausente' : lista(valor)
    .map(v => ['http', 'https'].includes(v) ? v : 'otro').join(', ');
  const host = valor => valor === undefined ? 'ausente' :
    ['www.correascenter.com', 'correascenter.com'].includes(valor) ? valor : 'otro';
  async function guardar() {
    await fs.mkdir(carpeta, { recursive: true, mode: 0o700 });
    const temporal = `${archivo}.${process.pid}.tmp`;
    await fs.writeFile(temporal, JSON.stringify(resultado, null, 2), { mode: 0o600 });
    await fs.rename(temporal, archivo);
  }
  await guardar();
  const app = Fastify({ logger: false, trustProxy: false });
  let cola = Promise.resolve();
  app.get('/api/health', async (req, reply) => {
    reply.header('Cache-Control', 'no-store');
    if (resultado.muestras.length < 8) {
      const direccion = req.raw.socket.remoteAddress;
      resultado.muestras.push({
        fecha: new Date().toISOString(),
        peer: net.isIP(direccion ?? '') ? direccion : 'sin_IP',
        host: host(req.headers.host),
        forwardedProto: protocolo(req.headers['x-forwarded-proto']),
        forwardedHost: host(req.headers['x-forwarded-host']),
        forwardedFor: req.headers['x-forwarded-for'] === undefined ? [] :
          lista(req.headers['x-forwarded-for']).map(v => v === '198.51.100.23'
            ? 'IP_PRUEBA_CLIENTE' : net.isIP(v) ? 'IP_no_publicada' : 'valor_no_IP'),
      });
      cola = cola.then(guardar).catch(() => console.error('[diagnostico] Fallo de escritura privada'));
      await cola;
    }
    return { ok: true, modo: 'diagnostico-proxy' };
  });
  const port = Number(process.env.PORT ?? process.env.API_PORT ?? 3102);
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw Error('Puerto inválido');
  await app.listen({ host: '127.0.0.1', port });
  for (const signal of ['SIGINT', 'SIGTERM']) process.once(signal, () => { void app.close(); });
})().catch(() => { console.error('[diagnostico] No se pudo iniciar'); process.exitCode = 1; });
