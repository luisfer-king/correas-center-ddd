import type { PrismaClient } from '../../../generated/prisma/client.js'
import { Sesion } from '../domain/sesion.js'
import { EventoAuditoria } from '../domain/evento-auditoria.js'
import { PrismaPerfiles } from './prisma-perfiles.js'
import { PrismaSesiones } from './prisma-sesiones.js'
import { Sha256HuellaToken } from './sha256-huella-token.js'
import type { GestorIdentidadesAuth } from './gestor-identidades-auth.js'

export class SesionesSupabase {
    private readonly perfiles: PrismaPerfiles
    private readonly sesiones: PrismaSesiones
    private readonly huellas = new Sha256HuellaToken()
    constructor(db: PrismaClient, private readonly auth: GestorIdentidadesAuth) {
        this.perfiles = new PrismaPerfiles(db); this.sesiones = new PrismaSesiones(db)
    }
    async iniciar(email: string, password: string) {
        const login = await this.auth.proveedor.iniciar(email.trim().toLowerCase(), password)
        try {
            const perfil = await this.perfiles.buscarPorId(login.claims.usuarioId)
            if (!perfil || perfil.estado !== 'activo' || perfil.eliminadoEn || !perfil.emailVerifiedAt ||
                perfil.email?.value !== login.email || !await this.auth.preparada(perfil.id)) throw new Error('Credenciales inválidas')
            const now = new Date()
            const sesion = new Sesion({ id: login.claims.sesionId, usuarioId: perfil.id,
                huellaToken: this.huellas.calcular(login.token), expiraEn: new Date(Math.min(now.getTime()+15*60000, login.claims.expiraEn.getTime())),
                revocadaEn: null, estado: 'activo', fechas: { creadoEn: now, actualizadoEn: now, eliminadoEn: null } })
            await this.sesiones.crear(sesion, EventoAuditoria.registrar({ usuarioId: perfil.id, accion: 'Creación', tablaAfectada: 'sesiones',
                registroId: sesion.id, datosAnteriores: null, datosNuevos: { id: sesion.id }, ipAddress: null, userAgent: null,
                metadata: { operacion: 'iam.sesiones.iniciar', proveedor: 'supabase' }, creadoEn: now }))
            return login.token
        } catch (error) { await this.auth.proveedor.cerrar(login.token).catch(() => {}); throw error }
    }
    async comprobar(token: string) {
        const invalid = () => new Error('Sesión inválida')
        const claims = await this.auth.proveedor.comprobar(token)
        if (claims.emitidoEn.getTime()>Date.now()+30000) throw invalid()
        const [sesion, perfil, preparada] = await Promise.all([
            this.sesiones.buscarPorId(claims.sesionId),
            this.perfiles.buscarPorId(claims.usuarioId),
            this.auth.preparada(claims.usuarioId),
        ])
        if (!sesion || sesion.usuarioId !== claims.usuarioId || !sesion.estaVigente(new Date()) ||
            sesion.expiraEn>claims.expiraEn || !this.huellas.coincide(token,sesion.huellaTokenParaPersistencia) ||
            !perfil || perfil.estado !== 'activo' || perfil.eliminadoEn || !perfil.emailVerifiedAt ||
            !preparada) throw invalid()
        return { usuarioId: perfil.id, sesion }
    }
    async cerrar(token: string) {
        const { usuarioId, sesion } = await this.comprobar(token)
        const now = new Date(); sesion.revocar(now)
        // Revocar primero IAM: un fallo remoto nunca deja vigente la cookie del portal.
        await this.sesiones.revocar(sesion, EventoAuditoria.registrar({ usuarioId, accion: 'Edición', tablaAfectada: 'sesiones',
            registroId: sesion.id, datosAnteriores: { estado: 'activo' }, datosNuevos: { estado: 'inactivo' },
            ipAddress: null, userAgent: null, metadata: { operacion: 'iam.sesiones.cerrar', proveedor: 'supabase' }, creadoEn: now }))
        await this.auth.proveedor.cerrar(token)
    }
}
