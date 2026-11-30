import { useState, type ImgHTMLAttributes } from 'react'

import { derivadaInicial } from './derivada-inicial'
/** La fuente es pública y el original sigue siendo fallback; nunca cambia la referencia de BD. */
export function ImagenInicial({ src, tipo, onError, ...props }: ImgHTMLAttributes<HTMLImageElement> & { src: string; tipo: 'banner' | 'logo' }) {
  const [fallo, setFallo] = useState(false)
  return <picture>
    {!fallo && <source media="(max-width: 639px)" srcSet={derivadaInicial(src, tipo, tipo === 'banner' ? 960 : 192)} />}
    <img {...props} src={fallo ? src : derivadaInicial(src, tipo, tipo === 'banner' ? 1600 : 320)} onError={e => {
      if (!fallo && derivadaInicial(src, tipo, 1600) !== src) setFallo(true)
      else onError?.(e)
    }} />
  </picture>
}
