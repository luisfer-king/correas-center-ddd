# Fase 5 · E7 · Avisos de leads y ciclo de suscripción

Fecha: 21 de octubre de 2026. Alcance exclusivo: ensayo operativo de desarrollo en
`waeagbxknzkygvhpijcq`, frontend localhost:4175 y API 127.0.0.1:3003.
E6 fue cerrado por el propietario antes de autorizar este trabajo. No E8, producción,
Plesk, DNS, proyecto antiguo ni cambios del correo de Supabase Auth.

## Estado de aceptación

Implementación y verificaciones técnicas realizadas. Exactamente dos mensajes de prueba
fueron aceptados por Gmail, un intento por evento, tras autorización expresa del propietario.
**E7 queda cerrado en su alcance de ensayo remoto.** El propietario confirmó: «Si recibí
ambos correos y funciono correctamente», en respuesta a la revisión de recepción,
presentación y funcionamiento. La recepción se acredita por esa confirmación, no por SMTP.
No se atribuyen comprobaciones individuales adicionales de botones, móvil u otros clientes
que el propietario no detalló. El recorrido individual de confirmación/baja ya cuenta con
las pruebas reales de navegador/API/SQL descritas más abajo.
Las fixtures de revisión fueron retiradas después de comprobar sus relaciones y conservar
auditoría; no se repitieron correos, pruebas funcionales ni build para este cierre.

## Revisión inicial, respaldo y migración

Se revisaron CONTINUIDAD, E4.5/E5, cierre E6, casos de uso, modelo y permisos de CRM/IAM.
Inventario previo remoto: 2 leads, 0 suscriptores, 1 evento de correo E6. No hubo carga,
activación ni notificación retroactiva de registros existentes. No se consultó docs.

Respaldo previo REAL: `pnpm db:backup:supabase`, archivo privado
`backup/supabase/correas-center-supabase-2026-10-21T05-03-20-302Z-b5f3505e.dump`.
Verificados índice, lectura íntegra comprimida y SHA256 por el comando de respaldo.
Eso no equivale a restauración aislada del respaldo definitivo.

Migración REAL `20261021050627_fase5_entrega7_crm_correos`, fuente pública sin datos:
`scripts/sql/fase5-entrega7-crm-correos.sql`. Crea en cc_crm:

- `crm_correos`: outbox tipada de asignación o confirmación; dedupe único, referencias,
  snapshot de contenido, destinatario derivado, ciphertext opcional, estados/lease/intentos.
- `suscripcion_intentos`: hashes separados de confirmación/baja, caducidad, versión del
  suscriptor y marcas de confirmación, invalidación y baja.
- `suscripcion_eventos`: auditoría técnica sin correo ni token; conserva identificadores
  históricos aun al retirar fixtures. No FK hacia fixtures para permitir ese mantenimiento.

RLS en las tres tablas. Runtime limitado: lectura/inserción/actualización de cola e intentos,
lectura/inserción de eventos; sin DELETE. cc_contact_mail: lectura de cola y actualización
solo de columnas de estado; sin lectura de cuentas o intentos ni DELETE. Revocados PUBLIC,
anon, authenticated y service_role. No nuevos roles, ampliación de permisos generales ni
modificación de cc_stage, cc_stage_auth o Auth administrado. Sin cambios al modelo Prisma
ni a prisma7.config.ts; las tablas técnicas se usan mediante SQL parametrizado del adaptador.

## Asignaciones y reglas conservadas

PrismaLeads inserta el evento dentro de la transacción Serializable de creación/asignación
y auditoría. Conserva validación del responsable, empresa/contacto, permiso crm.leads.manage,
protección del superadministrador y versión optimista.

