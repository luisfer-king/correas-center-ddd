import type { SucursalPublica } from '../../../../shared/publico/comun'

export function telefonoSucursal(valor: string): string | null {
 const limpio = valor.trim()
 if (!/^\+?[\d\s().-]+$/.test(limpio)) return null
 const numero = limpio.replace(/[\s().-]/g, '')
 return /^\+?\d{7,15}$/.test(numero) ? 'tel:' + numero : null
}

export function correoSucursal(valor: string): string | null {
 const correo = valor.trim()
 return /^[a-zA-Z0-9.!$'*+/=_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9.-]*[a-zA-Z0-9])?\.[a-zA-Z]{2,}$/.test(correo)
  ? 'mailto:' + encodeURIComponent(correo) : null
}

export function ubicacionSucursal(sucursal: SucursalPublica): string | null {
 const latitud = sucursal.latitud?.trim(), longitud = sucursal.longitud?.trim()
 const lat = Number(latitud), lon = Number(longitud)
 const coordenadas = latitud && longitud && Number.isFinite(lat) && Number.isFinite(lon) && Math.abs(lat) <= 90 && Math.abs(lon) <= 180
 const consulta = coordenadas ? `${lat},${lon}` : sucursal.direccion.trim()
 return consulta ? 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(consulta) : null
}
