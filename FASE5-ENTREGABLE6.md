# Fase 5 — Entregable 6: contacto y correo Edge

Estado final: E6 CERRADO dentro del ensayo operativo remoto de desarrollo. Primera recepción real y diseño mejorado en Gmail confirmados por el propietario. Solo ensayo remoto de desarrollo, sin E7 ni cambios en Plesk, Auth SMTP o producción.

## Reglas confirmadas y formulario

El propietario proporcionó las reglas del original, sin necesidad de consultar el ZIP: todas las consultas comerciales se dirigen simultáneamente a ventas@correascenter.com y luis.gallegos@correascenter.com en To, sin condiciones, CC ni BCC. La lista está fijada exclusivamente en destinatarios.ts de Edge, separada del destinatario privado de prueba. El navegador no puede elegir To/CC/BCC/From ni plantilla.

Remitente visible: Correas Center Web. Dirección From explícita y compatible con la cuenta SMTP, sin fallback. Asunto comercial: Nuevo Mensaje de Contacto: {nombre}. Encabezado: Nuevo mensaje desde el sitio web. Incluye nombre, empresa, teléfono, email y mensaje; empresa y teléfono vacíos muestran No especificada / No especificado. Reply-To usa el email validado del visitante. No existe confirmación automática por correo al visitante.

Inicio reutiliza FormularioContactoPublico, compartido con /contact. Nombre/email/mensaje y consentimiento conservan validaciones. El teléfono es opcional por confirmación expresa del propietario; si se informa mantiene mínimo5/máximo40. Se normaliza ausente a cadena vacía, sin cambio de estructura ni asociación de leads. Una guardia previa evita que AJV convierta null/números en vacío aceptable. El formulario deshabilita campos/botón durante envío, conserva datos ante fallo y confirma registro, sin prometer entrega del correo. SessionStorage conserva UUID/huella de reintento, no el cuerpo personal.

## Transacción, migración y respaldo

Se conserva la regla existente: bloqueo por empresa/correo y deduplicación de la misma consulta normalizada durante120segundos. Una consulta distinta crea un lead nuevo; no se inventó asociación por coincidencia de correo. Los contactos anteriores no se reprocesan.

Migración REAL aplicada: 20261020191846_fase5_entrega6_contacto_outbox. Añadió cc_crm.contacto_solicitudes (UUID/huella y referencia a contacto) y cc_crm.contacto_correos (outbox y referencia a contacto/lead). Consulta, lead, clave y evento se confirman en una sola transacción. La misma clave evita repetir fuera de120segundos; reutilizarla con otro contenido se rechaza. No se espera a Edge/SMTP dentro de la transacción.

Respaldo previo: backup/supabase/correas-center-supabase-2026-10-20T19-13-30-992Z-f5356023.dump. Índice, lectura comprimida completa y SHA256 verificados; no restauración aislada. PostgreSQL no incluye binarios de Storage. No se modificaron cc_stage, cc_stage_auth, Auth administrado ni el proyecto antiguo.

## Función, permisos y configuración

send-contact-email ACTIVE, versión16 comprobada en waeagbxknzkygvhpijcq. Fuentes: index.ts, conexion.ts, handler.ts, smtp.ts y destinatarios.ts. Despliegue separado de release/plesk. verify_jwt=false es deliberado: exige Bearer privado del servidor. POST JSON solo permite eventoId/leaseId. No hay CORS para envío desde navegador ni endpoint de devolución de secretos.

RLS y revocaciones niegan las tablas nuevas a PUBLIC/anon/authenticated/service_role. cc_operativo_runtime registra/gestiona la cola, sin DELETE. cc_contact_mail conserva cuenta y privilegios limitados: lectura de outbox y actualización de columnas de resultado, sin cuentas IAM, contactos, DELETE ni modificación del contenido. Conexión SQL con CA y verify-full. No se utiliza credencial de migración/respaldo en Edge o proceso web.

Node solo recibe CONTACT_MAIL_DISPATCH_ENABLED y CONTACT_EDGE_DISPATCH_KEY desde .env.contactos.local. El despacho general permanece DESACTIVADO (0); el backend fue reiniciado de forma controlada para cargar la clave renovada. El entorno local habitual conserva su funcionamiento sin outbox remoto. Las restricciones de producción no se eliminaron.

