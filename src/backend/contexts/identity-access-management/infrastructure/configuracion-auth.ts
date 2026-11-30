import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseEnv } from 'node:util'
import { leerCaProduccion, rechazarConfiguracion, validarConexionProduccion } from '../../../configuracion-produccion.js'

export const proyectoAuth = 'waeagbxknzkygvhpijcq'
export function entornoAuth() {
    // Producción solo recibe variables del proceso; nunca completa valores con archivos de desarrollo.
    if (process.env.NODE_ENV === 'production') return { ...process.env }
    let privado: Record<string, string | undefined> = {}
    const path = fileURLToPath(new URL('../../../../../.env.auth.local', import.meta.url))
    try { privado = parseEnv(readFileSync(path, 'utf8')) }
    catch (error) {
        // El error original podría contener información de configuración privada.
        // eslint-disable-next-line preserve-caught-error
        if ((error as NodeJS.ErrnoException).code !== 'ENOENT') throw new Error('No se pudo leer configuración privada de Auth')
    }
    // No permitir que un archivo de Auth reconfigure la base de datos de la aplicación.
    const keys = ['IAM_AUTH_PROVIDER','SUPABASE_URL','SUPABASE_SECRET_KEY','SUPABASE_AUTH_DATABASE_URL','SUPABASE_AUTH_CA_FILE']
    return { ...Object.fromEntries(Object.entries(privado).filter(([key]) => keys.includes(key))), ...process.env }
}

export function configurarAuth(env: Record<string, string | undefined> = entornoAuth()) {
    const modo = env.IAM_AUTH_PROVIDER ?? 'local'
    if (!['local', 'supabase'].includes(modo)) throw new Error('IAM_AUTH_PROVIDER inválido')
    if (env.NODE_ENV === 'production' && modo !== 'supabase') rechazarConfiguracion('Auth de producción requiere proveedor Supabase explícito')
    if (modo === 'local') return null
    const produccion = env.NODE_ENV === 'production'
    if (produccion && (env.IAM_DATABASE_TARGET !== 'operativo' || !env.SUPABASE_SECRET_KEY ||
        !(env.SUPABASE_SECRET_KEY.startsWith('sb_secret_') || (() => { try { return JSON.parse(Buffer.from(env.SUPABASE_SECRET_KEY.split('.')[1], 'base64url').toString()).role === 'service_role' } catch { return false } })())))
        rechazarConfiguracion('Auth de producción requiere destino operativo y clave privada de servidor, nunca publicable')
    if (env.SUPABASE_URL !== `https://${proyectoAuth}.supabase.co` || !env.SUPABASE_SECRET_KEY) {
        if (produccion) rechazarConfiguracion('Configura SUPABASE_URL del proyecto autorizado y su clave privada')
        throw new Error('Configura la URL y secret key del proyecto nuevo en .env.auth.local')
    }
    let u: URL
    try { u = new URL(env.SUPABASE_AUTH_DATABASE_URL ?? '') } catch { if (produccion) rechazarConfiguracion('Falta SUPABASE_AUTH_DATABASE_URL válida e independiente'); throw new Error('Falta conexión independiente de Auth') }
    if (produccion) validarConexionProduccion(u,'cc_auth_backend',proyectoAuth)
    const direct = u.hostname === `db.${proyectoAuth}.supabase.co` && (!u.port || u.port === '5432')
    const session = u.hostname.endsWith('.pooler.supabase.com') && u.port === '5432' && decodeURIComponent(u.username).endsWith(`.${proyectoAuth}`)
    if (!direct && !session || u.searchParams.get('sslmode') !== 'verify-full') throw new Error('Conexión Auth debe ser del proyecto nuevo con TLS verify-full')
    const caPath = u.searchParams.get('sslrootcert') || env.SUPABASE_AUTH_CA_FILE
    if (!caPath) { if (produccion) rechazarConfiguracion('Falta SUPABASE_AUTH_CA_FILE o sslrootcert de Auth'); throw new Error('Falta certificado CA de Auth') }
    const ca = produccion ? leerCaProduccion(caPath,'Auth') : readFileSync(resolve(caPath), 'utf8')
    // pg no debe sustituir el objeto ssl al interpretar parámetros de libpq.
    for (const key of [...u.searchParams.keys()]) if (key.toLowerCase().startsWith('ssl') || key === 'schema') u.searchParams.delete(key)
    return { url: env.SUPABASE_URL, key: env.SUPABASE_SECRET_KEY, databaseUrl: u.toString(), ca }
}
