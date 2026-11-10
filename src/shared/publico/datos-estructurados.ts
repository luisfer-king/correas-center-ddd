import { esRutaPrivadaSeo, textoSeo, urlMetadatos } from './metadatos.js'

export interface MigaEstructurada { nombre: string; ruta: string }
export interface UbicacionEstructurada { id: string; nombre: string; direccion: string; telefono?: string }
/** Solo información pública que también está presente en la página renderizada. */
export function datosEstructuradosPublicos({ ruta, base, empresa, logo, migas = [], ubicaciones = [] }: {
 ruta: string; base: string; empresa: string; logo?: string | null
 migas?: MigaEstructurada[]; ubicaciones?: UbicacionEstructurada[]
}) {
 const sitio = urlMetadatos(base)
 if (!sitio || esRutaPrivadaSeo(ruta) || ruta === '/search' || !ruta.startsWith('/') || ruta.startsWith('//')) return null
 const origen = new URL(sitio).origin
 const urlLocal = (valor: string) => {
  const url = urlMetadatos(valor, origen)
  return url && new URL(url).origin === origen ? url : null
 }
 const pagina = urlLocal(ruta)
 if (!pagina) return null
 const grafo: Record<string, unknown>[] = []
 const nombre = textoSeo(empresa)
 if (ruta === '/' && nombre) {
  const imagen = urlMetadatos(logo, origen)
  grafo.push({ '@type': 'Organization', '@id': origen + '/#organizacion', name: nombre, url: origen + '/', ...(imagen ? { logo: imagen } : {}) })
 }
 const elementos = migas.map(m => ({ nombre: textoSeo(m.nombre), url: urlLocal(m.ruta) }))
 if (elementos.length >= 2 && elementos.every(m => m.nombre && m.url)) {
  grafo.push({ '@type': 'BreadcrumbList', itemListElement: elementos.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: m.nombre, item: m.url })) })
 }
 // Place evita atribuir categorías de negocio, horarios normalizados o direcciones
 // desglosadas que el modelo actual no proporciona. No promete resultados LocalBusiness.
 if (ruta === '/branches') for (const sucursal of ubicaciones) {
  const nombreSucursal = textoSeo(sucursal.nombre), direccion = sucursal.direccion.trim()
  if (!/^[1-9]\d*$/.test(sucursal.id) || !nombreSucursal || !direccion) continue
  grafo.push({ '@type': 'Place', '@id': pagina + '#sucursal-' + sucursal.id, name: nombreSucursal, address: direccion,
   ...(sucursal.telefono?.trim() ? { telephone: sucursal.telefono.trim() } : {}) })
 }
 return grafo.length ? { '@context': 'https://schema.org', '@graph': grafo } : null
}

export const serializarDatosEstructurados = (datos: NonNullable<ReturnType<typeof datosEstructuradosPublicos>>) =>
 JSON.stringify(datos).replace(/</g, '\\u003c').replace(/\u2028/g, '\\u2028').replace(/\u2029/g, '\\u2029')
