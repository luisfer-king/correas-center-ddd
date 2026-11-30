// Sin SDK de sesión, cookies privadas, claves secretas ni fallback entre adaptadores.
const form = document.querySelector('form'), items = document.querySelector('#items'), estado = document.querySelector('#estado'), mas = document.querySelector('#mas')
const config = await fetch('/config.json', { cache: 'no-store' }).then(r => r.json())
let controlador, revision = 0, offset = 0
const texto = (tag, value) => { const el = document.createElement(tag); el.textContent = value ?? ''; return el }
async function consultar(append = false) {
    controlador?.abort(); controlador = new AbortController(); const miRevision = ++revision
    const signal = controlador.signal, inicio = performance.now(), d = new FormData(form)
    const p = { limite: 12, desplazamiento: offset }
    for (const k of ['q', 'productoSlug']) if (d.get(k)) p[k] = String(d.get(k))
    const modo = d.get('modo'); items.setAttribute('aria-busy', 'true'); estado.textContent = 'Consultando…'; estado.className = ''
    try {
        const r = modo === 'directo'
            ? await fetch(config.api + '/rest/v1/rpc/cc_h1_categorias_v1', { method: 'POST', headers: { apikey: config.publishableKey, 'Content-Type': 'application/json' }, body: JSON.stringify({ p }), signal, credentials: 'omit', cache: 'no-store' })
            : await fetch(config.node + '/lectura/' + modo + '?' + new URLSearchParams(p), { signal, credentials: 'omit', cache: 'no-store' })
        if (!r.ok) throw Error('La consulta falló (' + r.status + '). No se ha cambiado de recorrido.')
        const pagina = await r.json(); if (miRevision !== revision || signal.aborted) return
        if (!append) items.replaceChildren()
        const imagenes = []
        for (const c of pagina.items) {
            const card = document.createElement('article'); card.dataset.id = c.id
            if (c.imagen) { const img = new Image(); img.alt = c.nombre; img.src = c.imagen; card.append(img); imagenes.push(img.decode().catch(() => {})) }
            card.append(texto('h2', c.nombre), texto('p', c.producto.nombre), texto('p', c.descripcionCorta || c.uso || ''))
            const marcas = document.createElement('div'); marcas.className = 'marcas'
            for (const m of c.marcas ?? []) { const el = texto('span', m.nombre); if (m.logo) { const img = new Image(); img.alt = m.nombre; img.src = m.logo; el.prepend(img); imagenes.push(img.decode().catch(() => {})) } marcas.append(el) }
            if (marcas.childNodes.length) card.append(marcas)
            if (c.atributos.length) { const dl = document.createElement('dl'); for (const a of c.atributos) dl.append(texto('dt', a.nombre), texto('dd', String(a.valor ?? '') + (a.unidadMedida ? ' ' + a.unidadMedida : ''))); card.append(dl) }
            items.append(card)
        }
        mas.hidden = !pagina.hayMas
        window.h1Ultima = { modo, items: pagina.items.length, ids: pagina.items.map(c => c.id), datos: pagina, utilMs: performance.now() - inicio }
        estado.textContent = pagina.items.length ? items.children.length + ' categorías cargadas' : 'Sin resultados'
        await Promise.all(imagenes)
        if (miRevision === revision) window.h1Ultima.completaMs = performance.now() - inicio
    } catch { if (!signal.aborted && miRevision === revision) { estado.className = 'error'; estado.textContent = 'No se pudo completar la consulta. No se ha cambiado de recorrido.'; window.h1Error = true } }
    finally { if (miRevision === revision) items.setAttribute('aria-busy', 'false') }
}
form.addEventListener('submit', e => { e.preventDefault(); offset = 0; void consultar() })
mas.addEventListener('click', () => { offset += 12; void consultar(true) })
const inicial = new URLSearchParams(location.search).get('modo'); if (['actual', 'rpc', 'directo'].includes(inicial)) form.elements.modo.value = inicial
void consultar()