Asignación inicial y cambio de responsable generan asuntos distintos. Guardar el mismo
responsable no crea aviso. Desasignar/eliminar cancela los pendientes propios del lead.
Cambiar responsable cancela avisos anteriores que aún no comenzaron SMTP. La dirección se
lee de la cuenta IAM vinculada al perfil activo/no eliminado; nunca se recibe To desde el
navegador. Si falta dirección válida, queda bloqueado con código técnico, sin alternativa.
El worker revalida asignación, cuenta y perfil antes de reclamar el evento.

El correo contiene identificador, empresa, responsable, estado, contacto/resumen y enlace
`/portal/crm/leads/:id`; ese enlace no concede permisos ni sesión. La pantalla conserva sus
guardias IAM. Un aviso que ya inició SMTP no puede retirarse si cambia después la asignación;
el texto pide consultar el estado actual en el portal.

## Suscripción, confirmación y baja

Se conservan email globalmente único, empresa activa, consentimiento, honeypot, validaciones
y respuesta pública neutral. No se transfiere una dirección entre empresas. El entorno local
habitual conserva su comportamiento anterior: crea inactivo/no verificado sin cola remota.
El ciclo E7 por enlace funciona solo en el ensayo operativo; local no activa suscriptores.

En remoto, una solicitud nueva crea inactivo, intento y correo pendiente en una transacción.
Bloqueo por email y cooldown de 10 minutos evitan intentos/correos duplicados por doble clic.
Una solicitud repetida no revela existencia ni estado. Confirmar exige token válido, versión
vigente y registro no eliminado; activa y verifica el correo en la misma transacción.

Decisión expresa del propietario: después de una baja debe confirmarse de nuevo; pausados
por administración y eliminados siguen bloqueados. La baja se conserva hasta confirmar
el intento nuevo. Inactivos históricos sin intento E7 no se activan ni reciben correos.
Un cambio administrativo invalida la versión del intento pendiente. Una baja administrativa
permite pedir confirmación nueva aunque el ciclo previo se hubiera confirmado recientemente.
Al abrir un nuevo ciclo se invalidan todos sus enlaces anteriores, incluido el de baja.

Confirmación: 32 bytes aleatorios, hash SHA256, vigencia 24 horas, uso único. Baja: otro token
independiente de 32 bytes, válido durante el ciclo, sin vencimiento temporal para no impedir
retirar consentimiento; se revoca al usarlo o reemplazar el ciclo. No hay PII en las URLs.
Los tokens recuperables de la cola se cifran con AES-256-GCM; la clave independiente se
configuró privadamente en Node y en Edge por el propietario. No hay tokens en logs ni Git.

Ruta pública `/suscripcion`: token en fragmento, capturado en memoria y URL limpiada;
sin almacenamiento ni cambio por GET. Confirmación/baja requieren botón explícito y POST
JSON con Origin válido. Rutas `/api/publico/commercial/suscripcion/confirmar` y `/baja`,
body cerrado, límite 10/10 minutos por IP, no-store/no-referrer y errores saneados.
Abrir otro enlace en la misma pestaña captura el fragmento nuevo, limpia y reinicia la vista;
una respuesta antigua no pisa ese nuevo estado. Se preserva el funcionamiento en StrictMode.

## Función, secretos y envío

Función REAL `send-crm-email`, versión1 ACTIVE, desplegada únicamente en el proyecto nuevo.
Autenticación propia con clave privada de servidor y comparación de digest; verify_jwt=false
porque esta invocación no usa JWT de visitantes. Body acepta únicamente eventoId/leaseId UUID;
reclamo condicional de lease vigente impide reutilizar eventos. No endpoint que revele secretos.

Reutiliza transporte TLS implícito465, CA SQL verificada y HTML inline/tablas rojo-negro-blanco
aprobados en E6; texto alternativo, escape de datos y cabeceras seguras. Extracción local del
helper SMTP verificada con las seis pruebas E6 afectadas; no se reenviaron mensajes E6.
Los pies de E7 distinguen administración de leads de solicitud pública de suscripción.
La documentación vigente de Edge bloquea25/587; no se usa SMTP en Node:
https://supabase.com/docs/guides/functions/limits.

