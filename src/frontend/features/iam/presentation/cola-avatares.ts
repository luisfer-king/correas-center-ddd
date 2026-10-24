export function inicialesPerfil(nombre?: string) {
    const partes = nombre?.normalize('NFC').trim().split(/\s+/u).filter(p => /\p{L}/u.test(p)) ?? []
    return partes.slice(0, 2).map(p => Array.from(Array.from(p).find(c => /\p{L}/u.test(c))!.toLocaleUpperCase('es'))[0]).join('')
}
type Imagen = { usuarioId: string; referencia: string; base64: string }
export function crearColaAvatares(cargar: (ids: string[]) => Promise<{ imagenes: Imagen[] }>) {
    const cache = new Map<string, Promise<string | undefined>>()
    const pendientes: { id: string; ref: string; resolver: (src?: string) => void }[] = []
    let programado = false
    async function despachar() {
        programado = false
        const lote = pendientes.splice(0, 50)
        try {
            const resultado = await cargar([...new Set(lote.map(p => p.id))])
            for (const p of lote) {
                const imagen = resultado.imagenes.find(i => i.usuarioId === p.id && i.referencia === p.ref)
                p.resolver(imagen ? 'data:image/png;base64,' + imagen.base64 : undefined)
            }
        } catch { for (const p of lote) p.resolver() }
        if (pendientes.length && !programado) { programado = true; queueMicrotask(() => { void despachar() }) }
    }
    return (id: string, ref: string) => {
        const clave = id + ':' + ref
        if (!cache.has(clave)) {
            cache.set(clave, new Promise(resolve => pendientes.push({ id, ref, resolver: resolve })))
            if (!programado) { programado = true; queueMicrotask(() => { void despachar() }) }
        }
        return cache.get(clave)!
    }
}
