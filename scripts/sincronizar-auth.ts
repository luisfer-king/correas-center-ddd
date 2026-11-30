import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
import { configurarAuth, entornoAuth } from '../src/backend/contexts/identity-access-management/infrastructure/configuracion-auth.js'
import { SupabaseIdentidades } from '../src/backend/contexts/identity-access-management/infrastructure/supabase-identidades.js'
import { GestorIdentidadesAuth } from '../src/backend/contexts/identity-access-management/infrastructure/gestor-identidades-auth.js'
import { crearClienteIam } from '../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'

const local = { ...parseEnv(readFileSync('.env','utf8')), ...process.env }
if (!local.DATABASE_URL || !['localhost','127.0.0.1','[::1]'].includes(new URL(local.DATABASE_URL).hostname)) throw new Error('La base de aplicación debe seguir local')
const config = configurarAuth({ ...entornoAuth(), IAM_AUTH_PROVIDER: 'supabase' })!
const db = crearClienteIam(local.DATABASE_URL)
const provider = new SupabaseIdentidades(config, local.PORTAL_ORIGIN ?? 'http://localhost:3000')
try {
    const n = await new GestorIdentidadesAuth(db,provider).prepararExistentes()
    console.log(`Identidades sincronizadas: ${n}. UUID, perfiles y roles conservados. No se importaron sesiones.`)
} catch (error) {
    console.error('No se completó la sincronización. Las identidades pendientes permanecen bloqueadas.')
    const c = (error as Error).cause
    if (typeof c === 'string') console.error('Diagnóstico seguro: '+c)
    process.exitCode=1
}
finally { await db.$disconnect(); await provider.dispose() }
