# Fase 5 — Entregable 6: contacto y correo Edge

Estado al 20 de octubre de 2026: implementación realizada; aceptación pendiente de configuración privada y correo real autorizado. No se ha enviado ningún correo de prueba ni comercial.

## Persistencia y reglas

Se conserva la regla existente: bloqueo por empresa/correo y deduplicación de la misma consulta normalizada durante 120 segundos. Una consulta distinta crea un lead nuevo; no se añadió asociación por coincidencia de correo. Los registros anteriores no se reprocesan.

La migración `20261020191846_fase5_entrega6_contacto_outbox` añadió `cc_crm.contacto_solicitudes` (clave UUID y huella del contenido) y `cc_crm.contacto_correos` (outbox). Consulta, lead, clave de solicitud y evento se confirman en una misma transacción. La clave impide repetir una operación después de la ventana de 120 segundos; reutilizarla con otro contenido se rechaza. El formulario conserva una clave y huella en sessionStorage, sin guardar allí los datos personales. El envío de correo ocurre después del commit SQL.

Respaldo previo: `backup/supabase/correas-center-supabase-2026-10-20T19-13-30-992Z-f5356023.dump`. Se verificaron índice, lectura comprimida completa y SHA256; no se restauró aisladamente. No sustituye el respaldo binario de Storage.

## Archivos y despliegue

Cambios en contrato compartido, caso de uso, puerto de recepción, adaptador Prisma y ruta pública de Comercial; despachador en infraestructura y ciclo de vida en app.ts; scripts de arranque operativo, provisión, procesamiento y pruebas. Inicio reutiliza el formulario de contacto; se añadieron idempotencia del navegador y estilos del bloque de Inicio. No se cambió prisma7.config.ts ni las versiones de dependencias.

Función `send-contact-email`, versión 2 ACTIVE en waeagbxknzkygvhpijcq: index.ts, handler.ts, smtp.ts y conexion.ts. El despliegue devolvió cierre de transporte; se comprobó su estado mediante listado, sin repetir el despliegue. verify_jwt=false es deliberado: la función exige su propio Bearer privado de servidor y no acepta destinatario, remitente o plantilla en la petición. POST JSON solo permite eventoId/leaseId. No es una función de envío libre para el navegador.

RLS y revocaciones impiden acceso de anon/authenticated/service_role a las tablas nuevas. cc_operativo_runtime puede registrar/gestionar la cola; no borrarla. cc_contact_mail usa conexión TLS verificada, solo lee la cola y actualiza columnas de resultado; no accede a cuentas IAM ni a contactos. No se usó la conexión de migración en el proceso de correo.

## Configuración pendiente y destinatarios

No se encontraron destinatarios comerciales inequívocos en referencias autorizadas. Se solicitó al propietario el archivo expresamente autorizado o las direcciones/reglas exactas del proyecto anterior. No se adoptó su Gmail como destinatario comercial.

Node lee únicamente CONTACT_MAIL_DISPATCH_ENABLED y CONTACT_EDGE_DISPATCH_KEY desde .env.contactos.local. El despacho está DESACTIVADO (0). La credencial privada de invocación y la credencial SQL exclusiva se generaron y guardaron fuera de Git; no se han instalado todavía en los secretos de Edge.

Variables exclusivas de Edge: CONTACT_EDGE_DISPATCH_KEY, CONTACT_DATABASE_URL, CONTACT_DATABASE_CA, CONTACT_MAIL_MODE, CONTACT_SMTP_HOST, CONTACT_SMTP_USER, CONTACT_SMTP_PASSWORD, CONTACT_MAIL_FROM, CONTACT_TEST_TO_JSON y CONTACT_COMMERCIAL_TO_JSON. Los destinos son listas JSON de direcciones y los decide la configuración del servidor, nunca la petición. Prueba y operación son modos separados; prueba solo admite consultas identificadas como Prueba E6. Deben acordarse proveedor, remitente validado, destinatarios y credencial nueva. No reutilizar contraseñas publicadas.

El archivo privado backup/fase6/edge-secrets.env contiene únicamente la configuración inicial de SQL/invocación/CA/modo, no SMTP ni destinatarios. Tras completar la configuración privadamente, instalar secretos con Supabase CLI autenticada (`supabase secrets set --env-file <archivo-privado> --project-ref waeagbxknzkygvhpijcq`) o panel. En el panel, pegar el PEM real, sin escapes ni comillas del archivo dotenv. No adjuntar esos archivos ni imprimir sus valores. Los Custom Secrets no están disponibles automáticamente en Node.

