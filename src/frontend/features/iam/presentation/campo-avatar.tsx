import { useEffect, useId, useRef, useState } from 'react'
import { AvatarUsuario } from './avatar-usuario'
export type BorradorAvatar = { base64: string | null; previa: string | null } | undefined
export function CampoAvatar({ nombreCompleto, id, avatarUrl, borrador, cambiar, bloqueado, actividad }: {
    nombreCompleto: string; id?: string; avatarUrl?: string | null; borrador: BorradorAvatar;
    cambiar: (valor: BorradorAvatar) => void; bloqueado?: boolean; actividad?: (leyendo: boolean) => void
}) {
    const identificador = useId()
    const intento = useRef(0)
    const [error, setError] = useState('')
    const [leyendo, setLeyendo] = useState(false)
    useEffect(() => () => { intento.current++ }, [])
    async function seleccionar(archivo?: File) {
        if (!archivo) return
        const actual = ++intento.current
        setError('')
        if (!['image/png', 'image/jpeg', 'image/webp'].includes(archivo.type) || archivo.size > 2 * 1024 * 1024 || !archivo.size) {
            setLeyendo(false); actividad?.(false)
            setError('Selecciona una foto PNG, JPG o WebP de hasta 2 MB.'); return
        }
        setLeyendo(true); actividad?.(true)
        try {
            const previa = await new Promise<string>((resolve, reject) => {
                const lector = new FileReader()
                lector.onload = () => resolve(String(lector.result))
                lector.onerror = () => reject(new Error('Lectura fallida'))
                lector.readAsDataURL(archivo)
            })
            if (intento.current === actual) cambiar({ previa, base64: previa.slice(previa.indexOf(',') + 1) })
        } catch { if (intento.current === actual) setError('No se pudo leer la foto. La selección anterior se conserva.') }
        finally { if (intento.current === actual) { setLeyendo(false); actividad?.(false) } }
    }
    return <div className="iam-avatar-campo">
        <AvatarUsuario id={id} nombreCompleto={nombreCompleto} avatarUrl={avatarUrl} previa={borrador?.previa} tamano="grande" />
        <label htmlFor={identificador} className="text-sm font-medium">Foto de perfil</label>
        <input id={identificador} type="file" accept="image/png,image/jpeg,image/webp" disabled={bloqueado}
            aria-describedby={identificador + '-ayuda' + (error ? ' ' + identificador + '-error' : '')} aria-invalid={Boolean(error)}
            onChange={e => { void seleccionar(e.target.files?.[0]); e.target.value = '' }} />
        <p id={identificador + '-ayuda'} className="text-sm text-neutral-600">PNG, JPG o WebP, hasta 2 MB y 24 megapíxeles. La vista previa se guarda solo al confirmar.</p>
        {leyendo && <p role="status" className="text-sm">Preparando vista previa…</p>}
        {error && <p id={identificador + '-error'} role="alert" className="text-sm text-red-700">{error}</p>}
        <div className="flex flex-wrap gap-3">
            <button type="button" disabled={bloqueado || (!avatarUrl && !borrador?.base64)} className="rounded border px-3 py-2 text-sm disabled:opacity-50"
                onClick={() => { intento.current++; setLeyendo(false); actividad?.(false); setError(''); cambiar({ base64: null, previa: null }) }}>Quitar foto</button>
            {borrador !== undefined && <button type="button" disabled={bloqueado} className="rounded border px-3 py-2 text-sm"
                onClick={() => { intento.current++; setLeyendo(false); actividad?.(false); setError(''); cambiar(undefined) }}>Descartar selección</button>}
        </div>
    </div>
}
