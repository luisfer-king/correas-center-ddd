import { randomUUID, createHash } from 'node:crypto'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { resolve } from 'node:path'
import sharp from 'sharp'
import { createClient } from '@supabase/supabase-js'
import type { AlmacenAvatares } from '../application/ports/avatares.js'
import { ImagenInvalida, normalizarImagen } from '../../../shared/imagenes/almacen-imagenes.js'
import { BUCKET_PRIVADO, URL_STORAGE } from '../../../shared/imagenes/supabase-imagenes.js'

const patron = /^iam\/avatares\/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\.png$/
const sha = (datos: Buffer) => createHash('sha256').update(datos).digest('hex')
export async function normalizarAvatar(base64: string) {
    if (base64.length > 2796204 || Buffer.byteLength(base64, 'base64') > 2 * 1024 * 1024)
        throw new ImagenInvalida('La foto debe ocupar hasta 2 MB.')
    const datos = await normalizarImagen(base64) // Decodificación real, formatos estáticos, límite24MP, metadatos retirados.
    return sharp(datos).resize({ width: 256, height: 256, fit: 'inside', withoutEnlargement: true }).png().toBuffer()
}

export class ArchivosAvatares implements AlmacenAvatares {
    constructor(private readonly env: NodeJS.ProcessEnv = process.env) {}
    private sdk() {
        if (this.env.SUPABASE_URL !== URL_STORAGE || !this.env.SUPABASE_SECRET_KEY) throw new Error('Almacén privado de avatares no disponible')
        return createClient(URL_STORAGE, this.env.SUPABASE_SECRET_KEY, {
            auth: { persistSession: false, autoRefreshToken: false },
            global: { fetch: (url, init) => fetch(url, { ...init, signal: AbortSignal.timeout(30000) }) },
        })
    }
    private get remoto() { return this.env.IAM_DATABASE_TARGET === 'operativo' }
    private ruta(referencia: string) {
        if (!patron.test(referencia)) throw new Error('Referencia de avatar no válida')
        // Fuera de public/release. El modo local habitual no necesita Supabase.
        return resolve(this.env.IAM_AVATARES_DIR ?? 'backup/archivos-locales-iam', referencia)
    }
    async guardar(base64: string) {
        const datos = await normalizarAvatar(base64)
        const referencia = `iam/avatares/${randomUUID()}.png`
        if (this.remoto) {
            const sdk = this.sdk()
            const { data: bucket, error: errorBucket } = await sdk.storage.getBucket(BUCKET_PRIVADO)
            if (errorBucket || !bucket || bucket.public) throw new Error('Almacén privado de avatares no disponible')
            const { error } = await sdk.storage.from(BUCKET_PRIVADO).upload(referencia, datos, {
                contentType: 'image/png', upsert: false, cacheControl: '0',
            })
            if (error) throw new Error('No se pudo guardar la foto. La foto anterior se conserva.')
        } else {
            const ruta = this.ruta(referencia)
            await mkdir(resolve(ruta, '..'), { recursive: true })
            await writeFile(ruta, datos, { flag: 'wx' })
        }
        const lectura = Buffer.from(await this.leer(referencia), 'base64')
        if (sha(lectura) !== sha(datos)) throw new Error('No se pudo verificar la foto. La foto anterior se conserva.')
        return referencia
    }
    async leer(referencia: string) {
        if (!patron.test(referencia)) throw new Error('Referencia de avatar no válida')
        if (!this.remoto) return (await readFile(this.ruta(referencia))).toString('base64')
        const { data, error } = await this.sdk().storage.from(BUCKET_PRIVADO).download(referencia)
        if (error || !data) throw new Error('Foto no disponible')
        return Buffer.from(await data.arrayBuffer()).toString('base64')
    }
}