Configuración actual: **CONTACT_MAIL_MODE=prueba, CONTACT_MAIL_DISPATCH_ENABLED=0,
CRM_MAIL_DISPATCH_ENABLED=0**. No activación masiva ni de históricos. En prueba solo eventos
de empresas sintéticas `[PRUEBA E7]`; To se sustituye por la lista privada de un único buzón
autorizado. Los destinatarios comerciales E6 permanecen separados e intactos.

- Solo Edge: CONTACT_SMTP_HOST, CONTACT_SMTP_USER, CONTACT_SMTP_PASSWORD,
  CONTACT_MAIL_FROM, CONTACT_DATABASE_URL/CA, CONTACT_MAIL_MODE y CONTACT_TEST_TO_JSON.
- Node y Edge: CONTACT_EDGE_DISPATCH_KEY; CRM_TOKEN_KEY para cifrar/descifrar la cola.
- Solo Node: flags de despacho y conexiones runtime ya separadas de migración/respaldo.

Los Secrets de Edge no llegan automáticamente a Node. La clave CRM se encuentra únicamente
en configuración privada y copia protegida; no incluir su valor en documentación o paquete.

## Procesamiento y recuperación

`pnpm dev:backend:operativo` y `pnpm dev:frontend:operativo` mantienen 3003/4175.
`pnpm crm:procesar` procesa como máximo un evento disponible; con el flag actual0 no despacha.
Una habilitación futura explícita inicia un worker cada15segundos en desarrollo, uno por lote,
con SKIP LOCKED, lease5min, máximo3intentos y espera5min. El script también puede usarse para
procesamiento manual acotado; no habilitarlo sobre toda la cola para repetir una prueba.
El transporte del ensayo exige modo prueba en Edge, aun si sus Secrets se cambian por error.

Estados: pendiente → procesando → enviando → aceptado; reintentar, fallido, bloqueado,
ambiguo o cancelado según resultado. Aceptado significa aceptación SMTP, no lectura/recepción.
Fallo previo al envío conserva negocio/cola; la transacción terminó antes de esperar SMTP.
Lease vencido durante enviando o resultado incierto tras DATA queda ambiguo, sin reenvío
automático. Errores de configuración/credencial quedan bloqueados; corregir privadamente,
revisar el evento y autorizar su reanudación puntual. Fallido tras3intentos requiere revisión.
Antes de liberar un ambiguo, conciliar el Message-ID estable con el proveedor/buzón y registrar
la decisión; no se promete entrega exactamente una vez. No reactivar automáticamente todos
los bloqueados/ambiguos. Intentos resueltos/vencidos se cancelan antes de transportar; un correo
ya iniciado puede llegar tarde, pero sus enlaces invalidados no activarán la suscripción.

Para habilitación posterior faltan autorización, revisión de cola y destinatarios, URL pública
HTTPS real para portal/suscripción, adaptación expresa del despachador del ensayo y validación
de las guardias productivas. No resolverlas con bypass de NODE_ENV/Auth ni activar modo comercial
para probar. E7 no habilita campañas ni correo masivo.

Recuperación de datos: conservar PostgreSQL (incluye cola/intentos/auditoría), binarios+manifiesto
Storage por separado y copias protegidas de configuración/clave CRM. El dump no contiene la
clave AES ni los binarios. En una restauración aislada mantener worker0; no reenviar pendientes
históricos sin conciliar entregas. Ante pérdida de clave, no se recuperan tokens del ciphertext:
invalidar intentos afectados y solicitar confirmación nueva, sin inventar consentimiento.

## Evidencias y pruebas

REALES SQL con rol runtime y TLS: inicial/cambio/no cambio de responsable, destinatario
ausente bloqueado, permiso denegado y superadmin protegido; solicitudes concurrentes con
un solo intento, confirmación activa/verifica, baja, nueva confirmación y revocación de ciclo;
históricos/pausados/eliminados protegidos. Roles anon/authenticated/service_role sin acceso
a cola; rol Edge sin cuentas, intentos o DELETE. HTTPinject real: origen403, body400,
enlace inválido410, lead sin sesión401.

