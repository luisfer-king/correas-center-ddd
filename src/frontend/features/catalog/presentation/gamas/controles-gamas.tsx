import type { ReactNode } from 'react'
export const entrada='w-full rounded border border-neutral-300 bg-white p-2 text-neutral-900 dark:border-neutral-600 dark:bg-neutral-900 dark:text-neutral-100'
const baseBoton='rounded border border-neutral-300 px-3 py-2 text-sm disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-700 dark:border-neutral-600 dark:focus-visible:outline-red-400'
export const boton=baseBoton+' bg-white text-neutral-950 hover:bg-neutral-100 dark:bg-neutral-800 dark:text-neutral-100 dark:hover:bg-neutral-700'
export const primario=baseBoton+' bg-red-700 text-white hover:bg-red-800'
export function Campo({nombre,children}:{nombre:string;children:ReactNode}) {return <label className="block space-y-1 text-sm"><span className="font-medium">{nombre}</span>{children}</label>}
export const opcional=(valor:unknown)=>typeof valor==='string'&&valor.trim()?valor.trim():null
export type OpcionesEjecucionGama={alError:(mensaje:string)=>void;vigente:()=>boolean}
export type EjecutarGama=(accion:()=>Promise<unknown>,mensaje:string,opciones?:OpcionesEjecucionGama)=>Promise<boolean>
