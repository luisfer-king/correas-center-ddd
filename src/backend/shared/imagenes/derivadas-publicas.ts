import sharp from 'sharp'
import type { FastifyInstance } from 'fastify'

const origen = 'https://waeagbxknzkygvhpijcq.supabase.co/storage/v1/object/public/cc-imagenes-publicas/'
const recursos = { banner: 'cms/contenidos-seccion', logo: 'crm/logos' } as const
const nombreValido = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|webp)$/
const maxBytes = 8 * 1024 * 1024
export class DerivadaNoDisponible extends Error { constructor(readonly status: number) { super('Imagen temporalmente no disponible') } }

/** Solo originales públicos inmutables del proyecto. Sin claves, SQL, disco ni escrituras Storage. */
export function crearDerivadasPublicas(solicitar: typeof fetch = fetch) {
  const cache = new Map<string, Buffer>(), pendientes = new Map<string, Promise<Buffer>>()
  let bytes = 0, activo = false
  const espera: Array<() => void> = []
  async function turno() {
    if (!activo) { activo = true; return }
    if (espera.length >= 3) throw new DerivadaNoDisponible(503)
    await new Promise<void>((resolve,reject) => {
      const continuar=()=>{clearTimeout(timer);resolve()}
      const timer=setTimeout(()=>{const i=espera.indexOf(continuar);if(i>=0)espera.splice(i,1);reject(new DerivadaNoDisponible(503))},2000)
      espera.push(continuar)
    })
  }
  function liberar() { const siguiente = espera.shift(); if (siguiente) siguiente(); else activo = false }
  return async (tipo: string, ancho: number, nombre: string) => {
    if (!(tipo === 'banner' || tipo === 'logo') || !nombreValido.test(nombre) ||
      !(tipo === 'banner' ? [960, 1600] : [192, 320]).includes(ancho)) throw new DerivadaNoDisponible(404)
    const clave = `${tipo}/${ancho}/${nombre}`
    const existente = cache.get(clave)
    if (existente) { cache.delete(clave); cache.set(clave, existente); return existente }
    const enCurso = pendientes.get(clave); if (enCurso) return enCurso
    const tarea = (async () => {
      await turno()
      try {
        const r = await solicitar(origen + recursos[tipo] + '/' + nombre, { redirect: 'error', signal: AbortSignal.timeout(10000) })
        if (!r.ok || !r.body) { await r.body?.cancel(); throw new DerivadaNoDisponible(r.status === 404 ? 404 : 503) }
        if (Number(r.headers.get('content-length')) > maxBytes) { await r.body.cancel(); throw new DerivadaNoDisponible(413) }
        const lector = r.body.getReader(), partes: Uint8Array[] = []; let total = 0
        try { for (;;) { const { done, value } = await lector.read(); if (done) break; total += value.length; if (total > maxBytes) { await lector.cancel(); throw new DerivadaNoDisponible(413) } partes.push(value) } }
        finally { lector.releaseLock() }
        const imagen = sharp(Buffer.concat(partes), { limitInputPixels: 24000000, failOn: 'error' })
        const meta = await imagen.metadata()
        if (!['png', 'jpeg', 'webp'].includes(meta.format ?? '') || (meta.pages ?? 1) !== 1) throw new DerivadaNoDisponible(415)
        const salida = await imagen.rotate().resize({ width: ancho, height: tipo === 'logo' ? 320 : 1920, fit: 'inside', withoutEnlargement: true })
          .webp({ quality: 80, effort: 4 }).timeout({ seconds: 5 }).toBuffer()
        if (salida.length > 2 * 1024 * 1024) throw new DerivadaNoDisponible(413)
        while (cache.size >= 32 || bytes + salida.length > 20 * 1024 * 1024) {
          const primera = cache.keys().next().value; if (primera === undefined) break
          bytes -= cache.get(primera)!.length; cache.delete(primera)
        }
        cache.set(clave, salida); bytes += salida.length
        return salida
      } catch (e) { if (e instanceof DerivadaNoDisponible) throw e; throw new DerivadaNoDisponible(503) }
      finally { liberar() }
    })()
    pendientes.set(clave, tarea)
    try { return await tarea } finally { pendientes.delete(clave) }
  }
}

export function registrarDerivadasPublicas(app: FastifyInstance, leer = crearDerivadasPublicas()) {
  app.get<{ Params: { tipo: string; ancho: string; nombre: string } }>('/api/publico/imagenes/:tipo/:ancho/:nombre',
    { config: { rateLimit: { max: 60, timeWindow: '1 minute' } } }, async (req, reply) => {
      try {
        const b = await leer(req.params.tipo, Number(req.params.ancho), req.params.nombre)
        return reply.type('image/webp').header('Cache-Control', 'public, max-age=31536000, immutable').send(b)
      } catch (e) {
        const status = e instanceof DerivadaNoDisponible ? e.status : 503
        if(status>=500)req.log.warn({evento:'derivada_publica_no_disponible',estado:status},'Se conserva el original como alternativa')
        return reply.code(status).header('Cache-Control', 'no-store').send({ error: 'Imagen no disponible' })
      }
    })
}
