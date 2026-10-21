# E6 — región HTML del correo de contacto

- Alcance: solo HTML de `contenidoCorreo` en `supabase/functions/send-contact-email/smtp.ts`; referencia: sus mismos campos y alternativa de texto. No se revisan otras regiones SMTP.
- Contenedor: tablas `role="presentation"`, ancho fluido con máximo 640 px, estilos inline y tipografía de sistema; sin dependencias, imágenes externas, JavaScript ni formularios.
- Encabezado: “Correas Center” y “Nueva consulta desde el sitio web”; rojo, negro y blanco pedidos expresamente por el usuario.
- Datos: Nombre, Empresa, Teléfono y Email apilados, etiquetas claras y separación; conservar valores de respaldo existentes.
- Mensaje: sección separada, saltos de línea conservados, texto largo ajustable; escapar cada dato con `escaparHtml`, sin enlaces derivados del visitante.
- Pie: indicar generación desde el formulario web. Mantener íntegros el texto alternativo, SMTP, cabeceras y destinatarios.
- Revisión independiente antes de cerrar; no ejecutar envíos desde esta tarea. El usuario autoriza un único correo adicional, a cargo del agente principal.

Lectura acotada: una función de contenido y búsqueda de plantillas en su área; sin barrido de otras páginas. La estructura y paleta se resuelven por la solicitud explícita; campos y escape por la referencia existente. La compatibilidad Gmail se prepara por construcción; su renderizado real queda pendiente.
