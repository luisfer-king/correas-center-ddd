import assert from 'node:assert/strict'
import { mkdir, writeFile } from 'node:fs/promises'
import { createHash } from 'node:crypto'
import { clienteH1 } from './entorno.js'
import { lecturaActual, lecturaRpc } from './adaptadores.js'
import type { ConsultaPaginaPublica } from '../../src/shared/publico/comun.js'

const carpeta = 'backup/fase85/h1-20261106'
await mkdir(carpeta, { recursive: true })
const { db, config, metricas, reiniciar } = clienteH1()
const actual = lecturaActual(db), rpc = lecturaRpc(db)
const directo = async (p: ConsultaPaginaPublica | object) => {
    const r = await fetch(config.api + '/rest/v1/rpc/cc_h1_categorias_v1', { method: 'POST', headers: { apikey: config.publishableKey, 'Content-Type': 'application/json' }, body: JSON.stringify({ p }), signal: AbortSignal.timeout(20000), cache: 'no-store' })
    if (!r.ok) throw Object.assign(new Error('RPC no disponible'), { estado: r.status })
    return r.json()
}
const evidencia = { fecha: new Date().toISOString(), entorno: 'Windows desarrollo, Postgres remoto ensayo; no Plesk', comparaciones: 0, seguridad: 0, muestras: [] as object[], hash: '' }
try {
    const rol = await db.$queryRaw<{ role: string }[]>`SELECT current_user AS role`
    assert.equal(rol[0].role, 'cc_operativo_runtime')
    const p = { limite: 100, desplazamiento: 0 }
    const datos = await actual(p)
    const canon = (d: unknown): string => JSON.stringify(d, (_k, v) => v && typeof v === 'object' && !Array.isArray(v) ? Object.fromEntries(Object.entries(v).sort(([a],[b]) => a.localeCompare(b))) : v)
    evidencia.hash = createHash('sha256').update(canon(datos)).digest('hex')
    const primero = datos.items.find(c => c.detalleDisponible)!
    assert.ok(primero)
    const casos: ConsultaPaginaPublica[] = [p, { limite: 3, desplazamiento: 1 }, { limite: 3, desplazamiento: 10000 }, { limite: 8, desplazamiento: 0, q: primero.nombre.slice(0, 3) }, { limite: 5, desplazamiento: 0, productoSlug: primero.producto.slug, slug: primero.slug }]
    for (const c of casos) {
        const a = await actual(c), b = await rpc(c), d = await directo(c)
        if (canon(a) !== canon(b) || canon(a) !== canon(d)) {
            await writeFile(carpeta + '/diferencia-privada.json', JSON.stringify({ c, a, b, d }, null, 2))
            throw Error('Diferencia de contrato; revisar evidencia privada, sin modificar datos')
        }
        evidencia.comparaciones++
    }
    for (const entrada of [{ limite: 101 }, { empresaId: 2 }, { actorId: 'arbitrario' }, { q: '' }, { slug: '../x' }, { limite: null }]) {
        await assert.rejects(directo(entrada), (e: unknown) => (e as {estado?: number}).estado === 400); evidencia.seguridad++
    }
    // Una columna privada nunca se consulta ni se guarda; solo se comprueba el rechazo.
    const privado = await fetch(config.api + '/rest/v1/categorias?select=id&limit=1', { headers: { apikey: config.publishableKey, 'Accept-Profile': 'cc_catalogo' }, signal: AbortSignal.timeout(10000) })
    assert.equal(privado.status, 406); evidencia.seguridad++
    for (let i = 0; i < 5; i++) {
        // Orden rotatorio para no beneficiar siempre al último con conexiones calientes.
        const variantes = i % 2 ? ['directo', 'rpc', 'actual'] : ['actual', 'rpc', 'directo']
        for (const variante of variantes) {
            reiniciar(); const t = performance.now()
            const resultado = variante === 'actual' ? await actual(p) : variante === 'rpc' ? await rpc(p) : await directo(p)
            const ms = Math.round(performance.now() - t)
            evidencia.muestras.push({ variante, muestra: i + 1, ms, ...metricas(), items: resultado.items.length, bytes: Buffer.byteLength(JSON.stringify(resultado)) })
        }
    }
    await writeFile(carpeta + '/api-resultados.json', JSON.stringify(evidencia, null, 2))
    console.log(JSON.stringify(evidencia))
} catch (e) {
    await writeFile(carpeta + '/fallo-api.txt', e instanceof Error ? e.message : 'Error saneado')
    console.error('Verificación H1 detenida: revisar evidencia privada; sin escrituras de negocio')
    process.exitCode = 1
} finally { await db.$disconnect() }
