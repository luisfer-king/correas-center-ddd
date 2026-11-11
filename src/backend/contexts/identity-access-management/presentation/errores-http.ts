import type { FastifyInstance } from 'fastify';
import { ImagenInvalida } from '../../../shared/imagenes/almacen-imagenes.js'

export function registrarErroresIam(app: FastifyInstance) {
    app.setErrorHandler((error, request, reply) => {
        const fallo = error as Error & { validation?: unknown; code?: string; statusCode?: number }
        if (error instanceof ImagenInvalida) return reply.code(400).send({ error: error.message })
        if (['Versión de avatar inválida', 'Solicitud de avatares inválida'].includes(fallo.message)) return reply.code(400).send({ error: fallo.message })
        if (['Almacén privado de avatares no disponible', 'No se pudo guardar la foto. La foto anterior se conserva.',
            'No se pudo verificar la foto. La foto anterior se conserva.'].includes(fallo.message)) return reply.code(503).send({ error: fallo.message })
        if (fallo.validation) return reply.code(400).send({ error: 'Solicitud inválida' })
        if ([400,413,415].includes(fallo.statusCode ?? 0)) return reply.code(fallo.statusCode!).send({ error: 'Solicitud inválida' })
        if (fallo.statusCode === 429) return reply.code(429).send({ error: 'Demasiadas solicitudes' })
        const msg = fallo.message
        if(msg === 'Contraseña nueva inválida: Supabase Auth admite hasta 72 bytes UTF-8') return reply.code(400).send({error:msg})
        if (msg === 'Sesión inválida' || msg === 'Credenciales inválidas' || msg === 'Recuperación inválida') {
            return reply.code(401).send({ error: msg })
        }
        if (msg === 'Acceso denegado') return reply.code(403).send({ error: msg })
        if (['Identidad pendiente de sincronización','Proveedor de identidad no disponible'].includes(msg)) {
            return reply.code(503).send({ error: 'Servicio de identidad temporalmente no disponible' })
        }
        if (['Slug inválido', 'Nombre de rol no puede estar vacío', 'Nombre completo no puede estar vacío',
            'Contraseña inicial inválida', 'Contraseña nueva inválida', 'Email inválido', 'UUID inválido',
            'Rango de fechas inválido',
            'ID inválido'].includes(msg)) return reply.code(400).send({ error: 'Solicitud inválida' })
        if (['Rol no encontrado', 'Permiso no encontrado', 'Usuario no encontrado', 'Perfil no encontrado',
            'Rol o permiso no disponible', 'Usuario o rol no disponible'].includes(msg)) {
            return reply.code(404).send({ error: msg })
        }
        if (['Rol del sistema protegido', 'No se pueden retirar permisos del rol del sistema',
            'El rol del sistema es reservado', 'No se puede retirar el último superadministrador activo',
            'Perfil modificado por otra operación; vuelve a cargarlo',
            'Rol modificado por otra operación; vuelve a cargarlo',
            'No se puede renombrar el rol del sistema', 'No se puede retirar permisos del rol del sistema',
            'Solo se puede inactivar un registro activo', 'Solo se puede activar un registro inactivo',
            'Registro eliminado', 'El registro ya está eliminado', 'Rol inexistente o protegido',
            'No se puede asignar un permiso inexistente o inactivo',
            'No se puede asignar un rol inexistente o inactivo',
            'Rol no activo', 'Perfil no activo', 'Permiso ya asignado', 'Permiso no asignado',
            'El perfil ya tiene el rol', 'El perfil no tiene el rol', 'Estado de usuario incompatible',
            'No puedes dar de baja tu propia cuenta'].includes(msg) ||
            (error as { code?: string }).code === 'P2002') {
            return reply.code(409).send({ error: 'Operación en conflicto con el estado actual' })
        }
        if ((error as { code?: string }).code === 'P2034') {
            return reply.code(409).send({ error: 'Modificación concurrente; vuelve a cargar los datos' })
        }
        if (msg === 'Contraseña actual incorrecta') return reply.code(403).send({ error: msg })
        request.log.error({ evento: 'error_contexto' }, 'Fallo IAM')
        return reply.code(500).send({ error: 'Error interno' })
    })
}