Secretos exclusivos de Edge: CONTACT_EDGE_DISPATCH_KEY, CONTACT_DATABASE_URL, CONTACT_DATABASE_CA, CONTACT_MAIL_MODE, CONTACT_TEST_TO_JSON, CONTACT_SMTP_HOST, CONTACT_SMTP_USER, CONTACT_SMTP_PASSWORD y CONTACT_MAIL_FROM. CONTACT_MAIL_MODE permanece prueba. CONTACT_TEST_TO_JSON exige un único destinatario privado; no sustituye los comerciales. El propietario confirmó Gmail, contraseña de aplicación nueva y From correspondiente a la cuenta. Esas credenciales SMTP no fueron leídas ni copiadas a Node, Git o compilados.

Se verificó la documentación vigente: Edge bloquea salida por25/587; se usa TLS implícito465 con validación de certificado. Se comprobó realmente el transporte desde Edge con Gmail. Referencias: https://supabase.com/docs/guides/functions/limits y https://support.google.com/mail/answer/7104828 y https://support.google.com/accounts/answer/185833. No se copiaron dependencias ni configuración técnica antiguas.

El correo multipart/alternative contiene texto y HTML escapado; cabeceras UTF-8 segmentadas, destinatarios validados, Reply-To seguro y Message-ID estable por evento. El cuerpo base64 evita inyección SMTP/DATA. No se registran conversación SMTP, contraseña ni excepciones del proveedor.

### Rotación expresamente autorizada

Tras exposición accidental de archivos por el propietario, se renovaron contraseña de cc_contact_mail y clave privada de invocación. Única modificación SQL: ALTER ROLE PASSWORD; no cambio de cuenta ni ampliación de permisos. Se actualizaron .env.contactos.local, backup/fase6/edge-secrets.env y los dos archivos correspondientes de secrets-panel. Los demás secretos, modo y SMTP se conservaron.

La primera ejecución no completó su verificación y se detuvo sin repetir la rotación. Una comprobación posterior REAL confirmó conexión nueva TLS, coherencia entre archivos privados y atributos/privilegios limitados. No se verificó una conexión con la contraseña anterior tras esa interrupción; no declararla probada. Resultado privado: backup/fase6/resultado-rotacion.json. La guardia rotacion-pendiente.env evita repetir a ciegas; contiene los valores NUEVOS para recuperación, nunca incorporarlos a Git.

El propietario confirmó sustitución de ambos Secrets en Supabase. Invocación con clave nueva y UUID inexistente devolvió409, comprobando autenticación/configuración y SQL sin enviar. Los cuatro archivos iniciales y el quinto de destinatario se conservaron privados; para cambios futuros copiar su contenido sin comillas/escapes, con PEM real. No se modificó Auth ni se terminaron sesiones ajenas.

## Procesamiento y fallos

Estados: pendiente, procesando, enviando, aceptado, reintentar, ambiguo, fallido y bloqueado. Máximo3intentos, espera5minutos y lease5minutos. Si se habilita expresamente en desarrollo, el backend procesa un evento cada15segundos sin solapamiento; pnpm contactos:procesar procesa un evento disponible. Actualmente ambos caminos generales están apagados por configuración.

El fallo anterior al envío puede reintentarse; incertidumbre tras DATA queda ambiguo, sin reenvío automático. Revisar registros del proveedor/Message-ID antes de decidir repetición manual. Aceptado significa250SMTP, no recepción. El fallo de correo conserva la consulta; no se promete entrega exactamente una vez.

Para la única prueba autorizada, scripts/contacto-prueba-despachar.ts exige UUID del evento, coincidencia exacta con plan privado, cola general apagada, estado pendiente/intentos0 y actualización condicional exclusiva. Una única petición con X-Contact-Test-Only se rechaza si Edge está en modo comercial. No procesa otros eventos, no repite aceptados y bloquea nuevos intentos automáticos ante resultado incierto.

## Pruebas reales

