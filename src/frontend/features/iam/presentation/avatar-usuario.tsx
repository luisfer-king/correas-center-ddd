import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'
import { UserRound } from 'lucide-react'
import { iamApi } from '../api/cliente-iam'
import { crearColaAvatares, inicialesPerfil } from './cola-avatares'

type Fuente = { scope: object; obtener: ReturnType<typeof crearColaAvatares> }
const Contexto = createContext<Fuente | null>(null)
function crearFuente(identidad: string, revision: number) {
    const controladores = new Set<AbortController>()
    let activo = true
    return { scope: { identidad, revision }, iniciar: () => { activo = true },
        cerrar: () => { activo = false; controladores.forEach(c => c.abort()) },
        obtener: crearColaAvatares(async ids => {
            if (!activo) throw new Error('Lectura descartada')
            const controlador = new AbortController()
            controladores.add(controlador)
            try { return await iamApi.consultarAvatares(ids, { signal: controlador.signal }) }
            finally { controladores.delete(controlador) }
        }) }
}
export function ProveedorAvatares({ identidad, revision, children }: { identidad: string; revision: number; children: ReactNode }) {
    const fuente = useMemo(() => crearFuente(identidad, revision), [identidad, revision])
    useEffect(() => {
        fuente.iniciar()
        return () => fuente.cerrar()
    }, [fuente])
    return <Contexto.Provider value={fuente}>{children}</Contexto.Provider>
}
export function AvatarUsuario({ id, nombreCompleto, avatarUrl, tamano = 'mediano', previa }: {
    id?: string; nombreCompleto?: string; avatarUrl?: string | null; tamano?: 'pequeno' | 'mediano' | 'grande'; previa?: string | null
}) {
    const fuente = useContext(Contexto)
    const [imagen, setImagen] = useState<{ scope: object; clave: string; src?: string }>({ scope: {}, clave: '' })
    const [fallida, setFallida] = useState<string>()
    const clave = (id ?? '') + ':' + (avatarUrl ?? '')
    useEffect(() => {
        let vigente = true
        if (fuente && id && avatarUrl) void fuente.obtener(id, avatarUrl).then(src => {
            if (vigente) setImagen({ scope: fuente.scope, clave, src })
        })
        return () => { vigente = false }
    }, [fuente, id, avatarUrl, clave])
    const src = previa !== undefined ? previa ?? undefined : fuente && imagen.scope === fuente.scope && imagen.clave === clave ? imagen.src : undefined
    const iniciales = inicialesPerfil(nombreCompleto)
    return <span className={'iam-avatar iam-avatar-' + tamano} role="img" aria-label={'Foto de perfil de ' + (nombreCompleto?.trim() || 'usuario')}>
        {src && fallida !== src ? <img src={src} alt="" onError={() => setFallida(src)} /> :
            iniciales ? <span aria-hidden="true">{iniciales}</span> : <UserRound aria-hidden="true" />}
    </span>
}
