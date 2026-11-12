const base = 'https://waeagbxknzkygvhpijcq.supabase.co/storage/v1/object/public/cc-imagenes-publicas/'
export function derivadaInicial(src: string, tipo: 'banner' | 'logo', ancho: number) {
  const prefijo = base + (tipo === 'banner' ? 'cms/contenidos-seccion/' : 'crm/logos/')
  const nombre = src.startsWith(prefijo) ? src.slice(prefijo.length) : ''
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.(png|jpg|webp)$/.test(nombre)
    ? `/api/publico/imagenes/${tipo}/${ancho}/${nombre}` : src
}