- Pruebas SQL remotas y Fastify.inject de implementación: doble solicitud concurrente genera1contacto/1lead/1evento; nueva clave con contenido duplicado conserva conteo; misma clave/cuerpo cambiado400; consulta distinta crea otro lead. Email/consentimiento/UUID inválidos y campo To rechazados; honeypot sin inserción. Roles/grants efectivos verificados. Fixtures de esas pruebas retiradas. Resultado privado en backup/fase6/pruebas-operativas.json.
- Recorrido autorizado desde Inicio en Microsoft Edge REAL, headless y perfil temporal aislado, sin controlar Chrome ni perfil del propietario. Se utilizó Playwright-core1.64.1 instalado solo en backup/fase6/herramientas, sin cambiar dependencias/locks del proyecto. Un clic, una solicitud POST, respuesta202 y confirmación visible. Capturas realmente inspeccionadas en1440x1000 y390x844; no desbordamiento horizontal visible. La captura móvil es una porción con scroll, no acredita todos los estados/temas/teclado.
- Revisión REAL adicional en Edge aislado de Inicio y /contact: teléfono vacío permitido y corto rechazado, email inválido rechazado, envío vacío bloqueado con foco en nombre, Tab hacia empresa y foco visible comprobado mediante estilo calculado/:focus-visible, ancho390sin desbordamiento horizontal. CeroPOST adicionales; red interceptada como salvaguarda para abortar cualquier envío accidental, no para simular respuestas de validación. Resultado privado resultado-validaciones-browser.json.
- SQL verificó exactamente1consulta/1lead/1evento y contenido idéntico al aprobado. Email de visitante y Reply-To son el buzón personal autorizado, almacenado solo privadamente; ningún destinatario comercial se usó en esta prueba.
- Envío REAL por Edge/SMTP Gmail: evento aceptado, intentos1, sin otro evento procesado. Conserva la consulta de prueba claramente identificada y su trazabilidad. No se ha limpiado esta consulta mientras se espera la confirmación de recepción.
- Contra la función desplegada, autorización ausente401, destinatario inyectado400 y reutilización del lease aceptado409. Después permanecen aceptado, intentos1 y la misma fecha de aceptación; no se envió otro correo.
- Tipos del proyecto y pnpm build aprobados; paquete incluye la guardia actual de teléfono, conserva156versiones/integridades y exclusiones. Deno check y lint dirigidos verificados según cierre. Deuda ajena del lint general241errores/5advertencias previamente registrada, sin ampliarla ni corregirla aquí.

Evidencias PRIVADAS: intento/solicitud/resultado-formulario.json, resultado-persistencia-prueba.json, resultado-envio.json y capturas bajo backup/fase6. Los scripts guardan marcadores para impedir repetir el formulario o correo sin revisar primero. No incorporar plan de prueba, direcciones personales, manifiestos, imágenes de prueba ni secretos al commit.

## Pruebas simuladas y mixtas

Seis pruebas pertinentes del transporte/handler/configuración/API opcional pasaron: socket falso para aceptación/4xx/EOF tras DATA, autorización/cuerpo cerrado/lease, aislamiento de To de prueba, rechazo del modo comercial para prueba, plantilla/cabeceras/escape, destino SQL y TLS, y API con repositorio falso. Dos pruebas previas del helper frontend pasaron. No son pruebas de recepción ni fallos provocados en Gmail.

Fallos inducidos con SQL real: interrupción de inserción outbox causó rollback real de consulta/lead; transporte HTTP falso conservó cola para reintento; timestamps de fixtures alterados simularon paso del tiempo y lease de enviando terminó ambiguo. No fue espera real ni interrupción real del proveedor SMTP. No se provocó un fallo de Gmail ni se realizó una entrega duplicada para probar recuperación.

Revisión independiente estática calibrada confirmó teléfono opcional y límites conservados. Durante pruebas nuevas se detectó coerción de null a vacío y se corrigió; repetición posterior1/1pasó. No se atribuye revisión visual al agente estático ni se amplían capturas a estados no recorridos.

## Aceptación y límites conservados

1. El propietario confirmó la recepción REAL de la primera prueba. Solicitó una mejora visual y autorizó un único correo adicional al mismo buzón privado con los mismos datos. El propietario aprobó el diseño mejorado en respuesta a la revisión del correo recibido en Gmail («Si me gusta gracias»). Esta aprobación proviene del usuario; no se atribuye a una inspección automatizada del buzón.
2. Estados adicionales de tema y revisión accesible exhaustiva no fueron recorridos. Validaciones, Tab, foco y ancho móvil se comprobaron realmente en Inicio y /contact; el envío válido y confirmación se recorrieron en Inicio. No ampliar esa evidencia a otros estados.
3. No hay envío comercial real autorizado ni se ha probado uno; no activarlo para obtener evidencia. Configuración definitiva mantiene los dos To originales separados del modo prueba.

E6 queda cerrado en su alcance de ensayo remoto con la confirmación visual del propietario. Se conservan recuperación completa4175 no repetida, expiración remota exacta aplazada, seguridad registrada, Plesk/Linux/HTTPS real, validación integral E9, copia externa protegida pendiente y respaldo definitivo/restauración AISLADA coordinada PostgreSQL+Storage E10 antes de producción. No E7, DNS ni corte productivo.

