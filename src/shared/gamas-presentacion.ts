interface Ordenado { id:string; orden:number }
interface Agrupable extends Ordenado { grupoId:string|null }
interface Grupo extends Ordenado { nombre:string }

const comparar=(a:Ordenado,b:Ordenado)=>a.orden-b.orden||(a.id<b.id?-1:a.id>b.id?1:0)

/** Orden de presentación; nunca cambia asociaciones, estados ni arrays de origen. */
export function ordenarGruposGama<T extends Ordenado>(grupos:readonly T[]):T[] {
 return [...grupos].sort(comparar)
}
export function agruparElementosGama<T extends Agrupable,G extends Grupo>(elementos:readonly T[],grupos:readonly G[]):{grupo:G|null;elementos:T[]}[] {
 const ordenados=ordenarGruposGama(grupos),porId=new Map(ordenados.map(g=>[g.id,g])),porGrupo=new Map<string|null,T[]>()
 for(const elemento of elementos){const id=elemento.grupoId&&porId.has(elemento.grupoId)?elemento.grupoId:null;const lote=porGrupo.get(id)??[];lote.push(elemento);porGrupo.set(id,lote)}
 return [...ordenados.map(grupo=>({grupo:grupo as G|null,elementos:(porGrupo.get(grupo.id)??[]).sort(comparar)})),{grupo:null,elementos:(porGrupo.get(null)??[]).sort(comparar)}].filter(g=>g.elementos.length>0)
}
export function ordenarElementosGama<T extends Agrupable,G extends Grupo>(elementos:readonly T[],grupos:readonly G[]):T[] {
 return agruparElementosGama(elementos,grupos).flatMap(g=>g.elementos)
}
