import { medirHttpIdentidad } from './diagnostico-identidades.js'
import { createClient, type SupabaseClient } from '@supabase/supabase-js'
import { createHash, createHmac, timingSafeEqual, createCipheriv, createDecipheriv, randomBytes } from 'node:crypto'
import { decodeJwt } from 'jose'
import { Pool } from 'pg'
import type { ProveedorIdentidades } from '../application/ports/proveedor-identidades.js'
import type { DatosToken } from '../application/ports/servicio-tokens.js'
import { configurarAuth, proyectoAuth } from './configuracion-auth.js'
import { normalizarHashArgon2 } from './normalizar-hash-argon2.js'

export class SupabaseIdentidades implements ProveedorIdentidades {
    private readonly admin: SupabaseClient
    private readonly pool: Pool
    constructor(private readonly config: NonNullable<ReturnType<typeof configurarAuth>>, private readonly origen: string) {
        this.admin = this.cliente()
        this.pool = new Pool({ connectionString: config.databaseUrl, ssl: { ca: config.ca, rejectUnauthorized: true },
            max: 3, connectionTimeoutMillis: 15000, idleTimeoutMillis: 10000 })
        this.pool.on('error', () => { /* No imprimir errores con datos de conexión. */ })
    }
    async dispose() { await this.pool.end() }
    async verificarRolProduccion() {
        const { rows } = await this.pool.query<{ seguro: boolean }>(`SELECT
            current_user='cc_auth_backend'
            AND NOT (rolsuper OR rolbypassrls OR rolcreatedb OR rolcreaterole OR rolreplication)
            AND NOT EXISTS (SELECT 1 FROM pg_roles r WHERE (r.rolsuper OR r.rolbypassrls OR r.rolcreatedb OR r.rolcreaterole OR r.rolreplication)
                AND pg_has_role(current_user,r.oid,'MEMBER'))
            -- Por OID: resolver auth.tabla por nombre exigiría USAGE que este rol no debe tener.
            AND (SELECT count(*)=2 AND NOT bool_or(has_table_privilege(current_user,c.oid,'SELECT'))
                FROM pg_class c JOIN pg_namespace n ON n.oid=c.relnamespace
                WHERE n.nspname='auth' AND c.relname IN ('users','sessions'))
            AND has_function_privilege(current_user,'cc_iam.sesion_vigente(uuid,uuid)','EXECUTE')
            AND has_function_privilege(current_user,'cc_iam.hash_coincide(uuid,text)','EXECUTE') AS seguro
            FROM pg_roles WHERE rolname=current_user`)
        if (rows[0]?.seguro !== true) throw new Error('Auth requiere su rol backend limitado y funciones privadas existentes')
    }
    private cliente(storage?: Map<string, string>) {
        return createClient(this.config.url, this.config.key, { auth: {
            persistSession: Boolean(storage), autoRefreshToken: false, detectSessionInUrl: false,
            flowType: 'pkce', storageKey: 'cc-iam-recovery',
            ...(storage ? { storage: { getItem: (key: string) => storage.get(key) ?? null,
                setItem: (key: string, value: string) => { storage.set(key, value) },
                removeItem: (key: string) => { storage.delete(key) } } } : {}),
        }, global: { fetch: (input, init) => medirHttpIdentidad(() => fetch(input, { ...init, signal: AbortSignal.timeout(20000) })) } })
    }
    async iniciar(email: string, password: string) {
        const client = this.cliente()
        const { data, error } = await client.auth.signInWithPassword({ email, password })
        if (error || !data.session || !data.user.email || !data.user.email_confirmed_at) throw new Error('Credenciales inválidas')
        try {
            const claims = await this.comprobar(data.session.access_token)
            return { token: data.session.access_token, claims, email: data.user.email.toLowerCase() }
        } catch { await this.cerrar(data.session.access_token).catch(() => {}); throw new Error('Credenciales inválidas') }
    }
    async comprobar(token: string): Promise<DatosToken> {
        const invalid = () => new Error('Sesión inválida')
        const { data, error } = await this.admin.auth.getUser(token)
        if (error || !data.user?.email_confirmed_at) throw invalid()
        // Solo decodificar claims después de que Auth validó firma, expiración y usuario.
        const claims = decodeJwt(token)
        if (claims.iss !== `${this.config.url}/auth/v1` || claims.sub !== data.user.id ||
            claims.role !== 'authenticated' || claims.aud !== 'authenticated' ||
            typeof claims.session_id !== 'string' || typeof claims.iat !== 'number' || typeof claims.exp !== 'number') throw invalid()
        const valid = await this.pool.query('SELECT cc_iam.sesion_vigente($1::uuid,$2::uuid) AS vigente', [claims.session_id, data.user.id])
        if (valid.rows[0]?.vigente !== true) throw invalid()
        return { usuarioId: data.user.id, sesionId: claims.session_id,
            emitidoEn: new Date(claims.iat * 1000), expiraEn: new Date(claims.exp * 1000) }
    }
    async cerrar(token: string) {
        const { error } = await this.admin.auth.admin.signOut(token, 'local')
        if (error && error.status !== 401 && error.status !== 403 && error.status !== 404) throw new Error('Proveedor de identidad no disponible')
    }
    async sincronizar(datos: { id: string; email: string; hash?: string; password?: string; verificado: boolean; activo: boolean }) {
        // Registro explícito, sin enlazar identidades automáticamente por email.
        await this.pool.query(`INSERT INTO cc_iam.identidades(usuario_id,origen) VALUES ($1,'desarrollo')
            ON CONFLICT (usuario_id) DO NOTHING`, [datos.id])
        const registro = await this.pool.query('SELECT auth_user_id FROM cc_iam.identidades WHERE usuario_id=$1', [datos.id])
        const existente = await this.admin.auth.admin.getUserById(datos.id)
        if (existente.error && existente.error.status !== 404 && existente.error.code !== 'user_not_found') throw new Error('Proveedor de identidad no disponible')
        const attrs = { email: datos.email, email_confirm: datos.verificado,
            ban_duration: datos.activo ? 'none' : '876000h' }
        if (existente.data.user) {
            if (registro.rows[0]?.auth_user_id !== datos.id &&
                existente.data.user.app_metadata.cc_iam_usuario_id !== datos.id) throw new Error('Correspondencia de identidad en conflicto')
            // GoTrue permite importar hash al CREAR; al actualizar exige password.
            // No persistir la contraseña en texto ni afirmar sincronización si se ignoró un hash.
            if (datos.hash && !datos.password) {
                const same = await this.pool.query('SELECT cc_iam.hash_coincide($1::uuid,$2) AS igual', [datos.id, normalizarHashArgon2(datos.hash)])
                if (!same.rows[0]?.igual) throw new Error('Reingresa la contraseña para completar sincronización')
            }
            const result = await this.admin.auth.admin.updateUserById(datos.id, { ...attrs, ...(datos.password ? { password: datos.password } : {}) })
            if (result.error) throw new Error('No se pudo sincronizar la identidad')
        } else {
            if ((!datos.hash && !datos.password) || registro.rows[0]?.auth_user_id) throw new Error('Correspondencia de identidad en conflicto')
            const result = await this.admin.auth.admin.createUser({ ...attrs, ...(datos.password ? {password:datos.password} : {password_hash:normalizarHashArgon2(datos.hash!)}), id: datos.id,
                app_metadata: { cc_iam_usuario_id: datos.id, cc_proyecto: proyectoAuth } })
            if (result.error || result.data.user?.id !== datos.id) {
                const code = result.error?.code
                const category = /hash/i.test(result.error?.message ?? '') ? 'hash_rechazado'
                    : /email/i.test(result.error?.message ?? '') ? 'email_rechazado'
                    : /fetch|network|connect|certificate/i.test(result.error?.message ?? '') ? 'conexion_api'
                    : `respuesta_invalida_${result.error?.status ?? 0}`
                throw new Error('No se pudo crear la identidad', { cause: code && /^[a-z_]+$/.test(code) ? code : category })
            }
        }
        await this.pool.query('UPDATE cc_iam.identidades SET auth_user_id=$1 WHERE usuario_id=$1 AND (auth_user_id IS NULL OR auth_user_id=$1)', [datos.id])
    }
    async verificarClave(id: string, email: string, password: string) {
        try { const login = await this.iniciar(email, password); await this.cerrar(login.token); return login.claims.usuarioId === id }
        catch { return false }
    }
    private firmar(value: string) {
        return createHmac('sha256', createHash('sha256').update(this.config.key).digest()).update(value).digest('base64url')
    }
    protegerRecuperacion(comprobante: string) {
        const body = JSON.stringify({ v: comprobante })
        if (Buffer.byteLength(body)>2048) throw new Error('Comprobante de recuperación demasiado grande')
        const plain = Buffer.alloc(2048, ' ');plain.write(body)
        const iv = randomBytes(12)
        const key = createHash('sha256').update('cc-iam-recovery-cookie:').update(this.config.key).digest()
        const cipher = createCipheriv('aes-256-gcm', key, iv)
        const encrypted = Buffer.concat([cipher.update(plain),cipher.final()])
        return Buffer.concat([iv,cipher.getAuthTag(),encrypted]).toString('base64url')
    }
    private abrirRecuperacion(value: string): string {
        try {
            const data = Buffer.from(value,'base64url')
            if(data.length!==2076 || data.toString('base64url')!==value)throw new Error('tamaño')
            const key = createHash('sha256').update('cc-iam-recovery-cookie:').update(this.config.key).digest()
            const decipher = createDecipheriv('aes-256-gcm',key,data.subarray(0,12))
            decipher.setAuthTag(data.subarray(12,28))
            const plain = Buffer.concat([decipher.update(data.subarray(28)),decipher.final()]).toString('utf8')
            const parsed = JSON.parse(plain)
            if(typeof parsed.v!=='string')throw new Error('contenido')
            return parsed.v
        }catch{throw new Error('Recuperación inválida')}
    }
    async solicitarRecuperacion(email: string) {
        const storage = new Map<string, string>()
        const { error } = await this.cliente(storage).auth.resetPasswordForEmail(email, {
            redirectTo: `${this.origen}/portal/acceso?recuperacion=1`,
        })
        if (error) throw new Error('No se pudo solicitar recuperación')
        const value = Buffer.from(JSON.stringify({ exp: Date.now() + 3600000, storage: [...storage] })).toString('base64url')
        return `${value}.${this.firmar(value)}`
    }
    async comprobarRecuperacion(code: string, verificador: string) {
        const invalid = () => new Error('Recuperación inválida')
        const [value, signature] = this.abrirRecuperacion(verificador).split('.')
        if (!value || !signature || Buffer.byteLength(signature) !== 43 || !timingSafeEqual(Buffer.from(signature), Buffer.from(this.firmar(value)))) throw invalid()
        let stored: { exp: number; storage: [string, string][] }
        try { stored = JSON.parse(Buffer.from(value, 'base64url').toString()) } catch { throw invalid() }
        if (!(stored.exp > Date.now()) || !Array.isArray(stored.storage)) throw invalid()
        const client = this.cliente(new Map(stored.storage))
        let recovery = false
        const { data: listener } = client.auth.onAuthStateChange(event => { if (event === 'PASSWORD_RECOVERY') recovery = true })
        const { data, error } = await client.auth.exchangeCodeForSession(code)
        listener.subscription.unsubscribe()
        if (error || !data.user || !data.session || !recovery) throw invalid()
        // El comprobante de recuperación nunca se transforma en sesión del portal.
        const revoke = await this.admin.auth.admin.signOut(data.session.access_token, 'global')
        if (revoke.error) throw invalid()
        return data.user.id
    }
}
