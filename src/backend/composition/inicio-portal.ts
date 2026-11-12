import type { FastifyInstance } from 'fastify'
import type { CasosIam } from '../contexts/identity-access-management/infrastructure/componer-iam.js'
import type { CasosCrm } from '../contexts/commercial/infrastructure/componer-crm.js'
import type { CasosCatalogo } from '../contexts/catalog-management/infrastructure/componer-catalogo.js'
import type { CasosCms } from '../contexts/content-management-system/infrastructure/componer-cms.js'
import { conContextoAuditoriaHttp } from '../contexts/identity-access-management/infrastructure/contexto-auditoria-http.js'
import { exigirSesion, type SeguridadIam } from '../contexts/identity-access-management/presentation/seguridad-http.js'

type Fuentes = { iam: CasosIam; crm?: CasosCrm; catalogo?: CasosCatalogo; cms?: CasosCms }
// Composición de lecturas existentes: cada contexto conserva sus reglas y su auditoría.
export function registrarInicioPortal(app: FastifyInstance, fuentes: Fuentes, config: SeguridadIam) {
    app.get('/api/portal/inicio', { schema: {
        tags: ['Portal'], security: [{ cookieAuth: [] }], summary: 'Perfil mínimo y capacidades para entrar al portal',
        querystring: { type: 'object', additionalProperties: false, properties: {} },
    } }, async (request, reply) => {
        reply.header('Cache-Control', 'no-store')
        const actor = await exigirSesion(fuentes.iam, config)(request, reply)
        if (!actor) return reply
        const userAgent = Array.from(request.headers['user-agent'] ?? '')
            .filter(c => c.charCodeAt(0) >= 32 && c.charCodeAt(0) !== 127).join('').slice(0, 2048) || null
        const contexto = { ipAddress: request.ip || null, userAgent }
        return conContextoAuditoriaHttp(contexto, async () => {
            const fallos: string[] = []
            async function leer<T>(seccion: string, tarea: () => Promise<T>): Promise<T | null> {
                try { return await tarea() }
                catch {
                    fallos.push(seccion)
                    request.log.warn({ evento: 'inicio_portal_parcial', seccion }, 'Sección del inicio no disponible')
                    return null
                }
            }
            const [perfil, iam, crm, catalogo, cms] = await Promise.all([
                leer('perfil', async () => {
                    const p = await fuentes.iam.miPerfil.obtener(actor)
                    await fuentes.iam.registrarLectura.ejecutar(actor, 'mi-perfil', actor)
                    return { id: p.id, nombreCompleto: p.nombreCompleto, avatarUrl: p.avatarUrl, actualizadoEn: p.actualizadoEn.toISOString() }
                }),
                leer('iam', async () => {
                    const c = await fuentes.iam.capacidadesRoles.ejecutar(actor)
                    await fuentes.iam.registrarLectura.ejecutar(actor, 'portal')
                    return c
                }),
                leer('crm', async () => {
                    if (!fuentes.crm) throw Error('Contexto no disponible')
                    const c = await fuentes.crm.capacidades.ejecutar(actor)
                    await fuentes.crm.registrarLectura.ejecutar(actor, 'portal')
                    return c
                }),
                leer('catalogo', async () => {
                    if (!fuentes.catalogo) throw Error('Contexto no disponible')
                    const c = await fuentes.catalogo.capacidades.ejecutar(actor)
                    await fuentes.catalogo.registrarLectura.ejecutar(actor, 'portal')
                    return c
                }),
                leer('cms', async () => {
                    if (!fuentes.cms) throw Error('Contexto no disponible')
                    const c = await fuentes.cms.capacidades.ejecutar(actor, true)
                    if(Object.values(c.recursos).some(r=>r.leer||r.gestionar))await fuentes.cms.registrarLectura.ejecutar({ actorId: actor, ...contexto }, 'portal')
                    return c
                }),
            ])
            return { perfil, iam, crm, catalogo, cms, fallos: fallos.sort() }
        })
    })
}
