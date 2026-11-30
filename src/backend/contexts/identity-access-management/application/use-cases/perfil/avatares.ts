import { uuid } from '../../../domain/iam-values.js'
import type { AlmacenAvatares, RepositorioAvatares } from '../../ports/avatares.js'

export class Avatares {
    constructor(private readonly perfiles: RepositorioAvatares, private readonly archivos: AlmacenAvatares) {}

    async guardar(actor: string, destino: string, propio: boolean, imagen: string | null, version: string) {
        uuid(actor); uuid(destino)
        const fecha = new Date(version)
        if (!Number.isFinite(fecha.getTime()) || fecha.toISOString() !== version) throw new Error('Versión de avatar inválida')
        const perfil = await this.perfiles.comprobar(actor, destino, propio)
        if (perfil.actualizadoEn.getTime() !== fecha.getTime()) throw new Error('Perfil modificado por otra operación; vuelve a cargarlo')
        // La transferencia/verificación nunca retiene una transacción SQL.
        const referencia = imagen === null ? null : await this.archivos.guardar(imagen)
        // Revalidar permiso y versión después de la transferencia: no sobrescribir concurrentes.
        return this.perfiles.asociar(actor, destino, propio, referencia, fecha)
    }

    async consultar(actor: string, ids: string[]) {
        if (!ids.length || ids.length > 50) throw new Error('Solicitud de avatares inválida')
        const filas = await this.perfiles.consultar(uuid(actor), [...new Set(ids.map(uuid))])
        const imagenes: { usuarioId: string; referencia: string; base64: string }[] = []
        // Un único lote de perfiles; concurrencia de Storage limitada, no N consultas SQL.
        for (let i = 0; i < filas.length; i += 4) {
            await Promise.all(filas.slice(i, i + 4).map(async fila => {
                if (!fila.avatarUrl) return
                try { imagenes.push({ usuarioId: fila.id, referencia: fila.avatarUrl, base64: await this.archivos.leer(fila.avatarUrl) }) }
                catch { /* Referencia antigua/inaccesible: mostrar iniciales, sin filtrar detalles. */ }
            }))
        }
        return { imagenes }
    }
}
