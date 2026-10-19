import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
/** Solo herramientas administrativas: nunca importar desde src/backend o frontend. */
export function entornoMigracion(): Record<string,string | undefined> {
  try { return parseEnv(readFileSync('.env.migracion.local','utf8')) }
  catch (e) { if((e as NodeJS.ErrnoException).code==='ENOENT')return {};throw new Error('No se pudo leer configuración administrativa', { cause: e }) }
}
