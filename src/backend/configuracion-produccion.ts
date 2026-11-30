import {validarDespacho} from './contexts/commercial/infrastructure/configuracion-correo.js'
import { readFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { X509Certificate } from 'node:crypto'
import { isIP } from 'node:net'
import { proxiesConfiables } from './seguridad-despliegue.js'
import { esOrigenPublicoAutorizado } from '../shared/publico/metadatos.js'

export class ErrorConfiguracionProduccion extends Error {}
export function rechazarConfiguracion(mensaje: string): never {
  throw new ErrorConfiguracionProduccion(mensaje)
}

/** Validación previa al puerto/BD: no interpreta metadatos de usuarios ni cambia permisos. */
export function validarProduccion(env: NodeJS.ProcessEnv) {
  if(env.WEB_PUBLIC_URL && !esOrigenPublicoAutorizado(env.WEB_PUBLIC_URL))rechazarConfiguracion('WEB_PUBLIC_URL debe ser el dominio público final autorizado')
  if(env.NODE_ENV==='production' && env.WEB_PUBLIC_URL && env.WEB_PUBLIC_URL!==env.PORTAL_ORIGIN)rechazarConfiguracion('WEB_PUBLIC_URL y PORTAL_ORIGIN deben coincidir exactamente')
  if(env.WEB_INDEXABLE!==undefined&&!['0','1'].includes(env.WEB_INDEXABLE))rechazarConfiguracion('WEB_INDEXABLE admite únicamente 0 o 1')
  if(env.WEB_INDEXABLE==='1'&&(env.NODE_ENV!=='production'||!esOrigenPublicoAutorizado(env.PORTAL_ORIGIN??'')||env.WEB_PUBLIC_URL!==env.PORTAL_ORIGIN||!env.WEB_PUBLIC_DIR))rechazarConfiguracion('Indexación requiere production, origen final HTTPS y directorio público explícito')
  if (env.NODE_ENV !== 'production') return
  if (env.IAM_AUTH_PROVIDER !== 'supabase' || env.IAM_DATABASE_TARGET !== 'operativo')
    rechazarConfiguracion('Producción requiere IAM_AUTH_PROVIDER=supabase e IAM_DATABASE_TARGET=operativo')
  let origen: URL
  try { origen = new URL(env.PORTAL_ORIGIN ?? '') } catch { return rechazarConfiguracion('Configura PORTAL_ORIGIN HTTPS explícito') }
  if (origen.protocol !== 'https:' || origen.origin !== env.PORTAL_ORIGIN || origen.username || origen.password ||
    isIP(origen.hostname) || origen.hostname.startsWith('[') || origen.hostname.includes('*') ||
    origen.hostname.replace(/\.$/,'') === 'localhost' || origen.hostname.replace(/\.$/,'').endsWith('.localhost'))
    rechazarConfiguracion('PORTAL_ORIGIN debe ser un origen HTTPS sin credenciales ni destino local')
  if (!env.TRUSTED_PROXY_CIDRS?.trim()) rechazarConfiguracion('Configura TRUSTED_PROXY_CIDRS con el proxy HTTPS real')
  try { proxiesConfiables(env.TRUSTED_PROXY_CIDRS) } catch { rechazarConfiguracion('TRUSTED_PROXY_CIDRS inválido: usa IP o CIDR explícitos') }
  if (env.NODE_TLS_REJECT_UNAUTHORIZED === '0' || /--(?:tls-min-v1\.0|tls-min-v1\.1)\b/.test(env.NODE_OPTIONS ?? ''))
    rechazarConfiguracion('No se permite desactivar o degradar TLS en producción')
  if(!['0','1'].includes(env.CONTACT_MAIL_DISPATCH_ENABLED??'')||!['0','1'].includes(env.CRM_MAIL_DISPATCH_ENABLED??'')||!['prueba','operativo'].includes(env.CONTACT_MAIL_MODE??''))rechazarConfiguracion('Configura modo y flags de correo explícitos')
  if(env.CONTACT_MAIL_DISPATCH_ENABLED==='1'||env.CRM_MAIL_DISPATCH_ENABLED==='1'){
    try{validarDespacho(env)}catch(e){rechazarConfiguracion(e instanceof Error?e.message:'Configuración de correo inválida')}
    if(!env.CONTACT_EDGE_DISPATCH_KEY||env.CONTACT_EDGE_DISPATCH_KEY.length<40)rechazarConfiguracion('Configura la clave privada de despacho Edge')
  }
  if (!/^[1-9][0-9]{0,18}$/.test(env.PUBLIC_EMPRESA_ID ?? '') || BigInt(env.PUBLIC_EMPRESA_ID!) > 9223372036854775807n)
    rechazarConfiguracion('Configura PUBLIC_EMPRESA_ID válido')
  if (!env.DATABASE_URL || !env.SUPABASE_AUTH_DATABASE_URL || env.DATABASE_URL === env.SUPABASE_AUTH_DATABASE_URL)
    rechazarConfiguracion('Configura conexiones independientes runtime y Auth; no usar migración/respaldo')
}

export function leerCaProduccion(path: string | undefined, etiqueta: string) {
  if (!path) return rechazarConfiguracion(`Falta CA privada de configuración para ${etiqueta}`)
  try {
    const ca = readFileSync(resolve(path), 'utf8')
    new X509Certificate(ca)
    return ca
  } catch { return rechazarConfiguracion(`CA de ${etiqueta} ausente o inválida; revisa su archivo fuera de public`) }
}

/** Evita parámetros libpq que puedan sobrescribir usuario, host o nivel TLS del URL. */
export function validarConexionProduccion(u: URL, rol: string, proyecto: string) {
  const usuario = decodeURIComponent(u.username)
  const directo = u.hostname === `db.${proyecto}.supabase.co` && (!u.port || u.port === '5432') && usuario === rol
  const pool = u.hostname.endsWith('.pooler.supabase.com') && u.port === '5432' && usuario === `${rol}.${proyecto}`
  if (!['postgres:','postgresql:'].includes(u.protocol) || u.pathname !== '/postgres' || u.hash || !u.password ||
    !(directo || pool) || u.searchParams.get('sslmode') !== 'verify-full' ||
    [...u.searchParams.keys()].some(k => !['sslmode','sslrootcert','schema'].includes(k)) ||
    [...new Set(u.searchParams.keys())].some(k => u.searchParams.getAll(k).length !== 1))
    rechazarConfiguracion(`Conexión ${rol} requiere proyecto autorizado, rol propio y TLS verify-full sin parámetros de red alternativos`)
}
