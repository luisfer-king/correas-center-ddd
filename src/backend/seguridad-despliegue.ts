import { isIP } from 'node:net'
import type { FastifyInstance } from 'fastify'

/** Host es autoridad local explícita; X-Forwarded-Host no es saneado por este hosting. */
export function protegerHostProduccion(app: FastifyInstance, origen: string) {
  const esperado = new URL(origen).host.toLowerCase()
  app.addHook('onRequest', async (req, reply) => {
    delete req.headers['x-forwarded-host']
    delete req.headers.forwarded
    const host = req.headers.host?.toLowerCase()
    if (host !== esperado && host !== `${esperado}:443`) {
      return reply.code(421).send({ error: 'Dominio de solicitud no autorizado' })
    }
  })
}

/** Solo direcciones o redes explícitas; nunca confiar en cualquier emisor o número de saltos. */
export function proxiesConfiables(valor?: string): false | string[] {
  if (!valor?.trim()) return false
  const redes = valor.split(',').map(v => v.trim())
  for (const red of redes) {
    const partes = red.split('/')
    const version = isIP(partes[0])
    if (!version || partes.length > 2 || partes[1] !== undefined &&
      (!/^\d+$/.test(partes[1]) || Number(partes[1]) < 1 || Number(partes[1]) > (version === 4 ? 32 : 128))) {
      throw new Error('TRUSTED_PROXY_CIDRS requiere IP o CIDR explícitos sin redes universales')
    }
    // /96 en una IPv4 mapeada equivale a /0 IPv4 después de normalizarla.
    if (version === 6 && partes[1] !== undefined && Number(partes[1]) <= 96 &&
      new URL(`http://[${partes[0]}]`).hostname.toLowerCase().startsWith('[::ffff:')) {
      throw new Error('TRUSTED_PROXY_CIDRS no admite redes IPv4 mapeadas universales')
    }
  }
  return redes
}

export function solicitudParaLog(req: { method: string; url: string; ip?: string }) {
  // No registrar querystrings, cabeceras ni cuerpos: pueden contener códigos o credenciales.
  return { method: req.method, url: req.url.split('?')[0], remoteAddress: req.ip }
}
