import { useEffect, useRef, useState } from 'react'
import type { EjecutarGama } from './controles-gamas'

// Cada montaje es una operación distinta: su respuesta no pertenece al siguiente formulario.
export function useOperacionFormularioGama(ejecutar: EjecutarGama) {
 const [error, setError] = useState('')
 const montado = useRef(true), intento = useRef(0), enCurso = useRef(false)
 useEffect(() => {montado.current = true; return () => {montado.current = false}}, [])
 async function guardar(accion: () => Promise<unknown>, mensaje: string) {
  if (enCurso.current || !montado.current) return false
  enCurso.current = true
  const numero = ++intento.current
  const vigente = () => montado.current && intento.current === numero
  setError('')
  try {
   const resultado = await ejecutar(accion, mensaje, {vigente, alError: detalle => {if (vigente()) setError(detalle)}})
   if (!vigente()) return false
   if (resultado) setError('')
   return resultado
  } finally {enCurso.current = false}
 }
 return {error, guardar}
}
