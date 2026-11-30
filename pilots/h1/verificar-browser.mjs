// Browser plugin no disponible funcionalmente: CUA falla os error3; Edge aislado autorizado.
import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
if (!process.env.H1_PLAYWRIGHT_MODULE) throw Error('Indica el módulo playwright-core ya instalado, sin instalar dependencias')
const { chromium } = await import(pathToFileURL(resolve(process.env.H1_PLAYWRIGHT_MODULE)).href)
const browser = await chromium.launch({ channel: 'msedge', headless: true })
const fase = process.argv[2] ?? 'desarrollo', base = 'http://127.0.0.1:4186'
const out = { fase, navegador: 'Edge aislado, NO Chrome conectado', muestras: [], comprobaciones: 0, errores: [], independencia: false }
const carpeta = 'backup/fase85/h1-20261106'
try {
    for (let i = 0; i < (fase === 'desarrollo' ? 3 : 1); i++) {
        const modos = i % 2 ? ['directo','rpc','actual'] : ['actual','rpc','directo']
        for (const modo of modos) {
            const ctx = await browser.newContext({ viewport: { width: 1440, height: 950 } }), p = await ctx.newPage()
            p.on('pageerror', e => out.errores.push({ modo, error: e.message }))
            const inicio = performance.now(); await p.goto(base + '/?modo=' + modo)
            await p.waitForFunction(() => window.h1Ultima?.completaMs !== undefined, null, { timeout: 25000 })
            const datos = await p.evaluate(() => ({ modo: window.h1Ultima.modo, items: window.h1Ultima.items, utilMs: window.h1Ultima.utilMs, completaMs: window.h1Ultima.completaMs, recursos: performance.getEntriesByType('resource').length }))
            assert.equal(datos.modo, modo); assert.equal(datos.items, 12)
            out.muestras.push({ tipo: 'primera_apertura', i, ...datos, desdeNavegacionMs: Math.round(performance.now()-inicio) })
            await p.locator('input[name="productoSlug"]').fill('rodamientos')
            await p.getByRole('button', { name: 'Consultar', exact: true }).click()
            await p.waitForFunction(() => window.h1Ultima?.datos.items.every(c => c.producto.slug === 'rodamientos') && document.querySelector('#items').getAttribute('aria-busy') === 'false', null, { timeout: 25000 })
            out.muestras.push({ tipo: 'navegacion_posterior', i, ...await p.evaluate(() => ({ modo: window.h1Ultima.modo, items: window.h1Ultima.items, utilMs: window.h1Ultima.utilMs, completaMs: window.h1Ultima.completaMs })) })
            if (i === 0) { await p.screenshot({ path: carpeta + '/' + fase + '-' + modo + '-1440.png' }); await p.setViewportSize({ width: 390, height: 844 }); assert.equal(await p.evaluate(() => document.documentElement.scrollWidth <= innerWidth), true); await p.screenshot({ path: carpeta + '/' + fase + '-' + modo + '-390.png' }); out.comprobaciones++ }
            await ctx.close()
        }
    }
    // Bloqueo de toda comunicación con API Node de ensayo, ANTES de abrir la página.
    const ctx = await browser.newContext(), p = await ctx.newPage()
    let intentosNode = 0
    await p.route('http://127.0.0.1:3016/**', route => { intentosNode++; return route.abort('connectionfailed') })
    await p.goto(base + '/?modo=directo')
    await p.waitForFunction(() => window.h1Ultima?.completaMs !== undefined)
    assert.equal(intentosNode, 0); assert.equal(await p.locator('article').count(), 12)
    await p.getByRole('button', { name: 'Mostrar más' }).click(); await p.waitForFunction(() => document.querySelectorAll('article').length > 12)
    assert.equal(intentosNode, 0); out.independencia = true; out.comprobaciones += 2
    await p.locator('select[name="modo"]').selectOption('actual'); await p.getByRole('button',{name:'Consultar',exact:true}).click()
    await p.waitForFunction(() => document.querySelector('#estado').textContent.includes('No se ha cambiado de recorrido'))
    assert.ok(intentosNode > 0); out.comprobaciones++ // Confirma control negativo y ausencia de fallback.
    await ctx.close()
    // El consumidor HTTP no disimula error directo como vacío o como resultado Node.
    const errorCtx = await browser.newContext(), ep = await errorCtx.newPage()
    await ep.route('**/rest/v1/rpc/cc_h1_categorias_v1', r => r.fulfill({ status: 503, headers: { 'Access-Control-Allow-Origin': '*' }, contentType: 'application/json', body: '{"error":"simulado"}' }))
    await ep.goto(base + '/?modo=directo'); await ep.waitForFunction(() => window.h1Error === true)
    assert.equal(await ep.locator('article').count(), 0); out.comprobaciones++
    await errorCtx.close()
    await writeFile(carpeta + '/browser-' + fase + '.json', JSON.stringify(out, null, 2))
    console.log(JSON.stringify(out))
} finally { await writeFile(carpeta + '/browser-' + fase + '.json', JSON.stringify(out, null, 2)); await browser.close() }
