import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseEnv } from 'node:util'

export const proyectoAuth = 'waeagbxknzkygvhpijcq'
export function entornoAuth() {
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
    if (modo === 'local') return null
    if (env.NODE_ENV === 'production') throw new Error('La integración Supabase del entregable 3 es solo para desarrollo')
    if (env.SUPABASE_URL !== `https://${proyectoAuth}.supabase.co` || !env.SUPABASE_SECRET_KEY) {
        throw new Error('Configura la URL y secret key del proyecto nuevo en .env.auth.local')
    }
    let u: URL
    try { u = new URL(env.SUPABASE_AUTH_DATABASE_URL ?? '') } catch { throw new Error('Falta conexión independiente de Auth') }
    const direct = u.hostname === `db.${proyectoAuth}.supabase.co` && (!u.port || u.port === '5432')
    const session = u.hostname.endsWith('.pooler.supabase.com') && u.port === '5432' && decodeURIComponent(u.username).endsWith(`.${proyectoAuth}`)
    if (!direct && !session || u.searchParams.get('sslmode') !== 'verify-full') throw new Error('Conexión Auth debe ser del proyecto nuevo con TLS verify-full')
    const caPath = u.searchParams.get('sslrootcert') || env.SUPABASE_AUTH_CA_FILE
    if (!caPath) throw new Error('Falta certificado CA de Auth')
    const ca = readFileSync(resolve(caPath), 'utf8')
    // pg no debe sustituir el objeto ssl al interpretar parámetros de libpq.
    for (const key of ['sslmode','sslrootcert','schema']) u.searchParams.delete(key)
    return { url: env.SUPABASE_URL, key: env.SUPABASE_SECRET_KEY, databaseUrl: u.toString(), ca }
}
