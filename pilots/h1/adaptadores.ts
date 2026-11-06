import type { PrismaClient } from '../../src/backend/generated/prisma/client.js'
import { LeerCategorias } from '../../src/backend/contexts/catalog-management/application/use-cases/publico/leer-categorias.js'
import { PrismaPublicoCategorias } from '../../src/backend/contexts/catalog-management/infrastructure/prisma-publico-categorias.js'
import { PrismaPublicoEmpresa } from '../../src/backend/contexts/commercial/infrastructure/prisma-publico-empresa.js'
import { PrismaPublicoAccesoDetalle } from '../../src/backend/contexts/content-management-system/infrastructure/prisma-publico-acceso-detalle.js'
import type { ConsultaPaginaPublica, PaginaPublica } from '../../src/shared/publico/comun.js'
import type { CategoriaPublica } from '../../src/shared/publico/catalogo.js'
import { EmpresaNoPublicada } from '../../src/backend/shared/application/lectura-publica.js'

export function lecturaActual(db: PrismaClient) {
    const caso = new LeerCategorias(new PrismaPublicoEmpresa(db), new PrismaPublicoCategorias(db), new PrismaPublicoAccesoDetalle(db))
    return (entrada: ConsultaPaginaPublica) => caso.ejecutar(1n, entrada)
}

/** Solo se llama desde el servidor piloto, con el mismo rol runtime limitado. */
export function lecturaRpc(db: PrismaClient) {
    return async (entrada: ConsultaPaginaPublica) => {
        try {
            const [fila] = await db.$queryRaw<{ datos: PaginaPublica<CategoriaPublica> }[]>`
                SELECT public.cc_h1_categorias_v1(${JSON.stringify(entrada)}::jsonb) AS datos`
            return fila.datos
        } catch (error) {
            const e = error as { code?: string; meta?: { code?: string; driverAdapterError?: { cause?: { originalCode?: string } } } }
            const code = e.meta?.driverAdapterError?.cause?.originalCode ?? e.meta?.code ?? e.code
            if (code === 'PT404') throw new EmpresaNoPublicada()
            if (code === 'PT400') throw Object.assign(new Error('Solicitud inválida'), { statusCode: 400 })
            throw error // Detalles inesperados nunca se serializan en el servidor piloto.
        }
    }
}
