import { AsyncLocalStorage } from 'node:async_hooks'
import type { FastifyInstance } from 'fastify'

type Lecturas = Map<object, Map<string, Promise<unknown>>>
type Contexto = { lecturas: Lecturas; activo: boolean }
const contexto = new AsyncLocalStorage<Contexto | undefined>()

// Solo comparte lecturas dentro de UN GET. Nunca entre solicitudes, usuarios o escrituras.
export function registrarLecturasPorSolicitud(app: FastifyInstance) {
    const solicitudes = new WeakMap<object, Contexto>()
    app.addHook('onRequest', (request, _reply, done) => {
        const datos = request.method === 'GET' ? { lecturas: new Map(), activo: true } : undefined
        if (datos) solicitudes.set(request, datos)
        contexto.run(datos, done)
    })
    const cerrar = (request: object) => {
        const datos = solicitudes.get(request)
        if (datos) { datos.activo = false; datos.lecturas.clear(); solicitudes.delete(request) }
    }
    app.addHook('onResponse', (request, _reply, done) => { cerrar(request); done() })
    app.addHook('onTimeout', (request, _reply, done) => { cerrar(request); done() })
    app.addHook('onRequestAbort', (request, done) => { cerrar(request); done() })
}

export function lecturaPorSolicitud<T>(origen: object, clave: string, leer: () => Promise<T>): Promise<T> {
    const datos = contexto.getStore()
    if (!datos?.activo) return leer()
    const actual = datos.lecturas
    let lecturas = actual.get(origen)
    if (!lecturas) { lecturas = new Map(); actual.set(origen, lecturas) }
    const previa = lecturas.get(clave)
    if (previa) return previa as Promise<T>
    const promesa = Promise.resolve().then(leer)
    lecturas.set(clave, promesa)
    void promesa.catch(() => { if (lecturas.get(clave) === promesa) lecturas.delete(clave) })
    return promesa
}
