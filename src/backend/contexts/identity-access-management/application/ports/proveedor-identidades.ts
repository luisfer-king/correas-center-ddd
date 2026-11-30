import type { DatosToken } from './servicio-tokens.js'

export interface ProveedorIdentidades {
    iniciar(email: string, password: string): Promise<{ token: string; claims: DatosToken; email: string }>
    comprobar(token: string): Promise<DatosToken>
    cerrar(token: string): Promise<void>
    sincronizar(datos: { id: string; email: string; hash?: string; password?: string; verificado: boolean; activo: boolean }): Promise<void>
    verificarClave(id: string, email: string, password: string): Promise<boolean>
    solicitarRecuperacion(email: string): Promise<string>
    protegerRecuperacion(comprobante: string): string
    comprobarRecuperacion(code: string, verificador: string): Promise<string>
}
