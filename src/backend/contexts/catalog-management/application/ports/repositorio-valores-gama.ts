import type { ValorGama } from '../../domain/valor-gama.js'
import type { ValorTecnico } from '../../domain/valor-tecnico.js'
export type CambioValorPersistido = { filaId: bigint; columnaId: bigint; valor: ValorTecnico | null }
export interface RepositorioValoresGama {
  guardarLote(cambios: readonly CambioValorPersistido[]): Promise<void>
  listar(): Promise<readonly ValorGama[]>
  poner(filaId: bigint, columnaId: bigint, valor: ValorTecnico): Promise<ValorGama>
  quitar(filaId: bigint, columnaId: bigint): Promise<void>
}
