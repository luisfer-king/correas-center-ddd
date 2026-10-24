import type { Perfil } from '../../domain/perfil.js'

export interface AlmacenAvatares {
    guardar(base64: string): Promise<string>
    leer(referencia: string): Promise<string>
}
export interface RepositorioAvatares {
    comprobar(actor: string, destino: string, propio: boolean): Promise<Perfil>
    asociar(actor: string, destino: string, propio: boolean, referencia: string | null, version: Date): Promise<Perfil>
    consultar(actor: string, ids: string[]): Promise<{ id: string; avatarUrl: string | null }[]>
}
