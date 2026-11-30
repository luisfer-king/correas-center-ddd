import type { EventoAuditoria } from '../../domain/evento-auditoria.js';

export interface RepositorioAuditoria {
    registrar(evento: EventoAuditoria): Promise<void>
    listar(limite: number, antesDeId: bigint | null,
        rango?: { desde: Date | null; hasta: Date | null; q?: string; accion?: string }): Promise<readonly EventoAuditoria[]>
}
