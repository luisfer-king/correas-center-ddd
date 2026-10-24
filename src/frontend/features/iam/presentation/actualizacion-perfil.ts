import type { UsuarioIam } from '../api/tipos-iam'
export const EVENTO_PERFIL_ACTUALIZADO = 'iam:perfil-actualizado'
export function notificarPerfilActualizado(usuario: UsuarioIam) {
    window.dispatchEvent(new CustomEvent<UsuarioIam>(EVENTO_PERFIL_ACTUALIZADO, { detail: usuario }))
}
