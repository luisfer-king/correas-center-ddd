import { datosEstructuradosPublicos, serializarDatosEstructurados, type UbicacionEstructurada } from '../../../../shared/publico/datos-estructurados'

const id = 'cc-datos-estructurados'
export function retirarDatosEstructurados() { document.head.querySelectorAll(`script[id="${id}"]`).forEach(n => n.remove()) }
export function actualizarDatosEstructurados(main: HTMLElement | null, ruta: string, base: string, ausente: boolean) {
 if (!main || ausente || !main.querySelector('h1')) { retirarDatosEstructurados(); return }
 const migas = [...main.querySelectorAll('.publico-breadcrumbs ol > li')].map(li => ({
  nombre: li.textContent ?? '', ruta: li.querySelector('a')?.getAttribute('href') ?? ruta,
 }))
 const ubicaciones: UbicacionEstructurada[] = []
 if (!main.querySelector('.sucursales-publicas-error')) for (const nodo of main.querySelectorAll<HTMLElement>('[data-sucursal-publica]')) {
  const dato = (campo: string) => [...nodo.querySelectorAll('dl > div')].find(div => div.querySelector('dt')?.textContent === campo)?.querySelector('dd')?.textContent ?? ''
  ubicaciones.push({ id: nodo.dataset.sucursalPublica ?? '', nombre: nodo.querySelector('h2')?.textContent ?? '', direccion: dato('Dirección'), telefono: dato('Teléfono') })
 }
 const datos = datosEstructuradosPublicos({ ruta, base, empresa: main.dataset.metaEmpresa ?? '', logo: main.dataset.metaLogo, migas, ubicaciones })
 if (!datos) { retirarDatosEstructurados(); return }
 const nodos = [...document.head.querySelectorAll<HTMLScriptElement>(`script[id="${id}"]`)]
 const script = nodos.shift() ?? document.createElement('script')
 nodos.forEach(n => n.remove())
 script.id = id; script.type = 'application/ld+json'
 const contenido = serializarDatosEstructurados(datos)
 if (script.textContent !== contenido) script.textContent = contenido
 if (!script.isConnected) document.head.append(script)
}