MIXTAS: fallo outbox inyectado causa rollback SQL real; HTTP falso y fechas de espera
modificadas prueban reintentos, recuperación, máximo3, aceptado no reenviado y lease ambiguo.
Caducidad inducida sobre fixtures provoca rechazo real; no hubo espera real de24horas ni
fallo provocado en Gmail. El estado aceptado de la prueba de recuperación HTTP fue simulado,
distinto de los dos envíos reales siguientes.

REALES de la función desplegada: sin autorización401, destinatario arbitrario400, lease
inexistente409; dos correos autorizados aceptados por SMTP, intentos1cadauno; repetir lease409
sin entrega adicional. Recepción y revisión global de presentación/funcionamiento en el buzón:
confirmadas posteriormente por el propietario; ver cierre final.

REALES Edge de Microsoft, headless/perfil temporal (sin controlar Chrome): abrir no envía;
doble clic produce1POST, confirmar activa por API/SQL, reutilización410, baja desuscribe.
Inicio solicita suscripción202 y muestra texto neutral con un inactivo/cola. Capturas de
/suscripcion en ambos temas a1440x1000,390x844 y320x568 sin overflow horizontal; Tab y
foco visible comprobados; capturas de escritorio claro y móvil oscuro/320claro inspeccionadas.
Sin overlay ni excepciones de página. La vista de baja comparte estructura y fue recorrida;
no se atribuye una auditoría exhaustiva de accesibilidad ni Gmail a estas capturas.
503 interceptado probó mensaje/reintento de UI, luego hubo confirmación real. No es un fallo
real del servidor. No se consumieron enlaces de los mensajes enviados al propietario.

El primer recorrido detectó navegación de fragmento sin reinicio; se corrigió y el mismo
recorrido pasó después. Revisión independiente estática calibrada sin hallazgos, incluida
la corrección de hashchange/popstate; no equivale a una revisión visual propia del revisor.

Pruebas locales: módulos de cifrado, plantillas, handler con dobles SQL/SMTP y rate limiter
HTTP; seis pruebas E6 del transporte compartido. Comprobación de tipos frontend/backend y
tipos de los módulos Edge mediante tsc; no se atribuye un Deno check si no se ejecutó.
Build completo offline y locks de156versiones/integridades coherentes; verificación final
del paquete y exclusiones registrada en el cierre. El paquete no incluye funciones Edge,
secretos, herramientas, fixtures ni binarios persistentes.

Resultado final: 6 pruebas E7 y las 6 E6 afectadas aprobadas; 1 prueba frontend existente
de consentimiento/payload y texto neutral aprobada mediante filtro por nombre, sin repetir
las del asistente o contacto. Lint dirigido de implementación y pruebas nuevas:0errores.
El test histórico modificado mantiene exactamente4errores no-explicit-any ya presentes en
HEAD: comparación ESLint lintText antes/después, mismas reglas/posiciones/mensajes, sin errores
nuevos. La deuda general previamente registrada (241errores/5advertencias) no se corrigió
ni se atribuye ese conteo a una ejecución general nueva de E7. No se proclama lint global limpio.
El build final pasó después de la corrección del ciclo administrativo y conserva la vista
de hashchange en el bundle; Windows no acredita compatibilidad real con Linux/Plesk.

La solicitud pública recorrida en navegador y el mensaje de confirmación real corresponden
a fixtures distintas: el formulario probó persistencia y cola, y el envío controlado usó
una empresa sintética preparada por adaptador para no habilitar el despacho general.
No se presenta como un único envío completo desde el formulario hasta el buzón.

