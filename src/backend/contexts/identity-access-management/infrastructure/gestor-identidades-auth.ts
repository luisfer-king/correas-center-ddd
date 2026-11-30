import { iniciarMedicionIdentidad, medirProveedorIdentidad, type MetricaIdentidad, type OrigenSincronizacion } from './diagnostico-identidades.js'
import {revisionClaveAuth} from './claves-iam.js'
import {esRevisionClaveAuth} from '../domain/revision-clave-auth.js'
import { randomBytes } from 'node:crypto'
import { Email } from '../../../shared/domain/value-objects.js'
import type { Prisma, PrismaClient } from '../../../generated/prisma/client.js'
import type { ProveedorIdentidades } from '../application/ports/proveedor-identidades.js'

export class GestorIdentidadesAuth {
    constructor(private readonly db: PrismaClient, readonly proveedor: ProveedorIdentidades, private readonly observar?: (dato: MetricaIdentidad) => void) {}
    async pendiente(tx: Prisma.TransactionClient, id: string, clave = false) {
        if(process.env.IAM_DATABASE_TARGET==='operativo') {
            await tx.$executeRaw`INSERT INTO cc_iam.identidades(usuario_id,origen,pendiente,sincronizar_clave) VALUES(${id}::uuid,'desarrollo',true,true)
              ON CONFLICT(usuario_id) DO UPDATE SET pendiente=true,version=cc_iam.identidades.version+1,
              sincronizar_clave=cc_iam.identidades.sincronizar_clave OR ${clave},actualizado_en=now()`
            return
        }
        await tx.identidadAuth.upsert({ where: { usuarioId: id },
            create: { usuarioId: id, authUserId: id, pendiente: true, sincronizarClave: true },
            update: { pendiente: true, version: { increment: 1 }, ...(clave ? { sincronizarClave: true } : {}) } })
    }
    async preparada(id: string) {
        const v = await this.db.identidadAuth.findUnique({ where: { usuarioId: id } })
        return Boolean(v && !v.pendiente && v.authUserId === id && v.proyecto === 'waeagbxknzkygvhpijcq')
    }
    private async vinculada(id: string) {
        const v = await this.db.identidadAuth.findUnique({ where: { usuarioId: id } })
        return Boolean(v && v.authUserId === id && v.proyecto === 'waeagbxknzkygvhpijcq')
    }
    async sincronizar(id: string, password?: string, origen: OrigenSincronizacion = 'manual', revision?: string) {
        const medicion = iniciarMedicionIdentidad(origen, this.observar)
        try {
            await this.db.$transaction(async tx => {
                medicion?.marcar('tx')
                try {
                    medicion?.marcar('solicitud_bloqueo')
                    // Serializa sincronizadores; una edición concurrente invalida la versión al finalizar.
                    await tx.$queryRaw`SELECT 1 AS locked FROM pg_advisory_xact_lock(hashtextextended(${id},0))`
                    medicion?.marcar('bloqueo')
                    const identidad = await tx.identidadAuth.findUniqueOrThrow({ where: { usuarioId: id } })
                    if (!identidad.pendiente) return
                    const cuenta = await tx.usuario.findUniqueOrThrow({ where: { id }, include: { relPerfil: true } })
                    const p = cuenta.relPerfil
                    if (!p || !p.email || p.email !== cuenta.email) throw new Error('Correspondencia de identidad en conflicto')
                    const email = p.email
                    if (password !== undefined && (!revision || cuenta.encryptedPassword !== revision || !esRevisionClaveAuth(revision))) throw new Error('Sincronización concurrente')
                    if (identidad.sincronizarClave && esRevisionClaveAuth(cuenta.encryptedPassword) && password === undefined) throw new Error('Reingresa la contraseña para completar sincronización')
                    await medirProveedorIdentidad(medicion, () => this.proveedor.sincronizar({ id, email, verificado: Boolean(p.emailVerifiedAt),
                        activo: p.estado === 'activo' && !p.eliminadoEn,
                        ...(identidad.sincronizarClave && password ? { password } : {}),
                        ...(identidad.sincronizarClave && cuenta.encryptedPassword && !esRevisionClaveAuth(cuenta.encryptedPassword) ? { hash: cuenta.encryptedPassword } : {}) }))
                    const ready = await tx.identidadAuth.updateMany({ where: { usuarioId: id, version: identidad.version },
                        data: { pendiente: false, sincronizarClave: false } })
                    if (ready.count !== 1) throw new Error('Sincronización concurrente')
                } finally { medicion?.marcar('callback_fin') }
            }, { timeout: 120000 })
            medicion?.terminar('correcto')
        } catch (error) {
            medicion?.terminar('error')
            const known = new Set(['Correspondencia de identidad en conflicto','Proveedor de identidad no disponible',
                'No se pudo sincronizar la identidad','No se pudo crear la identidad','Sincronización concurrente',
                'Reingresa la contraseña para completar sincronización'])
            const e = error as Error & { code?: string }
            const category = typeof e.cause === 'string' && /^[a-z_0-9]+$/.test(e.cause) ? ` (${e.cause})` : ''
            const diagnostic = known.has(e.message) ? e.message+category : /^P\d{4}$/.test(e.code ?? '') ? e.code : 'Fallo de conexión o sincronización'
            // No adjuntar errores del driver/proveedor que podrían contener secretos.
            // eslint-disable-next-line preserve-caught-error
            throw new Error('Identidad pendiente de sincronización', { cause: diagnostic })
        }
    }
    async prepararExistentes() {
        const usuarios = await this.db.usuario.findMany({ select: { id: true } })
        for (const u of usuarios) {
            if(process.env.IAM_DATABASE_TARGET==='operativo') await this.db.$executeRaw`INSERT INTO cc_iam.identidades(usuario_id,origen) VALUES(${u.id}::uuid,'desarrollo') ON CONFLICT DO NOTHING`
            else await this.db.identidadAuth.upsert({ where: { usuarioId: u.id },
                create: { usuarioId: u.id, authUserId: u.id }, update: {} })
            await this.sincronizar(u.id, undefined, 'mantenimiento')
        }
        return usuarios.length
    }
    async solicitarRecuperacion(emailInput: string) {
        const falso = this.proveedor.protegerRecuperacion(randomBytes(48).toString('base64url'))
        let email: string
        try { email = Email.create(emailInput).value } catch { return falso }
        const cuenta = await this.db.usuario.findUnique({ where: { email }, include: { relPerfil: true } })
        if (!cuenta || cuenta.relPerfil?.estado !== 'activo' || cuenta.relPerfil.eliminadoEn ||
            !cuenta.relPerfil.emailVerifiedAt || !await this.vinculada(cuenta.id)) return falso
        // Respuesta uniforme; un fallo de correo no revela existencia de la cuenta.
        try { return this.proveedor.protegerRecuperacion(await this.proveedor.solicitarRecuperacion(email)) } catch { return falso }
    }
    async completarRecuperacion(code: string, verifier: string, nueva: string) {
        if (nueva.length < 12 || nueva.length > 256) throw new Error('Contraseña nueva inválida')
        const clave = revisionClaveAuth(nueva)
        const id = await this.proveedor.comprobarRecuperacion(code, verifier)
        // Permitir recuperación también tras un fallo de sincronización de clave.
        if (!await this.vinculada(id)) throw new Error('Recuperación inválida')
        await this.db.$transaction(async tx => {
            const perfil = await tx.perfil.findUnique({ where: { id } })
            if (!perfil || perfil.estado !== 'activo' || perfil.eliminadoEn || !perfil.emailVerifiedAt) throw new Error('Recuperación inválida')
            await tx.usuario.update({ where: { id }, data: { encryptedPassword: clave } })
            await this.pendiente(tx, id, true)
            await tx.sesion.updateMany({ where: { usuarioId: id, estado: 'activo' }, data: { estado: 'inactivo', revocadaEn: new Date() } })
            // Auditoría con el mismo contexto HTTP y sin datos de credenciales.
            const { insertarAuditoria } = await import('./insertar-auditoria.js')
            const { EventoAuditoria } = await import('../domain/evento-auditoria.js')
            await insertarAuditoria(tx, EventoAuditoria.registrar({ usuarioId: id, accion: 'Edición', tablaAfectada: 'users',
                registroId: id, datosAnteriores: null, datosNuevos: null, ipAddress: null, userAgent: null,
                metadata: { operacion: 'iam.recuperacion.completar' }, creadoEn: new Date() }))
        })
        await this.sincronizar(id, nueva, 'recuperacion', clave)
    }
}