Cierre de revisión de cambios: los archivos privados (incluidos recuperación de rotación, destinatario personal, plan, evidencias y herramientas) permanecen ignorados. Se revisó el contenido preparado y se comprobaron28valores privados/dirección personal:0coincidencias en el commit y en838archivos de release/plesk. Ningún archivo de backup, .env, node_modules o captura incorporado. Sin cambios nuevos de versiones ni migraciones adicionales; ALTER ROLE PASSWORD no se registró como migración pública.

## Plantilla profesional y único envío adicional autorizado

Cabecera Correas Center / Nueva consulta desde el sitio web, rojo de marca y negro #111111 sobre blanco, tabla fluida máxima640px, estilos inline y fuentes de sistema. Campos apilados con etiquetas y jerarquía, mensaje en bloque separado con borde rojo y pie generado desde el formulario web. Sin imágenes remotas, scripts ni dependencias. Alternativa texto íntegra; datos escapados y saltos de línea conservados. No cambian destinatarios, Reply-To, remitente, asunto ni validaciones.

Se reutilizaron contacto, lead y evento existentes. El único script de revisión autorizado exige coincidencia con plan privado, primera recepción confirmada, evento aceptado/intentos1, ausencia de revisión previa y despacho general apagado. Antes de reclamarlo conserva snapshot privado y agrega datos.pruebaDiseno.primeraEntrega en la propia BD con estado, fecha de aceptación, intentos y recepción confirmada de la primera entrega. Una actualización condicional concede un lease nuevo y registra la autorización de diseño. No espera al proveedor dentro de una transacción. No cambió esquema ni permisos. La protección normal contra reenvíos sigue intacta; esta excepción es una herramienta administrativa de prueba autorizada y no una ruta del navegador.

El Message-ID lleva sufijo fijo .e6-diseno-2 solo en la revisión de prueba: distinto del primero y estable si se examina la misma revisión. Un marcador privado y metadata en BD bloquean la repetición del script; no se restablecen sus guardias para probarlas. Resultado incierto queda ambiguo/bloqueado, sin reintento automático.

REALES: nueva función versión16 ACTIVE; un único correo adicional aceptado por Gmail, intentos totales2 (primera entrega + diseño). Verificación posterior confirma1contacto/1lead/1evento, datos originales idénticos y primera aceptación conservada con la fecha exacta anterior en historial. El modo continúa prueba, un solo destinatario privado, sin CC/BCC ni correos comerciales; despacho general0. No se creó otro contacto/lead ni se borraron registros o auditoría.

PREVIEW REAL DE NAVEGADOR, NO GMAIL: HTML renderizado en Edge aislado a720 y390px, texto sintético normal y mensaje de5000caracteres sin desbordamiento; capturas inspeccionadas. Ajuste final de paleta a negro #111111, sin cambios de geometría. Revisión estática independiente calibrada sin hallazgos; su alcance no acredita Gmail. Seis pruebas unitarias pertinentes pasaron, incluidos escape, MIME alternativo, reglas, aislamiento y Message-ID de revisión. Lint dirigido y tipos Deno pasaron. No se repitió pnpm build: no se modificaron frontend/backend compilados ni manifiestos/dependencias; Edge y scripts administrativos están fuera del paquete, cuyo build previo permanece vigente.

Evidencias privadas: resultado-correo-diseno.json, correo-diseno-anterior.json, intento-correo-diseno.json, verificacion-historial-diseno.json y previews bajo backup/fase6. La primera recepción se registró como confirmada; el propietario confirmó posteriormente la revisión y aprobación del diseño nuevo en Gmail. Puede aparecer agrupado con el correo anterior por compartir asunto. No E7 ni cambio del modo comercial.

## Cierre confirmado por el propietario — 21 de octubre de 2026

El propietario respondió «Si me gusta gracias» a la solicitud de aprobación visual del correo mejorado. Se registra aprobación del diseño en Gmail y recepción real ya confirmada; no se infiere una revisión en móvil ni en otros clientes, porque no se especificaron. La previsualización móvil sigue respaldada únicamente por las pruebas de navegador documentadas, no por una confirmación del usuario en Gmail móvil.

E6 cerrado dentro del ensayo remoto. Esta actualización es documental: no se enviaron más correos, no se repitieron pruebas/build, ni se cambiaron datos, destinatarios, permisos, secretos o configuración. Se mantienen modo prueba y despacho general apagado según la última configuración verificada. Se conserva el registro sintético y su historial para trazabilidad; no se eliminan registros en este cierre. E7 no iniciado y pendientes de producción intactos.
