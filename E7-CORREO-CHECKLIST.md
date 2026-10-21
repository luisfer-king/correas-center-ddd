# E7 — contenido de correos CRM

- Alcance: región de contenido de `send-crm-email/contenido.ts`; aplicar `ui-consistency:implementing` y la referencia E6 aprobada `presentarCorreoMarca`. No duplicar HTML ni modificar transporte.
- Reutilizar paleta, tablas de presentación, estilos inline, ancho fluido y escape interno de E6; campos apilados, mensaje separado y acciones del helper.
- Lead: distinguir asignación inicial y cambio de responsable en título/asunto; mostrar identificador, empresa, responsable, estado, contacto y resumen. Acción obligatoria “Abrir lead en portal”; indicar inicio de sesión, permisos y consulta de la asignación actual en el portal.
- Suscripción: empresa, confirmación en 24 horas, sin activación antes de confirmar; acciones obligatorias “Confirmar suscripción” y “Dar de baja”. Sin bienvenida adicional.
- Cada texto `unknown` requiere string y límite de longitud; rechazar objetos, razón desconocida y enlaces faltantes/no admitidos. Alternativa de texto con la misma información y enlaces.
- Revisión independiente estática completada, sin hallazgos; el propietario confirmó recepción de ambos correos y funcionamiento correcto en respuesta a la revisión de presentación. La tarea de contenido no envió correos ni modificó SMTP, handlers, base de datos o frontend.

Lectura acotada al helper E6 aprobado. La solicitud define contenido y acciones; la referencia resuelve presentación y escape. La revisión global del correo fue confirmada por el propietario; no inferir revisión móvil ni de otros clientes no especificados.
