import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { pathToFileURL } from 'node:url'
import { resolve } from 'node:path'
if (!process.env.H1_PLAYWRIGHT_MODULE) throw Error('Falta módulo de navegador ya instalado')
await assert.rejects(fetch('http://127.0.0.1:3016/lectura/actual', { signal: AbortSignal.timeout(1500) }))
const { chromium } = await import(pathToFileURL(resolve(process.env.H1_PLAYWRIGHT_MODULE)).href)
const browser = await chromium.launch({ channel: 'msedge', headless: true })
try {
    const p = await browser.newPage(), solicitudes = []
    p.on('request', r => solicitudes.push(new URL(r.url()).origin))
    await p.goto('http://127.0.0.1:4186/?modo=directo')
    await p.waitForFunction(() => window.h1Ultima?.completaMs !== undefined)
    assert.equal(await p.locator('article').count(), 12)
    assert.equal(solicitudes.includes('http://127.0.0.1:3016'), false)
    await p.getByRole('button', { name: 'Mostrar más' }).click()
    await p.waitForFunction(() => document.querySelectorAll('article').length > 12)
    assert.equal(solicitudes.includes('http://127.0.0.1:3016'), false)
    await p.locator('select[name="modo"]').selectOption('actual')
    await p.getByRole('button', { name: 'Consultar', exact: true }).click()
    await p.waitForFunction(() => window.h1Error === true)
    const resultado = { apiPilotoRealmenteDetenida: true, sinInterceptacion: true, lecturaDirecta: true, paginacion: true, controlNodeFallaSinFallback: true, frontend: 'estático compilado servido por preview local; no portal completo', habitualesInterrumpidos: false }
    await writeFile('backup/fase85/h1-20261106/independencia-real.json', JSON.stringify(resultado,null,2)); console.log(JSON.stringify(resultado))
} finally { await browser.close() }
