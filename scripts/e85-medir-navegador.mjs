// Diagnóstico opt-in local. No guarda cuerpos, cookies, credenciales, IDs ni nombres.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'
const base = process.env.E85_BASE ?? 'http://localhost:4175'
const origen = new URL(base)
if (!['localhost', '127.0.0.1'].includes(origen.hostname) || origen.protocol !== 'http:' || origen.origin !== base) throw Error('Solo un origen HTTP de desarrollo local')
if (!process.env.E85_PLAYWRIGHT_MODULE) throw Error('Indica E85_PLAYWRIGHT_MODULE: ruta local al módulo playwright-core/index.mjs instalado')
const { chromium } = await import(pathToFileURL(resolve(process.env.E85_PLAYWRIGHT_MODULE)).href)
const browser = await chromium.launch({ channel: 'msedge', headless: true })
const datos = { fecha: new Date().toISOString(), entorno: 'desarrollo Windows; no acredita Plesk', mediciones: [] }
let cookie
const ms = n => Math.round(n * 10) / 10
const rutaSegura = url => new URL(url).pathname.replace(/[0-9a-f]{8}-[0-9a-f-]{27,}/gi, ':uuid').replace(/\/[0-9]+(?=\/|$)/g, '/:id')
try {
    if (process.env.E85_CREDENCIALES_FILE) {
        const { email, password } = JSON.parse(readFileSync(resolve(process.env.E85_CREDENCIALES_FILE), 'utf8'))
        const inicio = performance.now()
        const r = await fetch(base + '/api/iam/sesion', { method: 'POST', headers: { Origin: base, 'X-Portal-Request': '1', 'Content-Type': 'application/json' }, body: JSON.stringify({ email, password }) })
        if (!r.ok) throw Error('Inicio de diagnóstico rechazado: ' + r.status)
        cookie = r.headers.get('set-cookie').split(';')[0]
        datos.loginApiMs = ms(performance.now() - inicio)
    }
    const context = await browser.newContext({ viewport: { width: 1440, height: 1000 } })
    if (cookie) await context.addCookies([{ name: cookie.split('=')[0], value: cookie.slice(cookie.indexOf('=') + 1), url: base, httpOnly: true, sameSite: 'Strict' }])
    await context.route('**/*', r => new URL(r.request().url()).origin !== base || !['GET', 'HEAD'].includes(r.request().method()) ? r.abort() : r.continue())
    const page = await context.newPage()
    page.setDefaultTimeout(120000)
    let solicitudes = []
    page.on('requestfinished', req => {
        if (!new URL(req.url()).pathname.startsWith('/api/')) return
        const t = req.timing()
        solicitudes.push({ ruta: rutaSegura(req.url()), inicioEpochMs: t.startTime, totalMs: ms(t.responseEnd), esperaMs: ms(t.responseStart - t.requestStart), transferenciaMs: ms(t.responseEnd - t.responseStart) })
    })
    const permitidas = [...(cookie ? ['/portal'] : []), '/branches', '/about', '/']
    const rutas = process.env.E85_RUTAS ? process.env.E85_RUTAS.split(',') : permitidas
    if (rutas.some(r => !permitidas.includes(r))) throw Error('Ruta de medición no permitida')
    for (const ruta of rutas) for (let vuelta = 0; vuelta < 3; vuelta++) {
        solicitudes = []
        const inicio = performance.now()
        await page.goto(base + ruta, { waitUntil: 'domcontentloaded' })
        await page.locator(ruta === '/portal' ? 'main h1' : ruta === '/branches' ? '.sucursales-publicas summary' : ruta === '/about' ? '.institucional-nosotros [role=tab]' : '#contenido-publico').first().waitFor()
        const contenidoMs = ms(performance.now() - inicio)
        if (ruta === '/portal') await page.waitForFunction(() => !document.body.innerText.includes('Consultando tus accesos'))
        const listoMs = ms(performance.now() - inicio)
        const recursos = await page.evaluate(() => {
            const n = performance.getEntriesByType('navigation')[0], r = performance.getEntriesByType('resource')
            return { htmlTtfbMs: n.responseStart, domMs: n.domContentLoadedEventEnd, recursos: r.length, bytes: r.reduce((s, e) => s + e.transferSize, 0), ultimoScriptMs: Math.max(0, ...r.filter(e => e.initiatorType === 'script').map(e => e.responseEnd)) }
        })
        datos.mediciones.push({ ruta, vuelta, contenidoMs, listoMs, recursos, solicitudes: [...solicitudes] })
    }
    await context.close()
} finally {
    await browser.close()
    if (cookie) await fetch(base + '/api/iam/sesion/cerrar', { method: 'POST', headers: { Cookie: cookie, Origin: base, 'X-Portal-Request': '1' } })
    mkdirSync('backup/fase85', { recursive: true })
    const salida = 'backup/fase85/navegador-' + Date.now() + '.json'
    writeFileSync(salida, JSON.stringify(datos, null, 2))
    console.log(JSON.stringify({ salida, loginApiMs: datos.loginApiMs, mediciones: datos.mediciones.map(({ solicitudes, ...m }) => ({ ...m, peticionesApi: solicitudes.length })) }))
}