Se verificó la documentación vigente: Edge bloquea salida SMTP por puertos 25 y 587. El transporte implementado usa TLS implícito en 465 con certificado verificado; falta confirmar que el proveedor real admite esa modalidad. No hay SMTP en Node ni configuración del correo Auth. Fuente: https://supabase.com/docs/guides/functions/limits

## Estados y recuperación

Estados: pendiente, procesando, enviando, aceptado, reintentar, ambiguo, fallido y bloqueado. Máximo tres intentos, espera de cinco minutos, lease de cinco minutos y un evento por ejecución. Si se habilita expresamente el despacho, el backend operativo intenta procesar cada 15 segundos sin solapamiento; `pnpm contactos:procesar` procesa un evento disponible. El entorno local conserva su recepción previa sin outbox remoto.

El fallo anterior al envío puede reintentarse; un resultado incierto después de transmitir el mensaje queda ambiguo y no se reenvía automáticamente. Revisar registros del proveedor usando el Message-ID estable antes de decidir una repetición manual. No se promete entrega exactamente una vez. Aceptado significa aceptación SMTP, no recepción en el buzón. Un fallo de correo no revierte la consulta registrada. La confirmación del formulario dice que la consulta quedó registrada, no que el correo llegó.

## Evidencias

REALES: prueba con SQL remoto y Fastify.inject (sin navegador): doble solicitud concurrente produce un contacto/lead/evento; nueva clave con contenido duplicado conserva el conteo; cambio de contenido bajo la misma clave devuelve 400; consulta diferente crea otro lead según regla anterior. Validación de correo, consentimiento, UUID y rechazo de campo destinatario; honeypot sin inserción. Restricciones/grants del rol SQL exclusivo y denegación a roles Supabase verificados. Se retiraron únicamente fixtures creadas por las pruebas. Resultado privado en backup/fase6/pruebas-operativas.json.

REALES con fallos inducidos: inserción de outbox interrumpida provoca rollback de la transacción real; fallo HTTP inyectado conserva evento para reintento. Se alteraron timestamps de fixtures para simular el paso del tiempo: no fue una espera real. Expiración de lease enviando conduce a ambiguo.

SIMULADAS: cuatro pruebas unitarias del transporte/handler usan socket y base falsos para aceptación, rechazo temporal, conexión interrumpida tras DATA, autorización y lease reutilizado. No contactan un proveedor SMTP. La cuarta comprueba la configuración del rol SQL/pooler y rechazo de destinos/roles/TLS incorrectos. Se corrigió un escape del validador de usuario SQL durante la revisión final, antes de habilitar el despacho. Dos pruebas del helper frontend comprobaron reutilización/cambio de clave sin navegador real.

REAL desplegada: POST sin autorización a la función devuelve 401. Falta invocación autorizada contra Edge con secretos instalados y proveedor real. Comprobación Deno 2.5.6 de tipos aprobada. Typecheck del proyecto y build completo aprobados; paquete conserva 156 versiones e integridades coherentes y exclusión de secretos/datos. Lint dirigido revisado; no se corrigió deuda ajena del lint general (241 errores/5 advertencias previamente registrados).

Revisión UI independiente estática y calibrada: se corrigió jerarquía del título de Inicio para concordar con Contacto. No acredita renderizado, navegación por teclado ni móvil real. Revisión manual pendiente en / y /contact: temas, móvil, validaciones, bloqueo al enviar, conservación tras error y confirmación neutral.

## Pendientes de aceptación y límites

1. Confirmar destinatarios originales, proveedor/remitente y configurar secretos privados; mantener despacho apagado hasta entonces.
2. Autorizar conjuntamente buzón de prueba y mensaje exacto antes de enviar; verificar recepción y contenido en ese buzón. La propuesta de asunto es [PRUEBA E6] Contacto desde Inicio — no es una consulta comercial; no se ha enviado.
3. Comprobar envío autorizado, reintentos y recuperación contra la función y transporte reales; distinguir recepción de aceptación.
4. Revisión visual manual del formulario afectado.

E6 no queda cerrado por estas limitaciones. Se conservan recuperación completa4175 no repetida, expiración remota exacta aplazada, seguridad registrada, compatibilidad real Plesk/Linux y HTTPS, validación integral E9 y respaldo definitivo/restauración AISLADA coordinada PostgreSQL+Storage en E10 antes de producción. No se inició E7 ni se modificaron Plesk, DNS, proyecto antiguo o producción.
