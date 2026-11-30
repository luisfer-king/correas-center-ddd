import {AlmacenImagenes} from './almacen-imagenes.js'
import {SupabaseImagenes} from './supabase-imagenes.js'
import type {PuertoImagenes} from './puerto-imagenes.js'
export function componerAlmacen(contexto:'catalogo'|'cms'|'crm',directorio:string,recursos:readonly string[]):PuertoImagenes {
 // Solo el destino explícito de ensayo operativo usa Storage; local/Auth-local permanecen locales.
 return process.env.IAM_DATABASE_TARGET==='operativo'?new SupabaseImagenes(contexto,recursos):new AlmacenImagenes(directorio,recursos)
}
