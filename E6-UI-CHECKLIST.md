# E6 — checklist de la región de contacto

- Alcance: bloque final de Inicio y formulario existente compartido con /contact; no rediseñar el resto.
- Referencia: formulario-contacto-publico.tsx y contacto-publico.tsx, mismos campos, consentimiento y componentes.
- Inicio conserva publico-bloque-inicio/publico-inicio-contenedor y reutiliza FormularioContactoPublico; no crear otro formulario.
- Conservar clases captacion-* y sus colores/espaciados existentes; no cambiar temas globales.
- Campos etiquetados, longitudes existentes, consentimiento obligatorio y honeypot; errores en español role=alert. Teléfono (opcional): vacío permitido, required=false; cuando se rellena, mínimo 5 y máximo 40 caracteres.
- Botón/fieldset deshabilitados y guardia síncrona contra doble clic; role=status para éxito sin prometer correo recibido.
- solicitudId UUID técnico, estable ante reintento de la misma consulta, renovado al cambiar datos/tras éxito; no destinatarios/remitente/plantilla desde navegador.
- Mantener datos tras fallo; texto de éxito confirma registro, no entrega SMTP; no mostrar errores del proveedor ni secretos.
- Verificar validaciones/idempotencia con pruebas pertinentes. El usuario autorizó una única prueba real de correo con Gmail, coordinada por el agente principal; este cambio de UI no envía correos ni controla el navegador. Visual pendiente si no hay acceso autorizado.
- Comparar Inicio y /contact juntos; revisión por agente distinto del autor, identificando límites de la evidencia.

Referencia leída: componente form y /contact, contenedor Inicio y cliente HTTP compartido; solo región de contacto. Sin barrido de otras páginas.
