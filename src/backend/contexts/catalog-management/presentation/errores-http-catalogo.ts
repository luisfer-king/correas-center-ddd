import {ConflictoMarcasCategoria} from '../domain/marcas-categoria.js'
import { estadoErrorGamas } from './errores-gamas.js'
import type { FastifyInstance } from 'fastify'
export function registrarErroresCatalogo(app: FastifyInstance) {
  app.setErrorHandler((error, request, reply) => {
    const fallo = error as Error & { validation?: unknown; code?: string; statusCode?: number }
    if (fallo.statusCode === 429) return reply.code(429).send({ error: 'Demasiadas solicitudes' })
    if (fallo.code === 'P2028' && /transaction.*(expired|timeout)|expired transaction/i.test(fallo.message)) {
      request.log.error({ evento: 'error_contexto', codigo: 'P2028', transaccionVencida: true }, 'Fallo Catálogo')
      return reply.code(503).send({ error: 'No se pudo completar el guardado a tiempo. Recarga y comprueba el estado antes de volver a intentarlo.' })
    }
    if(fallo instanceof ConflictoMarcasCategoria)return reply.code(409).send({error:fallo.message})
    if(fallo.code==='P2010'&&/categoria_marca_dependencia/.test(fallo.message))return reply.code(409).send({error:'Retira primero las marcas de las categorías dependientes; no se modificó la asociación del producto.'})
    const estadoGamas = estadoErrorGamas(fallo.message)
    if (estadoGamas) return reply.code(estadoGamas).send({ error: fallo.message })
    if (fallo.statusCode === 413) return reply.code(413).send({error:'Solicitud demasiado grande'})
    if (Array.isArray(fallo.validation) && fallo.validation.some(v => v.instancePath === '/codigo' && v.keyword === 'pattern')) return reply.code(400).send({ error: 'Código inválido: usa de 1 a 80 caracteres a–z, 0–9, guion o guion bajo, empezando con letra o número. Sin tildes ni ñ.' })
    if (fallo.message==='Solicitud invalida'||fallo.message==='Solicitud inválida') return reply.code(400).send({error:'Solicitud inválida'})
    if (fallo.validation || fallo.statusCode === 400 || /^(Slug|Orden|ID|Página|Decimal|Fecha|Número|Nombre|Tipo|Capacidades|Versión).*inválid/.test(fallo.message) || /(obligatorio|incompatible)$/.test(fallo.message)) return reply.code(400).send({ error: 'Solicitud inválida' })
    if (fallo.message === 'Sesión inválida') return reply.code(401).send({ error: fallo.message })
    if (fallo.message === 'Acceso denegado') return reply.code(403).send({ error: fallo.message })
    if (fallo.message === 'Registro no disponible' || fallo.message === 'Asignación no disponible') return reply.code(404).send({ error: fallo.message })
    if (['P2002','P2003','P2034'].includes(fallo.code ?? '') || /(?:modificad[oa] por otra operación|ya registrada|Registro eliminado|Relación eliminada|no está activo|no está inactivo|no activa|no inactiva|Referencia no disponible|misma empresa)/.test(fallo.message)) return reply.code(409).send({ error: 'Operación incompatible con el estado actual' })
    // Diagnóstico técnico acotado: nunca incluir consultas, parámetros ni el mensaje del driver.
    request.log.error({ evento: 'error_contexto',
      codigo: /^P\d{4}$/.test(fallo.code ?? '') ? fallo.code : undefined,
      transaccionVencida: /transaction.*(expired|timeout)|expired transaction/i.test(fallo.message),
    }, 'Fallo Catálogo')
    return reply.code(500).send({ error: 'Error interno' })
  })
}