Al corte técnico previo a la confirmación del propietario había3leads y1suscriptor: incluían
el lead/suscriptor de revisión, frente a2y0 anteriores. Había2eventos E7 aceptados/intentos1.
Esos incrementos eran fixtures, no datos operativos reales. Tras la limpieza final vuelven a
2leads/0suscriptores/0eventos E7; la cola E6 conserva su1evento y no fue modificada.

Revisión Git/paquete:35archivos preparados, ningún privado versionado;18valores privados
contrastados sin mostrarlos contra el diff preparado y848archivos de release/plesk:
0coincidencias. .env.example es la única plantilla .env versionada; .env reales, claves,
respaldos, evidencias y node_modules fuera del índice. git diff --cached revisado y sin
errores de whitespace. No apareció index.lock; no se eliminó ningún bloqueo ni proceso ajeno.

Evidencias privadas en backup/fase7: pruebas-operativas.json, pruebas-recuperacion.json,
pruebas-browser.json/capturas, plan/intento/resultado-envio.json. Scripts de prueba tienen
marcadores para no recrear ni reenviar las dos pruebas autorizadas. No versionar esas evidencias.

## Pendientes conservados

Recepción/revisión del propietario y limpieza de sus fixtures: resueltas en este cierre.
No quedan comprobaciones de aceptación E7 pendientes dentro del ensayo remoto.
Recuperación Auth completa4175 no repetida; expiración remota Auth exacta aplazada (distinta
de24h de suscripción); protección de contraseñas filtradas sigue desactivada según advisor,
sin resolver disponibilidad/configuración del plan ni cambiar facturación. Avisos INFO de RLS
sin policies sobre43tablas privadas históricas/de evidencia ya existentes; las tres tablas E7
tienen policies. Referencia de seguridad: https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection.

Compatibilidad Plesk/Linux/HTTPS real pendiente antes de publicación; E9 validación integral;
E10 respaldo definitivo y restauración AISLADA coordinada PostgreSQL+Storage antes del corte.
Segunda copia externa protegida pendiente. Las fixtures y cuentas efímeras probadas no
sustituyen la restauración de una BD ni verifican producción. No E8 ni cambio productivo.

## Cierre confirmado por el propietario y limpieza final — 21 de octubre de 2026

Respuesta recibida: «Si recibí ambos correos y funciono correctamente». Se registra como
confirmación global de la revisión solicitada, sin inventar resultados individuales adicionales.

Se contrastó el plan privado con empresa, cuenta/perfil, contacto, lead, suscriptor y los dos
eventos de correo propios. Los eventos seguían aceptado/intentos1. Se comprobaron27relaciones
de claves foráneas entrantes; cualquier relación adicional o distinta de las previstas habría
cancelado la transacción. No se usaron CASCADE ni borrados por nombre/patrón.

Limpieza REAL en una transacción Serializable: retirados2eventos E7,1intento de suscripción,
1suscriptor,1lead,1contacto,1empresa y1perfil/cuenta sintéticos (9filas en total).
Antes de retirar la cola se añadieron2constancias en auditoría IAM con tipo/estado/intentos,
fecha de aceptación y recepción confirmada, sin dirección, contenido privado ni tokens.
Se conservaron los28eventos de auditoría de suscripción y toda la auditoría IAM anterior.
No se tocó Auth administrado, cuentas históricas, datos E6, originales, Storage o respaldos.

Verificación final:2leads,0suscriptores,1evento E6,0eventos E7 y0empresas de prueba E7.
Una conexión nueva confirmó después del COMMIT que ninguno de los identificadores del plan
permanece en las tablas retiradas y que existen las2constancias de auditoría de recepción.
Evidencias y marcadores de limpieza quedan solo en backup/fase7; no incorporarlos a Git.
Los enlaces de las fixtures retiradas dejan de ser utilizables, como corresponde al cierre.
No nuevos envíos, cambios de producto, migraciones o build. Modo prueba y ambas banderas0.
Los pendientes de producción conservados arriba siguen vigentes; no se inicia E8.
