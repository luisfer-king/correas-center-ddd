import { config as cargarEntornoLocal } from 'dotenv'
// The explicit remote launcher supplies its allowlisted runtime environment.
if (process.env.NODE_ENV !== 'production' && process.env.IAM_DATABASE_TARGET !== 'operativo') cargarEntornoLocal()
import { createApp } from './app.js'
import { ErrorConfiguracionProduccion } from './configuracion-produccion.js'

let app: Awaited<ReturnType<typeof createApp>> | undefined
try {
  app = await createApp()
  const port = Number(process.env.API_PORT ?? 3001)
  if (!Number.isInteger(port) || port < 1 || port > 65535) throw new Error('API_PORT inválido')
  await app.listen({ host: '127.0.0.1', port })
} catch (error) {
  const code = error instanceof Error ? (error as Error & { code?: string }).code : undefined
  const codigo = code === 'EADDRINUSE' || code === 'EACCES' ? code : 'CONFIGURACION_O_INICIO'
  if (app) app.log.error({ evento: 'inicio_api_fallido', codigo }, 'No se pudo iniciar la API')
  else console.error(error instanceof ErrorConfiguracionProduccion ? error.message : 'No se pudo configurar la API. Revisa la configuración privada.')
  await app?.close().catch(() => {})
  process.exitCode = 1
}
