import type { TxCatalogo } from './operaciones-catalogo.js'
import { tablaSql } from '../../../sql-operativo.js'
import type { CambioValorPersistido, RepositorioValoresGama } from '../application/ports/repositorio-valores-gama.js'
import type { ValorTecnico } from '../domain/valor-tecnico.js'
import { idGama } from '../domain/gama-values.js'
import { aValorGama, datosValorTecnico } from './mappers/valor-gama.js'
export class PrismaValoresGama implements RepositorioValoresGama {
  constructor(private readonly tx: TxCatalogo, private readonly gamaId: bigint, private readonly cuando: Date) {}
  /** Se valida todo antes de escribir. El lote usa la transacción/lock/version de su UoW. */
  async guardarLote(cambios: readonly CambioValorPersistido[]) {
    if (!cambios.length || cambios.length > 1000) throw new Error('Lote de valores inválido')
    const claves = new Set<string>()
    for (const c of cambios) {
      idGama(c.filaId); idGama(c.columnaId)
      const clave = c.filaId + ':' + c.columnaId
      if (claves.has(clave)) throw new Error('Celda duplicada en la operación')
      claves.add(clave)
    }
    const [filas, columnas] = await Promise.all([
      this.tx.filaGama.findMany({ where: { id: { in: [...new Set(cambios.map(c => c.filaId))] }, gamaId: this.gamaId, estado: { not: 'eliminado' } }, select: { id: true } }),
      this.tx.columnaGama.findMany({ where: { id: { in: [...new Set(cambios.map(c => c.columnaId))] }, gamaId: this.gamaId, estado: { not: 'eliminado' } }, select: { id: true, tipoDato: true } }),
    ])
    const permitidas = new Set(filas.map(f => f.id)), tipos = new Map(columnas.map(c => [c.id, c.tipoDato]))
    for (const c of cambios) {
      const tipo = tipos.get(c.columnaId)
      if (!permitidas.has(c.filaId) || tipo === undefined) throw new Error('Fila o columna no disponible en la gama')
      c.valor?.exigirTipo(tipo)
    }
    const altas = cambios.filter(c => c.valor !== null).map(c => {
      const dato = c.valor!.datos
      return { fila_id: c.filaId.toString(), columna_id: c.columnaId.toString(), gama_id: this.gamaId.toString(), tipo_dato: dato.tipo,
        valor_texto: dato.tipo === 'texto' ? dato.valor : null, valor_numero: dato.tipo === 'numero' ? dato.valor : null,
        valor_booleano: dato.tipo === 'booleano' ? dato.valor : null, creado_en: this.cuando.toISOString(), actualizado_en: this.cuando.toISOString() }
    })
    const bajas = cambios.filter(c => c.valor === null).map(c => ({ fila_id: c.filaId.toString(), columna_id: c.columnaId.toString() }))
    // Identificadores de tabla solo de allowlist; JSON siempre como parámetro. Decimal no pasa por Number.
    if (altas.length) await this.tx.$executeRaw`
      INSERT INTO ${tablaSql('valores_gama')} (fila_id,columna_id,gama_id,tipo_dato,valor_texto,valor_numero,valor_booleano,creado_en,actualizado_en)
      SELECT fila_id,columna_id,gama_id,tipo_dato,valor_texto,valor_numero,valor_booleano,creado_en,actualizado_en
      FROM jsonb_populate_recordset(NULL::${tablaSql('valores_gama')}, ${JSON.stringify(altas)}::jsonb)
      ON CONFLICT (fila_id,columna_id) DO UPDATE SET tipo_dato=EXCLUDED.tipo_dato,valor_texto=EXCLUDED.valor_texto,
        valor_numero=EXCLUDED.valor_numero,valor_booleano=EXCLUDED.valor_booleano,actualizado_en=EXCLUDED.actualizado_en
    `
    if (bajas.length) await this.tx.$executeRaw`
      DELETE FROM ${tablaSql('valores_gama')} v
      USING jsonb_to_recordset(${JSON.stringify(bajas)}::jsonb) AS d(fila_id bigint,columna_id bigint)
      WHERE v.gama_id=${this.gamaId} AND v.fila_id=d.fila_id AND v.columna_id=d.columna_id
    `
  }
  async listar() { return (await this.tx.valorGama.findMany({ where: { gamaId: this.gamaId }, orderBy: [{ filaId:'asc' },{ columnaId:'asc' }] })).map(aValorGama) }
  private async padres(filaId: bigint, columnaId: bigint) {
    const fila=await this.tx.filaGama.findFirst({ where:{id:idGama(filaId),gamaId:this.gamaId,estado:{not:'eliminado'}},select:{id:true} })
    const columna=await this.tx.columnaGama.findFirst({ where:{id:idGama(columnaId),gamaId:this.gamaId,estado:{not:'eliminado'}},select:{tipoDato:true} })
    if (!fila || !columna) throw new Error('Fila o columna no disponible en la gama')
    return columna
  }
  async poner(filaId: bigint,columnaId: bigint,valor: ValorTecnico) {
    const columna=await this.padres(filaId,columnaId); valor.exigirTipo(columna.tipoDato)
    const data={...datosValorTecnico(valor),actualizadoEn:this.cuando}
    const f=await this.tx.valorGama.upsert({where:{filaId_columnaId:{filaId,columnaId}},create:{...data,filaId,columnaId,gamaId:this.gamaId,creadoEn:this.cuando},update:data})
    return aValorGama(f)
  }
  async quitar(filaId: bigint,columnaId: bigint) {
    await this.padres(filaId,columnaId)
    await this.tx.valorGama.deleteMany({where:{filaId,columnaId,gamaId:this.gamaId}})
  }
}
