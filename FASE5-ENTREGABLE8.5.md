## Respaldo y saneamiento previos a publicar · 30/11/2026

Confirmación actual del propietario: funcionamiento correcto y validación del hosting correcta. Se registra su aprobación manual en ese alcance, sin convertirla en prueba automatizada nueva. El saneamiento expresamente autorizado ya se aplicó a feature/fase-5. Sustituye los impedimentos de respaldo antiguo y saneamiento aplazado de las revisiones anteriores.

Nuevo respaldo privado backup/validacion-tecnica/corte-20261130-Fnxtgw: base_datos.sql de 21849256 bytes, 126 tablas/25265 filas y scripts SQL de restauración; 187 objetos Storage (89112842 bytes) y manifiestos aparte. Restauración aislada local real aprobada en restaurado-7KJtKV con huellas/conteos/secuencias/políticas/ACL/FK coincidentes y cero referencias operativas de archivos faltantes. Tres referencias históricas ausentes de auditoría conservadas. Instancia auxiliar detenida; origen preservado. Los servicios gestionados y Secrets no están incluidos en esa recuperación local. Custodia externa cifrada y claves por separado siguen pendientes para cierre formal E10.

Historial saliente saneado: 129 commits con sus metadatos/mensajes y relaciones preservados, .env retirado y contraseñas repetidas en .env.example antiguo sustituidas por marcadores. Comparación exacta del árbol fe649b2 → bc7395b antes del nuevo registro documental, sin cambio funcional ni pérdida de archivos. Bundle original completo y mapa de hashes privados preservados en backup/publicacion-git-20261130. Primer candidato preparatorio falló por operación de índice en bare y fue sustituido por un candidato nuevo validado, sin intervenir la rama activa hasta comprobarlo. 1241 blobs de texto salientes controlados; valores detectados ausentes. No se reescribe la historia ya publicada en ramas compartidas.

Rama preparada para publicación normal, sin force-push ni merge; resultado remoto pendiente de registrar. Conservar los límites de rendimiento/episodio histórico y aplazamientos existentes. Esta unidad no modifica aplicación, dependencias o datos comerciales ni repite pruebas/build de código; solo respaldo, restauración privada, saneamiento de Git y documentación. Detalles y rutas de recuperación en CONTINUIDAD-CODEX.md.

## Estado consolidado para cierre y publicación Git · 30/11/2026

La revisión actual identifica tres cierres operativos por completar antes del cierre formal de Fase 5: validación final representativa de Auth/permisos/archivos privados en hosting (E9), respaldo actualizado BD SQL + Storage con restauración aislada y custodia externa (E10), y consolidación de evidencias/revisión final. Se conserva el trabajo implementado y las aprobaciones específicas previas; no hay cambios funcionales locales pendientes de commit al comenzar esta revisión. Los registros posteriores de la conversación actualizan el balance del 12/11 que queda debajo como historial.

Incorporaciones de datos posteriores al último commit funcional:

- Categorías 32/34: ANSI 50, 60, 80 y 50-2, 60-2, 80-2, con 48 celdas verificadas por API administrativa y pública. Medidas de referencia ANSI G8 Tsubaki, sin atribuirle disponibilidad comercial. Orden numérico ascendente comprobado por grupo; códigos/relaciones/celdas existentes preservados.
- Rodamientos: imágenes aportadas por el propietario para cuatro grupos de Rígidos de Bolas, seis de Agujas y cuatro de Husillos, cargadas en Storage y asignadas mediante API con versión. Los grupos con varios originales usan una composición de esas imágenes. Referencias anteriores conservadas en recibos privados.
- Códigos 32… y 33… en Dos hileras de Rígidos de Bolas: nombres más celdas Serie completados, preceden 42…-B y 43…-B. Regla permanente confirmada: imágenes por grupo y códigos al lado en todas las categorías de Rodamientos; verificar la celda Serie de cada nueva fila para conservar el modo de presentación. Verificación de contrato API no equivale a prueba visual automatizada nueva.
- Fallo real Usuarios del 26/11: HTTP 500 reproducido, dos fixtures de correo inactivos con eliminado_en no nulo violaban la coherencia del dominio. Corrección puntual autorizada a eliminado, dos eventos de auditoría, sin borrar relaciones/fechas. Control real: diez perfiles válidos y Usuarios/Roles/capacidades/Mi perfil 200. No es una nueva implementación IAM ni modificación de usuarios del propietario.

Lecturas públicas 30/11: Inicio/health/acceso portal/robots/sitemap disponibles; sesión anónima 401; Inicio con canonical/description y directiva index,follow; sitemap 56 URL. La medición acotada no acredita recuperación/PKCE, expiración, rendimiento de navegador o indexación efectiva. Evidencias anteriores de PageSpeed y recepción de correo conservadas. Mantener limitaciones del pico histórico de tres minutos y no atribuirlo a otra causa sin correlación.

El control Git sobre 46437e9 confirma que el peso actual no exige más limpieza de archivos: pack saliente estimado 26,37 MiB y mayor archivo 11,38 MiB, cero mayores de 50/100 MiB. git fsck de conectividad correcto; pack residual local sin índice verificado estructuralmente con índice privado y preservado, distinto del conjunto saliente. Hay 128 commits no publicados antes de este registro y feature/fase-5 no existe en origin.

Bloqueo real del push: .env con credenciales históricas todavía alcanzable en la historia saliente. Los archivos actuales están ignorados correctamente; se debe sanear la historia pendiente antes de publicar. Copia saneada privada de 12/11 conservada, sin aplicarla porque el propietario aplazó expresamente ese cambio y el push. Su snapshot anterior no representa los nuevos registros documentales. No cerrar rama/merge ni publicar historia sensible por considerar superado el límite de peso. El control actual identifica además contraseñas históricas repetidas en una versión antigua de .env.example, ausentes del ejemplo actual; el saneamiento debe abarcar ambas rutas históricas. La copia anterior que solo quitaba .env requiere ampliación. Referencias oficiales, cifras en bytes, metodología y orden de cierre vigente en CONTINUIDAD-CODEX.md.

Las imágenes pendientes de otras familias y ajustes estéticos pueden aplazarse; H1/Node→RPC/H2–H4/I2 permanecen fuera del trabajo siguiente. No repetir pruebas aprobadas ni cargas técnicas. Esta unidad es documental, sin build o suites funcionales, cambios de código/esquema/datos, correos, reinicios o intervención en Plesk. E8.5/Fase 5 conservan sus pendientes de cierre evidenciado.

## Decisión vigente de Git y cierre de Fase 5 · 12/11/2026

El propietario decide conservar el commit 0749938cd176af5438fd09bf7018119f3b2e5a9b y aplazar el push. No autoriza sustituir ahora el historial local por la copia saneada. Se conserva feature/fase-5 con su historia original; sin push, force-push, merge, git-flow finish, eliminación de rama ni tag de cierre. La copia saneada y el bundle original permanecen privados, sin publicarse ni aplicarse. La pregunta anterior de autorización para sanear/publicar queda resuelta como aplazamiento, no pendiente de respuesta.

Objetivo: completar los pendientes reales de Fase 5 y finalizar la rama únicamente después de verificar el cierre completo, no por estar operativo el sitio. Se mantienen recuperación/expiración/revocación en hosting, respaldo definitivo actualizado BD+Storage con restauración aislada/custodia externa y revisión final acotada E9/E10. Esta decisión no acredita pruebas pendientes ni inicia por sí sola su ejecución. Antes de cualquier publicación futura deberá resolverse el .env del historial saliente; no publicar la historia original con credenciales.

Actualización exclusivamente documental; sin build, suites, cambios funcionales, datos, secretos, servicios o hosting. El nuevo commit documental conserva el commit indicado como antecesor.

## Balance de Fase 5 y preparación de publicación Git · 12/11/2026

El propietario confirma que aplicó la configuración y funcionó correctamente tras fijar MAIL_DISPATCH_FROM. Se registra como confirmación del propietario del recorrido realizado; no como prueba automatizada ni aprobación de todos los recorridos. Sustituye el pendiente de aplicar la configuración de correo de los apartados anteriores. Se conservan destinatarios definitivos, corte histórico, reintentos/ambigüedad y secretos exclusivamente privados.

Lecturas públicas reales nuevas del12/11, sin sesión ni escrituras: Inicio200HTML index,follow con description y canonical iniciales; health200JSON; sesión anónima401JSON; robots200 con referencia a sitemap. No sustituyen recuperación, expiración ni persistencia autenticada. No hubo nuevos correos, cambios de datos, servicios o hosting.

### Hecho que no debe repetirse

E3–E8 documentados: Auth operativo con permisos/sesiones, migración y archivos, contacto/CRM/outbox, suscripción de ensayo, Sucursales y Nosotros. E8.5 incluye guardados atómicos de gamas, asociaciones de marcas por categoría, búsqueda/filtros/paginación y selectores globales implementados según su cobertura, tablas/formularios/avatares/contraste y contenido técnico/imágenes acordados. Última tanda: corrección de accesos CMS, contacto teléfono o email y mínimo8dígitos, hero y carga por paso del wizard. Correos reales recibidos y confirmados por el propietario en Gmail y Ventas; activación del entorno ahora informada como correcta. Rendimiento de Inicio aportado por el propietario: móvil87/escritorio92 y SEO100 en Lighthouse, distinto de indexación efectiva/CrUX. Código/tipos/lint dirigido/build y regresiones pertinentes de cada unidad ya registrados: este balance documental no los repite.

### Qué falta para cerrar toda la fase

1. Cerrar la verificación representativa de E9 en el hosting: recuperación/PKCE completa, expiración/revocación y permisos con sesiones reales y los límites ya documentados de administración/archivos privados. Alta/cambio/recuperación de credenciales contra Auth real conservan sus pendientes de equivalencia cuando solo se probaron dobles. No afirmar que health o login acreditan esos recorridos. Revisar la protección de contraseñas filtradas (decisión/configuración pendiente), sin habilitarla aquí.
2. Antes del cierre formal de E10: corte definitivo ACTUALIZADO de BD+Storage, restauración aislada de ese corte, copia cifrada fuera del equipo y custodia separada de secretos. La restauración SQL local del10/11 sí fue realizada (126tablas/23.674filas/172objetos verificados), pero no acredita datos y objetos añadidos después. No restaurar el ensayo o producción sobre datos actuales.
3. Revisión manual acotada de cambios recientes en hosting (portal, contacto, hero y wizard) y comprobar tiempos reales del wizard después de desplegar. La recepción de correos no equivale a revisión completa de esas pantallas. La latencia pública residual y el pico histórico3min no están explicados/eliminados; conservar captura, no bloquear indefinidamente por su no reproducción.
4. Registrar resultado de E9/E10, procedimiento de reversión y decisión final de cierre. No existen informes independientes E9/E10 cerrados en el repositorio; la preparación y evidencias parciales están en PREPARACION-PLESK.md. No crear un cierre ficticio por estar ya sirviendo el dominio.

Por ello NO se ejecuta git-flow finish, merge a develop/master, borrado de rama ni tag de cierre total. La rama feature/fase-5 conserva trabajo y trazabilidad. Opcionales cosméticos, rendimiento adicional sin causa demostrada e iniciativas H1/Node→RPC/H2–H4/I2 no son el siguiente trabajo de esta revisión y siguen aplazados.

### Alcance de “subir todo” y control previo

Autorización vigente permite incluir documentación antes excluida, incluido docs/Proyecto de Grado/Documento de Examen de Grado lehi.docx, sin modificar su contenido. Revisión ZIP/XML del documento: sin macros ni patrones de secretos detectados; no equivale a una auditoría de todo su contenido académico. Proyecto y documentación versionables se publican juntos; .env, contraseñas/certificados, dumps, backup, node_modules, release y temporales permanecen privados/ignorados. Los archivos docs ya versionados (incluidos GA/masterclass) se conservan, no se fuerzan dumps ni temporales ignorados.

Control de historial detectó .env en commits locales antiguos e06ce82/e7afcf4: contiene credenciales locales de BD/administrador y clave JWT; no imprimir ni publicar sus valores. El borrado actual y .gitignore NO los retiran del historial saliente. Preparar copia saneada de la historia saliente conservando el árbol final idéntico, metadatos y trazabilidad de hashes; guardar original en bundle privado y revisar equivalencia antes de publicar. El push normal de la historia original queda retenido por este hallazgo; la publicación de hashes saneados requiere explicar y acordar ese ajuste. No force-push ni modificación de ramas remotas compartidas. Estado final del push debe registrarse cuando exista resultado, sin anticiparlo.

## Contacto operativo, entrada al portal, hero y wizard · 12/11/2026

Estado vigente: código preparado localmente, funciones Edge actualizadas y pruebas acotadas; aplicación Plesk pendiente de subir el paquete y configurar el despacho. No atribuir cierre general ni nuevas aprobaciones visuales.

Evidencia aportada por el propietario: PageSpeed móvil87/FCP0,8s/LCP2,0s/CLS0,075/TBT150ms/SpeedIndex9,4s; escritorio92/FCP0,3s/LCP0,6s/CLS0/TBT20ms/SpeedIndex3,6s; SEO100 y navegación de agentes1/2. Son capturas de laboratorio del12/11, no medición CrUX, indexación efectiva de Google ni eliminación del pico histórico3min. La primera mejora ya está aplicada según esas evidencias; restantes imágenes≈2,5MiB/JS sin usar/bloqueos y lentitud portal siguen acotados por sus evidencias, no resueltos globalmente.

### Cambios y garantías

- Portal: CMS lanzaba Acceso denegado cuando no existía ninguna capacidad; además, la composición intentaba auditar una lectura CMS no autorizada. La entrada solicita capacidades vacías explícitamente y solo registra lectura CMS si hay acceso. El endpoint CMS habitual conserva su rechazo y las acciones siguen revalidándose. Retirada la advertencia solicitada de Inicio; errores reales conservan fallos internos y logs saneados. No se alteran roles, sesiones, revocación, permisos o caché por identidad.
- Contacto: correo o teléfono obligatorio, no ambos. Si se informa teléfono, mínimo8dígitos y formato de teléfono; email informado debe ser válido. Validación en frontend/API/caso de uso; null/números no se convierten en campos válidos. Email ausente se representa como null en dominio y cadena vacía en el contrato/columna existente, sin migración ni correo ficticio. Mapper, listado y estados admiten esa ausencia. Se conservan identificación idempotente, bloqueo y transacción contacto+lead+outbox; teléfono sin email usa una clave de bloqueo por teléfono. No se cambian las reglas existentes para mensajes repetidos o asignación de leads.
- Correo: producción deja de estar prohibida de forma general; exige flags explícitos, modo operativo, origen HTTPS final coincidente, clave interna y MAIL_DISPATCH_FROM UTC. Los reclamos y recuperaciones excluyen eventos anteriores al corte. No se liberan consultas históricas automáticamente. CRM de producción procesa únicamente lead_asignado; no activa suscripciones. Se conservan SKIP LOCKED, leases, máximo3intentos, espera5min y estado ambiguo sin reenvío automático, sin transacción abierta durante SMTP. Worker por proceso cada15s; procesa un evento por flujo/ciclo mientras Node esté disponible. No es garantía exactamente una vez ni recepción de buzón.
- Destinatarios normales de contacto siguen siendo ambos To: ventas@correascenter.com y luis.gallegos@correascenter.com, sin CC/BCC; navegador no elige destinatario/remitente. Asignación conserva dirección de responsable de servidor y bloqueo si deja de ser elegible; no cambia la asignación si falla el correo. Edge mantiene SMTP TLS465/secretos y autenticación privada; verify_jwt=false conserva el mecanismo interno, no implica acceso anónimo autorizado. CRM_PUBLIC_URL validado para operativo=https://www.correascenter.com; enlace al lead sigue exigiendo sesión/permisos. Reply-To solo si existe email validado; teléfono solo no inventa dirección.
- Hero: jerarquía y legibilidad, controles agrupados con foco y scroll interno, reserva de geometría y derivados previos conservados; texto deja de esperar animación de entrada. No se cambia contenido CMS, imágenes o asociaciones.
- Wizard: antes esperaba los tres catálogos completos antes de mostrar el primer paso. Ahora solo solicita el recurso del paso actual, conserva selecciones, cancelación/respuestas tardías y TTL/invalidación existentes; categorías reutiliza productos. Búsqueda se asocia al paso sin efecto síncrono adicional. No hay nueva API, esquema ni descarga extra por estética. Lecturas reales anteriores: pasos3975ms, industrias1023ms, productos3738ms, servicios1020ms; una muestra por endpoint, no comparación global. Edge aislado con productos simulado5000ms mostró primer paso705ms sin esperarlo; no promete ese tiempo en Plesk. Latencia de backend y pasos iniciales todavía deben medirse tras actualizar.

### Verificación y límites

23regresiones conjuntas aprobadas, más regresión HTTP de portal añadida después (total24casos distintos del conjunto),4casos existentes de estados/persistencia CRM aprobados; tipos/lint dirigido/build correctos. El arnés JSDOM de portal necesitó matchMedia, ausente del doble, no del navegador; corregido. Sharp/optimización previos no repetidos. Edge aislado compilado:320/390/1440/1920 sin desborde, carrusel y wizard avanzar/volver conservan selección; teléfono7dígitos/ambos vacíos rechazados, fallo503 conserva borrador y reintento202. API de navegador simulada: no acredita persistencia por navegador. Capturas finales con banner decodificado; sin errores JS no controlados. No fue Chrome conectado. Se conservaron administración, avatares, gamas y datos reales; no se iniciaron3003/4175 ni se intervino en Plesk.

Prueba real autorizada a Gmail: dos correos aceptados SMTP una vez cada uno; propietario confirmó recepción. Contacto sin email persistió en BD real mediante caso de uso y repetir solicitud no duplicó contacto/lead/outbox. Aviso CRM utilizó fixture SQL aislado de destinatario/lead, no una asignación real por interfaz: la equivalencia de reglas se apoya en pruebas dirigidas, no en ese envío. Fixture propio contacto8/lead8e8f0d8b-c8c3-473a-b18f-5d91deb35ebe/perfiladf7733f-064c-4eac-9b4f-63ae44e70845 retirado por baja lógica tras revisar referencias/sesiones/roles; cuenta sin contraseña ni identidad Auth. Outbox aceptado y auditoría se conservan. Recibos privados en backup/fase85/correo-operativo-20261112, nunca Git.

El propietario autorizó después exactamente dos correos a ventas (consulta solo a ese buzón, sin Luis, y lead). Primer intento de consulta fue bloqueado antes de SMTP con ensayo_solo_pruebas/intentos1: no se envió y CRM no se intentó. Tras corregir el Secret y confirmar de nuevo el propietario, un sondeo sin evento verificó operativo (503 que rechaza test-only). Se reanudó únicamente el evento bloqueado, conservando intento/recibo previo: contacto aceptado/intentos2, con solo1envío SMTP; CRM aceptado/intentos1. Consulta limitada mediante ajuste privado temporal a ventas, sin CC/BCC ni Luis; ajuste retirado tras la prueba, con código definitivo de destinatarios normales restaurado y función redesplegada. Copia temporal y recibos quedan solo en backup. El propietario confirmó recepción y contenido correctos de ambos mensajes en Ventas; confirmación manual del12/11, distinta de aceptación SMTP y de pruebas automatizadas. Fixture separado contacto9/lead5f49364d-e56c-4c93-aa68-05fa82065bec/perfil5b97f2ed-6392-49c8-b5c4-ff12c55f9e6b retirado por baja lógica tras comprobar referencias, ausencia de sesiones/roles y dependencias propias; se conservan outbox aceptado y auditoría. No se creó identidad Auth ni contraseña/rol de acceso.

Funciones finales verificadas ACTIVE en el proyecto autorizado: send-contact-email versión22 (hash5617a4109f74983f19af7d56626a783931c7479735a5c7e1c7fe37287db0152c) y send-crm-email versión4 (hash8e3bde1bb9032f14fbeb028632af956a6c94fa61261e259c492bf87664548c7f). Modo Edge operativo y URL final confirmados. El despacho habitual desde Plesk aún depende de actualizar Node y sus variables, no se declara ya activado. SQL real con rol runtime y corte futuro verificó ambos reclamos sin eventos elegibles ni llamadas al proveedor; no se tocaron los pendientes históricos.

### Aplicación y límites pendientes

Procedimiento vigente y configuración privada: [PREPARACION-PLESK.md](PREPARACION-PLESK.md), sección12/11/2026. Subir paquete, conservar plantilla privada y configuración, agregar clave Edge privada/fecha de corte y activar flags explícitos, con reinicio controlado después de guardar formularios. No copiar SMTP a Node. La aplicación habitual en Plesk no está actualizada por el agente; recepción Ventas confirmada por el propietario; revisión manual hero/portal/wizard pendiente. No reabrir H1/Node→RPC/H2–H4/I2. E8.5 sigue abierto.

## Inicio: primera unidad de rendimiento implementada localmente · 11/11/2026

Estado vigente: implementado y comprobado por el agente; pendiente de aplicación y medición en hosting y revisión del propietario. Sustituye las notas anteriores que aún daban por no confirmados WEB_INDEXABLE=1 y el .htaccess: el propietario confirmó ambos. No constituye cierre global de E8.5 ni habilitación de correo.

- Causa observada en Edge aislado contra el hosting: el footer aparecía antes del contenido de Inicio y después se desplazaba; CLS 0,977 móvil y 0,821 escritorio. La raíz también podía servir el index estático antes de Node. Son observaciones del recorrido medido, no explicación del pico histórico de tres minutos.
- Cambios: hero fuera del bloque inferior diferido; geometría inicial reservada; logo con dimensiones; reutilización de empresa/configuración/secciones públicas obtenidas al preparar HTML; precarga de la primera imagen; derivados WebP acotados y favicon ligero. Sin modificaciones de registros, originales, asociaciones, permisos o secretos.
- Plantilla compilada ahora exclusivamente en server/web/index.html, fuera de public. El empaquetador y auditor rechazan public/index.html. Node prepara metadatos iniciales; el cuerpo sigue siendo React SPA, no SSR completo. Vite preview estático no acredita este despliegue.
- Datos iniciales: solo proyecciones públicas publicadas, JSON inerte escapado, máximo128KiB, consumido una vez y TTL previo15s. Invalidar no vuelve a sembrar el documento antiguo. Fallos de consultas siguen siendo errores, no ausencia de contenido.
- Derivados: host/bucket y carpetas públicas permitidos; UUID y anchos cerrados; sin URL arbitraria ni avatares. Entrada8MB/24Mpx, salida2MB; fetch10s/Sharp5s; un procesamiento, tres esperas con caducidad2s; caché por proceso20MB/32elementos y deduplicación. Error sin caché y fallback al original. Reemplazo por nuevo UUID invalida naturalmente; no se borran originales. Se conserva rate limit60/min/IP. Coste CPU, primera conversión y memoria por Passenger requieren evaluación Linux real.
- Conversión real de originales públicos descargados: primer banner2.288.546bytes →35.882 (960px) /64.952 (1600px); logo574.228 →8.472/14.428; favicon939.207 →5.284. No son estimaciones de reducción del tiempo total.
- Comparación local compilada, dos primeras aperturas por tamaño, mismos datos publicados capturados y latencias API simuladas: mediana hasta banner móvil3,233s→1,196s; escritorio2,949s→1,198s; CLS0,977/0,821→0 en esas muestras. No equivale a PageSpeed ni a mejora demostrada en Plesk. La medición real anterior del hosting sin limitar red dio banner10,571s móvil/6,537s escritorio; no es comparable directamente con Lighthouse4G.
- Edge aislado: 320/390/1440/1920px sin desborde, menú móvil/Escape/foco y siguiente diapositiva utilizables. Fallos inducidos de derivado y API comprobaron fallback original y reintento. No fue Chrome conectado, no hubo guardados ni envíos. Evidencias y capturas temporales fuera de Git.
- Regresiones dirigidas:23pruebas aprobadas (imágenes Sharp reales con transporte doble, datos iniciales/invalidación, SEO HTTP sintético, hardening y auditor del paquete). Tipos/build verificados. Lint dirigido de código nuevo correcto; navigation conserva deuda previa de efecto síncrono y dos advertencias de dependencias, sin atribuir limpieza global.

Actualización manual propuesta (no ejecutada por el agente): guardar formularios y anunciar pausa; respaldar server y public/index.html anteriores fuera del DocumentRoot; extraer el paquete en la raíz actual conservando private, node_modules, secretos, imágenes y archivos previos. Confirmar server/web/index.html y mover el antiguo public/index.html a respaldo privado: extraer ZIP NO elimina ese archivo antiguo. Mantener app.cjs, variables actuales, WEB_INDEXABLE=1, correo prueba/despachos0; reiniciar controladamente. Dependencias no cambiaron: no requiere npm ci por esta unidad. No cambiar nginx para esta comprobación.

Verificar raíz200 sin bucle, descripción/canonical/robots en HTML inicial, health200JSON, sesión anónima401JSON, portal noindex, banner WebP frío/caliente, menú y carrusel móvil. Obtener después nuevas mediciones equivalentes de PageSpeed. Si falla, restaurar código server y plantilla pública anteriores del respaldo, sin restaurar BD ni revertir datos. Mantener el respaldo privado y no publicar certificados.

Pendientes: resultado real Linux/Passenger/WebP y tiempos fríos/calientes; latencia API/portal y pico3min no resueltos; accesibilidad adicional y navegación de agentes no certificadas; correos de producción aún bloqueados/apagados y requieren unidad propia autorizada. Restauración aislada definitiva BD/Storage antes de E10 sigue obligatoria. Servicios locales3003/4175 no arrancados ni reiniciados durante esta unidad. Documento de examen ajeno excluido.

## Cierre de la revisión esencial representativa · 10/11/2026

## Adaptación autorizada: contraseñas delegadas a Supabase Auth · 11/11/2026

El propietario autoriza exclusivamente esta adaptación de IAM para retirar argon2 del runtime Plesk, no el resto de I2 ni H1/H2–H4. Bloqueo real informado por el propietario: npm ci de argon2 0.45.1 intenta compilar; Linux x64, glibc2.28, Node26.13.0, Python3.7.3, sin Python moderno/make/g++, gcc8.3.0. No se contrató ni solicitó una actualización del sistema. No cambiar Python/glibc, ignorar scripts globalmente ni trasladar node_modules Windows.

### Modelo, autoridad y seguridad

Login operativo ya lo verificaba Supabase. Ahora altas, restablecimiento administrativo, cambio propio y recuperación entregan la contraseña únicamente en memoria al API HTTPS de Auth. Supabase genera su hash; Node no calcula otro en ese recorrido. El proveedor local sigue usando argon2 0.45.1 y sus parámetros previos, cargado de forma diferida. La dependencia se conserva en el proyecto de desarrollo, se excluye del manifiesto y lock de ejecución Plesk y se añade una guarda al generador de locks para impedir su reincorporación accidental.

No hay migración de esquema ni carga masiva. En cuentas nuevas o al cambiar una contraseña por el proveedor Supabase, el campo propio cc_iam.cuentas.encrypted_password guarda una **referencia opaca aleatoria de operación** supabase:v1:UUID, no una contraseña, hash, token Auth ni derivado de la clave. Se reutiliza ese campo solo como versión esperada de la operación, sin ampliar sus privilegios. Los hashes históricos permanecen intactos hasta una operación explícita del usuario; el importador histórico PHC sigue disponible sin módulo nativo. El mapper no trata una referencia opaca como clave local: el login local la rechaza. No existe fallback de Supabase a contraseña local ni restauración automática de hashes viejos.

Permisos y superadministrador se revalidan en la transacción Serializable existente; se conservan control de versiones, UUID, relaciones, sesiones y auditoría. La operación escribe referencia/estado pendiente/revocaciones/auditoría juntas. La sincronización compara la referencia esperada y la versión de identidad; una operación vieja no puede despachar una clave sobre la revisión actual. Auth y SQL NO constituyen una transacción distribuida: si la respuesta se pierde o falla el cierre SQL, la identidad sigue pendiente y se deniega el acceso al portal. No se promete exactamente una vez. Reintento explícito reingresando la clave mediante el flujo autorizado, o recuperación; jamás se persiste texto plano para una cola. Si el alta quedó guardada pero pendiente, revisar ese usuario y completar su sincronización; no volver a crear otra cuenta con el mismo email.

Se conserva la coordinación con bloqueo y transacción de120s ya existente: no se implementó la reorganización general de I2 ni se atribuye el pico histórico a este cambio. Las futuras mejoras de coordinación requieren su alcance propio. Las claves antiguas no se cambian al desplegar. Para claves nuevas del proveedor Supabase se rechazan más de72bytes UTF-8 antes de escribir, y en recuperación antes de consumir PKCE; no se truncan. Es el límite real del proveedor, no una reducción silenciosa del mínimo local12/máximo256. El error400 explica la restricción; el acceso local conserva su contrato previo.

### Verificación y límites

- SQL efímero con Prisma real: variante local y variante cc_iam representativa del modelo operativo. Altas, edición sin clave, cambio administrativo, clave actual incorrecta/correcta, recuperación, permiso denegado, UTF-8, versión desfasada, revocación de sesión, fallo anterior al envío, respuesta perdida tras aplicar el cambio, reintento y rollback al fallar auditoría. Cero cargas de argon2 en esos recorridos Supabase, comprobadas con hook que rechaza la importación. Proveedor Auth doble; no son operaciones de contraseñas verificadas contra el servicio real ni una prueba de RLS/grants de ese fixture. Los fixtures/SQL se destruyen al terminar, sin usar registros del propietario.
- SDK real con HTTP interceptado: createUser usa password y UUID previsto, updateUserById cambia password; no envía password_hash en esas operaciones nuevas; rechaza correspondencia ajena y sanea fallo remoto. Dos tests nuevos. Las pruebas previas afectadas IAM/Auth/I1:30 aprobadas; perfil/configuración/hardening:14 aprobadas. Tipos, lint dirigido y pnpm build aprobados. No se repiten otras familias ni benchmarks.
- Paquete limpio fuera del repositorio: npm ci instaló122paquetes en Windows con Node26.13.0, sin argon2 ni compilación de ese paquete. Locks:147versiones/integridades coinciden con pnpm;159 pertenece al corte anterior. Hook impide resolver argon2 o módulos fuera del paquete. compat.cjs comprueba sharp, Prisma y SDK Auth, devuelve autenticacion=supabase; ya no anuncia una prueba Argon2.
- Backend compilado production y conexión real al ensayo con TLS/roles limitados: login propio real200 con cookie Secure/HttpOnly; consulta autorizada200, anónima401, cierre propio204 y reutilización401. Proxy HTTPS simulado localmente, no HTTPS del hosting. No se modificaron contraseñas, roles, usuarios, URLs ni Secrets. Ningún correo enviado.
- Incidencias del arnés: precarga de Windows corregida a URL file:, selector de cookie actualizado al prefijo __Host- y expectativa de cierre corregida de200 a204. Una sesión propia residual del primer intento fue identificada por actor/fecha/auditoría/IP/user-agent, revocada en IAM y auditada; no se cerraron sesiones ajenas/globales. Su JWT remoto no fue retenido y queda sujeto a la expiración de Auth; IAM ya deniega su uso en el portal. Los siguientes cierres propios sí se comprobaron en Auth y API. La primera versión del fixture cc_iam omitía enum_estado_asignacion y fue corregida; no se tocó el esquema remoto.

Pendiente de comprobar realmente: altas y cambios de contraseña contra Auth real con cuentas sintéticas, recorrido completo de recuperación4175 (no enviar correos sin permiso), expiración remota y revisión manual del propietario. No se presenta la verificación con dobles como recepción de correo ni como cobertura integral de Auth. Se conservan el pico histórico de3min, protección contra contraseñas filtradas y la restauración definitiva BD+Storage antesE10.

### Nuevo paquete y siguiente paso en Plesk

Paquete actualizado **release/subida/correas-center-20261111.zip**, carpeta interna correas-center-20261111, con frontend/public y backend/server separados. No contiene docs, secretos, credenciales, dumps ni node_modules. Conservar el ZIP anterior como evidencia del intento fallido; no mezclar locks ni instalar encima de los node_modules parciales antiguos.

En el panel que el propietario mostró, el DocumentRoot ya es /httpdocs/correas-center-20261110/public y Node sigue desactivado. Extraer el ZIP nuevo en /httpdocs crea una carpeta hermana fuera de esa raíz pública; no borra el sitio antiguo ni cambia raíces por sí solo. Confirmar que el panel sigue con esa separación antes de extraer. Configuración futura: aplicación /httpdocs/correas-center-20261111; documento /httpdocs/correas-center-20261111/public; inicio compat.cjs; Node26.13.0, npm, production. Ejecutar npm ci --omit=dev --no-audit --no-fund en la carpeta NUEVA. Después, activar diagnóstico durante la ventana autorizada y comprobar /api/health: ok=true,modo=compatibilidad,nativas=true,autenticacion=supabase. Elimina el requisito de argon2, no acredita Passenger/puerto/socket ni otros módulos nativos. Sharp permanece; su documentación indica Linuxx64/glibc>=2.28 y CPU SSE4.2: comprobar el binario real, no prometerlo por la versión de glibc solamente.

No cambiar a app.cjs ni configurar credenciales de migración para superar el diagnóstico. App operativo requiere todavía variables privadas/runtime/Auth/CA/proxy reales según este documento. No se accedió a Plesk ni se publicó/cambió el sitio. Reversión: volver a las raíces y archivos anteriores verificados, conservando datos actuales; no restaurar un dump/hash antiguo. Si después se crean referencias opacas, un rollback de código debe conservar su interpretación y el bloqueo fail-closed; no asumir que todo código histórico entiende esas referencias. Mantener modo prueba, despachos0 y WEB_INDEXABLE=0.

Fuentes oficiales consultadas11/11/2026: [Supabase password security](https://supabase.com/docs/guides/auth/password-security), [createUser](https://supabase.com/docs/reference/javascript/auth-admin-createuser), [updateUserById](https://supabase.com/docs/reference/javascript/auth-admin-updateuserbyid), [límite del API](https://github.com/supabase/auth/blob/master/internal/api/password.go), [Sharp instalación](https://sharp.pixelplumbing.com/install/).


## Bloqueos locales y SEO de publicación · 10/11/2026 (estado vigente)

Implementación local en copia aislada, sin cambios de datos, hosting, secretos ni configuración remota. Se conserva el ensayo en modo prueba y despacho apagado. Los resultados siguientes sustituyen exclusivamente los pendientes locales indicados; no cierran E8.5 ni acreditan Plesk.

- Copia de estructura de gama: el bucle por celda y las lecturas repetidas de orden agotaban la transacción en SQL efímero. Se reutiliza guardarLote (tramos internos máximos de 1000 dentro de UNA transacción) y se conserva el siguiente orden solo durante la instancia de repositorio transaccional, invalidándolo al guardar/reordenar. No se aumenta timeout ni se pierde rollback, bloqueo, versiones o auditoría. Comparación aislada con latencia inyectada: 72 celdas pasó de P2028/10.135ms/114 consultas completadas a 4.407ms/59; 1000 de P2028/10.041ms/316 a 3.953ms/123. 1008 celdas: 1.894ms/126, operación atómica comprobada. No son tiempos de Supabase ni explicación del pico histórico de tres minutos.
- Corrección dirigida de dependencias: Fastify 5.12.8, swagger-ui 6.1.3, sharp 0.35.5, react-router-dom 7.18.4 y Vite 8.3.4; overrides concretos de transitivas vulnerables. Prisma permanece 7.10.0 y prisma7.config.ts intacto. npm runtime y pnpm completo: cero avisos conocidos en la consulta actual; no equivale a seguridad integral. Lock de despliegue: 159 versiones/integridades coincidentes con pnpm; el conteo histórico de 156 no es la salida actual.
- SEO: mismo contrato publicado de CMS/CRM/Catálogo sirve title, description, canonical, OG/Twitter y JSON-LD en el HTML inicial mediante Node. React mantiene actualización en navegación. No es SSR del contenido ni prueba externa de buscadores. Sin keywords, claims o preconexión al proyecto antiguo. Rutas inexistentes 404; fallo de consulta 503, sin fingir ausencia; privadas sin canonical y noindex. Sitemap de rutas publicables dinámico, sin URLs privadas ni localhost, sin truncamiento silencioso. Límites sitemap 5/min/IP y robots 60/min/IP compartidos entre alias dentro del proceso, complementan límites existentes; no son control distribuido.
- Indexación apagada por defecto (WEB_INDEXABLE=0). WEB_INDEXABLE=1 exige production, PORTAL_ORIGIN=https://correascenter.com y directorio público explícito; solo ese host puede devolver index. Robots permite leer noindex: bloquear rastreo impediría comprobarlo. Noindex no es autorización. No se activó indexación del hosting.
- .htaccess nuevo exclusivamente público: protege archivos privados, no convierte errores API en index.html, dirige documentos/robots/sitemap al controlador Node y conserva archivos estáticos/ACME. Requiere verificar Apache 2.4, AllowOverride, nginx y Passenger en hosting; no hay Apache local para ejecutarlo. No usar su fallback estático antiguo para afirmar SEO servido.

Verificación: pruebas de copia/guardado con Prisma y SQL efímero reales; fallos y latencias inducidos, no cambios de datos operativos. Tests HTTP Fastify reales con proveedores de contenido dobles: HTML inicial, 404/503, rutas privadas, sitemap/robots y límite entre alias. Pruebas Auth/correos/Storage dirigidas usan dobles donde se indica en sus informes; no se envió correo. Build no consulta BD. Continúan pendientes recuperación completa 4175, expiración remota, protección de contraseñas filtradas, JWT HTTP real donde no se probó, Linux/Plesk/HTTPS/proxy/cookies y restauración definitiva aislada BD+Storage antes de E10.


El propietario autoriza continuar el pendiente técnico de revisión esencial. Se reutilizan las evidencias de 06–09/11 y la validación técnica de 10/11; no se reinicia E8.5 ni se reabren aprobaciones. **Terminada la revisión técnica de los recorridos representativos siguientes, sin nuevo defecto bloqueante reproducido.** E8.5 no recibe aprobación manual ni cierre integral por esta comprobación. Se mantienen los pendientes específicos fuera de la muestra; no se afirma que toda operación del proyecto esté verificada.

### Verificado ahora con la integración real

Entorno habitual `http://localhost:4175`, backend operativo 3003 y ensayo remoto autorizado; Edge aislado con Playwright ya instalado. Runtime/skill del Browser integrado no disponible en esta sesión; se usa el fallback previamente permitido sin intentar de nuevo la extensión bloqueada ni presentarlo como Chrome conectado. Cuenta administrativa autorizada mediante configuración privada; contexto de navegador propio, cierre exclusivo de sus sesiones. Ningún interceptor HTTP ni fixture de negocio nuevo.

| Recorrido | Resultado real y alcance | Evidencia conservada / límite |
|---|---|---|
| `/portal/catalogo/productos` | Búsqueda por ID sobre el conjunto autorizado, estado y orden coherentes, total, ausencia de resultados, selección y limpieza desde UI. Muestra final 1440 claro con 18 filas | El conjunto consultado incluye estados permitidos al administrador; no equivale a 18 productos activos. No se fabrica otra página ni se modifica un producto real |
| `/portal/crm/empresas` | Mismo patrón con reglas CRM; filtro y orden reales, total y vacío. Muestra 390 oscuro con 7 filas y scroll de tabla contenido | No se repite guardado/logo ya aprobado de V01 ni se ocultan registros históricos |
| `/portal/cms/registros-cms` | Búsqueda por ID, estado y orden de su contrato `q`/desplazamiento; total coherente y vacío. Muestra final 1440 claro con 6 filas | No se fuerza contrato idéntico al Catálogo; no edición/publicación real nueva |
| Crear Producto incompleto | Rechazo 400 con borrador conservado; Cancelar y abrir otro deja formulario nuevo sin datos/error heredado. Consulta posterior del nombre sintético devuelve total 0 | Rechazo real, no un guardado exitoso ni prueba nueva de persistencia. No hubo fixture creado que retirar. Guardados válidos conservan evidencias anteriores |
| Auditoría | Evento anterior al cursor encontrado desde búsqueda inicial | Lectura real; no se altera la auditoría ni se añade un total global costoso |
| Frontera sin sesión | Consulta de Productos devuelve 401 | No se cambian roles para simular 403; conservar pruebas previas de permisos y revocación |
| `/contact`, `/branches` | 320 y 390: enlace Sucursales correcto, WhatsApp en flujo, sin desborde horizontal. Sin enviar formularios ni suscripciones | Footer con cuatro sucursales después de activar su carga diferida; contenido principal de Sucursales y footer comprobados juntos |

La segunda página no existe en los tres conjuntos actuales (límites 100/100/25); búsqueda fuera de página, paginación, ajuste y respuestas tardías conservan la evidencia SQL/React anterior. No se presenta esa prueba aislada como realizada con una segunda página remota inexistente. La muestra móvil/tema no equivale a repetir todas las combinaciones de consumidores compartidos, ya comprobadas en sus unidades.

### Calidad de la evidencia y preservación

- Identidad de página, contenido útil, ausencia de overlay y acciones/filtros comprobados. Cero excepciones JS de aplicación. Cinco entradas de consola: 400 esperado del formulario y cuatro CORS/ERR_FAILED de la integración externa Tawk en localhost. No se ocultan ni se declara esa integración operativa.
- Capturas iniciales después de una recarga aún mostraban «Cargando»: se conservan como parciales y se sustituyen como evidencia final por capturas esperando filas/acciones. En el footer, el primer sondeo desplazaba el inicio de un footer largo, sin alcanzar el bloque observado; venció 45 s. El segundo apuntó al encabezado Nuestras Sucursales y obtuvo cuatro filas en ambas rutas. No son 45 s demostrados del servidor ni un nuevo episodio del pico histórico.
- Evidencia privada temporal fuera del repositorio: `C:/Users/Usuario/AppData/Local/Temp/cc-e85-esencial-a0207224e72941a7a23d8095a7bdfdd8`, con `resultado.json`, `contenido-final.json`, `footer.json`, capturas finales y arneses. Ninguna contraseña, cookie, token o URL firmada se incorpora a Git/informes. Las capturas administrativas no se publican como galería abierta porque muestran registros reales.
- No se cambiaron código funcional, datos, imágenes, estados, asociaciones, versiones, permisos ni configuración privada. Se generó únicamente el borrador sintético, rechazado; no se necesita limpieza de datos de negocio. Se conserva la auditoría normal de acceso/lectura y las sesiones del propietario. No hubo correos ni cambios de hosting.
- Sin build, instalación o suites repetidas: este trabajo solo actualiza documentación. La revisión se centró en la integración actual y captura final, sin repetir 22 recursos ni benchmarks. No se midió un antes/después de rendimiento.

### Qué falta para cerrar E8.5 y publicar

| Estado | Trabajo |
|---|---|
| Revisión técnica representativa terminada | Muestra actual anterior y evidencias previas de escrituras. No aparecen nuevos defectos que justifiquen cambios de aplicación en esta continuación |
| Aprobaciones específicas conservadas | C85-1 medido, C85-2, piloto Categorías de C85-3, V01/V02/V10 y demás aprobaciones expresas previas, sin ampliarlas |
| Pendiente del propietario | Confirmación manual agrupada de extensiones C85-3/C85-4, V03/V04/V05/V09 y selectores/SEO implementados que no tengan aprobación expresa. Esta comprobación del agente no la reemplaza |
| Pendiente funcional específico | Vencimiento 503/P2028 al copiar plantilla a categoría sin gama: antecedente real, código de copia revisado, pero no se ejecuta sobre datos del propietario ni se declara corregido por el guardado masivo de C85-1. Conservar diagnóstico/corrección aislados como siguiente trabajo funcional concreto, sin volver a cargar las gamas reales |
| Pendientes técnicos de publicación | Avisos de dependencias runtime, Auth/expiración/recuperación según límites vigentes, HTML inicial/404/sitemap y decisión de indexación, Linux/Node/nativas/Plesk/HTTPS/proxy y privados. El ensayo de restauración local ya aprobado no sustituye el corte definitivo actualizado ni recuperación de servicios gestionados |
| Conservado sin promesa de resolución | Pico histórico de tres minutos, rendimiento del hosting e integraciones externas. H1 no promovido y Node→RPC/H2–H4/I2 aplazados; no se proponen como siguiente paso |

**Lista breve para revisión manual:**

1. Productos, Empresas y Registros CMS: buscar un registro propio conocido, combinar estado/orden y limpiar; abrir/cancelar un formulario. Si editas datos reales, esos cambios son tuyos y se conservan; no es necesario crear fixtures.
2. Auditoría: buscar un evento antiguo y combinar fechas/acción, sin modificar registros.
3. En teléfono: Menú del portal y una tabla; luego `/contact` y `/branches`, bajar al footer y comprobar Sucursales/WhatsApp sin superposición. No enviar contactos, correos o suscripciones para esta revisión.
4. Confirmar específicamente lo revisado; no hace falta repetir avatares, logos CRM o guardados de C85-1 ya aprobados si no observas una regresión.

Servicios 3003/4175 disponibles y conservados en ejecución, sin pausa, HMR o reinicios. El propietario puede continuar editando. Correo permanece sin activar; E8.5 abierto y sin autorización de publicación/corte.

## Antecedente · Validación técnica de seguridad, SEO y recuperación · 10/11/2026

Alcance autorizado en esta continuación: comprobaciones locales y lecturas del ensayo `waeagbxknzkygvhpijcq`, sin publicar, cambiar datos/reglas/roles/políticas ni reabrir pilotos aplazados. No se atribuye aprobación manual adicional ni se cierra E8.5. La aplicación habitual y sus dependencias permanecen sin cambios; solo herramientas operativas, documentación y actualización de una expectativa de test obsoleta.

### Seguridad: evidencia y límites

| Área | Comprobado ahora | Pendiente / interpretación |
|---|---|---|
| Roles reales runtime/Auth | Conexiones independientes con CA/TLS verificado; `cc_operativo_runtime` y `cc_auth_backend` sin superusuario/bypass/DDL administrativo ni membresía administrativa. SELECT de Auth crudo y staging denegados con42501 y rollback de savepoint | No se intentan cambios sobre usuarios, roles o sesiones reales |
| Datos y auditoría |89tablas de aplicación/staging sin CRUD directo para anon/authenticated; sin UPDATE/DELETE runtime en tablas de auditoría. AdvisorRLSsinpolítica no implica acceso permitido | No equivale a revisar con JWT real cada permiso funcional/empresa/rol |
| Frontera API |287operaciones `/api/portal/` inventariadas con aplicación real y conexiones reales:401sin cookie; `app.inject`, sin escuchar puertos ni ejecutar casos de uso de escritura | No navegador ni recorrido autenticado de287casos; reutilizar evidencias válidas anteriores de permisos y guardados |
| H1 | Firma principal `public.cc_h1_categorias_v1(jsonb)` sin EXECUTE anon/authenticated; runtime conserva EXECUTE. Auxiliar `cc_h1.decimal_v1(numeric)` tampoco es público | Piloto no promovido. No se repite comparador, benchmark ni JWT authenticated por HTTP; ese límite sigue pendiente |
| SECURITY DEFINER IAM | Dos auxiliares de comprobación con propietario postgres, search_path vacío y sin ejecución efectiva anon/authenticated | Funciones privilegiadas no son una API pública; no se modificaron para silenciar avisos |
| Storage | Bucket privado no público y sin políticas de acceso directo en `storage.objects`. Sus2archivos dan400por ruta pública anónima y200con URL firmada autorizada60s; muestra de archivo público200. URLs firmadas solo en memoria | No se persisten tokens/URLs firmadas ni se publica contenido privado. Esto comprueba lectura, no repite sustituciones/cargas ya aprobadas |
| DataAPI | Petición HTTP anónima con clave publicable al esquemaIAM:406(no expuesto) | La clave publicable no confiere autorización. No prueba JWT authenticated real |
| HTTP/configuración |17regresiones de TLS/configuración,CSRF,cookies,proxy,rate-limit,errores e imágenes;8de permisos/JWT/superadmin/concurrencia;12Auth/PKCE;4guardas/hash;3SEO:43únicas aprobadas | Casos Auth/proveedor, permisos concurrentes, cookiesSecure y recuperación usan dobles/inject. No se hizo recuperación real ni se alteró expiración remota |
| Advisor |43INFO RLSsinpolítica y1WARN leaked-password-protection deshabilitada | Los43INFO de staging/evidencia no tienen exposición efectiva API en lo revisado. ElWARN sigue abierto; habilitación y disponibilidad deben verificarse con el propietario, sin contratar ni cambiar Auth automáticamente |

Herramienta nueva `scripts/verificar-seguridad-operativa.ts`: lectura de SQL/roles y app real, sin fixtures ni login. `scripts/recuperacion/verificar-storage.mjs`: HTTP real de acceso a archivos, no de navegador. Evidencia privada ignorada `backup/validacion-tecnica/seguridad-*.json` y `storage-http-*.json`. No se incluyen datos de filas en informes públicos.

**Dependencias: hallazgo que impide declarar seguridad final aprobada.** Auditoría10/11, sin instalar ni actualizar: `pnpm audit --prod --json` informa21avisos(6altos/10moderados/5bajos) del proyecto, incluidos Prisma/MySQL transitivos que no equivalen al paquete de ejecución. `npm audit --omit=dev --json --prefix release/plesk` informa7paquetes runtime(2altos/4moderados/1bajo;0críticos). Conjuntos/métricas diferentes: no sumar ni interpretar21como21fallos explotados.

| Paquete/runtime | Resultado y alcance | Acción dirigida propuesta, aún no aplicada |
|---|---|---|
| sharp0.34.5 | Alta: bibliotecas nativas de imágenes. Hay procesamiento real de archivos no confiables. RechazarSVG/tamaño reduce superficie, no elimina todos los avisos/libvips | Evaluar versión corregida vigente(la auditoría propone0.35.5), compatibilidad/API/Node/Linux; probar normalización,avatares,dimensiones/errores y paquete limpio. No actualizar todo el árbol |
| @fastify/static vía @fastify/swagger-ui | Alta ymoderada por normalización/rutas. Swagger no se registra enproduction, mitigación parcial; sí en desarrollo | Evaluar actualización compatible del árbol o exclusión auténtica de Swagger del runtime productivo. La sugerencia automática de npm esSwaggerUI6.1.3(mayor), no aplicarla a ciegas |
| fast-uri | Moderada por normalizaciónURI, varias ramas | Revisar parche compatible por árbol/lock y contratos URL/validación; conservar coherencia npm/pnpm |
| glob/minimatch ySwaggerUI | Moderadas transitivas, vinculadas aSwagger | Resolver con el mismo árbol; no afirmar exposición web automáticamente por aparecer en audit |
| fastify5.12.5 | Baja en validación de nombres de cabecera | Evaluar parche5.12.x corregido y regresionesCSRF/proxy/contratos |

Fuentes consultadas10/11/2026: [aviso libvips/sharp](https://github.com/advisories/GHSA-f88m-g3jw-g9cj), [aviso fastify/static](https://github.com/advisories/GHSA-83w8-p2f5-377r). Los JSON de auditoría completos permanecen privados. No se ejecutó audit fix, no cambiaron versiones/locks ni se aceptó el riesgo en nombre del propietario.

El test antiguo `auth-supabase.test.ts` seguía esperando «solo para desarrollo», anterior a la adaptación productiva aprobada. Se cambió únicamente título/expectativa a rechazar **producción incompleta**, manteniendo la prueba del proyecto antiguo. El primer pase detectó ese fallo de expectativa;12casosAuth pasaron al repetir ese archivo, sin alterar las guardas funcionales. Las otras8regresiones IAM ya habían pasado y no se repitieron sin motivo. Lint dirigido limpio; tipos backend y `node --check` de herramientas aprobados. No build nuevo por ausencia de cambios de aplicación/build/manifiestos.

### Recuperación: SQL y objetos independientes restaurados realmente

`scripts/recuperacion/respaldo-operativo.mjs` crea un corte nuevo privado, solo desde el proyecto autorizado, con conexión TLS y transacción READ ONLY REPEATABLE READ compartida con pg_dump mediante snapshot. Mantiene fuentes; no restaura ni migra el ensayo. Incorpora `cc_h1`, ausente de la lista fija del script antiguo. Usa la credencial de respaldo configurada (actualmente usuario postgres, privilegiado): separada del runtime y jamás destinada al proceso web. No se afirma que ese usuario sea de privilegios mínimos.

Resultado: `backup/validacion-tecnica/corte-20261110-xkgx1x`, snapshot UTC12:55:35.205 y descarga final UTC12:58:59.907(08:55–08:58 Bolivia). `base_datos.sql`20.734.441bytes;172objetos,87.045.451bytes(170públicos/2privados), incluidas versiones/objetos actualmente sin referencia, sin limpieza. `roles.sql` sin contraseñas, todosNOLOGIN; `extensiones.sql`, `restaurar.sql` y guards SQL copiados al respaldo. Manifiestos privados con tablas/conteos/huellas, roles/grants/RLS/políticas/secuencias, objetos/buckets/tamaño/SHA256 y referencias. Binarios separados deSQL: el dump de `storage.objects` no contiene los archivos.

`scripts/recuperacion/restaurar-aislado.mjs` comprueba hashes, genera cluster/initdb nuevo, contraseña efímera privada, puerto libre loopback y BD nueva `cc_restore_FECHA_aleatorio`. No acepta URL/host destino; elimina overridesPG heredados. Ejecuta el **scriptSQL del respaldo** con psql ON_ERROR_STOP y single-transaction. El guard exige nombre deBDnuevo, localhost, usuario específico, marcador de recuperación y ausencia de esquema operativo. Solo elimina el esquema public **vacío de esa BD nueva**, sinCASCADE; no reinicia ni borra bases existentes. Plantillas sin datos versionadas en `scripts/sql/restauracion/`; datos reales únicamente en backup ignorado.

Restauración final `backup/validacion-tecnica/restaurado-gsdZal` **aprobada**:126tablas y23.674filas con conteos/huellas completas coincidentes;64secuencias exactas;59políticas idénticas; ACL yflagsRLS de126tablas equivalentes, incluyendo otorgantes.131FK y0sin validar. Los172archivos copiados a un destino nuevo por bucket/nombre y verificadosSHA256.191campos/referencias inspeccionados:0faltantes operativos;3URLanteriores en `cc_iam.auditoria.datos_anteriores` sin objeto actual. Se conserva esa evidencia, sin recrear archivos ni modificar auditoría. Todas las instancias auxiliares finalmente detenidas, datos restaurados conservados privados.

Intentos de verificación previos conservados, sin ocultarlos: arranque inicial retenía pipes heredados por PostgreSQL enWindows; se corrigió el lanzador de pg_ctl a stdio independiente y se detuvo solo ese cluster propio. La comparación ACL textual detectaba orden distinto y permisos implícitos completos del propietario frente a explícitos; se normalizó esa equivalencia sin ignorar otorgantes/grants/RLS. El siguiente control distinguió referencias históricas de auditoría de referencias operativas. No se tocó el origen ni se repitió la descarga de172objetos para esas correcciones.

**Límites importantes:** fuentePostgreSQL17.11, herramientas/destino18.6Windows. Recuperación real de datos/SQL/archivos local, no de SupabaseAuth/StorageAPI/Docker/Linux. Se incluyen auth/storage como datos lógicos sensibles de evidencia; **no ejecutar este SQL sobre Auth/Storage administrados ni sobre el ensayo activo**. No incluyeVault/secretos remotos/configuración de servicios/JWT/SMTP ni acredita sesiones válidas recuperadas. Credenciales originales no se reinstalan en roles locales; no hay worker/cron/emisor web. La recuperación en otro Supabase exige procedimiento compatible del proveedor y autorización separada, en destino nuevo, antes de restaurar esquemas administrados. La copia de archivos local acredita bytes y referencias; pruebas HTTP reales del origen acreditan acceso, son comprobaciones distintas.

Este es un ensayo con corte fechado, no el respaldo definitivoE10: datos posteriores no deben retroceder. Antes del corte final: nueva captura coherente, restauración/conciliación, custodia cifrada externa y copia separada de configuración/Secrets, incluidas claves necesarias para tokens cifrados de colas. No reenviar eventos entregados/ambiguos al recuperar. Restaurar código no implica revertir BD. Procedimiento/comandos y pendientes deSEO/hosting en PREPARACION-PLESK.md.

### SEO técnico de despliegue

`scripts/verificar-seo-despliegue.mjs` reutiliza el paquete actual; auditoría de932archivos aprobada. Levanta y cierra preview HTTP solo enloopback/puerto efímero. Ocho rutas(devuelvenHTMLinicial200), sin ejecutarJS: `/`, `/products`, `/contact`, `/branches`, `/about`, `/portal/acceso`, `/suscripcion/confirmar` y ruta inexistente sintética. No se pulsa recuperación/suscripción ni se consume ningún token. Idiomaes-BO,un título,robotsnoindex ysin secretos/localhost enHTML; mismos metadatos genéricos. Las pruebasDOM de3casos cubren metadatos específicos, limpieza de navegación y rutas privadas; no sustituyen crawlers ni navegador real. Matriz de publicación y fuentes oficiales en PREPARACION-PLESK.md.

**Pendientes de publicación:** mantener noindex durante ensayo; definir activación pública por entorno sin retirar restricciones privadas; resolver metadatos iniciales/OG sinJS según alcance editorial, sitemap real y404de recursos/rutas retiradas. No SSR/prerender automático ni indexación habilitada en este trabajo. HTTPS/proxy/cookies,Node/Linux/nativas/Passenger ycomportamientoHTTP Plesk no comprobados. El pico histórico3min y los pendientes de revisión manual siguen abiertos. Servicios3003/4175 continúan detenidos; no se accedió aPlesk ni se envió correo.

## SEO estructurado y ajustes menores · Comprobados (09/11/2026)

Segunda unidad de la autorización de selectores/SEO/ajustes menores. Implementada dentro de la SPA actual, sin SSR, prerenderizado, nuevas peticiones, cambios de hosting ni configuración de indexación. Pendiente de revisión del propietario, sin atribuir aprobación manual general.

| Ruta / tipo | Marcado y fuente real | Comprobación y límite |
|---|---|---|
| `/` | Organization: nombre y logo públicos de la empresa ya cargados por el marco CMS/CRM; URL pública validada | API real/DOM renderizado. No se inventan identificación fiscal, certificaciones, redes, precios o datos comerciales |
| `/products`, detalles, `/contact` y demás rutas con migas renderizadas válidas | BreadcrumbList: textos y enlaces de la navegación visible, dos o más elementos internos válidos | Muestra real de catálogo/detalle/contacto; no reconstrucción de slugs ni lista ficticia de páginas. Omitido si no hay migas válidas |
| `/branches` | BreadcrumbList y Place por sucursal publicada: ID estable, nombre, dirección textual y teléfono ya mostrados por CRM | Cuatro ubicaciones reales en la muestra, concordantes con la lista. Sin convertir horarios libres o direcciones compuestas a propiedades inventadas, sin garantía de resultado LocalBusiness |
| Portal, recuperación y suscripción | Sin JSON-LD ni canonical privado; robots privados conservados | Acceso real y pruebas de exclusión de rutas privadas. Noindex no sustituye permisos |
| Búsqueda, ruta ausente, error de carga o sin contenido válido | No se genera marcado a partir de contenido inexistente | Ausencia real renderizada y errores/supuestos con dobles. No convierte HTTP200 de una SPA desconocida en404de servidor |

Archivos: nuevo `src/shared/publico/datos-estructurados.ts`, adaptador DOM `datos-estructurados-dom.ts`, integración en el propietario único `metadatos-sitio.tsx`, ID público de sucursal en `sucursales-publicas.tsx`; pruebas `datos-estructurados.test.ts`. Un único script application/ld+json propio, actualización solo si cambia, escape de HTML, URLs HTTPS absolutas validadas y sin credenciales/URLs firmadas/localhost. Se retira al navegar a otra ruta, entrar en privado, carecer de contenido o desmontar; prueba SPA de sustitución de Organization por BreadcrumbList y limpieza posterior. No se guardan datos nuevos ni se añade una segunda fuente editorial: cambios públicos existentes actualizan el marcado.

**HTML inicial y límites:** las siete respuestas HTML iniciales comprobadas no contienen JSON-LD; este se añade después de ejecutar JavaScript y cargar contenido. Igual en Vite y en el resultado del build SPA actual; no se acredita lectura por Google, vistas previas sin JS, Rich Results Test externo ni Search Console. El ensayo continúa noindex,follow (público) y noindex,nofollow (privado). Un marcado válido no garantiza resultados enriquecidos. La publicación/indexación, HTML inicial/HTTP404 y compatibilidad del hosting siguen siendo comprobaciones posteriores, no resueltas por esta unidad. La implementación evita Product/Offer/rating/stock o equivalencias inexistentes.

Fuentes oficiales consultadas09/11/2026: [Organization](https://developers.google.com/search/docs/appearance/structured-data/organization), [BreadcrumbList](https://developers.google.com/search/docs/appearance/structured-data/breadcrumb), [marcado generado con JavaScript](https://developers.google.com/search/docs/appearance/structured-data/generate-structured-data-with-javascript) y [políticas generales de Google](https://developers.google.com/search/docs/appearance/structured-data/sd-policies). [Schema.org Place](https://schema.org/Place) admite dirección textual; por eso se usa sin inventar un desglose PostalAddress o atribuir elegibilidad LocalBusiness.

**Ajuste menor confirmado:** MarcasProducto ocultaba el img mediante mutación hidden al fallar. Una URL posterior en el mismo registro podía heredar ese estado y seguir oculta. LogoMarca comparte ahora fallback por URL para Producto/Categoría: conserva nombre legible, dimensiones/proporción y evita reintentos automáticos; una URL nueva vuelve a mostrarse. No se sustituyeron imágenes, marcas ni referencias en BD/Storage, ni se rediseñaron tarjetas. Regresión real de React con evento de fallo simulado y cambio de URL, no fallo provocado en Storage. El otro ajuste menor de esta tanda fue la contención de Crear lead, documentada en Selectores.

Ocho pruebas dirigidas de esta unidad aprobadas (JSON/URLs/escape/ausencias/DOM/navegación SPA y tres de imágenes, incluidas dos regresiones previas pertinentes). Edge aislado/API real, siete rutas en copia aislada y siete muestras finales4175: Inicio, Catálogo, Trapezoidales, Sucursales, Contacto, ruta inexistente y acceso; datos renderizados/robots/canonical/script único y sin desbordamiento. Sucursales320px y resto1440px; los cambios no alteran layout salvo fallback, cuya simulación se distingue arriba. No Chrome conectado ni prueba exhaustiva de todas las rutas públicas. Tipos, lint dirigido y pnpm build aprobados; componentes-catalogo mantiene1error Fast Refresh preexistente,0nuevos.156locks conservados y paquete verificado sin BD/secretos. No se repitieron suites ajenas.

Control final real:3003/api/health200, proxy4175/api/health200, portal200;401anónimo en las consultas nuevas. Despacho de contacto/CRM no habilitado en configuración privada local; modo de prueba remoto conservado, sin configuración remota ni envíos. Auxiliares3004/4176 propios retirados, sesiones de prueba cerradas, habituales3003/4175 disponibles. Pausa finalizada; edición disponible. Evidencias privadas ignoradas en la misma carpeta de la extensión. Sin Plesk/producción/corte, push/merge, I2 ni reapertura H1/Node→RPC/H2–H4. E8.5 permanece abierto a revisión manual y conserva pico3min/rendimiento no explicado, seguridad, HTTPS/hosting y restauración aislada definitiva BD+Storage.

Revisión breve: probar los selectores en las rutas administrativas indicadas abajo, revisar `/products` y `/products/correas/trapezoidales` (logos/nombres) y `/branches` en móvil. Para inspección técnica opcional, el DOM contiene `script#cc-datos-estructurados`; Ver código fuente no lo muestra porque no existe en el HTML inicial. No interpretar el marcado como aprobación del despliegue o indexación.

## Selectores · Extensión comprobada (09/11/2026)

Implementada bajo la autorización posterior al piloto; pendiente de revisión manual. El piloto anterior y V04/V05/V09 conservan sus evidencias sin recibir una aprobación humana nueva. Esta extensión reutiliza un motor remoto único (`src/frontend/shared/seleccion/selector-remoto.tsx`) y adaptadores por contexto, manteniendo el wrapper SelectorProductosGlobal. No hay cambios de esquema, dependencias, permisos, Auth ni publicación.

| Familia / entrada | Extensión y límites |
|---|---|
| Catálogo, SelectorCatalogo en listados/formularios | Productos, Categorías, Marcas, Tipos de atributo, Atributos técnicos, Industrias, Servicios y Empresas consultan antes de paginar. Se conservan filtros/padres del formulario, campos editables/soloCrear y resolución del destino categoría/servicio. Referencias no consultables mantienen fallback explícito, sin inventar una consulta de asignaciones |
| CRM, Sucursales y Leads | Empresa remota por nombre/ID, sin recorrer todas sus páginas. Contactos del lead consultan por empresa antes de contar/paginar; nuevo/respondido/archivado se conservan como estados reales y se excluyen eliminados. Responsable IAM mantiene su lista autorizada completa y reglas actuales; no se crea otra autoridad de identidad |
| CMS, SelectorSeccion | Empresas en seis formularios; Tipos de sección en Contenidos; Productos/Industrias/Servicios de Menús/Footer restringidos a la empresa; Categorías de destino de subenlaces por empresa/producto. Obtener una selección comprueba su alcance antes de devolver nombre/slug. Se conservan callbacks de ruta, metadata, orden y campos manuales |

Contratos de lectura ampliados, sin migración: Categorías/consulta añade empresaId y padresActivos opcionales; Contactos/consulta añade empresaId y excluirEliminados, únicamente en Contactos. El mismo where filtra conteo y filas en las transacciones RepeatableRead existentes. Valores predeterminados previos intactos. Se preserva la excepción histórica de subenlaces: producto directo inactivo admitido; al buscar productos por empresa para Industria/Servicio se mantienen solo padres activos. No se endurecen reglas de edición por una optimización.

El motor mantiene debounce275ms, límite120, abort y descarte tardío, paginación/total del servidor, nombre/ID seleccionados fuera de página y sin consultas por cada opción. Buscar/limpiar texto no cambia asociaciones. Carga/vacío/error y reintento son distintos; 401/403 retiran metadata. Los callbacks de invalidación y resolución del padre conservan IDs/borradores y permiten recuperar validez tras reintento sin borrar contacto/slug. Revisiones independientes detectaron y corrigieron esta recuperación y el mapeo de filtros inválidos a400, no500. Codificación UTF-8 y mensajes esperados comprobados.

Durante navegador real se reprodujo desborde de Crear lead a390claro. Corregidos min-width del formulario/SelectorRegistroCrm y pie con wrap, sin rediseño ni cambios de reglas. La muestra posterior en ambos temas conserva texto, foco y botones visibles.

### Evidencia de la extensión

- **18 pruebas dirigidas** aprobadas: motor/piloto, ocho adaptadores de Catálogo, CMS/scopes, CRM, validaciones negativas y repositorio de contactos. Incluyen401/403 y recuperación con dobles explícitos, selección antigua ignorada y HTTP Fastify.inject400 para bigint fuera de rango y filtros contradictorios. Sesión/autorización de esos arneses son dobles, no JWT HTTP real.
- **PostgreSQL efímero real**, prueba versionada `tests/selector-scopes-sql.test.mjs`:120categorías/120contactos, más de una página; buscar105fuera de primera, contar/paginar por empresa, padres activos opcionales, exclusión de eliminados incluso con visibilidad administrativa y defaults conservados. Repositorios/Prisma/SQL reales, no migración ni restauración/RLS del ensayo.
- **Edge aislado y API operativa real**:24combinaciones representativas por familias, ambos temas y320/390/1440/1920; filtro/selección sin resultados, borrador, Tab/foco y contención. Muestra final4175:12combinaciones390/1440×temas en Productos/Menús/Leads, más consultas reales de Categorías y Contactos y dos HTTP400. Sin Chrome conectado ni aprobación manual atribuida.
- **Guardados reales por UI/API habitual**: Productos20 y Categoría72 con padre elegido; Lead propio sin contacto/responsable; Menú33 oculto con destino Producto21 y Subenlace65 hacia Categoría73. Asociación/slug y persistencia tras recarga comprobados. Empresas23/24 y segundo Producto/Categoría fueron preparación propia. Primer arnés falló en label Visible exacto antes de enviar Menú; se corrigió el selector del arnés y se repitió solo CMS, sin crear otro lead. No confundir ese timeout con latencia SQL/pico3min.
- Los nueve registros propios se retiraron en orden inverso mediante baja lógica, tras revisar sus relaciones. SQL confirma bajas y auditoría Creación/Eliminación1por registro; el lead conserva estado nuevo con eliminado_en, según modelo. No se borraron objetos/usuarios ni se alteraron datos reales, no hubo carga de imágenes ni avisos al responsable.
- Tipos frontend/backend y `pnpm build` aprobados; release/plesk verificado,156versiones/integridades conservadas, sin conexión BD durante build. Lint dirigido sin incidencias nuevas: en los consumidores de esta unidad9errores previos→7; no es lint global limpio. Evidencias/recibos/capturas privados ignorados en `backup/fase85/selectores-extension-seo-20261109`.

Preparación en worktree aislado, pausa anunciada y control previo0transacciones runtime activas; incorporación acotada de34archivos sin trabajo ajeno. Reinicio controlado exclusivamente del backend3003 para nuevos filtros; frontend4175 conserva proceso y aplica HMR. No se modificaron secretos/configuración privada, sesiones ajenas, esquema, datos técnicos ni Storage. SEO y ajustes públicos se incorporan como unidad separada; no activan indexación ni hosting.

Revisión manual sugerida: `/portal/catalogo/productos` (Empresa), `/portal/catalogo/asignaciones-marca` (Producto/Marca), `/portal/catalogo/asignaciones-atributo` (Categoría/Atributo), `/portal/crm/sucursales`, `/portal/crm/leads` y `/portal/cms/menus` (Empresa/destino/Subenlaces). Buscar, seleccionar, volver a buscar sin perder selección y comprobar borrador/acciones en ambos temas y móvil. No reutilizar los registros sintéticos retirados. Reversión: commit acotado de código y contratos, sin restaurar BD; no hay migraciones que deshacer. E8.5 abierto; sin I2/H1/Node→RPC/H2–H4 ni E9/hosting.

## Selectores · Piloto de búsqueda global de Productos en Categorías (09/11/2026; antecedente)

Implementado y comprobado por el agente; pendiente de revisión manual. Alcance elegido: filtro Producto de `/portal/catalogo/categorias` y campo Producto de Crear categoría. Es una referencia compartida representativa con consulta global ya disponible; no necesita nuevo contrato, esquema, migración, privilegios o dependencias. No habilita automáticamente otros selectores ni cambia el producto padre de categorías existentes (campo soloCrear).

### Comportamiento y preservación

- Nuevo `src/frontend/features/catalog/presentation/selector-productos-global.tsx`; integraciones condicionales en `listado-catalogo.tsx` y `formulario-catalogo.tsx`; cuatro regresiones nuevas en `tests/frontend/selector-productos-global.test.tsx`.
- Reutiliza GET `/api/portal/catalogo/productos/consulta`: nombre/slug, máximo120caracteres, debounce275ms, estado activo, nombre asc y desempate estable del backend,100por página/total. Consulta filtra y ordena antes de paginar en transacción existente. No acumula todas las páginas ni presenta búsqueda local como global.
- Anterior/Siguiente, página1 al cambiar búsqueda, total del servidor y selección explícita por ID. Buscar/limpiar texto o cambiar página no borra asociación. Opción seleccionada y nombre legible se conservan fuera del resultado; se deduplican opciones. Resolver inicialmente un ID ausente usa obtener, no una consulta por opción; selección desde resultado evita esa lectura en el selector. El formulario conserva su lectura previa del slug del padre, necesaria para el contrato de creación.
- AbortController y bandera vigente descartan respuestas/errores tardíos incluso con dobles que ignoran abort. Intentos identificados por criterio/página/revisión; un error pasado no reaparece al volver a la búsqueda. Revisión independiente detectó esa regresión durante preparación, corregida y cubierta por test.
- Carga, ausencia de resultados y error se distinguen; reintento explícito.401/403 retiran metadatos, detienen consulta y conservan el ID/borrador sin inventar permisos. Inactivo/no disponible se informa sin cambiar silenciosamente el ID. Sin caché global/persistente entre usuarios ni autoridad de permisos nueva. Validación de elegibilidad al guardar y auditoría existentes intactas.
- Select nativo, nombres accesibles, maxLength, required/disabled, foco y min-width0; selección completa visible también en texto que envuelve. No modifica imágenes, avatares, validaciones, estados, marcas, gamas, guardado ni control de errores del formulario. SelectorCatalogo y resto de referencias permanecen locales/Cargar más; no se afirma que ya sean globales.

### Comprobaciones y límites

| Ámbito | Evidencia / resultado |
|---|---|
| React real con API sustituida | Cuatro regresiones: paginación/búsqueda/selección y respuesta tardía; resolución individual/403 sin fuga de nombre; cambio de ID/inactivo sin cambio automático; A falla→B→A sin error heredado. Sin acreditar con ello persistencia ni permisos remotos |
| Regresión de consumidores/cliente | Ocho tests dirigidos en total: cuatro nuevos más consulta global/borrador y tres del cliente/contrato existentes. Todos aprobados. No suites ajenas repetidas |
| PostgreSQL efímero, Prisma y ruta Fastify reales |120productos propios,118activos:100primera/18segunda, producto105 fuera de primera encontrado por nombre y slug. Página fuera de rango ajustada, estado antes de paginar y comodines literales.401/403 y auditoría de ese arnés usan dobles explícitos;400por contrato real. No es RLS/JWT ni restauración de la BD remota |
| Edge aislado + API operativa real | Ocho combinaciones320/390/1440/1920×claro/oscuro: búsqueda, selección conservada tras consulta sin resultados, limpieza, foco/Tab/select, contención de página y modal, borrador del nombre intacto, cerrar con Cancelar. Muestra final4175 de cuatro combinaciones390/1440×temas, aprobada. No Chrome conectado |
| Escritura remota real mediante UI habitual | Categoría71, prefijo QA SELECTOR GLOBAL, producto15: búsqueda/selección en Crear, POST201, nombre/padre/slug exactos, recarga y consulta real. No ensayos sobre categorías reales. Tras comprobar0gamas/marcas/atributos, baja lógica propia por API y SQL confirmada; auditoría Creación1/Eliminación1 conservada. Sin imágenes/objetos subidos ni correos |
| Tipos / lint / paquete | Tipos y pnpm build aprobados; release/plesk verificado sin instalación ni conexión a BD,156versiones/integridades conservadas. Nuevo selector/test lint0; consumidores mantienen2+2errores previos react-hooks/set-state-in-effect,0nuevos comparando HEAD, sin afirmar lint general limpio |

Los productos activos actuales no llenan dos páginas: el caso fuera de primera se acredita en SQL efímero y UI con dobles, no se inventa una segunda página en Supabase ni se añaden120productos al ensayo compartido. Los errores de proveedor/403/latencia de estas regresiones son simulados, no fallos reales inducidos en el servicio remoto. Los arneses iniciales ajustaron «Crear nuevo» a la etiqueta real «Crear registro» y cerraron el select nativo antes de cerrar modal con Cancelar; no se presentan esos timeouts del arnés como latencia SQL ni pico histórico.

Preparación aislada en worktree `cc-e85-selector-piloto`; pausa anunciada/control previo0transacciones runtime activas; incorporación de cuatro archivos conocidos sin trabajo ajeno. Sin reinicio3003/4175, HMR acotado. Comprobación final `/api/health`200 directo3003 y por4175, portal200; servicios habituales conservan sus procesos. Auxiliar4176 propio retirado, sesiones propias cerradas; pausa finalizada, edición disponible. Evidencias/scripts/capturas privados ignorados en `backup/fase85/selector-piloto-20261109`, no se versionan credenciales ni datos privados.

### Revisión del propietario y reversión

1. Ir a `http://localhost:4175/portal/catalogo/categorias`: buscar un producto por nombre/slug en el filtro Producto, seleccionarlo, cambiar búsqueda y comprobar que la selección sigue visible. Limpiar texto no equivale a quitar el producto; elegir Seleccionar… sí limpia el filtro.
2. Abrir Crear registro: escribir nombre borrador, buscar/seleccionar Producto, comprobar que el nombre no cambia y cerrar con Cancelar. Para un guardado propio, completar Orden según la posición deseada; no reutilizar fixtures retiradas.
3. Revisar móvil/escritorio y ambos temas, estados y teclado. El ensayo actual tiene una sola página de productos; Siguiente deshabilitado es correcto. Otros selectores continúan con el comportamiento anterior.

Reversión de código si se decide descartar el piloto: volver las dos integraciones a SelectorCatalogo y retirar nuevo componente/test mediante commit acotado. No restaurar BD ni revertir datos del propietario; no hay migración que deshacer. Pendiente aprobación manual del piloto; E8.5 continúa abierto. V04/V05/V09 mantienen sus revisiones independientes. Se conservan pendientes de rendimiento público/pico3min, hosting/Linux/HTTPS y seguridad/restauración; no H1/Node→RPC/H2–H4/I2/E9 ni nuevos lotes.

## V09 · Presentación pública del Catálogo (09/11/2026)

Implementado y comprobado por el agente, pendiente de revisión manual. Archivos: componentes-catalogo.tsx, listado-productos-publico.tsx, catalogo-publico.css y regresiones catalogo-imagen-fallback.test.tsx. Variante compacta de CabeceraCatalogo activada únicamente en /products; se reduce padding/margen de esa cabecera y padding superior del listado, sin ocultar título, descripción, filtros, marcas, búsqueda, controles o resultados. Las cabeceras de detalles mantienen su variante anterior. No se rehacen Inicio, Sucursales, Nosotros ni otras familias.

Checklist previo: acercar el primer resultado sin ocultar controles; contención V03 y URL/filtros/orden/vistas intactos; imágenes completas con object-fit:contain; caja estable ante error; alternativa visible y nombre accesible; un fallo anterior no bloquea otra URL; sin reintentos automáticos ni nuevas peticiones; Gamas y contenido editorial sin cambios. Se conserva la colección de imágenes aprobada: ninguna descarga, generación, sustitución ni escritura de Storage/BD como parte de V09.

| /products, ancho | Inicio de primera tarjeta antes → después (px desde inicio de página) | Menos desplazamiento |
|---|---|---|
|320|977,78→889,78|88px|
|390|912,39→824,39|88px|
|1440|695,09→591,09|104px|
|1920|695,09→591,09|104px|

Mediciones con contenido real renderizado y condiciones equivalentes, no solo shell. Miden posición de la tarjeta, no tiempo de carga ni visibilidad de todos sus datos sin scroll. Filtros conservan434px en móvil/172,5px escritorio; caja de imagen220/240px y proporción sin recorte. Muestra final en4175 a390/1440 reproduce la reducción. No se presenta esto como optimización de API/BD ni solución de primera carga/pico histórico3min.

ImagenCatalogo ahora muestra icono y texto «Imagen no disponible» cuando falta/falla la referencia, con nombre accesible. Registra la URL fallida, no un fallo global permanente: una URL diferente puede cargar en el mismo componente, sin bucles de reintento. Consumidores: listado/búsqueda/detalles de Catálogo y categorías asociadas a industrias; ambos módulos importan catalogo-publico.css. Otras imágenes de soluciones conservan su componente propio.

**Real y simulado separados:**productos reales, filtros/marca/orden/vista/limpieza e historial a320/1440 en la copia aislada; cuatro anchos sin desborde, muestra final real390/1440. Fallo de imagen provocado mediante interceptación/abort en Edge: cuadrícula390 y lista1440 conservan dimensiones, muestran alternativa y efectúan una única solicitud fallida; al retirar la interceptación y recargar vuelve la imagen real. No se provocó un fallo en Storage. Dos tests JSDOM cubren referencia nula y fallo/URL nueva sin reintento; datos sintéticos, no persistencia remota.

Gama pública de Trapezoidales comprobada realmente:24filas renderizadas (incluidos grupos)/9encabezados, sin compactación de cabecera ni desborde de página; tabla y scroll propios intactos. El primer intento del arnés esperó la tabla sin activar el recurso diferido: al esperar la categoría, localizar el placeholder y desplazarlo al área observable se cargó la tabla. Esa espera de60s del arnés no es una medición SQL ni evidencia de que reapareció/eliminó el pico histórico. No se cambió la carga diferida ni se aumentaron timeouts.

Revisión de código independiente sin hallazgos, calibración en copia temporal detectó un h1 deliberadamente oculto; copia retirada. Pruebas/validaciones del conjunto descritas en V05:23tests, tipos/build aprobados,156locks y exclusiones conservados. Lint14errores previos sin nuevos, no limpio. Sin repetir build por documentación. Capturas y recibos privados en backup/fase85/v05-extension-v09-20261109; no Chrome conectado ni aprobación manual atribuida.

Revisión manual: /products en teléfono/escritorio, probar filtros y ambas vistas; /products/correas/trapezoidales para comprobar que Gamas conserva presentación/datos. Backend3003/frontend4175 disponibles, pausa finalizada. V05 extendido y V09 pendientes del propietario, E8.5 abierto. SEO estructurado/selectores y pendientes técnicos de rendimiento, seguridad, respaldo/restauración y Plesk permanecen; sin nuevos bloques, SSR, hosting, producción ni correos.

## V05 · Extensión a las familias administrativas (09/11/2026)

Autorización posterior: extender V05 y ejecutar V09, sin abrir otros lotes. V05 implementado y comprobado por el agente; pendiente de revisión del propietario. El piloto Estructura de Gamas y V04 se conservan, sin reimplementarlos. V09 tiene cierre y evidencia separados.

| Familia / archivo de presentación | Consumidores y cambios acotados |
|---|---|
| Catálogo · listado-catalogo.tsx |10vistas consumidoras. Nombres/slugs/datos completos con ajuste de línea, tamaños mínimos por contenido y acciones, región nombrada/enfocable y ayuda móvil. Miniaturas, Marcas, Asignar y Gama técnica conservados |
| CRM · listado-recurso-crm.tsx |5vistas. IDs/nombres sin elipsis, acciones accesibles y paginación adaptable. Mensaje/dirección/descripción de más180caracteres tienen resumen explícito «Ver completo» y texto íntegro expandible con teclado; no se modifica el valor almacenado |
| CMS · listado-cms.tsx y cms.css |7vistas. Encabezados semánticos, fila identificada, scroll/foco y acciones13px frente a11px previos. Menús conserva Destino y configuración Actividad sin Orden. CSS nuevo limitado a cms-listado-tabla: SubenlacesMenu y ContenidosRegistro no se alteran |
| IAM · listado-usuarios.tsx, listado-roles.tsx y listado-auditoria.tsx |Región accesible, orientación móvil, cadenas largas legibles y objetivos de acción/paginación utilizables. Avatares, roles del sistema, restricciones y exportaciones conservados |

Checklist común previo: columnas y contenido íntegros; orden/total/consulta y paginación actuales; todas las acciones según sus permisos/estados; nombres largos legibles; scroll regional sin desborde de página; foco/teclado y temas; errores/formularios/borradores sin cambio; versiones/auditoría intactas. No se crean tarjetas, menús de acciones, nuevas reglas, dependencias ni endpoints. Solo se cambian marcado/clases/CSS de presentación; handlers, hooks de consulta y guardado siguen iguales. Inspección de consumidores y revisión de código independiente sin hallazgos pendientes; no sustituye las pruebas renderizadas.

**Render con API real en Edge aislado, no Chrome conectado:**32combinaciones de Categorías/Empresas/Menús/Usuarios a320/390/1440/1920 en ambos temas. Regiones enfocables, acciones alcanzables mediante scroll/foco, columnas completas y cero celdas con elipsis; Detalle/Escape comprobados en la muestra390. Variantes adicionales a320: Roles, Auditoría, configuración CMS y Registros. Muestra final en4175:16combinaciones390/1440, ambos temas, y las cuatro variantes. Sin desborde horizontal de página ni excepciones JavaScript observadas; no auditoría WCAG integral ni comprobación Chrome conectado.

**Escritura real propia en4175:**categoría70, empresa22 y registro CMS8, identificados QA V05EXT. Creados por API, editados/guardados desde las tablas a390, reconsultados y encontrados tras recarga/búsqueda; nombres extensos completos y estado activo conservado durante la prueba. Primer arnés llegó a crear registro CMS7, pero no lo editó porque buscó «Nombre» en lugar de «Nombre *»: se corrigió únicamente el selector y se repitió CMS, sin repetir los guardados ya aprobados de Catálogo/CRM. No se cambió la aplicación para adaptar el arnés.

Limpieza por API con relectura e identificación del prefijo propio:70/22/7/8 eliminados lógicamente. Consulta posterior de solo lectura confirmó esos estados,0dependencias de categoría/empresa/registros y auditoría conservada: creación/edición/eliminación de70/22/8, creación/eliminación de7. No se borraron cuentas, imágenes, asociaciones reales, archivos ni auditoría. IAM se comprobó en lectura/apertura/cierre y regresiones con dobles; no se crearon ni modificaron identidades reales ni se atribuye una nueva prueba remota de sus guardados.

**Pruebas y límites:**23tests dirigidos aprobados (13de consultas/CRM/foco CMS/menú/fallback y10de exportación/gama pública); los tests con dobles no se confunden con los guardados reales anteriores. Texto largo de Contactos expandido/cerrado con teclado mediante respuesta sintética interceptada, sin guardar contacto ni generar correo. Tipos y pnpm build del conjunto V05/V09 aprobados,156versiones/integridades conservadas, release/plesk auditado. Lint dirigido:14errores preexistentes,14después y0mensajes nuevos en comparación por archivo/regla/mensaje; el test nuevo está limpio. No lint global limpio ni corrección de deuda fuera de alcance.

Preparación y32casos en worktree aislado; incorporación precedida por aviso de pausa, comprobación de archivos destino sin cambios concurrentes y cero transacciones runtime activas. Servicios3003/4175 no reiniciados, health directo/proxy200; auxiliar4176 retirado tras las comprobaciones y solo sesiones propias cerradas. Pausa finalizada y edición disponible. Evidencias/recibos/capturas privados ignorados en backup/fase85/v05-extension-v09-20261109. No snapshots, migraciones, correos, cambios de permisos, H1/I2/E9, Plesk ni producción.

Revisión manual: /portal/catalogo/categorias y /portal/catalogo/productos; /portal/crm/empresas; /portal/cms/menus y /portal/cms/registros-cms; /portal/usuarios, /portal/roles y /portal/auditoria. Revisar nombres, acciones y scroll en teléfono/escritorio, temas y apertura/cierre sin guardar sobre registros reales. V05 extendido queda pendiente de aprobación, E8.5 abierto; selectores locales/Cargar más, SEO opcional y pendientes generales no se abren.

## V05 · Piloto de tablas administrativas: Estructura de Gamas (09/11/2026; conservado)

Implementado y comprobado por el agente, pendiente de revisión manual. Único archivo funcional de esta unidad: src/frontend/features/catalog/presentation/gamas/estructura-gama.tsx. Su único consumidor es AdministracionGama; afecta a las cuatro tablas de Grupos de columnas, Columnas, Grupos de filas y Filas/variantes, no a Tabla técnica ni a otros listados de Catálogo/CRM/CMS/IAM.

Se conservan Orden/Nombre/Estado/Acciones, códigos, grupos y «Sin grupo» administrativo, orden global y funciones compartidas de ordenación. Nombres largos ajustables sin truncar; padding/cabeceras coherentes y botones existentes sin menús nuevos. Contenedor máximo80rem para limitar huecos en escritorio, mínimo de tabla56rem para que los controles no se apilen letra a letra; columnas dimensionadas y desplazamiento únicamente dentro de la tabla. Región de scroll nombrada y enfocable, indicación móvil, caption y encabezados semánticos. No se ocultan datos ni acciones, ni se cambian permisos, handlers, formularios, auditoría o versiones. No hay nuevas búsquedas/filtros/paginación en este componente ni cambio en los de otros listados.

Checklist antes de implementar: cuatro secciones y columnas preservadas; nombres/grupos/códigos íntegros; acciones existentes según permiso/estado; scroll contenido y foco visible; dimensiones utilizables en móvil/escritorio; temas existentes; apertura/cierre de formularios; guardado real sintético y recarga; asociaciones/estado persistentes; baja únicamente de datos propios conservando historial. Revisión independiente del diff final sin hallazgos pendientes; la revisión visual corresponde a Edge aislado del agente, no a Chrome conectado ni a aprobación del propietario.

**Comprobaciones:** ocho combinaciones320/390/1440/1920 en ambos temas en copia aislada con API real, y muestra final390/1440 ambos temas en4175. Número y nombres de registros contrastados con la gama leída; todas las columnas y acciones presentes. Sin desborde horizontal de página, scroll regional/foco, Editar/Escape y nombres largos. Las tablas ocupan896px cuando necesitan desplazamiento y1244px interiores en escritorio, sin estirarse hasta1920. Capturas revisadas; no se declara una auditoría WCAG integral.

**Persistencia real en4175, datos propios:** categoría sintética69/gama21, columna105, grupo de columnas16, grupo de filas112 y fila473, identificados QA V05. Creación de estructura auxiliar por API y, desde interfaz a320px, creación de fila/asignación a grupo, edición, guardado, recarga y contraste exacto; inactivación y reactivación confirmadas por API. Botón Orden abre y cierra el diálogo sin alterar posiciones. Esta prueba no sustituye los tests anteriores de concurrencia/atomicidad, conservados y no reejecutados contra datos reales. No se usaron BB,3VX ni contenidos reales como fixtures.

Primer intento del arnés esperaba el nombre accesible exacto «Grupo» de un selector; se detuvo antes de guardar una fila y retiró su categoría68/gama20/estructura auxiliar por baja lógica. No era un fallo de persistencia de la aplicación. Se corrigió el selector del arnés y completó el recorrido anterior con fixture nueva; ambas trazas se conservan. No se modifica Campo compartido ni se amplía esta unidad a una auditoría general de etiquetas.

**Limpieza:** relectura/identificación de los nombres propios, versiones actuales, ausencia de valores y de referencia como plantilla antes de retirar hijos y gama/categoría por API; ningún atributo técnico compartido ni imagen fue borrado. Categorías68/69 y gamas20/21 quedan eliminadas lógicamente. Consulta SQL de lectura posterior:0enlaces categoria_atributo/categoria_marca,0plantillas/copias derivadas y0filas/columnas no eliminadas de esas fixtures. Eventos de creación/edición/eliminación conservados y comprobados en cc_iam.auditoria. No se restauraron conteos ni snapshots; no se eliminó auditoría.

Tipos/lint dirigido y build del resultado conjunto V04/V05 aprobados;18regresiones existentes con dobles y3nuevas de navegación aprobadas, sin confundirlas con la persistencia remota anterior. No se repite build después de documentación. Evidencias/recibos/capturas privados ignorados en backup/fase85/v04-v05-20261109. Sin nuevos archivos Storage, correos, migraciones, cambios de permisos/dependencias ni modificaciones de datos reales. Fuente pública de Gamas y sus scroll/columnas intactos.

Pausa de incorporación finalizada:3003/4175 conservados, health directo/proxy200, sin reinicios; frontend auxiliar4176 identificado y retirado. Solo sesiones propias cerradas. El propietario puede retomar edición. Revisión: /portal/catalogo/categorias → Trapezoidales → Gama → Estructura; comparar cuatro tablas, nombres largos, scroll y acceso a acciones a320/390 y escritorio, en ambos temas. Puede abrir Editar y cancelar sin alterar contenido. Piloto V05 y V04 pendientes de aprobación manual; E8.5 abierto, sin extender V05 ni iniciar V09/selectores/SEO opcional/H1/I2/E9.

## V04 · Navegación móvil compacta del portal (09/11/2026)

Autorización específica posterior al aplazamiento cosmético: implementar V04 y un único piloto V05. V04 implementado y comprobado por el agente, pendiente de revisión manual del propietario. V05 se verifica separadamente; no se autoriza por ello extender tablas a CRM/CMS/IAM ni iniciar V09, selectores, H1/Node→RPC/H2–H4/I2 o E9 en hosting.

**Archivo:** src/frontend/features/iam/presentation/marco-portal.tsx. Se reutiliza NavegacionAgrupada (un consumidor, este marco), la navegación central filtrada por capacidades, AvatarUsuario y los tokens/controles existentes. El alcance transversal es el marco de IAM/Catálogo/CRM/CMS, no sus formularios. No hay DESIGN.md raíz. Preparación en worktree aislado antes de tocar el árbol activo; no se reescriben rutas, permisos ni mecanismos de sesión.

Checklist de la unidad: cabecera y sección actual legibles; menú disclosure con aria-expanded/controls; una sola navegación; todos los accesos autorizados y controles de cuenta presentes; Escape del submenú antes del cierre general; foco recuperable al cerrar/cambiar tamaño; cierre por ruta/identidad sin reapertura al volver Atrás; Outlet y borradores sin desmontar al alternar menú/revalidar; temas y avatar conservados; ninguna nueva petición por abrir/cerrar el menú. En escritorio desde1280px la navegación permanece visible. Se usan los colores y escala Tailwind ya presentes; sin dependencias ni estilos globales nuevos.

Edge aislado con API real, no Chrome conectado: a320/390/1440/1920 y ambos temas, sin desborde de página, enlaces y apertura/cierre mediante teclado. Cabecera móvil medida395→85px, escritorio77→77px. Es reducción de desplazamiento visual, no mejora acreditada de latencia. En4175 se repitió únicamente una muestra final390/1440 en ambos temas. Navegación e historial esperan contenido útil, no solo cambio de URL; Atrás/Adelante no reabre el menú. Borrador cliente de Categorías conservado ante revalidación de sesión y cierre sin guardar. No equivale a un nuevo guardado remoto de ese borrador.

Revisión de código independiente encontró y permitió corregir dos detalles: Escape desde el propio botón Menú y pérdida del origen del foco al ocultar un control durante cambio de breakpoint. Ahora el ancestro común respeta el Escape ya consumido por el submenú; se conserva el último control del menú únicamente como respaldo cuando el navegador devuelve el foco a body, sin desplazar otro campo activo. Revisión final sin hallazgos pendientes. Calibración independiente en worktree temporal detectó un encabezado deliberadamente invisible; solo valida esa clase de desviación de código, no sustituye render/contraste. Copia de calibración retirada.

Tres nuevas regresiones JSDOM en tests/frontend/portal-menu-movil.test.ts: Escape/borrador, precedencia del submenú/permisos visibles y cambio de ruta/historial. Aprobadas3/3. Suite dirigida existente portal-compartido/gamas-formularios/gamas-pagina-errores18/18; usa dobles expresamente y no prueba persistencia remota. Primera invocación de tsx sin tsconfig.app.json falló por JSX clásico; repetición con TSX_TSCONFIG_PATH=tsconfig.app.json aprobada, sin modificar código para adaptar el arnés. Lint dirigido y tipos aprobados. pnpm build final en el proyecto habitual aprobado,156versiones/integridades conservadas y paquete release/plesk auditado. El intento previo desde worktree con node_modules enlazado fue rechazado por la protección de pnpm; no se borró ni reinstaló node_modules. No compatibilidad Plesk acreditada.

Incorporación precedida por aviso de pausa y consulta de control con cero transacciones runtime activas; sin reiniciar backend/frontend ni cerrar sesiones ajenas. Evidencia privada ignorada en backup/fase85/v04-v05-20261109 (antes/aislado/habitual, capturas y arneses). Los POST de lectura de avatares se distinguen de escrituras comerciales; no se modifica ni se sube ningún avatar. Para revisión: /portal en teléfono → Menú → cada contexto, Escape dos niveles, tema, Mi perfil; escritorio conserva accesos. E8.5 abierto y V04 pendiente de aprobación manual.

## Revisión esencial y corrección editorial de Poleas/Piñones (09/11/2026; antecedente)

### Decisión y alcance

El propietario confirma la calidad visual de las sustituciones de imágenes recientes. Esta confirmación no equivale a aprobación de todos los recorridos de E8.5 ni de especificaciones técnicas. Indica no continuar la revisión de procedencias/permisos en esta tarea: se conservan fuentes y trazabilidad, sin declarar acreditadas licencias no verificadas. Los pendientes visuales/licencias de las entradas de imágenes anteriores quedan como antecedentes de su fecha, sujetos a esta decisión vigente.

Se corrigen únicamente las dos descripciones señaladas, sin sustituir imágenes ni modificar gamas, marcas, relaciones, nombres, estados u otros campos. No se añaden prestaciones, cotas, stock o equivalencias comerciales.

### Textos definitivos persistidos

**39 · MI-Lock, producto8 · Poleas**

> Las poleas MI-Lock transmiten movimiento mediante correas en V y se montan sobre el eje con su buje MI-Lock y los elementos de fijación correspondientes. La selección del conjunto debe ajustarse a la polea y al diámetro del eje, siguiendo las indicaciones de montaje del fabricante.

Sustituye la afirmación anterior de que el montaje elimina tornillos y ranuras. La documentación de [Finer · Mi-Lock/Biloc](https://www.finerpt.com/pulleys/mi-lockbilocpulleysbushes.aspx) y el conjunto de montaje de la fuente TransDrive ya registrada justifican describir polea/buje/fijación sin extrapolar garantías. Consulta09/11/2026; el nuevo intento web de TransDrive agotó espera, por lo que se reutilizó su HTML/imagen conservados, sin atribuir éxito a esa nueva solicitud.

**40 · Taladro cónico, producto9 · Piñones**

> Los piñones de taladro cónico son ruedas dentadas para transmisión por cadena. Su alojamiento central está preparado para un casquillo cónico compatible, que permite fijarlos al eje y facilita el montaje y desmontaje.

Corrige la confusión con engranajes cónicos entre ejes. [Borg · Sprockets](https://www.borgtrans.co.uk/products/sprockets.html), consultado09/11/2026, distingue piñones Taper Bore para casquillo de las variantes Pilot Bore y Double Simplex. No se infiere una referencia disponible a partir de la fotografía.

### Persistencia y auditoría reales

Guardado por PATCH de la API habitual, con sesión propia autorizada, lectura actual y comprobación de que la descripción anterior seguía siendo la observada antes de escribir. Relectura exacta posterior y comparación de todos los campos restantes, salvo actualizadoEn. Horas UTC de actualización:39a19:27:01.306Z y40a19:27:08.156Z del09/11/2026. Consulta de auditoría confirmó un evento Edición por categoría. Se mantiene CAS interno existente; la relectura cliente no elimina toda ventana anterior a la lectura del servidor.

Recibos anteriores/posteriores y evidencias privados ignorados en backup/fase85/revision-esencial-20261109. Recuperación: leer el estado actual, comprobar que aún corresponde a esta operación y restaurar exclusivamente la descripción anterior por API con auditoría; detenerse ante edición posterior. No restaurar snapshots, reemplazar imágenes ni borrar objetos.

### Revisión esencial acotada

| Recorrido | Comprobación real y resultado | Límite |
|---|---|---|
| Productos, Empresas y Registros CMS | API real: búsqueda combinada con estado/orden, total coherente, resultado vacío y ajuste de página fuera de rango; sin fallos en la muestra | Totales actuales16/4/6, inferiores a página100/100/25; segunda página no disponible, evidencia SQL aislada anterior conservada |
| Auditoría / permisos | Localizado evento anterior al primer cursor; consulta anónima de Productos rechazada401 | No sustituye revisión exhaustiva de todos los permisos |
| /products | Edge aislado con API real a320/390/1440: marca, orden, vista, URL, atrás/adelante, limpieza y ausencia de desborde horizontal | No Chrome conectado ni benchmark |
| /contact y /branches | Edge aislado con API real a320/390: enlace Sucursales hacia /branches y WhatsApp en flujo sin superposición | Muestra de recorridos, no todas las páginas |
| Crear Categoría | A390oscuro/1440claro: nombre obligatorio, Guardar deshabilitado sin requisitos, borrador preservado, Escape/cierre y reapertura sin datos/error heredados; cero HTTP de escritura | Validación cliente real, no prueba nueva de fallo SQL, persistencia ni recuperación409 |
| Descripciones39/40 | Editor administrativo muestra texto definitivo; tarjetas públicas de /products/poleas y /products/pinones muestran el mismo texto al expandir detalles y después de recargar | Comprobado en Edge aislado con API real; valoración editorial manual del propietario pendiente |

No se encontró otro defecto funcional bloqueante en esta muestra; no se cambia código para hacer pasar el arnés. Este inicialmente esperaba selectores/campos no presentes en Productos y buscaba un ID como texto: se ajustó a los controles y campos buscables reales, reutilizando los casos ya aprobados. Esos timeouts del arnés no acreditan un fallo de aplicación ni una demora del servidor.

Solo se cambiaron los dos textos autorizados y se cerraron las sesiones propias. Sin fixtures, correos, reinicios, configuración, permisos, esquemas ni limpieza. No se ejecutan build/suites al no cambiar código. Servicios habituales conservados. E8.5 sigue abierto para revisión manual general; no se declara resuelto el pico histórico de3min, rendimiento público global o compatibilidad Plesk. Se conserva preparación local de E9, sin ejecutarlo en hosting.

Comprobación final de disponibilidad: backend3003 y frontend4175 escuchando, health directo y por proxy HTTP200. Para revisión manual: abrir /products/poleas → MI-Lock y /products/pinones → Taladro cónico, expandir detalles y recargar; en /portal/catalogo/categorias buscar por nombre y abrir Editar para contrastar la descripción, sin necesidad de guardarla de nuevo. Evidencias privadas resultado-real.json y comprobaciones-dirigidas.json; no se versionan datos privados de las lecturas.

## C85-4 · Imágenes de Cilindros y Cangilones (09/11/2026; antecedente)

Consulta actual de BD confirmó ocho categorías activas con el provisional b82b33c6-eacf-4601-bed2-389e7b492dfa.png:48–50 de producto11Cilindros y51–55 de producto12Cangilones. Se revisaron nombres/descripciones y se sustituyó exclusivamente su imagen mediante API habitual; productos padres, contenido editorial, estados, gamas, marcas, relaciones y otros campos intactos.

| Categoría | Selección y correspondencia | Fuente contrastada | PNG preparado |
|---|---|---|---|
| 48 · Neumáticos | Cilindro neumático AirTAC con puertos y vástago visibles, ejemplo ilustrativo sin afirmar referencia disponible | [Snway · AirTAC SE](https://www.snway.cn/group/25302/), archivo d58606ce156066a74bb7cfd320e1221f.png de su CDN | 500×500, 60.645bytes |
| 49 · HTR (Tirantes) | Foto HTR de cilindro con tirantes externos, no render amarillo inicialmente considerado | [Hercules · HTR-4024](https://herculesus.com/product.php?pd=Y&pid=12281&productcode=HTR-4024), HTR-TIE-ROD-CYLINDERS-ALL-1-600X600.jpg | 600×600, 142.889bytes |
| 50 · HCW (Patentado) | Foto de la serie HCW con cuerpo soldado y horquillas, identificada por la fuente | [Hercules · HCW-3020](https://herculesus.com/product.php?pd=Y&pid=12427&productcode=HCW-3020), HCW-CLEVIS-WELDED-CYLINDERS-ALL-1-600X600.jpg | 600×600, 116.032bytes |
| 51 · HD Stax (Heavy Duty) | Cangilón HD-STAX con geometría y nombre de familia visibles | [Maxi-Lift · HD-Stax](https://maxilift.com/en/products/agricultural-buckets/hd-stax), products/hd-stax.png | 540×294, 82.630bytes |
| 52 · Nylon | Cangilón de la sección Nylon de la ficha, no material inferido por color | [Maxi-Lift · HD-Stax, materiales](https://maxilift.com/en/products/agricultural-buckets/hd-stax), image25(6).png | 180×98, 19.638bytes |
| 53 · Poliuretano | Cangilón de la sección Urethane, diferenciado del Nylon por su fuente | [Maxi-Lift · HD-Stax, materiales](https://maxilift.com/en/products/agricultural-buckets/hd-stax), image25(7).png | 180×98, 23.879bytes |
| 54 · Pernos | Conjunto de pernos de elevador con sus cabezas de fijación y embalaje, no tornillería genérica | [Maxi-Lift · Elevator Hardware](https://maxilift.com/en/en-us/belts-bolts/elevator-hardware), image48-1.png | 362×258, 94.682bytes |
| 55 · Grapas de Empalme Mecánico | Conjunto Maxi-Splice AB/CI para unión de banda, sin confundirlo con pernos de cangilón | [Maxi-Lift · Maxi-Splice](https://maxilift.com/belts-bolts/maxi-splice), maxi-splice-ab-ci-belt-splices.png | 329×188, 107.025bytes |

Búsqueda y páginas/HTML contrastados09/11/2026; imágenes originales de catálogos descargadas e inspeccionadas, ninguna generada por el agente. Se descartó la representación HTR de Eagle en favor de la foto de Hercules.52/53son fotos pequeñas del fabricante: no ampliadas artificialmente ni con IA; nitidez limitada por resolución original, pendiente de valoración visual. No se añaden por ello dimensiones, presión, certificaciones, disponibilidad por marca o afirmación de patente para50. Fotografías ilustrativas, no inventario propio. Permiso específico/licencia abierta de republicación comercial no acreditados: pendiente antes de producción conservado.

Normalización PNG segura sin deformar, ocho objetos nuevos, hash servido contrastado con normalización, relecturas previas/posteriores y comparación de demás campos. Se conserva CAS del servidor; no se promete eliminar la ventana anterior a su lectura. Sin SQL de escritura ni limpieza/borrados. Referencias antiguas/DTO/recibos/hashes/selección, originales, galeria-final.png y evidencia privados ignorados en backup/fase85/cilindros-cangilones-20261109. Revertir solo imagen por API si sigue siendo la aplicada y no hay edición posterior; no restaurar snapshots.

Edge aislado/API real, no Chrome conectado: ocho tarjetas públicas en /products/cilindros y /products/cangilones a1440/390, carga/encuadre/recarga; ocho detalles y Editar/previsualización administrativos, Cancelar sin guardar y relectura persistente. Solo sesión propia cerrada, sin fixtures/correos/reinicios/configuración ni código funcional; sin build/suites repetidas. Pendiente de aprobación visual del propietario, E8.5 abierto. Sin otros lotes, Plesk/producción/push/merge.


Consulta global de cierre:0categorías activas,0otras no eliminadas y0eliminadas conservan la referencia provisional indicada al corte de esta operación. Esto no acredita calidad, permisos de uso o ausencia de otras imágenes rotas del catálogo; aprobación visual pendiente.


## C85-4 · Imágenes de las categorías de Poleas y Piñones (09/11/2026)

Solicitud aplicada exclusivamente a las seis categorías activas de productos8Poleas y9Piñones, todas con provisionalb82b33c6-eacf-4601-bed2-389e7b492dfa.png al releer. Se investigaron tipos y fuentes antes de asignar; no se repiten ni alteran otras imágenes/datos.

| Categoría | Selección | Página de origen | PNG preparado |
|---|---|---|---|
| 37 · V de Taladro Cónico y Cilíndrico | Conjunto de poleas acanaladas en V y casquillos, ilustración de la familia de transmisión | [Challenge · Poleas](https://www.challengept.com/espanol/productos/poleas.php), foto Pulleys-Main-300x300.jpg del CDN oficial | 300×300, 62.278bytes |
| 38 · Sincrónicas | Poleas dentadas para correa síncrona, diferenciadas de piñones de cadena | [Challenge · Poleas](https://www.challengept.com/espanol/productos/poleas.php), foto Synchronous-Pulleys-300x300.jpg del CDN oficial | 300×300, 63.083bytes |
| 39 · MI-Lock | Conjunto Mi-Lock con sus elementos de montaje, imagen específica de catálogo; no genérica de bloqueo de eje | [TransDrive · Cast Iron Mi-Lock](https://transdrive.com.au/product-range/pulleys/v-pulleys/cast-iron-mi-lock/), Mi-Lock-web.png | 1290×1282, 1.205.585bytes |
| 40 · Taladro cónico | Piñón de cadena para casquillo cónico, no engranaje cónico | [Nitro · 60BTB20 Tapered Bush Sprocket](https://www.nitrochain.com/60btb20-tapered-bush-sprocket), taperbushsprocket.png | 1000×1000, 874.001bytes |
| 41 · Agujero Piloto | Piñón con pequeño orificio piloto y cubo visible | [RS PRO · Pilot Bore Sprocket](https://uk.rs-online.com/web/p/sprockets/0183451), F0183451-02.jpg del CDN RS | 1200×1007, 1.336.666bytes |
| 42 · Simples de Taladro Cónico para 2 Cadenas | Doble simplex con separación entre coronas y alojamiento cónico visibles, no piñón dúplex genérico | [Expert Distribution · Challenge para2cadenas](https://shop.expert-distribution.com/disque-pour-2-chaines-12b1-20-dents-tl2517-c2x38142422), Image-pignon-2chaines-big.jpg | 328×396, 203.999bytes |

Fuentes consultadas09/11/2026, páginas/HTML y archivos inspeccionados, no solo resultados del buscador. Investigación contrastó doble simplex y taladro cónico con catálogos de Challenge/Borg y ficha específica del distribuidor; se descartaron imágenes pequeñas/genéricas de Borg y Tsubaki y el placeholder de una ficha Nitro de doble simplex, que no mostraban adecuadamente el montaje de42. Simply Bearings respondió429 y RS al fetch local403: no se insistió ni eludieron controles; ficha RS legible en herramienta web y archivo público del CDN descargado. Algunos fetch web de TransDrive/Expert agotaron su espera, pero HTML local HTTPS y archivos fueron accesibles. No se infiere stock, referencias vendidas, medidas, número de dientes o marca distribuida a partir de estas imágenes ilustrativas. No generación IA;39es la composición de catálogo del fabricante, no una foto propia de inventario. Logos/marcas originales conservados. Permiso comercial particular/licencia abierta de las fuentes no acreditado: pendiente antes de producción conservado.

**Observaciones editoriales pendientes, sin modificar descripciones en esta tarea:**40habla de engranajes cónicos entre ejes, mientras nombre/contexto de Piñones y catálogo contrastado indican montaje de piñón de cadena con casquillo cónico. Se elige imagen acorde al nombre y familia, no esa descripción discordante.39dice eliminar tornillos, pero la referencia Mi-Lock incluye elementos roscados; no validar esa afirmación editorial por haber asignado la imagen. Mantener esas revisiones separadas de los datos técnicos y la selección visual.

Descarga/normalización sin ampliar/deformar, upload de seis objetos por API habitual, hash del archivo servido y persistencia verificados. Relecturas antes/después conservan campos actuales y CAS interno, sin afirmar eliminar la ventana anterior a la lectura del servidor. Sin SQL de escritura, cambio de asociaciones/marcas/gamas/permisos ni limpieza/borrados. Referencias anteriores/DTO/selección/recibos/hashes, originales, galería-final.png y evidencia privados ignorados en backup/fase85/poleas-pinones-20261109. Reversión: restaurar solo imagen por API si sigue siendo la aplicada por esta operación y no hay edición posterior; no restaurar snapshots.

Edge aislado/API real, no Chrome conectado: seis tarjetas públicas en /products/poleas y /products/pinones a1440/390, carga/encuadre y recarga; seis detalles y Editar/previsualización administrativos, Cancelar sin guardar y relectura persistente. Solo sesión propia cerrada, sin fixtures/correos/reinicios ni configuración. Sin código funcional: no build/suites repetidas. Pendiente de aprobación visual del propietario, E8.5 abierto. Sin otros lotes, Plesk/producción/push/merge.


## C85-4 · Agrícolas de Cardanes y categorías de Abrazaderas (09/11/2026)

Inventario actual confirmado por lectura de BD: producto13Cardanes con56Agrícolas, y producto15Abrazaderas con61Galvanizadas/62Inoxidables/63Tornillo/64Alambre; cinco activas con imagen provisionalb82b33c6-eacf-4601-bed2-389e7b492dfa.png. Revisados nombres, descripciones e imagen padre antes de elegir. Sustituida solo la referencia de imagen de esas cinco categorías, sin tocar contenido editorial, productos padres, marcas, gamas, estados o datos técnicos.

| Categoría | Selección y motivo | Procedencia | Tratamiento |
|---|---|---|---|
| 56 · Agrícolas | Cardán agrícola y componentes de transmisión: imagen que ya utiliza Cardanes, según autorización expresa | Imagen actual de producto13, objeto catalogo/productos/648e9377-a13e-4c52-a96d-c37db143fece.png | Reutilizada misma URL de Storage, sin duplicar ni borrar objeto compartido |
| 61 · Galvanizadas | Abrazadera de banda zincada para manguera, material respaldado por la ficha de origen | [Resortecnica · SAE1010 zincada](https://www.resortecnica.com.ar/abrazaderas-cierre-rapido.php), foto productos-abrazaderas-cierre.jpg | PNG480×288, 59.910bytes |
| 62 · Inoxidables | Abrazadera de banda reforzada y perno, ficha identifica construcción inoxidable304 | [Resortecnica · Inoxidable](https://www.resortecnica.com.ar/abrazaderas-presion.php), foto productos-abrazaderas-presi.jpg | PNG480×288, 62.131bytes |
| 63 · Tornillo | Tornillo y tuerca claramente visibles, sin recurrir a sargentos de carpintería | [Resortecnica · Tornillo y tuerca](https://www.resortecnica.com.ar/abrazaderas-inox.php), foto productos-abrazaderas-torni.jpg | PNG480×288, 63.529bytes |
| 64 · Alambre | Doble alambre y cierre roscado conforme a la descripción actual | [Resortecnica · Alambre galvanizado](https://www.resortecnica.com.ar/abrazaderas-alambre-galva.php), foto productos-abrazaderas-alamb.jpg | PNG480×288, 86.137bytes |

Búsqueda web de fotografías y contraste de páginas/HTML del fabricante el09/11/2026. Las categorías de material y mecanismo pueden solaparse: se escogen ejemplos ilustrativos distintos, no se inventa una clasificación excluyente ni se deducen medidas/materiales del color. Fotografías de catálogo descargadas, sin generación IA ni edición de la construcción; normalización segura sin ampliar/deformar. No se atribuyen al inventario ni se agregan especificaciones comerciales del fabricante al catálogo propio. Permiso particular o licencia abierta de republicación de las nuevas fotos no acreditado: pendiente previo a producción conservado; no declararlas libres por aparecer en buscadores.

Carga de cuatro imágenes nuevas mediante API habitual/Storage del ensayo y reutilización de una referencia existente; comprobado hash del archivo servido. Relectura de padre13 antes de reutilizar su imagen y DTO de cada categoría antes/después del guardado, sin sobreescribir un cambio detectado. El CAS existente se conserva, sin prometer eliminar la ventana previa a la lectura del servidor. Las demás categorías del corte y todos los campos excepto imagen/actualizadoEn intactos. Referencias anteriores, selección, recibos/hashes, originales, galería y evidencia privados ignorados en backup/fase85/cardanes-abrazaderas-20261109. No SQL de escritura, limpieza ni borrado de objetos. Reversión por API solo de imagen si sigue siendo la aplicada por esta operación; nunca borrar el objeto compartido de Cardanes ni restaurar snapshots.

Edge aislado con API real, no Chrome conectado: cinco tarjetas públicas en /products/cardanes y /products/abrazaderas a1440/390, carga/encuadre y recarga; cinco detalles administrativos y Editar/previsualización, Cancelar sin guardar y relectura persistente. Solo sesión propia cerrada; sin fixtures/correos/reinicios/configuración ni cambios funcionales. Sin build o suites repetidas al no cambiar código. Pendiente de revisión visual del propietario, E8.5 abierto; sin Plesk/producción/push/merge ni otros lotes.


## C85-4 · Ajuste de las tres imágenes de conexiones según referencias del propietario (09/11/2026)

Sustituye la selección visual anterior de37f1c47 únicamente para44Cobre/47Racores/45Rápidas del producto7. Se descargaron y utilizaron los tres archivos exactos proporcionados: las referencias de Racores/Rápidas ya muestran los tipos deseados, sin necesidad de buscar aproximaciones ni generar imágenes. Nombres, descripciones, datos técnicos, estados y demás campos conservados;43Hidráulicos/46Adaptadores intactas.

| Categoría | Fuente elegida | Representación | PNG preparado |
|---|---|---|---|
| 44 · Cobre | [Made-in-China](https://image.made-in-china.com/202f0j00MQTqWCKFSZod/BSPT-NPT-1-2-3-4-1-Inch-Water-Copper-Threaded-Pipe-Nipple-Brass-Fitting-Connector-Double-Male-NPT-Pipe-Nipple.webp) | Niples roscados de doble macho. El nombre del archivo menciona Brass: no se certifica cobre puro ni se altera el material editorial por esta imagen expresamente elegida. | 550×550, 237.116 bytes |
| 47 · Racores | [Referencia Janatics/IndiaMART](https://5.imimg.com/data5/FT/OY/MY-2044578/janatics-one-touch-fittings-250x250.jpg) | Conjunto de racores neumáticos de inserción, anillos azules; distingue este tipo del acople de manguito anterior. | 250×161, 67.511 bytes |
| 45 · Rápidas | [Velfair](https://www.velfair.com/ext/r/1200x1200-3776/enchufe-rapido-acero-hidraulico-cantabria.jpg) | Acople hidráulico macho y hembra separados, bloqueo por manguito. | 1200×1200, 396.865 bytes |

Inspección de originales, normalización sin ampliar/deformar, upload/API habitual, hash de Storage y persistencia verificados. Relectura previa/posterior preserva los datos actuales y el CAS existente; no se afirma eliminar la ventana previa a la lectura del servidor. Referencias anteriores/DTO/recibos/hashes, originales y galería privados ignorados en backup/fase85/conectores-ajuste-20261109. No se borró ningún objeto, sin SQL de escritura ni hotlinks. Reversión solo de imagen por API tras revisar cambios posteriores. La selección no acredita derechos de republicación comercial; pendiente previo a producción conservado. No se deducen medidas, presión, roscas o marca disponible a partir del aspecto.

Edge aislado/API real, no Chrome conectado: tres imágenes públicas1440/390 con recarga; detalle y Editar/previsualización administrativos, Cancelar y relectura persistente. Sin fixtures, correos, cambios funcionales ni reinicios; solo sesión propia cerrada. No build/suites repetidas al no cambiar código. Pendiente de revisión visual del propietario en /products/niples-conexiones-y-conectores; E8.5 abierto. Sin push/merge ni Plesk/producción.


## C85-4 · Cobre, Rápidas y Racores con imágenes diferenciadas (09/11/2026)

Consulta actual de nombre/descripción/uso y producto padre confirma las tres categorías activas restantes de 7 · Niples, Conexiones y Conectores: 44 · Cobre, 45 · Rápidas y 47 · Racores. Reemplazada solo su referencia provisional b82b33c6-eacf-4601-bed2-389e7b492dfa.png, sin modificar el contenido editorial. Se distinguen según sus descripciones: cobre para tubería y unión soldada, acoples desmontables para fluidos y conectores de aire comprimido. Son imágenes ilustrativas de familias, no acreditan inventario, marca distribuida, medidas, presión ni compatibilidad concreta.

| Categoría | Imagen y criterio | Página de procedencia contrastada | Preparado |
|---|---|---|---|
| 44 · Cobre | Unión recta de cobre sin tope, coherente con conexión/extensión de tubería; no accesorio de latón por su color | [CopperFit · Copper Pressure Fitting, página2](https://copperfit.com/product-category/cfi-products/copper-brass-fitting/copper-pressure-fitting/page/2/), foto [2015l](https://copperfit.com/wp-content/uploads/2018/01/2015l-280x280.jpg) | PNG 280×280, 52.836 bytes |
| 45 · Rápidas | Acople rápido hidráulico hembra, manguito y bloqueo visibles; no se afirma que la imagen contenga ambas mitades | [EH Hydraulic · ISO7241-A](https://www.ehhydraulics.com/products2149775/ISO-7241-A-Quick-Couplers.htm), foto [8337137](https://icdn.tradew.com/file/202503/1576441/jpg/8337137.jpg?x-oss-process=image/resize,m_pad,l_500/quality,Q_90) | PNG 500×500, 163.206 bytes |
| 47 · Racores | Acople neumático de aire comprimido, diferenciado visualmente del hidráulico | [EH Hydraulic · Pneumatic Quick Couplers](https://www.ehhydraulics.com/products2146182/Pneumatic-Quick-Couplers.htm), foto [8340989](https://icdn.tradew.com/file/202503/1576441/jpg/8340989.jpg?x-oss-process=image/resize,m_pad,l_500/quality,Q_90) | PNG 500×500, 74.254 bytes |

Fuentes consultadas el09/11/2026: página de categoría y HTML contrastados, no solo miniaturas del buscador. Foto de cobre conserva el identificador CFI visible, sin borrarlo ni ampliarla artificialmente. Sin generación de imágenes; archivos normalizados al PNG del flujo existente y alojados en Storage del ensayo, sin hotlink. No se acreditó licencia abierta o permiso particular de republicación comercial para estas fuentes: pendiente de derechos antes de producción conservado; no declararlas libres por aparecer en internet.

Carga y actualización reales por API habitual, con permisos/CSRF/auditoría, hash de Storage verificado y relecturas previa/posterior. Conservados todos los campos salvo imagen/actualizadoEn y el resto de categorías, incluidas43Hidráulicos/46Adaptadores recién actualizadas. Concurrencia: se compara el DTO antes del PATCH y se conserva CAS del servidor, sin afirmar que se elimina toda ventana anterior a su lectura. Referencias originales, recibos, hashes, selección y galería privados ignorados en backup/fase85/conectores-restantes-20261109. No SQL de escritura ni borrado de objetos. Revertir solo imagen por flujo habitual tras releer y descartar cambios posteriores; no restaurar snapshots.

Edge aislado y API real, no Chrome conectado: imágenes públicas de las tres categorías a1440/390 con carga, encuadre y recarga; detalles y Editar/previsualización administrativos, Cancelar sin guardar y relectura persistente. Sin fixtures ni correos, solo sesión propia cerrada. No cambios de código: sin build ni suites repetidas. Servicios habituales conservados. Las cinco categorías del producto7 ya tienen imágenes distintas del provisional; revisión visual del propietario pendiente, E8.5 abierto. Ruta /products/niples-conexiones-y-conectores; administración /portal/catalogo/categorias, IDs44/45/47. Sin otros lotes, Plesk, producción, push o merge.


## C85-4 · Imágenes de Adaptadores e Hidráulicos (09/11/2026)

Producto padre confirmado en BD: 7 · Niples, Conexiones y Conectores. Sustituida únicamente la referencia provisional b82b33c6-eacf-4601-bed2-389e7b492dfa.png en las categorías activas 46 · Adaptadores y 43 · Hidráulicos, por las imágenes exactas elegidas por el propietario:

| Categoría | Fuente | Archivo preparado |
|---|---|---|
| 46 · Adaptadores | [Sonda Hose img-25](https://www.sondahose.com/assets/images/img-25-696x522.jpeg) | PNG 696×522, 562.815 bytes |
| 43 · Hidráulicos | [Sonda Hose zsa-1](https://www.sondahose.com/assets/images/zsa-1-696x522.jpeg) | PNG 696×521, 653.917 bytes |

Descarga Node rechazó la cadena TLS incluso con almacén de sistema. curl.exe de Windows descargó ambos HTTPS con validación activa, sin -k ni desactivar TLS. Inspección de las dos imágenes, normalización segura sin ampliar/deformar, upload por API existente a Storage y SHA-256 contrastado con normalización esperada. Relectura inmediata antes del PATCH y después: otros campos conservados salvo actualizadoEn. Cobre44, Rápidas45 y Racores47 sin cambios; producto padre, gamas, asociaciones, permisos y datos técnicos intactos. No SQL de escritura, borrado de archivos ni limpieza global. Referencias antiguas/DTO/recibos/hashes/fuentes y galería privados en backup/fase85/conectores-imagenes-20261109; conservar para reversión por API únicamente si no hay edición posterior. Se conserva el control de versión interno, sin afirmar que la comprobación cliente elimina toda ventana concurrente.

Edge aislado con API real (no Chrome conectado): ambas imágenes en la página del producto a 1440 y 390 px, cargadas, encuadre y persistencia tras recargar; detalles administrativos y Editar/previsualización de ambas, Cancelar sin guardar y relectura final. Solo sesión propia cerrada, sin correos ni cambios de configuración/servicios. Derechos de republicación comercial no acreditados por disponer de URL o elegirla: pendiente previo a producción conservado. No código funcional modificado: sin build ni suites repetidas.

Pendiente de revisión visual del propietario; E8.5 sigue abierto. Revisar /products/niples-conexiones-y-conectores y /portal/catalogo/categorias (IDs43/46). Sin push/merge ni Plesk/producción.


## C85-4 · Imágenes elegidas para Cajas de Comandos (09/11/2026)

Por solicitud expresa se sustituyó exclusivamente la imagen de las cuatro categorías activas del producto 14, Cajas de Comandos, todas antes con b82b33c6-eacf-4601-bed2-389e7b492dfa.png. Se respetó el orden y los enlaces exactos del propietario:

| Categoría | Fuente elegida | Original → preparado | Resultado |
|---|---|---|---|
| 57 · 1 Palanca | [Miniatura facilitada](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGvtAsG8uchtUIVuy38l059UUHKGSUJF2AxQG2F5bVaD-JVUfiUB9r0vpL&s=10) | 554×554 → PNG, 70.735 bytes | Asignada |
| 58 · 2 Palancas | [RepserChile](https://cdnx.jumpseller.com/repserchile/image/38406880/Caja_Comando_2_Palancas_-_45_lt.min_Centro_Cerrado_1.jpg?1691700570) | 2451×2604 → 1506×1600 PNG, 811.229 bytes | Asignada |
| 59 · 3 Palancas | [Comercial Maqcenter](https://cdnx.jumpseller.com/comercial-maqcenter-spa/image/75581944/resize/540/600?1775594354) | 540×600 → PNG, 96.065 bytes | Asignada |
| 60 · 4 Palancas | [RepserChile](https://cdnx.jumpseller.com/repserchile/image/38408534/resize/250/250?1691703830) | 250×250 → PNG, 37.476 bytes | Asignada |

Imágenes inspeccionadas antes de escribir: una, dos, tres y cuatro palancas respectivamente; no se derivan caudales, presión ni especificaciones del aspecto. Rotación/normalización segura, proporción conservada y sin ampliación ni generación. Las marcas de agua visibles de RepserChile se conservan, no se retocan. La elección expresa no acredita una licencia de republicación comercial: pendiente de derechos antes de producción conservado; Google no identifica por sí solo al autor original.

Altas de archivos y cambios de referencia mediante las API existentes de imágenes/categorías, con sesión propia y permisos/CSRF/auditoría habituales. SHA-256 del objeto descargado del Storage coincide con la normalización esperada; relectura inmediatamente previa impide continuar si el DTO cambió respecto al corte (conserva el CAS interno existente; no se afirma eliminar la ventana anterior a la lectura del servidor). Relectura posterior confirma persistencia y todos los demás campos iguales salvo actualizadoEn. Sin cambios al producto padre, gamas, marcas, nombres, descripciones, estados, esquemas o configuración. No SQL de escritura, objetos borrados ni limpieza global.

Edge aislado con API real, no Chrome conectado: cuatro tarjetas públicas de /products/cajas-de-comandos a 1440 y 390 px, imágenes cargadas y encuadre comprobados, recarga en ambos tamaños; cuatro detalles administrativos y cuatro formularios Editar con imagen/previsualización, Cancelar y nueva lectura persistente. Sin guardados UI adicionales ni correos. Referencias anteriores, recibos, hashes, originales, galería y evidencia privadas ignoradas en backup/fase85/cajas-imagenes-20261109. Reversión: releer cada categoría y usar el flujo de edición para restaurar únicamente su imagen anterior si sigue siendo la asignada por esta operación, sin sobrescribir cambios posteriores ni borrar archivos. Solo registros/imágenes/documentación: no se repite build ni suites de código.

Pendiente de revisión visual del propietario. Revisar /products/cajas-de-comandos y /portal/catalogo/categorias (57–60). Servicios habituales conservados, E8.5 abierto, sin Plesk/producción/push/merge ni avance de otros lotes.


## C85-4 · Imágenes de productos asociados en industrias (09/11/2026)

Implementada la presentación de imágenes en las tarjetas «Productos recomendados» de /applications/:slug. La relación existente apunta a categorías: se utiliza su imagen y, cuando no hay referencia asignada, la del producto padre. Reutiliza ImagenCatalogo, con proporción conservada (object-fit: contain), carga diferida, texto alternativo y símbolo neutral ante error. La clave por referencia reinicia el estado de fallo si cambia la URL. No se modifican asociaciones, datos, imágenes almacenadas, enlaces, contratos ni consultas; ninguna petición adicional de datos por tarjeta. Las referencias a imágenes provisionales del catálogo se conservan como tales, sin inventar fotografías nuevas. Los servicios y demás consumidores del componente no se modifican.

Verificación con API real y Edge aislado, no Chrome conectado: nueve industrias a 1440 y 390 px, 175 tarjetas de categorías por ancho; referencia/nombre, carga real de todas las imágenes asignadas, object-fit y ausencia de desborde de página comprobados. Recarga final comprobada. Inspección de capturas Alimenticia en ambos tamaños después de recorrer las imágenes de carga diferida. Evidencia privada ignorada en backup/fase85/industrias-imagenes-20261109. Solo lecturas públicas: sin fixtures, escrituras, sesiones administrativas ni correos. Revisión independiente de código sin defectos bloqueantes; fallback padre solo para referencia ausente, no para una URL rota (en ese caso permanece el símbolo neutral existente).

pnpm build aprobado: tipos frontend/backend, compilación y auditoría de release/plesk; 156 versiones/integridades coherentes, sin conexión de build a BD. Lint dirigido mantiene exactamente los dos errores de HEAD (react-hooks/set-state-in-effect y no-useless-escape en líneas no modificadas); sin errores nuevos, no se declara lint totalmente limpio. Servicios habituales iniciados: frontend inicialmente rechazó el arranque por no responder aún el backend dentro de 45 s; se inició de nuevo únicamente tras confirmar escucha del backend, sin aumentar tiempos de espera ni duplicar instancias. Ambos quedan disponibles para revisión; no se atribuye a este arranque la causa del pico histórico.

Revisión del propietario pendiente: /applications → seleccionar industria, por ejemplo /applications/industria-alimenticia. Comprobar imagen sobre el nombre de la categoría, encuadre y enlace conservado. E8.5 sigue abierto; pendientes generales y límites de hosting/rendimiento intactos. Archivos funcionales: únicamente src/frontend/features/publico/presentation/soluciones-publicas.tsx; sin cambios compartidos de CSS, permisos o administración.


## C85-4 · Productos y servicios por industria (08/11/2026)

Solicitud expresa del propietario: asignar los productos y servicios pertinentes a cada industria del ensayo. **Aplicado y comprobado técnicamente; pendiente de su revisión editorial/visual.** Inventario actual, no histórico: 9 industrias activas, 15 productos activos, 64 categorías activas y 6 servicios; empresa 1. El modelo existente vincula industria con **categoría de producto o servicio**, no con todo un producto de forma implícita. Se reutilizó industria_asignacion y los casos de uso/API existentes; sin cambios de esquema, permisos, código, interfaces o reglas de negocio.

**Resultado:**224 relaciones nuevas y 3 anteriores conservadas =227 asignaciones activas (175 vínculos a categorías y 52 a servicios). Son58 categorías distintas de 15 familias, distribuidas según aplicación; no 175 categorías distintas ni herencia automática del catálogo entero. Las3 relaciones originales de Alimenticia con servicios 1/2/4 conservaron ID, estado, orden y fechas. Las relaciones inactivas/eliminadas no se reactivan automáticamente; en el corte previo solo existían esas3 activas.

### Selección aplicada

|Industria|Familias de producto representadas|Categorías (ID)|Servicios (ID)|Vínculos categoría+servicio|
|---|---|---|---|---|
|1 · Industria Alimenticia|Bandas Transportadoras Livianas; Cadenas; Rodamientos; Correas; Poleas; Retenes, Sellos y O-rings; Mangueras; Niples, Conexiones y Conectores; Cilindros; Abrazaderas|27, 28, 30, 29, 33, 35, 9, 17, 1, 3, 37, 38, 18, 19, 21, 7, 47, 48, 62|1, 2, 4, 3, 5, 6|19+6|
|2 · Agroindustrial|Cardanes; Cadenas; Correas; Poleas; Rodamientos; Retenes, Sellos y O-rings; Mangueras; Cilindros; Cajas de Comandos; Bandas Transportadoras Pesadas; Cangilones|56, 36, 1, 37, 9, 17, 18, 20, 5, 2, 50, 57, 58, 22, 23, 24, 51, 52, 54, 55|5, 6, 2, 3, 1, 4|20+6|
|3 · Industria Minera|Bandas Transportadoras Pesadas; Rodamientos; Cadenas; Piñones; Correas; Poleas; Retenes, Sellos y O-rings; Mangueras; Niples, Conexiones y Conectores; Cilindros; Cajas de Comandos; Cangilones|22, 23, 24, 25, 10, 13, 17, 34, 35, 40, 1, 37, 18, 20, 5, 2, 43, 50, 59, 51, 53|6, 2, 3, 1, 4, 5|21+6|
|4 · Industria Metalúrgica|Rodamientos; Correas; Poleas; Cadenas; Piñones; Bandas Transportadoras Pesadas; Retenes, Sellos y O-rings; Mangueras; Niples, Conexiones y Conectores; Cilindros|10, 13, 15, 16, 14, 1, 3, 37, 38, 34, 41, 22, 25, 18, 20, 5, 43, 49, 7, 48|3, 1, 2, 4, 6, 5|20+6|
|5 · Petróleo y Gas|Mangueras; Niples, Conexiones y Conectores; Retenes, Sellos y O-rings; Rodamientos; Correas; Poleas; Cilindros; Abrazaderas|8, 2, 5, 43, 46, 18, 19, 20, 9, 10, 14, 1, 37, 49, 50, 61|2, 1, 4, 3, 5|16+5|
|6 · Manufactura|Correas; Poleas; Rodamientos; Cadenas; Piñones; Bandas Transportadoras Livianas; Retenes, Sellos y O-rings; Mangueras; Niples, Conexiones y Conectores; Cilindros; Abrazaderas|1, 3, 37, 38, 9, 12, 16, 17, 32, 35, 41, 27, 28, 31, 18, 20, 21, 5, 7, 47, 48, 49, 63|5, 1, 2, 3, 4, 6|23+6|
|7 · Construcción|Mangueras; Niples, Conexiones y Conectores; Retenes, Sellos y O-rings; Cilindros; Cajas de Comandos; Rodamientos; Correas; Poleas; Bandas Transportadoras Pesadas; Cadenas; Abrazaderas|5, 2, 8, 43, 18, 20, 50, 57, 58, 60, 9, 10, 17, 1, 37, 22, 23, 35, 61, 63|2, 3, 1, 4, 6, 5|20+6|
|8 · Transporte|Correas; Rodamientos; Retenes, Sellos y O-rings; Mangueras; Niples, Conexiones y Conectores; Cilindros; Cajas de Comandos; Abrazaderas|4, 1, 9, 11, 18, 19, 5, 8, 2, 43, 45, 46, 50, 57, 63|2, 3, 1, 4, 5|15+5|
|9 · Logística|Bandas Transportadoras Livianas; Cadenas; Rodamientos; Correas; Poleas; Piñones; Mangueras; Retenes, Sellos y O-rings; Niples, Conexiones y Conectores; Cilindros; Cajas de Comandos|27, 28, 31, 35, 32, 9, 17, 1, 3, 37, 38, 41, 7, 21, 47, 48, 18, 5, 20, 50, 60|6, 5, 1, 2, 3, 4|21+6|

Servicios: 1 = Fabricacion de Sellos SKF; 2 = Prensado de Mangueras; 3 = Reparacion de Cilindros; 4 = Fabricacion de O-rings; 5 = Asesoria Tecnica Industrial; 6 = Empalmes y Montaje de Bandas.


El orden de IDs de cada selección recoge la prioridad editorial; los nuevos vínculos se añadieron tras el orden vigente sin reordenar los anteriores. Todas las relaciones usan destinos activos y de la misma empresa. Se mantuvieron nombres y textos existentes, incluidas sus grafías.

- **Industria Alimenticia:** Procesado/envasado, transmisión y transporte interno, cadena INOX y automatización neumática; no implica certificación de contacto alimentario.
- **Agroindustrial:** Maquinaria agrícola, accionamiento de aperos, elevación de granos y graneles, hidráulica y mantenimiento.
- **Industria Minera:** Transporte de graneles, cargas elevadas y accionamientos/hidráulica de equipos; sin prometer resistencia térmica o certificaciones concretas.
- **Industria Metalúrgica:** Máquinas herramienta, prensas, accionamientos y transporte de materiales; grados térmicos y aplicaciones concretas se seleccionan aparte.
- **Petróleo y Gas:** Transferencia de fluidos/combustible, bombas, sellado y equipos hidráulicos auxiliares. No equivale a ATEX, compatibilidad química o presión certificada.
- **Manufactura:** Automatización, máquinas herramienta, transporte interno y transmisión de potencia; se seleccionan categorías, no todo el catálogo.
- **Construcción:** Equipos hidráulicos, maquinaria de obra y transporte de agregados, con suministro y mantenimiento.
- **Transporte:** Accionamiento y mantenimiento de vehículos/equipos de carga, fluidos y sistemas hidráulicos. No se asigna empalme de bandas transportadoras solo por usar correas.
- **Logística:** Movimiento y clasificación de paquetes, transportadores, automatización neumática y equipos hidráulicos de manipulación.

Son asociaciones generales para orientar la consulta comercial, basadas en las descripciones/usos actuales de las categorías y los servicios; no una garantía de compatibilidad de cada referencia ni una certificación de aptitud alimentaria, presión, temperatura, ATEX u otra condición. No se añadieron esas afirmaciones al sitio. Empalmes/Montaje de Bandas no se asignó a Transporte ni Petróleo y Gas: no se dedujo una aplicación de transporte de materiales solo por existir correas o equipos auxiliares. No se crearon productos, categorías o servicios para completar selecciones.

### Aplicación y conservación

- POST real por /api/portal/catalogo/asignaciones-industria con sesión propia autorizada, origen/CSRF, gestión de Catálogo y controles del servidor. Referencias activas, empresa, duplicados, transacción Serializable y auditoría existentes. Atomicidad por asociación; no se presenta el conjunto editorial de 9 industrias como una única transacción global ni se cambió el comportamiento de guardados de gamas.
- Antes de cada alta se releyeron los vínculos; los existentes se conservaron. Cada 201 se guardó en recibo privado y se confirmó por GET. No se escribieron industria, producto, categoría, servicio, imagen, marca, gama, permisos ni configuración. Comparación antes/después: esos cuatro recursos completos y las relaciones anteriores permanecieron iguales en el corte. No se restauraron snapshots ni se ejecutó SQL de escritura.
- La primera sesión privada de la utilidad llegó al límite vigente de 15 minutos. Una alta 201 quedó pendiente de relectura: con nueva sesión propia se confirmó el mismo registro y se omitieron los 7 sectores completos. No se repitieron sus POST ni se ampliaron expiración/permisos o cerraron sesiones ajenas. No se afirma revocación remota de la sesión vencida. Los cierres de las sesiones de comprobación devolvieron 204.
- Recibos privados ignorados en backup/fase85/industrias-soluciones-20261107/: plan, antes.json, cortes antes-aplicar, despues.json, recibos.json, auditoria-resumen.json, verificacion.json y capturas. Sin contraseñas, tokens o cookies en estos recibos; no se versionan datos ni utilidades privadas.
- Reversión futura: identificar únicamente los nuevos IDs del recibo, comprobar que referencia/estado/versión siguen correspondiendo a esta intervención y **inactivar** esas asociaciones por la API habitual, conservando auditoría. No tocar las 3 previas, no eliminar productos/servicios y detenerse ante una edición posterior del propietario. No restaurar BD ni borrar historial. Son datos permanentes autorizados, no fixtures que deban limpiarse al terminar.

### Evidencia real y límites

- 224 altas presentes y 224 eventos de Creación correspondientes, 224 IDs distintos auditados; 0 pares duplicados y 0 referencias inválidas/inactivas/de otra empresa, mediante consulta SQL **solo lectura** del ensayo. Se conserva el formato existente de auditoría; no se inventa una captura adicional de IP, user-agent o detalles que el evento no registra.
- API real: 9 detalles públicos con categorías, servicios y orden coincidentes con sus asociaciones, sin duplicados; 6 detalles de servicios con relación inversa correcta (servicios 1–5: 9 industrias cada uno; servicio 6: 7). Consulta/alta administrativa sin sesión: 401. No se ejecutó una matriz completa de otros roles ni se cambiaron permisos para esta tarea.
- Edge aislado con API real, sin mocks ni Chrome conectado: 9 vistas públicas de industria a 1440 px y 3 muestras compartidas a 390 px (Alimenticia, Minera, Transporte); cantidades, textos, href internos y ausencia de desborde horizontal. Modales Asignar de Alimenticia/Minera/Transporte: 25/27/20 filas persistidas, apertura/lectura y Cerrar sin guardar. Capturas inspeccionadas, sin contactos/correos ni acciones comerciales. El resto móvil comparte componente pero no se registra como inspeccionado individualmente.
- El primer arnés buscó el encabezado exacto sin su contador y agotó 60 s aunque la API ya había pasado; se corrigió solo el selector del arnés. Se reutilizaron las 9 lecturas públicas, 6 recíprocas y 401 válidas; no se interpreta esa espera de selector como tiempo del servidor ni se repitieron escrituras. No son benchmarks ni prueba de que desaparecieron las demoras públicas o el pico histórico de 3 minutos.

### Revisión del propietario

Público: /applications → elegir industria; aparecen Productos recomendados y Servicios disponibles. Ejemplos: /applications/industria-alimenticia, /applications/agroindustrial, /applications/industria-minera, /applications/petroleo-y-gas, /applications/transporte y /applications/logistica. Administración: /portal/catalogo/industrias → Actualizar → **Asignar** en cada industria; se pueden revisar/gestionar sus categorías y servicios mediante los controles existentes. Una vista que ya estaba abierta puede necesitar actualizar su consulta o recargar la página pública; no se provocó HMR sobre borradores.

Solo asociaciones y documentación: no build/suites de código repetidos, dependencias, migraciones, reinicios ni cambios de configuración. Servicios habituales 3003/4175 conservados, correo en prueba/despacho apagado. No Plesk, producción, H1/Node→RPC/H2–H4/I2 ni nuevos bloques. E8.5 continúa abierto; no se atribuye aprobación manual de estas asignaciones al propietario.


## C85-4 · Imágenes exactas aportadas por el propietario (07/11/2026)

Instrucción posterior sustituye las selecciones anteriores únicamente de24Verticales,29Politetrafluoroetileno y30Homogeneas. Se descargaron **los tres archivos de las URLs expresamente indicadas**, inspeccionaron y subieron por la API habitual a Storage del ensayo. No se buscaron sustitutos, generaron imágenes, cambiaron fondos ni ampliaron los originales. Se conserva25Bordes, cuya aprobación visual ya consta; esta instrucción de asignación no se registra como aprobación visual del resultado final de las tres sustituciones.

| Categoría | URL exacta indicada | Original / resultado normalizado |
|---|---|---|
|24 Verticales (producto5)|[Imagen facilitada, caché de Google](https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTmek9IGw6JmzDZGcFPtR7iyZelGtrlTE2al-ZJ9DXCOQ&s=10)|JPEG479×640; PNG331621bytes en Storage.|
|29 Politetrafluoroetileno (PTFE), producto6|[High-Strength PTFE Open Mesh Conveyor Belt](https://image.made-in-china.com/202f0j00EbTgfikWIpry/High-Strength-PTFE-Open-Mesh-Conveyor-Belt.webp)|WebP550×550; PNG348679bytes en Storage.|
|30 Homogeneas (producto6)|[Molinaro · P-2.2-min.jpeg](https://molinaro.com.ec/wp-content/uploads/2019/05/P-2.2-min.jpeg)|JPEG720×960; PNG1323888bytes en Storage.|

Las dimensiones originales se conservaron, con normalización PNG existente, sin interpolación para inventar resolución. En particular24 es una miniatura479×640 aportada por el propietario: no se afirma disponer de su fotografía original de mayor resolución, autoría u origen verificados; el buscador no acredita derechos ni origen fotográfico. Se mantiene pendiente el permiso de republicación comercial previo a producción de estas imágenes de terceros. No se utilizaron estas referencias visuales para inferir ni modificar medidas, materiales, gamas, disponibilidad, marcas o descripciones.

**Escrituras reales y conservación:** antes de subir/asociar se leyó cada categoría activa y se exigió que aún tuviera la referencia de la intervención anterior; tras la carga, nueva relectura íntegra antes del PATCH. Se actualizaron solo imagen y fecha correspondiente por el flujo existente, preservando los demás campos, permisos, validaciones y auditoría. Descarga200 y SHA256 idéntico a la salida del normalizador comprobados antes de asociar. GET posterior confirma persistencia. Las otras siete categorías de productos5/6 permanecieron idénticas en el corte;25Bordes no se modificó. UUID nuevos, sin sobrescribir o eliminar ningún objeto anterior. Se conserva la limitación del CAS interno/versionado de cliente documentada previamente, sin afirmar una garantía adicional.

Recibos y referencias anteriores privados ignorados en `backup/fase85/bandas-seleccion-propietario-20261107/`: originales, `seleccion.json`, antes/después, `recibos.json`, hashes y capturas. Reversión: comprobar la referencia vigente y restaurar únicamente la imagen anterior de cada categoría por edición autorizada, conservando demás valores actuales y deteniéndose ante cambios concurrentes; no restaurar snapshots ni limpiar Storage. `galeria.png` permite revisar las tres selecciones juntas.

**Verificación real:** Edge aislado/API real, no Chrome conectado ni mocks; páginas de productos5/6 a1440/390px, carga diferida hasta cada imagen visible, recarga y nueva comprobación de las tres. Detalle/Editar de24/29/30 con imagen/preview cargada, Cancelar sin guardar y relectura persistente de sus URLs. No se crearon fixtures ni se enviaron correos. Rutas: `/products/bandas-transportadoras-pesadas`, `/products/bandas-transportadoras-livianas`, `/portal/catalogo/categorias` → buscar cada nombre. No se alteraron submenús ni rutas de detalle.

Solo imágenes/registros/documentación: sin código, build/suites repetidas, HMR o reinicios. Servicios habituales3003/4175 conservados, correo en prueba/despacho apagado. E8.5 continúa abierto y estas tres sustituciones quedan pendientes de revisión visual del propietario.


## C85-4 · Verticales: transportador ensamblado; Bordes aprobada (07/11/2026)

**Confirmación del propietario:** aprobada visualmente la fotografía de Bordes (categoría25) incorporada en1ef3f71. Esta aprobación se refiere a esa imagen, no a pruebas automatizadas de Chrome ni al cierre general de C85-4/E8.5. Se conserva íntegra su referencia y registro.

**Verticales24:** el propietario pidió mostrar el transportador montado, en vez de bandas sueltas. Se sustituyó únicamente su imagen por una fotografía de PK Machinery / Henan Pingyuan: equipo completo ensamblado en bastidor azul, banda negra de caucho con bordes/travesaños, tramo vertical y retorno inferior visibles, en contexto de taller. Es una referencia de equipo ensamblado; no se afirma que esté funcionando ni que sea una instalación o inventario de Correas Center.

[Fuente del fabricante en Made-in-China](https://pt.made-in-china.com/co_pkmachinery/product_Factory-Mining-Transport-New-Rubber-System-Belting-Price-Sidewall-Flexowell-Belt-Conveyor_uohgurrrug.html), consultada07/11/2026. Se contrastó la clasificación con [PK Machinery · Sidewall Belt Conveyor](https://www.pkmachinery.com/belt-conveyor/sidewall-belt-conveyor.html). Descartadas fotografías de MDE donde la estructura oscurece/oculta el recorrido y una banda modular ligera que no representa bien este producto pesado. Inspeccionados original y páginas de procedencia. Imagen550×550, PNG601010bytes normalizado; sin generar, reconstruir fondo, deformar o recortar el equipo. Permiso particular de republicación comercial continúa pendiente antes de producción; no se declara licencia abierta por estar publicada en web.

Carga/edición por API habitual del ensayo, validaciones/permisos/CSRF/auditoría conservados. Se exigió la referencia anterior de24, relectura completa antes de escribir y comprobación posterior; no se sobrescribió una sustitución concurrente detectada. Otros campos y las nueve categorías restantes idénticos en el corte, incluida25Bordes. UUID nuevo, descarga200 y SHA256 verificado antes de asociar; referencias anteriores/recibos privados ignorados en `backup/fase85/vertical-montada-20261107/`. No se borraron objetos. Misma limitación CAS/versión de cliente documentada anteriormente; reversión mediante edición puntual de la imagen con relectura vigente, sin restaurar BD.

**Verificación real:** Edge aislado/API real, no Chrome conectado: tarjeta de24 a1440/390px, imagen cargada completa y persistente tras recargar; Detalle/Editar con preview, Cancelar sin guardar y GET persistente. Capturas inspeccionadas. Comprobación adicional de carga diferida de las tarjetas para confirmar que25Bordes mantiene la foto aprobada; no interpretar cuadros pendientes de animación/carga durante una captura como sustituciones o errores de datos. Sin fixtures, correos ni modificaciones funcionales. No build/suites repetidos para este cambio editorial.

Revisar `/products/bandas-transportadoras-pesadas` y `/portal/catalogo/categorias` → Verticales. Archivo de vista previa: `backup/fase85/vertical-montada-20261107/categoria-24.png`. Servicios habituales conservados, sin HMR/reinicios ni cierre de sesiones ajenas; correo en prueba/despacho apagado. La nueva imagen de Verticales queda pendiente de revisión del propietario. E8.5 continúa abierto.


## C85-4 · Sustitución visual de Verticales y Bordes (07/11/2026)

Corrección solicitada por el propietario: la presentación anterior de24Verticales y25Bordes parecía artificial. Las imágenes de f108a24 provenían de URLs de catálogo; no se generaron con IA en aquella tarea. Se sustituyeron por **fotografías publicadas con contexto de taller e instalación**, con inspección del original y la página de procedencia; no se emplearon generación, relleno, reconstrucción ni eliminación del fondo.

| Categoría | Fotografía de sustitución | Fuente y tratamiento |
|---|---|---|
|24 Verticales, producto5|Bandas con cangilones blancos montados, tornillería y entorno de taller visibles.|[ZERTEH · Banda con cangilones](https://zerteh.ru/Lenta_norii_s_kovshami). Recorte de márgenes laterales del archivo y reducción proporcional a668×560; PNG903644bytes normalizado en Storage.|
|25 Bordes, producto5|Banda con bordes corrugados y travesaños instalada en una planta, con estructura, escaleras y maquinaria visibles.|[Bi-State Rubber · SIDEWALL NA Belt Installation](https://bistaterubber.com/sidewallna-belt-installation/), imagen1628029156100 publicada bajo2021/08. Encuadre de la banda sin deformar a662×560; PNG895432bytes en Storage.|

Las fuentes presentan estas tomas como fotografías de sus productos/instalación; no se afirma verificación forense del origen de archivos de terceros ni fotografía de inventario propio. Sigue pendiente el permiso de republicación comercial antes de producción, como en el estado anterior; no se presume una licencia abierta. La selección anterior queda reemplazada, no aprobada por el propietario.

Aplicación real por API habitual y Storage del ensayo, guardando referencia anterior antes de cada escritura. Se exigió que cada categoría todavía tuviese la imagen de f108a24 para evitar sobrescribir una sustitución posterior del propietario; relectura íntegra inmediatamente antes del PATCH y demás campos conservados. Comprobados hash de salida/descarga200 y persistencia por GET. Ocho categorías restantes idénticas en el corte; sin cambios en nombres, descripciones, gamas, marcas, productos padres ni permisos. No se borraron objetos. La limitación de versión del cliente/CAS interno documentada previamente permanece.

**Pruebas reales:** Edge aislado con API operativa, tarjetas públicas1440/390px, carga completa de ambas imágenes y recarga; Detalle y Editar de ambos registros con previsualización, Cancelar sin guardar y relectura persistente. Capturas de escritorio/móvil inspeccionadas: encuadre reconocible, proporción conservada, sin imágenes rotas. No son pruebas en Chrome conectado ni aprobación manual. Sin fixtures ni envíos.

Evidencia y reversión privadas ignoradas: `backup/fase85/bandas-fotos-reales-20261107/` (`recibos.json`, antes/después, originales, hashes, capturas y `galeria.png`). Para revertir: comprobar la referencia vigente y restaurar solo la imagen anterior mediante el flujo autorizado, preservando los demás valores actuales; no restaurar BD ni limpiar archivos compartidos.

Revisión: `/products/bandas-transportadoras-pesadas`; administración `/portal/catalogo/categorias`, buscar Verticales/Bordes, Detalle/Editar. No se cambió código ni se repitieron build/suites; sin HMR o reinicios, servicios habituales conservados, correo en prueba/despacho apagado. E8.5 y la aprobación visual de estas sustituciones siguen pendientes.


## C85-4 · Cinco imágenes restantes asignadas (07/11/2026)

**Estado vigente:** completada la asignación solicitada en el ensayo, pendiente de revisión visual del propietario. Consulta de BD actual antes/después, sin inventarios históricos: productos5 Bandas Transportadoras Pesadas y6 Bandas Transportadoras Livianas, cinco categorías activas cada uno. Al inicio persistían cinco referencias al archivo `b82b33c6-eacf-4601-bed2-389e7b492dfa.png`; al terminar quedan **cero en ambos productos**. Esta continuación sustituye el estado parcial del commit332e691; no repite ni cambia las imágenes27/31 de ese commit y conserva22/23/26.

Se buscaron referencias específicas en web y se inspeccionaron las páginas de origen y las imágenes completas. Se descartó el corte esquemático de una banda reforzada para Verticales y se eligió una fotografía con cangilones. No se generaron imágenes ni se usaron miniaturas del buscador como archivo final. No hay enlaces externos de imagen en los registros: las cinco copias se subieron al Storage del ensayo por el flujo existente.

| Producto | Categoría | Nueva imagen y fuente de origen | Elección / resultado |
|---|---|---|---|
|5 Bandas Transportadoras Pesadas|24 Verticales|[Snake River Supply / Maxi-Lift](https://www.snakeriversupply.com/vendors/maxi-lift/)|Banda de caucho con cangilones montados, foto de producto;360583bytes en Storage. Asignada y verificada.|
|5 Bandas Transportadoras Pesadas|25 Bordes|[Continental Belting · Sidewall](https://continentalbelting.com/belts/sidewall-belting/)|Banda real con bordes laterales corrugados y travesaños, sin confundirlos con barandas de la máquina;563076bytes. Asignada y verificada.|
|6 Bandas Transportadoras Livianas|28 Modulares|[Chiorino · Plastic Modular Belts](https://www.chiorino.com/en/products/4/plastic-modular-belts)|Módulos plásticos articulados con encastres visibles;439424bytes. Asignada y verificada.|
|6 Bandas Transportadoras Livianas|29 Politetrafluoroetileno (PTFE)|[Polyfluor · Conveyor belts](https://www.polyfluor.nl/en/products/ptfe-glass-fibre-belts-tapes/conveyor-belts/)|Malla de fibra revestida de PTFE y unión/borde visibles, identificada por la fuente como banda PTFE;319855bytes. Asignada y verificada.|
|6 Bandas Transportadoras Livianas|30 Homogeneas|[Puteken · Homogeneous Belt](https://www.puteken.com/product/homogeneous-belt/)|Banda monolítica azul enrollada identificada por el fabricante, no una banda de módulos;164228bytes. Asignada y verificada.|

**Procedencia y condiciones:** fotografías/imágenes de producto publicadas en catálogos web de fabricantes/proveedores, incorporadas como referencias ilustrativas al ensayo por el pedido expreso de completarlas con imágenes de internet. No son fotografías propias ni prueba de inventario, fabricante disponible, materiales exactos o certificaciones del producto vendido. No se compraron licencias, no se usaron fotografías de bancos de pago ni se publicaron las candidatas CC BY/SA anteriores. **No se acreditó una licencia abierta o permiso particular de republicación comercial para estas cinco fuentes; no registrarlas como dominio público, libres de derechos o autorizadas por aparecer en Google. La autorización de republicación queda pendiente antes de su publicación comercial.** No se presume que los permisos de SKF/Schaeffler cubran estas empresas. La asignación técnica está terminada; este límite editorial no se convierte en una aprobación de derechos ni del propietario.

### Aplicación, conservación y evidencia real

- Sesión propia autorizada, POST de imágenes de categorías y PATCH de categoría por API habitual, con permisos/CSRF/normalización/auditoría existentes. Sin SQL de escritura, migraciones ni cambios de políticas. Cada imagen obtiene un UUID nuevo; descarga200 y SHA256 idéntico a la salida esperada del normalizador antes de asociarla. PNG ajustado con fondo blanco, proporción preservada y márgenes; dimensiones finales1000×580. No se borró el archivo provisional compartido ni ningún objeto anterior.
- Antes de cada PATCH se releyó el registro y se comparó íntegro con el corte anterior inmediato. Se conservaron nombre, descripción, descripción corta, uso y todos los demás campos salvo imagen/fecha de actualización. Cinco categorías ajenas a esta escritura comparadas e intactas en el corte; entre ellas27/31 y22/23/26. No se afirma una garantía de concurrencia del cliente que el contrato no ofrece: permanece la limitación CAS/relectura documentada en el antecedente.
- Recibos privados ignorados en `backup/fase85/bandas-imagenes-completar-20261107/`: `antes.json`, `despues.json`, `seleccion.json`, `recibos.json`, `verificacion.json`, originales y capturas. Relacionan origen, destino, hash, bytes y referencia anterior para reversión; no se versionan descargas, imágenes ni recibos. Para revertir, comprobar referencia/estado vigente y restaurar únicamente la imagen anterior mediante la edición autorizada, sin sustituir los otros campos ni una edición concurrente. No restaurar BD ni limpiar Storage.
- **Edge aislado/API real, no mocks ni Chrome conectado:** los cinco registros aparecen en las dos páginas públicas a1440/390px; desplazamiento hasta cada imagen para comprobar su carga diferida y carga completa con dimensiones naturales válidas. Recarga de ambos productos y nueva comprobación de las cinco imágenes. Capturas inspeccionadas de escritorio y móvil: proporción conservada, sin imágenes rotas ni desborde producido por los archivos.
- Administración: búsqueda por nombre, acceso a Detalle de cada ID, apertura de Editar y comprobación de la previsualización; Cancelar sin guardar. Relectura API de cada categoría confirma su imagen persistida. No se cambiaron marcas, gamas, datos técnicos, permisos, sesiones ajenas ni otros campos para probar.
- Galería identificada: `backup/fase85/bandas-imagenes-completar-20261107/galeria.png`. Rutas de revisión: `/products/bandas-transportadoras-pesadas`, `/products/bandas-transportadoras-livianas` y `/portal/catalogo/categorias`. Se conservó la configuración actual de detalle/submenús; no se habilitaron rutas adicionales para esta tarea.

Sin cambios de código/dependencias, no se repitieron build ni suites. Frontend4175/backend3003 conservados, sin reinicios/HMR, correo en prueba y despacho apagado. E8.5 sigue abierto; esta asignación no sustituye la revisión manual ni autoriza otros bloques, Plesk o producción.


## Antecedente C85-4 · Avance parcial de imágenes, commit332e691 (07/11/2026)

Tarea editorial acotada, **parcial y pendiente de aprobación visual**. Inventario leído de la BD actual del ensayo: productos5/6, diez categorías activas no eliminadas, ninguna inactiva; siete con el archivo provisional `b82b33c6-eacf-4601-bed2-389e7b492dfa.png`. Se mantuvieron22 Lisas,23 Nervadas y26 Corrugadas porque ya tenían otra imagen. No se tocaron producto padre, gamas, marcas ni texto.

El propietario prefirió imágenes gratuitas sin créditos obligatorios. La aparición en Google no acredita permiso: se comprobaron las páginas originales y [Pexels License](https://www.pexels.com/license/) (consulta07/11/2026), uso gratuito en web comercial y modificación sin atribución obligatoria. No se generaron imágenes. Las dos asignadas son fotogramas publicados de vídeos reales, ilustrativos de una aplicación; no acreditan material exacto, modelo, dimensiones ni inventario propio.

| Producto | Categoría | Tratamiento / fuente y condiciones | Motivo y verificación |
|---|---|---|---|
|5 Bandas Transportadoras Pesadas|24 Verticales|Pendiente; provisional conservada. [Bechergurt BMK](https://commons.wikimedia.org/wiki/File:Bechergurt_BMK.jpg), CC BY3.0, no publicada.|Candidata con cangilones pero exige crédito; falta alternativa pertinente sin crédito o foto autorizada.|
|5 Bandas Transportadoras Pesadas|25 Bordes|Pendiente; provisional conservada.|No se verificó una foto reutilizable que represente los bordes de esta categoría; no confundir guardas metálicas o nervios con bordes de banda.|
|6 Bandas Transportadoras Livianas|27 Sintenticas (nombre actual conservado)|Añadida. [K / Pexels19905377](https://www.pexels.com/video/a-woman-in-blue-gloves-is-working-on-a-conveyor-belt-19905377/), Pexels License.|Banda lisa alimentaria clara;960×540, PNG normalizado493914bytes. Storage200/hash exacto, asignación API y relectura reales; demás campos intactos.|
|6 Bandas Transportadoras Livianas|28 Modulares|Pendiente; provisional conservada. [A.parmigiani](https://commons.wikimedia.org/wiki/File:Convoyeur_%C3%A0_bande_modulaire.png), CC BY-SA3.0, no publicada.|Candidata técnicamente legible sobre blanco, pero exige crédito/condiciones SA. Foto Pexels27623555 muestra una línea de latas sin confirmar suficientemente el tipo de banda: descartada para asignación.|
|6 Bandas Transportadoras Livianas|29 Politetrafluoroetileno (PTFE)|Pendiente; provisional conservada.|[Polyfluor](https://www.polyfluor.nl/en/products/ptfe-glass-fibre-belts-tapes/conveyor-belts/) es referencia técnica, no permiso de republicación verificado. No sustituir por cinta de fontanería ni malla metálica.|
|6 Bandas Transportadoras Livianas|30 Homogeneas|Pendiente; provisional conservada.|[Volta](https://www.voltabelting.com/) permite identificar producto, pero no se acreditó reutilización de sus fotografías. No deducir ausencia de refuerzo textil por el color de una banda.|
|6 Bandas Transportadoras Livianas|31 Caucho Ligeras|Añadida. [Erkan Avanoğlu / Pexels4473187](https://www.pexels.com/video/black-conveyor-belt-4473187/), Pexels License.|Banda negra continua en transporte industrial, fuente etiquetada Rubber;960×540, PNG normalizado873883bytes. Storage200/hash exacto, asignación API y relectura reales; demás campos intactos.|

### Seguridad, persistencia y reversión

Carga por el endpoint existente de imágenes de categorías, que valida/normaliza, crea UUID y usa Storage del ensayo. Asignación por PATCH autorizado de categoría, sin SQL de escritura directo ni ampliación de permisos. Se guardó recibo privado ignorado en `backup/fase85/bandas-imagenes-20261107/`: referencias anteriores/nuevas, antes/después y hashes. Comparación completa antes de guardar, conservación de los cinco campos editables y comprobación posterior; las ocho categorías no intervenidas permanecieron idénticas en el corte. La API conserva su CAS interno; no recibe versión del cliente, por lo que la relectura inmediata reduce pero no elimina una carrera anterior a la lectura interna del caso de uso. No se afirma una garantía adicional ni se cambió ese contrato en esta tarea. Auditoría existente conservada; no atribuirle un recibo de binarios o hashes que no registra.

No se borraron objetos anteriores. Para revertir: leer el registro vigente, comprobar que aún conserva la imagen asignada por esta tarea, restaurar solo su referencia anterior por la edición autorizada preservando los demás valores; detenerse ante cambios concurrentes. No restaurar snapshots ni limpiar Storage globalmente.

### Comprobaciones y límites

Edge aislado, API real del ensayo, sin mocks ni Chrome conectado: tarjetas públicas de27/31 a1440 y390px, imágenes descargadas correctamente, conservación de proporción y recorte de presentación; carga diferida móvil comprobada tras desplazar la tarjeta al área visible. El primer sondeo móvil de31 sin scroll venció; al llevar la tarjeta a la vista cargó, no se documenta como imagen rota. Las rutas directas de categoría no mostraron las imágenes en el primer sondeo; no se habilitó submenú ni se modificó navegación para forzar detalles. La vista pública comprobada es `/products/bandas-transportadoras-livianas`. Administración: `/portal/catalogo/categorias`, buscar nombre, Detalle/Editar sin guardar de ambas categorías; imágenes presentes en los dos detalles y previsualizaciones. Recarga pública posterior vuelve a cargar ambas imágenes. Véase evidencia privada de capturas y resultados; solo se cerraron sesiones propias. Las comprobaciones visuales no sustituyen la aprobación del propietario.

Galería de las dos imágenes asignadas: `backup/fase85/bandas-imagenes-20261107/galeria.png` (privada/no versionada). Fuentes con permiso pendiente no se incorporaron a la web. Para completar24/25/28/29/30 se necesitan fotos propias/autorizadas o alternativas gratuitas adecuadas; no se asignó una imagen aproximada para completar el conteo.

Sin modificaciones funcionales/dependencias: no se repitieron build ni suites. Servicios3003/4175 conservados, sin reinicios/HMR ni cierres de sesiones ajenas, correo en prueba/despacho apagado. E8.5 y la revisión manual siguen abiertos; sin Plesk/producción ni otros bloques.


## Preparación local E9: configuración production restrictiva (07/11/2026)

Autorización específica posterior al cierre esencial: sustituir la prohibición general de producción por validación restrictiva; no habilitar hosting ni corte. Preparación **local** comprobada, E8.5 pendiente de confirmación manual. H1 concluido/no promovido, Node→RPC/H2–H4/I2 fuera de alcance.

### Cierre de integración y corrección de evidencia del arnés

Tras pausa anunciada se comprobó por pg_stat_activity que no había transacciones activas/idle in transaction del runtime; se reinició únicamente el backend propio3003 para cargar el resultado. Frontend4175 conservado. Backend, frontend y proxy /api/health responden200; login y lecturas de los tres recursos vuelven a funcionar con el código cargado. Controles reales de orden ID y estado activo en las tres vistas enviaron consultas200 y totales coherentes. Puedes retomar edición; no se cerraron sesiones ajenas ni se recargaron formularios por un cambio de frontend.

**Corrección de la evidencia inicial de Empresas:** el formulario de empresa con solo nombre era válido. El arnés observó el borrador antes de terminar una petición lenta y no vio su201: sí se creó la empresa sintética21, “QA BORRADOR NO GUARDADO”. Sustituye la conclusión inicial “ningún registro persistido/validación cliente” para ese caso, no se oculta como un cambio del propietario. Se identificó por nombre sintético, fecha del ensayo, logo nulo y creadoEn=actualizadoEn; no se utilizó una empresa real. Con esa fixture se comprobó edición inválida >250caracteres:400 real, error en modal y borrador conservado. Edición válida posterior200, nueva consulta confirma nombre “QA E85 EMPRESA SINTETICA VERIFICADA” y recarga del listado. Revisadas las14relaciones FK a empresas, cero dependencias, ningún objeto Storage; retirada **solo21 por baja lógica a través de la API**, con auditoría conservada. Totales de superadministrador pueden incluir esa baja histórica; no restaurar conteos ni borrar empresas reales para volver al corte inicial3. No se cambió código de formularios por estos resultados.

Un arnés posterior envió Content-Type JSON sin cuerpo al cerrar su sesión y recibió400 antes del controlador. Corregido el cliente de prueba, el nuevo cierre dio204. No se afirma revocación de aquel intento anterior ni se recuperan tokens ajenos; la vigencia IAM de esa sesión propia está limitada a15min, sin tokens conservados. No es un fallo del botón de cierre del portal. Los cierres de sesión del recorrido compilado y del navegador sí dieron204.

### Cambios y garantías

- Nuevo configuracion-produccion.ts: proveedor Supabase/destino operativo explícitos, proyecto autorizado, origen HTTPS exacto no local/IP/wildcard, proxy IP/CIDR concreto, empresa pública válida y conexiones diferentes. Rechaza TLS desactivado, parámetros de conexión alternativos/duplicados, roles ajenos, puerto Transaction6543 y falta/archivo CA inválido. Producción solo admite cc_operativo_runtime y cc_auth_backend, directo5432 o Session5432, TLS verify-full con CA X509. Pools5+3 preservados.
- configurarAuth y conexionOperativa aplican esas restricciones, sin eliminar validaciones de desarrollo/local. main.ts y entornoAuth no leen .env/.env.auth.local en producción; variables obligatorias faltantes rechazan arranque sin exponer valores. Los errores de configuración permitidos son mensajes estáticos útiles, no excepciones del driver ni URLs. No dependencia, migración, grant, política, secreto remoto o identidad modificados.
- createApp conserva check de runtime y añade en producción rechazo de membresías administrativas; Auth verifica su rol, flags, funciones privadas existentes y ausencia de SELECT directo sobre auth.users/sessions. No se concede USAGE/SELECT para hacer pasar el arranque. Primer verificador por nombre de tabla produjo42501 por ausencia legítima de USAGE; se corrigió para comprobar privilegios por OID del catálogo PostgreSQL. Reintento específico aprobado sin ampliar permisos.
- Cookies existentes HttpOnly, Secure, SameSite Strict, prefijo __Host-,15min, sesión IAM+Auth, revocación/usuario activo, superadministrador y permisos preservados; no cache nueva. Origin exacto y X-Portal-Request siguen obligatorios en escrituras, sin abrir CORS ni confiar en cualquier proxy. Recuperación y PKCE no se reescriben ni se envían correos.
- CONTACT_MAIL_MODE=prueba y ambos despachos explícitamente0 obligatorios para esta preparación production. No se habilita correo comercial al publicar. El valor local no se presenta como lectura/modificación del Secret Edge remoto; despacho apagado impide invocarlo.

### Verificación proporcional

| Prueba | Evidencia y límite |
|---|---|
| Configuración y seguridad HTTP | scripts/verificar-configuracion-produccion.test.ts:3tests, escenarios válidos/ausentes/incorrectos, CA, roles/puertos/overrides y origen. Más8tests existentes de hardening HTTP:401/403/400, CSRF, cookies, proxy no confiable, límites y errores saneados.11aprobados;3nuevos repetidos al añadir rechazo de IPv6/wildcard/localhost con punto. Cookies y sesiones en hardening usan dobles, no se presentan como login real |
| Compilación y lint | Tipos backend/frontend y pnpm build,156versiones/integridades intactas; salida release/plesk auditada offline sin datos/secretos ni migraciones. Lint dirigido de7archivos de esta unidad aprobado, sin supresiones nuevas. Se repite build final por la corrección del verificador de rol; no las22variantes de listados ni benchmarks |
| Instalación independiente | Release copiada a directorio temporal fuera del repositorio, npm ci --offline --omit=dev --no-audit --no-fund con su manifiesto/lock. Sin node_modules, fuentes ni .env originales como dependencia accidental. CA pública suministrada explícitamente fuera de public; credenciales solo en entorno del proceso, no archivos de la release. Node24.19.0, npm12.0.2, Windows; instalación exitosa. npm12 notificó scripts de instalación bloqueados por su política; precompilados incluidos permitieron las pruebas nativas reales siguientes, no se cambió esa política |
| Dependencias nativas reales | Argon2:hash/verificación sintéticos; sharp:creación/lectura PNG sintética en memoria desde node_modules de esa instalación. Aprobados en Windows, no acreditan Linux/arquitectura/instalador del hosting |
| Arranque compilado real | app.cjs en3199 aislado, NODE_ENV=production y credenciales runtime/Auth ya autorizadas del ensayo, sin cambiarlas. Comprobaciones SQL reales de roles y TLS verificado, health200 mediante proxy loopback simulado, sin cabecera HTTPS403. Login real Auth, cookie Secure/HttpOnly/__Host-, lectura real de Productos200, CSRF sin cabecera403 y cierre local de la sesión creada204. Sin recuperación, sincronización de identidades, escrituras de negocio ni envíos |
| Rechazos compilados | Despacho1, conexión Auth igual a runtime, proxy ausente y CA runtime inexistente:salida1 sin escuchar ni mostrar credenciales. Reintento reutilizó la instalación limpia, no volvió a instalar dependencias. El proceso aislado fue retirado; no ocupa3199 al finalizar |

La entrada HTTPS de3199 se representa mediante X-Forwarded-Proto desde proxy loopback autorizado, **no certificado TLS real ni navegador conectado a HTTPS**. La salida SQL/Auth hacia Supabase sí fue real con TLS validado. Las pruebas de expiración remota, recuperación completa, Linux/Passenger y HTTPS/proxy/cookies reales de hosting siguen pendientes; no se infieren de este arranque. Evidencias saneadas privadas en backup/fase85/verificacion-final-20261107, sin versionar capturas, logs, manifiestos privados ni tokens.

Fuentes oficiales consultadas07/11/2026: [conexiones y Session Pooler](https://supabase.com/docs/guides/database/connecting-to-postgres), [guía avanzada Auth](https://supabase.com/docs/guides/auth/server-side/advanced-guide) y changelog.md (descargado por HTTP tras no admitir markdown el visor web). No se modifica SDK/driver ni se sustituye la arquitectura BFF existente por un flujo SSR o acceso directo. No cambio de URLs Auth, Site URL, permisos, configuración de dominio o facturación.

La preparación de comprobación en hosting se mantiene en PREPARACION-PLESK.md: falta confirmar SO/CPU, runtime/npm, proxy/arranque, directorios y espacio aislado. El retorno de recuperación4175 ya está confirmado; un nuevo origen HTTPS requerirá autorizar su Redirect URL exacta, no volver a pedir la confirmación anterior. Restauración aislada definitiva BD+Storage obligatoria antes de E10, no bloquea esta preparación local. E8.5 sin aprobación manual nueva, E9 solo local y sin acceso Plesk.

## Verificación final esencial con API real (07/11/2026)

La nueva autorización permite integración real y preparación local E9; no amplía diseño ni reabre H1/Node→RPC/H2–H4/I2. E8.5 continúa pendiente de confirmación manual del propietario.

- Arranque único con `pnpm dev:backend:operativo` y `pnpm dev:frontend:operativo`:3003/4175. Configuración privada conservada; CONTACT_MAIL_DISPATCH_ENABLED y CRM_MAIL_DISPATCH_ENABLED comprobados en0. No correos, cambios de permisos, identidades o configuración remota.
- Edge aislado **con API real, sin interceptores** y conexión operativa al ensayo. IAB falló otra vez con “failed to write kernel assets … os error3”; no Chrome conectado. Login autorizado de administración en contexto propio; al acabar se revocó exclusivamente la sesión creada por cada comprobación.
- Productos16, Empresas3, Registros CMS6 en el corte de esta prueba. Búsqueda de un registro existente, combinación de búsqueda+estado, orden ascendente/descendente, total, ausencia y ajuste de página fuera de rango comprobados por HTTP real. Búsqueda desde cada vista renderizada devuelve filas y no error; capturas390/1440. No se crea una segunda página artificial: estos conjuntos actuales no exceden100/100/25. El caso de registro posterior a primera página conserva la evidencia SQL efímera anterior, no se etiqueta como probado con los datos actuales del ensayo.
- Auditoría: lectura de una página anterior por cursor y búsqueda global de uno de sus eventos, encontrado desde la consulta inicial. Sin sesión, Productos rechaza401. No se cambian roles para fabricar un403; el caso negativo de permiso conserva la prueba IAM/SQL previa.
- Formularios Productos/Empresas: POST sintético vacío rechazado400 y total sin cambios. En Productos, intento incompleto desde el formulario produjo400 real, conservó el nombre sintético del borrador y el error quedó en el modal; cerrar y abrir formulario nuevo no hereda error. La primera interpretación de Empresas se corrige en el apartado vigente anterior: hubo creación sintética y luego se verificaron400/guardado/baja reales. No guardado válido, sustitución de imágenes ni conflictos409 reales nuevos: no cambiaron sus escrituras y se conserva la evidencia anterior;409 sigue siendo prueba simulada. Productos no dejó fixture; la empresa sintética21 quedó retirada por baja auditada según la corrección anterior.
- /contact y /branches reales a320/390: enlace del footer Sucursales→/branches y WhatsApp en flujo normal sin superposición. Captura pública de Contacto examinada. Sin enviar contacto/suscripción ni consumir recuperación.
- Evidencia privada en backup/fase85/verificacion-final-20261107. Un primer arnés consultó la ruta inexistente /api/iam/auditoria y recibió404; se corrigió a /api/portal/iam/auditoria y se repitió solo el tramo restante. El contador de peticiones POST del arnés se corrigió para distinguir una solicitud rechazada400 de una escritura aceptada; no fue un defecto de aplicación. Resultados parciales válidos conservados.

No se encontró defecto bloqueante nuevo en los recorridos representativos; no se modificó código funcional por esta unidad. No se repiten22variantes, benchmarks ni suites ajenas. Revisión manual breve: Productos/Empresas/Registros CMS (buscar, combinar estado, ordenar y limpiar); /portal/auditoria (evento antiguo y fechas); abrir/cerrar formularios y comprobar borrador ante un error; /contact y /branches en móvil. Confirmación del propietario todavía pendiente. Pico histórico3min, primera carga no demostrada consistentemente y compatibilidad Plesk siguen abiertos.

## Cierre técnico de pendientes esenciales C85-3 / C85-4 y preparación E9 (06/11/2026)

**Decisión vigente del propietario:** evaluación H1 concluida, piloto no promovido y ejecución pública deshabilitada; conservar el límite JWT authenticated HTTP no probado. Node→RPC y H2–H4 aplazados, **no son el próximo paso**. El frontend resulta suficientemente satisfactorio para aplazar cosmética opcional; esto no equivale a revisión manual de todos los recorridos. No I2, publicación o corte productivo.

### Trabajo conservado y resultado de esta tanda

| Alcance | Estado y comportamiento |
|---|---|
| C85-1, C85-2, piloto Categorías; V01/V02/V10 | Cierres/aprobaciones específicos conservados. Sin repetir cargas, imágenes, asociaciones, guardados masivos o migraciones. Pico histórico3min no explicado ni eliminado; instrumentación conservada |
| C85-3, Catálogo | Extendida consulta global a productos, marcas, tipos/atributos técnicos, industrias, servicios y tres listados de asignaciones. Categorías permanece con su contrato probado. Búsqueda literal por nombres/códigos/descripciones pertinentes e ID; asignaciones conservan filtro padre obligatorio. Estado/filtro/orden preceden paginación, total coherente y página ajustada al rango |
| C85-3, CRM | Empresas, Sucursales, Contactos, Suscriptores y Leads con búsqueda/filtro/orden global y total. Estados propios de cada recurso, no un enum activo/inactivo impuesto a contactos/leads. Leads permite buscar sus IDs y referencias, sin exponer nuevos campos privados. Eliminados solo con rol vigente; no cambia asignación, correo o suscripción |
| C85-3, CMS | Tipos y contenidos de sección, subenlaces, footer, configuración, wizard, registros y contenidos de registro con consulta global. Menús conserva su consulta global previa y orden estable por orden/id; no se rehace. Se conserva configuración global empresaId=null, activo=null y filtros de relación. Orden por orden/ID/texto pertinente, excepto configuración sin orden y Menús con orden existente |
| C85-3, IAM | Usuarios/roles ya reciben conjunto autorizado completo: no se cambian por uniformidad. **Auditoría sí tenía defecto por página**: búsqueda y acción pasan al WHERE antes de cursor/límite, combinadas con fechas; cursor id descendente y exportación de página visible conservados. No se añade total global costoso ni se cambia su contrato de cursor |
| C85-3, errores de operación | Catálogo y CRM compartían error de acciones con la página y no lo limpiaban al abrir otra confirmación/orden. Error queda en su modal, se limpia al abrir/cerrar/éxito y un identificador de intento descarta respuesta anterior. Carga/detalle tienen estados separados; formularios conservan su error y borrador locales. No se ocultan errores de red como listas vacías |
| C85-4, acabado imprescindible | Footer: etiqueta estática “Sucursales” conserva destino /branches, sustituyendo “Mapa del Sitio”. WhatsApp móvil pasa al flujo normal, conserva enlace configurado y no cubre texto, tablas ni formularios; escritorio conserva su comportamiento y protección previa respecto al footer. No nuevos contenidos, imágenes, animaciones o rediseño |
| Metadatos / imágenes | Regresión DOM/URLs SEO verificada con pruebas existentes pertinentes. No SEO de hosting ni HTML inicial acreditados. Imágenes aprobadas y sus fuentes conservadas; faltantes son edición pendiente, no se sustituyen masivamente. No se localizaron nuevos defectos que justificaran alterar otras imágenes en esta tanda |

Se declara **cerrado técnicamente el alcance de código comprobado de esta tanda**, con la revisión manual agrupada siguiente pendiente. No equivale a cerrar toda validación de E8.5 ni a declarar listo el despliegue. Se retiran de la cola esencial las propuestas de uniformidad visual V04/V05/V09 que no impiden utilizar el portal; no desaparecen de su historia. No se crea otro entregable.

### Implementación y garantías

Nuevos contratos/puertos de consulta y casos de uso por contexto; adaptadores Prisma reutilizan mappers y salidas actuales. Rutas adicionales /consulta conservan sesión, permisos y auditoría de lectura. No se cambia el contrato de las rutas antiguas utilizadas por selectores/asociaciones. Contar y leer páginas utiliza RepeatableRead con el mismo WHERE, orden estable e ID de desempate; no carga todo el conjunto en React. No se modifican transacciones de escritura, versiones, reglas de superadministrador, RLS, grants ni esquemas. No se añade caché de datos/permisos ni se cambian timeouts.

Frontend: ListadoCatalogo, ListadoRecursoCrm, ListadoCms y ListadoAuditoria; clientes/configuraciones solo de recursos afectados. Los controles CRM permanecen montados durante carga para conservar foco; AbortController y comprobación de señal evitan que una consulta anterior sustituya la actual. Nuevos filtros reinician página/cursor, con ajuste del servidor si el conjunto disminuye. Permisos se comprueban antes de leer y antes de devolver la lectura auditada. Autoría/IP/user-agent siguen el mecanismo existente; no se registran búsquedas ni datos privados adicionales.

Selectores que indican “registros cargados” mantienen su búsqueda local explícita y Cargar más, no se presentan como búsqueda global ni se cambian silenciosamente. Esa comodidad puede mejorarse después; no se ha demostrado pérdida de asociación o imposibilidad de seleccionar con su recorrido actual. Subenlaces se siguen administrando por su modal existente; su endpoint nuevo /consulta también queda probado en SQL, sin rediseñar ese modal.

### Evidencia y límites

- **PostgreSQL efímero real:** `scripts/verificar-listados-globales.test.mjs`:25tests aprobados, incluidos22recursos, búsqueda de ID105 fuera de primera página100/25, combinación con padres/estados, orden asc/desc, total, ajuste de página, ausencia, caracteres literales, baja lógica y visibilidad. Configuración activa/null y empresa global probadas. Las tablas/defaults/checks se extraen del DDL operativo; no se presenta como restauración completa de todas las FK/RLS del ensayo.
- **IAM y HTTP aislados:** permisos se resuelven con ExigirPermiso+PrismaAutorizacion y asignaciones sintéticas reales en esa BD. Tres rutas representativas Catálogo/CRM/CMS por Fastify inject:200con lectura,401sin sesión,403sin permiso,400orden inválido; revocación reflejada en siguiente petición. Solo la comprobación de sesión HTTP y el registro de lectura usan dobles contados. Auditoría real encuentra un evento de una página posterior y combina acción antes de cursor. No son logins ni cambios de IAM reales en Supabase.
- **Navegador:** IAB volvió a fallar “failed to write kernel assets … os error3”. Edge aislado real, **no Chrome conectado**. Tres listados representativos ×320/390/1440/1920 ×ambos temas:24combinaciones, búsqueda, foco, contención y descarte de respuesta tardía. Catálogo: error de acción aislado y borrador conservado al rechazar edición con409. Estos HTTP/guardados son **simulados**, no persistencia remota. SQL de las búsquedas sí se comprobó por separado como se indica arriba. Capturas claro/oscuro examinadas, no aprobación humana. Foco y Escape comprobados proporcionalmente, no una auditoría integral de teclado/WCAG.
- **Público:** Contacto/footer/WhatsApp a cuatro anchuras en Edge aislado con API sintética: etiqueta/destino correctos, sin “Mapa del Sitio”; enlace móvil en flujo normal, sin superposición. No envíos. Cuatro comprobaciones adicionales, cero pageerror. Escritorio conserva enlace y diseño existente. No se afirma auditoría visual de todas las páginas públicas ni de todas las imágenes reales.
- **Regresión dirigida:**11tests de navegación/footer/metadatos aprobados;4de vistas CMS aprobados con hook de CSS para Node. Primer intento de esa suite falló al importar CSS en Node, no por una aserción funcional; se repitió solo esa suite con el adaptador del arnés. Validación de filtros/límites nuevos repetida al añadir el límite bigint, sin repetir el SQL completo ya aprobado.
- **Intentos de UI:** el arnés interceptó inicialmente módulos /src/.../api/ y se acotó a /api/. Otro intento encontró dos buscadores legítimos y se acotó al buscador del listado. Los24casos administrativos y borrador pasaron antes de un selector ambiguo de WhatsApp; se conservaron y se repitió solo el tramo público. Evidencia privada en `backup/fase85/cierre-esencial`; no versionar capturas, recibos o artefactos.
- **Tipos/build:** backend/frontend comprobados, `pnpm build` genera release/plesk offline,156versiones/integridades conservadas. Sin nuevas dependencias. Se mantiene prisma7.config.ts y tsconfig.backend.json. Paquete sin fuentes de test, fixtures, datos, secretos o archivos persistentes.
- **Lint dirigido:**89archivos revisados (incluye nuevos y scripts), cero hallazgos nuevos frente a HEAD. Queda deuda preexistente en archivos afectados: imports sin uso y reglas de hooks/caught-error; comparar por regla/archivo, no presentar un lint global limpio. No se refactorizan efectos correctos solo para silenciarlo.
- Ningún dato, imagen, asociación, cuenta o sesión del propietario se modificó. Fixtures solo en BD efímera destruida al terminar; no limpieza de datos reales ni restauración de snapshots. Sin correos, consultas masivas al ensayo o benchmarks repetidos. Servicios habituales3003/4175 estaban detenidos; no se reinician para estas pruebas. Servidor frontend4187 propio y Edge aislado usados para validación;4187 retirado y ausencia de escucha confirmada al terminar. Procesos piloto3016/4186 conservados.

### Revisión manual breve para el propietario

Con el entorno habitual iniciado explícitamente (`pnpm dev:backend:operativo` y `pnpm dev:frontend:operativo`, sin activar despacho):
1. **Encontrar registros:** /portal/catalogo/productos y /marcas; /portal/crm/empresas o /contactos; /portal/cms/registros-cms o /contenidos-seccion. Buscar un registro conocido de otra página, combinar estado y filtro padre donde exista, cambiar orden, paginar y limpiar. Resultado vacío debe diferenciarse del fallo de carga. No crear fixtures usando registros reales.
2. **Auditoría:** /portal/auditoria. Buscar tabla/actor/operación de un evento antiguo, combinar acción y rango de fechas; pasar página y cambiar búsqueda. La exportación sigue siendo de los eventos visibles, no de toda la BD.
3. **Formularios:** abrir/cerrar edición y una confirmación sin ejecutar sobre datos reales para comprobar foco y ausencia de error heredado. Si se desea comprobar guardado, usar únicamente registro sintético propio; revisión remota de guardados no se declara repetida en esta tanda. V01/V10 y controles de imágenes preservados.
4. **Público móvil/escritorio:** /contact, /branches y una categoría con gama. Verificar footer “Sucursales”, WhatsApp sin tapar contenido en móvil y tabla con scroll interno intacto. No enviar formulario ni suscripción. Ambos temas del portal siguen disponibles.

Una revisión manual parcial debe registrarse solo para los recorridos realmente confirmados. Cierre definitivo de E8.5 puede acordarse sobre esta lista residual; no se convierte el comentario de satisfacción visual en aprobación de SEO, rendimiento o seguridad globales.

### Aplazamientos y pasos hacia despliegue

Cosmética opcional (densidad, espacios, animaciones, uniformidad de tablas/navegación e imágenes editoriales no esenciales) aplazada por decisión del propietario. No se reabren E8, C85-1/2, H1 ni arquitectura híbrida. Permanecen pendientes sin bloquear toda la fase: pico3min y diferencias de primera carga pública no demostradas como eliminadas; capturas/instrumentación conservadas.

**Bloqueos antes de publicar:** confirmar mecanismo/rutas/SO/Node/npm/nativos en Plesk; prueba real app.cjs/compat.cjs y puerto/socket; HTTPS/TLS y privados; adaptación segura del bloqueo production de Auth/BD operativa; recuperación/expiración y validación integral de seguridad; restauración definitiva aislada de BD+Storage. HTML inicial, OG/previews, indexación y estados HTTP reales pertenecen a la validación E9, no se resuelven viendo DOM. No habilitar NODE_ENV=development en hosting como bypass.

[PREPARACION-PLESK.md](PREPARACION-PLESK.md#transición-local-a-e9--estado-vigente-07112026) separa pasos locales, acciones de hosting y efectos de activar Node/cambiar raíz/proxy. Mantener httpdocs productivo intacto y futura release privada/public; no asumir subdominio creado ni compatibilidad de rutas. No acceso Plesk/DNS/producción, contratación o correos en esta continuación; E10 conserva el corte. No nuevas migraciones necesarias por estas correcciones.

## Cierre de acceso público H1 — piloto evaluado y no promovido (06/11/2026)

**Estado vigente autorizado: “piloto evaluado, no promovido y con acceso público deshabilitado”.** Se mantiene la consulta habitual. Node→RPC es candidato aplazado, sin autorización de incorporación; H2 aplazado y no autorizado, H3/H4 fuera del alcance. E8.5 abierto. No se registra aprobación manual de la interfaz H1: no fue confirmada; no reactivar el directo para completar esa revisión.

### Intervención y migración reproducible

- Proyecto exclusivo: ensayo `waeagbxknzkygvhpijcq`. Firma única previa comprobada: `public.cc_h1_categorias_v1(jsonb)`, propietario `cc_h1_reader`. Sin dependencias entrantes registradas en pg_depend, sin otras sobrecargas ni referencias a la RPC en cuerpos de funciones de aplicación public/cc_*. Inspección de consumidores: referencias únicamente en el piloto, no en src/. Esta búsqueda de texto complementa el catálogo; no asegura ausencia de llamadas construidas dinámicamente por clientes externos.
- Migración nueva aplicada **`20261107012002_h1_cerrar_acceso_publico`**. Archivo: `pilots/h1/supabase/migrations/20261107012002_h1_cerrar_acceso_publico.sql`. Fecha UTC07/11, todavía06/11 en Bolivia. Generado inicialmente con CLI migration new, contenido aplicado por MCP apply_migration y nombre de archivo alineado con la versión autoritativa del historial remoto. No se reescribe la migración de creación `20261106181743` ni su SQL.
- Cambio persistente: revocar **solo EXECUTE** de esa firma a PUBLIC, anon y authenticated; notificar recarga de esquema PostgREST. Se conserva el grant previo del runtime y del propietario, sin ampliaciones. No se eliminan funciones, roles, tablas, políticas, imágenes ni datos.
- Primer intento revertido por la aserción final: el REVOKE del administrador no retiraba grants cuyo otorgante era el propietario NOLOGIN. ACL y ausencia de entrada en historial confirmaron rollback íntegro. Se corrigió la misma migración todavía no aplicada; no se registra el intento fallido como migración ejecutada.
- Aplicación final: membresía temporal del migrador postgres, otorgada por sí mismo con INHERIT=false/SET=true, SET LOCAL ROLE lector, REVOKE por el propietario, RESET ROLE y retirada de esa membresía propia antes del commit. La membresía administrativa preexistente otorgada por supabase_admin queda idéntica (ADMIN=true, INHERIT=false, SET=false). Ninguna membresía del runtime o de clientes modificada. La transacción no deja esa capacidad temporal disponible.
- Preconditions abortan si faltan firma/propietario/runtime o si la identidad/membresía temporal del migrador es inesperada; postconditions abortan si anon/authenticated conservan EXECUTE o runtime lo pierde. No GRANT automático de reapertura. La migración supone el rol migrador postgres del ensayo; en otro destino requiere revisar el rol administrativo, no copiarla sin comprobar.

### Verificaciones acotadas reales

| Comprobación | Resultado y alcance |
|---|---|
| ACL y privilegios efectivos tras aplicar | ACL únicamente propietario lector y cc_operativo_runtime. has_function_privilege: anon=false, authenticated=false, runtime=true. PUBLIC sin EXECUTE. Ninguno de los roles que conservan ejecución es alcanzable por membresía desde anon/authenticated |
| Rutas equivalentes / auxiliar | Una sola firma, sin wrappers de aplicación encontrados por dependencia/cuerpo; auxiliar cc_h1.decimal_v1 sin EXECUTE y esquema cc_h1 sin USAGE para anon/authenticated. Sin grants nuevos de acceso directo a tablas |
| Ejecución SQL bajo roles | DO de verificación con SET LOCAL ROLE anon y authenticated: ambas llamadas rechazadas con insufficient_privilege; se restauró postgres. Sin cambios permanentes ni creación de función de prueba. **No es una petición JWT** |
| HTTP anónimo real, clave publicable del ensayo | POST y GET de la RPC con limite1: **401, SQLSTATE42501**, sin DTO de categorías. No clave privilegiada en cliente, no fallback |
| HEAD | Sin conteo:200 con cuerpo0bytes; count=exact:401 con cuerpo0bytes, count=none:200 con cuerpo0bytes. No se declara denegación HTTP uniforme de todos los métodos. El estado200 de HEAD sin datos no acredita ejecución autorizada; ACL/llamadas SQL negativas y HEAD con conteo sí la rechazan. No se trazó internamente el plan HEAD; no inferir acceso a datos por ese estado |
| JWT authenticated real por HTTP | **No ejecutado**: no se inició login ni se extrajeron tokens de sesiones existentes. El rechazo SQL del rol y su privilegio efectivo están comprobados; no se presentan como prueba HTTP autenticada |
| Consulta habitual conservada | HTTP real `http://127.0.0.1:3016/lectura/actual?limite=1`:200, una categoría. Ejecuta el caso de uso habitual LeerCategorias y sus repositorios contra el ensayo, no un mock. No se ha comprobado de nuevo la página React habitual ni su ruta3003: servicios3003/4175 estaban detenidos y no se arrancaron |
| Runtime limitado conservado | HTTP real `/lectura/rpc?limite=1` en3016:200, una categoría mediante conexión SQL del runtime. Solo comprobación de permiso conservado, **no adopción de Node→RPC** |
| Integridad del recurso | Propietario y cuerpo de función sin cambios (mismo hash MD5 de prosrc antes/después, usado solo como comparación de definición). Membresía administrativa original idéntica. No consultas de escritura de negocio, cambios de sesiones, correo o administración |
| Servicios / pruebas excluidas |3016/4186 ya estaban activos;3003/4175 detenidos antes. Ningún proceso detenido, iniciado o reiniciado. Sin benchmarks, build, suites ajenas, fixtures ni envíos. El único código nuevo es SQL de ACL con comprobaciones |

La primera comprobación HTTP se detuvo porque esperaba401 también en HEAD sin conteo. Se investigó únicamente esa diferencia, con HEAD count=exact/none; no se reabrió el acceso ni se modificó la función para que la prueba pasara. Evidencia saneada en `backup/fase85/h1-cierre-publico/verificacion-http.json`; contiene resultados y no claves, JWT, cookies o datos de categorías. No versionar evidencias privadas.

La ejecución como otorgante/propietario y la modificación temporal de opciones de membresía se contrastaron con PostgreSQL17 [REVOKE](https://www.postgresql.org/docs/17/sql-revoke.html) y [GRANT](https://www.postgresql.org/docs/17/sql-grant.html), consulta06/11/2026. El procedimiento genérico del análisis anterior requiere autoridad efectiva del propietario; la migración nueva documenta el mecanismo concreto y restaura las opciones administrativas al terminar.

### Resultado intencional y recuperación

El comparador directo deja de recuperar datos por decisión expresa y muestra el error existente; no es una regresión, no hay fallback ni reactivación. El endpoint puede seguir respondiendo por internet (incluida información de protocolo); **lo deshabilitado es el acceso público a ejecutar esta RPC y recuperar su DTO**, no toda la Data API, el esquema public o el proyecto. Las advertencias históricas de ejecución pública describen el corte anterior; sus grants han sido retirados, no se modificaron otras políticas para silenciarlas ni se acepta riesgo general.

Mantener código, resultados y documentación histórica. No ejecutar de nuevo `verificar-remoto.ts`/`verificar-browser.mjs` esperando igualdad de tres variantes en el ensayo cerrado: fueron verificaciones del acceso público habilitado, conservadas como evidencia histórica; fallar el directo ahora es esperado. La prueba SQL efímera de creación conserva su alcance histórico, no configura el ensayo actual. Ningún archivo de prueba se modifica para reabrir automáticamente.

Reabrir requeriría autorización nueva, revisión del control de consumo y una migración adicional de grants por el propietario efectivo; no reejecutar la migración original ni restaurar una BD. Se conserva `revertir.sql` como retirada completa opcional, **no ejecutada ni requerida**. El recorrido habitual no depende de esta RPC: no necesita reversión de datos ni cambios para continuar.

Pendientes generales de E8.5, pico histórico de tres minutos, rendimiento integral y Plesk, seguridad, recuperación y restauración definitiva BD+Storage conservados. Las secciones de revisión y resultados inferiores son antecedentes con acceso público habilitado, sustituidos **solo en el estado de acceso/decisión** por este cierre.

## Revisión posterior de H1: protección y decisión pendiente (06/11/2026)

**Antecedente conservado:** describe el estado previo a la revocación autorizada; para acceso y decisión vigentes manda el cierre al inicio de este informe.

**Estado vigente:** piloto aislado conservado; revisión manual del propietario pendiente. Esta revisión no promueve el acceso directo, no amplía recursos ni inicia H2. Solo lecturas de código/metadatos del ensayo y documentación; sin cambios de permisos, datos, servicios ni configuración. La evidencia de tiempos anterior se reutiliza sin repetir mediciones.

### Decisión recomendada

**Mantener el recorrido actual por ahora.** Como siguiente candidato, si el propietario decide continuar, recomiendo **Node→RPC**, cerrando antes la ejecución anónima/autenticada de esa RPC y conservando únicamente la entrada Node y su rol limitado. La mediana API previa (698 ms actual frente a344 ms Node→RPC, cinco muestras equivalentes) justifica evaluar esa incorporación; no basta para promoverla: la primera carga del comparador RPC tuvo un valor de7182 ms y no acredita una mejora consistente de la página real. El directo (mediana API209 ms) ofrece independencia de esta consulta, pero carece de control de frecuencia propio y no libera la página habitual de Node.

Criterios para una eventual decisión, **no trabajos iniciados**:

1. Revisar manualmente H1 y aceptar expresamente la superficie/riesgos que se decida conservar.
2. Para Node→RPC: denegar acceso HTTP directo con clave publicable y JWT normal, verificar ACL/herencia y conservar ejecución SQL solo por runtime; mismo contrato y errores. Reutilizar los resultados válidos de equivalencia y repetir únicamente los casos afectados por el cambio de acceso.
3. Verificar limitación429/recuperación por ventana, concurrencia y origen de IP confiable; el límite en memoria es por proceso, no una cuota global distribuida. Definir techo agregado y observabilidad según tráfico esperado, sin contratar recursos automáticamente.
4. Resolver la duda concreta de primera apertura RPC con trazas acotadas antes de afirmar mejora integral; medir página habitual hasta contenido útil y tabla, si se autoriza su integración. Sin repetir ahora benchmarks.
5. Reversión al adaptador actual sin restaurar datos ni modificar sesiones/escrituras.

**Mejora de API:** menos viajes y menor mediana observada. **Experiencia completa:** aún no demostrada en React habitual. **Independencia operativa:** solo consulta directa del comparador; Node→RPC conserva dependencia total de Node para esa petición. Ni este resultado ni un intermediario solucionan por sí mismos el pico histórico de tres minutos o Plesk.

### Control de solicitudes y consumo: opciones acotadas

| Opción | Eficacia y forma de impedir elusión | Coste y complejidad | Independencia / recomendación |
|---|---|---|---|
| Mantener API actual | Conserva controles Node. La RPC desplegada seguirá siendo otra entrada mientras mantenga EXECUTE público; al terminar evaluación debe cerrarse expresamente, no basta quitar el comparador | Sin nueva infraestructura; operación y capacidad Node actuales | Ninguna independencia nueva; opción vigente |
| Node→RPC por conexión SQL privada | Entrada única con validación/rate limit Node **solo después de revocar PUBLIC, anon y authenticated sobre la RPC** y verificar herencia. Runtime mantiene EXECUTE, sin convertirlo en miembro del propietario. No entregar credencial runtime al navegador | Bajo–medio: adaptador ya ensayado, revisión de límites y despliegue; consume Node+BD. Varias instancias requieren estado compartido o control agregado justificado | Depende de Node. Candidato preferido por menor riesgo y reutilización |
| Directo con control atómico dentro del único acceso SQL | Contador/token bucket por cliente confiable y presupuesto agregado, comprobado antes del SELECT; todas las rutas/métodos deben pasar por él. Proyección auxiliar privada sin EXECUTE del cliente. Un check separado del SELECT puede eludirse | Medio–alto: estado técnico, contención, limpieza/retención de identificadores, errores429, concurrencia y costes de BD incluso para rechazos; requiere diseño distinto del STABLE actual | Consulta independiente de Node; no recomiendo incorporarlo ahora sin piloto de protección autorizado |
| Edge como intermediario + contador compartido | Revocar EXECUTE a PUBLIC/anon/authenticated en la RPC; Edge invoca con rol privado limitado por conexión de servidor, con EXECUTE explícito y sin exponer su secreto. Guardar el contador solo en memoria del worker no coordina instancias | Medio–alto: salto adicional, arranques, invocaciones, conexiones y contador BD/servicio. Un rechazo dentro de Edge ya invocó la función. Redis externo añade dependencia y posible coste, no contratado | Independiente de Node, dependiente de Edge+BD+contador; justificar frente a Node→RPC antes de construir |
| Proxy/CDN/WAF externo | Solo protege si el origen no admite la llamada directa equivalente. Un dominio alternativo, CORS o esconder URL no cierran el dominio Supabase original; debe existir autorización privada en origen y revocación pública de RPC | Alto/por verificar: compatibilidad real del proveedor, configuración, coste y operación; no presupuesto ni contratación en esta revisión | Puede evitar Node; no está demostrado ni recomendado para este piloto |

CORS limita lectura entre orígenes en navegadores, no clientes HTTP. La clave publicable identifica proyecto/acceso público y es copiable; no es un secreto antiabuso ni identidad individual. LIMIT100/offset10000 acotan cada respuesta, no llamadas repetidas, concurrencia o consumo acumulado. Caché puede aliviar carga pero no sustituye límites y requiere invalidación/publicación. Protección genérica de plataforma o límites de Management API/Auth no acreditan una cuota propia para esta RPC.

La alternativa SQL necesita resolver dos detalles antes de recomendarla: (a) H1 es STABLE y PostgREST puede servir lecturas GET en transacción de solo lectura; no puede copiarse un contador con INSERT sin definir VOLATILE/POST y denegar rutas de lectura que eludan el control; (b) un contador escrito en la misma transacción se revierte si luego se lanza una excepción: debe definirse qué se cuenta (intentos/admitidas), cómo persistirlo y cómo responder429 sin una falsa garantía. El ejemplo oficial de db_pre_request no es prueba de protección concurrente: contar y luego insertar sin coordinación permite carreras; su ejemplo omite GET/HEAD. Un hook global también afecta otras APIs y no cubre automáticamente Auth/Storage. Cualquier propuesta deberá limitarse a H1 o justificar ese impacto.

Debe probarse extracción de IP tras proxies confiables, no confiar ciegamente en X-Forwarded-For enviado por cliente; considerar NAT, IPv6 y abuso distribuido. Complementar límite individual con techo agregado, tiempo efectivo de consulta y presupuesto/alertas. Ninguna alternativa garantiza coste cero frente a un ataque: incluso rechazar requiere recursos. No se han fijado nuevas cuotas ni prometido ahorro facturado.

### SQL y permisos vigentes: revisión concreta

Fuentes locales: `pilots/h1/categorias-v1.sql`, `adaptadores.ts`, `servidor.ts`, `verificar-aislado.mjs`, `verificar-remoto.ts`. Lecturas de pg_proc, pg_roles, pg_auth_members, pg_policies, pg_class, ACL de esquemas y privilegios por columna del proyecto **waeagbxknzkygvhpijcq**, realizadas06/11/2026; sin consultar datos personales ni ejecutar mutaciones.

| Aspecto | Comprobado en SQL y metadatos remotos | Justificación y límite |
|---|---|---|
| RPC | public.cc_h1_categorias_v1(jsonb), STABLE SECURITY DEFINER; propietario cc_h1_reader | Ejecuta con el propietario, no con privilegios de anon. Evita abrir SELECT directo de tablas internas, pero concentra autoridad en código SQL revisable |
| Propietario | NOLOGIN, NOSUPERUSER, NOCREATEDB, NOCREATEROLE, NOBYPASSRLS; sin CREATE en public | No es dueño de las diez tablas (postgres sí lo es). SECURITY DEFINER **no omite RLS en este caso**: depende del rol efectivo y de no ser dueño/BYPASS. No extrapolar esta seguridad a otras funciones |
| Membresía | cc_operativo_runtime no es miembro del lector. Queda postgres con ADMIN OPTION, INHERIT=false y SET=false | La transferencia temporal terminó; el administrador de BD conserva capacidad administrativa. No es una identidad web ni equivale a acceso anon |
| Privilegios efectivos adicionales | Lectura de catálogo: lector sin roles superiores asignados; sin INSERT/UPDATE/DELETE/TRUNCATE sobre relaciones de public/cc_*, sin otras funciones SECURITY DEFINER ejecutables en esos esquemas y sin otras políticas aplicables a PUBLIC/lector en las diez tablas | No se halló una política permisiva adicional que amplíe esas lecturas por OR. Es una comprobación del estado actual, no garantía ante futuros grants, políticas o funciones |
| Lecturas | SELECT por columnas en empresas, productos, categorias, marcas, producto_marca, categoria_marca, categoria_atributo, atributos_tecnico, tipo_atributo y menus; únicamente columnas enumeradas en SQL | Lectura de catálogo/publicación, sin IAM ni escritura de negocio. La revisión de columnas no autoriza futuras ampliaciones implícitas |
| RLS | Diez tablas con RLS habilitado y políticas SELECT h1_lectura para lector | Empresas: id1 activo/no eliminado; productos: empresa1 activo/no eliminado; menús: empresa1, producto, visible/activo/no eliminado, submenú activo. Demás registros activos y, si existe baja lógica, no eliminados |
| Alcance de empresa | Empresa1 fija; entrada no acepta empresa/actor/SQL/tabla. Categorías unidas a producto de empresa1; menús de esa empresa | Políticas de categorías/asociaciones no contienen por sí solas toda la restricción de empresa: el contrato SQL y sus joins son parte indispensable de la barrera. No conceder login al lector ni acceso directo a estas tablas |
| Publicación | Producto/categoría activos; detalle y atributos condicionados por menú publicado; marcas explícitas activas y autorizadas por producto_marca | El listado conserva categorías con detalleDisponible=false y atributos vacíos aunque no tengan detalle habilitado, igual que la API actual. “Menú oculto” no significa categoría secreta. Revisar esa regla si se quiere confidencialidad adicional; no cambiarla silenciosamente |
| Función auxiliar | cc_h1.decimal_v1(numeric), INVOKER, IMMUTABLE STRICT, propietario lector, solo EXECUTE del propietario; esquema privado sin USAGE anon/authenticated | Solo convierte numéricos a texto del DTO; no consulta tablas ni acepta SQL. El lector puede ejecutarla dentro del definer; el público no directamente |
| search_path | Ambas funciones fijan pg_catalog; tablas y auxiliar con esquema explícito; sin SQL dinámico | No busca funciones de usuario en public. pg_temp puede preceder para relaciones/tipos según PostgreSQL; los accesos de aplicación están cualificados, por lo que no dependen de nombres temporales sin esquema |
| EXECUTE actual | ACL explícita: lector propietario, anon, authenticated y cc_operativo_runtime. Sin PUBLIC ni service_role explícitos | **RPC accesible desde internet** con acceso público del proyecto. No hace falta sesión Node; authenticated no aporta autorización empresarial adicional, obtiene la misma proyección pública. No guardar claves privilegiadas en navegador |
| Tiempo | proconfig contiene statement_timeout=5s; authenticator tiene statement_timeout/lock_timeout=8s | Configuración observada, no prueba de cancelación efectiva: SET dentro de función no acredita un límite iniciado antes de la sentencia. Tampoco el rol autenticador representa necesariamente los overrides del rol HTTP ni la conexión SQL runtime. Medir cancelación aislada por camino si se autoriza; no aumentar límites |
| Superficie restante | anon no tiene USAGE cc_catalogo; helper no público; esquemas y firmas explícitos | Denegación de tabla interna no sustituye revisar todo el JSON devuelto. Campos publicados, imágenes y texto siguen siendo datos públicos bajo contrato existente |

Las advertencias **0028 anon_security_definer_function_executable** y **0029 authenticated_security_definer_function_executable** señalan esta misma función con dos clases de llamador; no son dos funciones defectuosas ni se declaran falsos positivos. El motivo técnico del definer es exponer un DTO estable sin grants de tablas a esos roles; convertirlo simplemente a INVOKER rompería el acceso o exigiría abrir privilegios adicionales. Propietario mínimo, RLS y search_path reducen riesgo, pero queda ejecución pública sin protección de consumo y dependencia del código de publicación/joins. **No acepto ese riesgo por el propietario ni cambio grants para silenciar el asesor.**

### Evidencia existente frente a comprobaciones pendientes

- **Ya realizado:**60assertions sobre PostgreSQL efímero con fixtures sintéticos; equivalencia de cinco consultas por las tres variantes remotas; seis entradas HTTP inválidas y rechazo de esquema privado; roles y ACL revisados; denegaciones/publicación/otra empresa y cambios de fixtures probados en aislado. Independencia de consulta probada en Edge aislado y con API piloto detenida de verdad. No Chrome conectado.
- **Esta continuación:** inspección de implementación y metadatos remotos de permisos, RLS/propietarios, columnas y auxiliar; fuentes oficiales. No nuevas mediciones, envíos, fixtures, cortes de servicio ni pruebas de carga.
- **Pendiente:** revisión manual H1; JWT authenticated real por HTTP (la comprobación de rol SQL no lo sustituye); pruebas de no elusión/429/concurrencia y cancelación efectiva del control elegido; verificación de todas las rutas GET/POST/HEAD permitidas; revisión de cambios futuros de ACL/políticas; integración completa React y rendimiento inicial consistente. No se crean registros privados/no publicados en ensayo para repetir negativos: fueron fixtures aislados y revisión del predicado, no una prueba exhaustiva remota de todos los estados.
- La igualdad del corte64categorías no certifica escenarios futuros ni convierte el conjunto activo del propietario en fixture. Mantener pruebas de DTO/publicación como protección de cambios SQL; sin reabrir guardados ya aprobados.

### Qué sigue necesitando Node

Inspección de `src/frontend/features/publico/api/cliente-marco-publico.ts`, `cliente-catalogo-publico.ts`, `presentation/vista-publica.tsx`, `detalle-catalogo-publico.tsx`, `gama-categoria-publica.tsx` y clientes públicos de CMS/Catálogo/Comercial. Las llamadas son condicionales y pueden tener varias páginas; esta lista no implica que todas ocurran en cada apertura.

| Petición de página/recorrido | Dependencia vigente y efecto de caída Node |
|---|---|
| /api/publico/commercial/empresa; /api/publico/cms/configuracion; /api/publico/cms/menus; /api/publico/cms/footer | Marco común, Promise.all. En apertura sin datos en caché, una falla impide obtener el marco: vista-publica muestra “No se pudo cargar el sitio” y Reintentar; ni disponer del DTO directo de categorías reconstruye menú/footer/configuración |
| /api/publico/cms/secciones | Inicio, además del marco. No forma parte de H1; una falla de esa carga también rechaza el marco de Inicio |
| /api/publico/catalogo/productos y /api/publico/catalogo/productos/:slug | Listado/detalle de producto y resolución de determinadas rutas/aliases CMS. No sustituidos por H1; no se obtiene ese contenido nuevo con Node caído |
| /api/publico/catalogo/categorias | **También sigue Node en el frontend habitual**: listado/búsqueda/detalle usan clientes actuales. Solo el comparador puede elegir RPC directa. No se cambió ese consumidor |
| /api/publico/catalogo/categorias/:id/gama | Tabla técnica, carga diferida. Con marco/detalle ya disponibles, muestra error de gama y Reintentar, no tabla completa; la RPC H1 devuelve categorías/marcas/atributos, no gamas |
| /api/publico/cms/registros y clientes de contenido; /api/publico/commercial/sucursales; otras consultas de soluciones | Según ruta institucional/solución/sucursal. Permanecen Node y fallan sus estados de contenido si no están ya disponibles. No se añadieron al piloto |
| POST /api/publico/commercial/contactos y /suscripciones | Acciones del formulario/footer, no lecturas automáticas del piloto. No funcionan sin Node; no se probaron ni enviaron mensajes en esta revisión |
| Imágenes/recursos | URLs públicas Storage ya pueden descargarse sin Node backend; no recuperan por ello el texto/marco/gama. Referencias heredadas a endpoints locales, si aparecen, siguen dependiendo de Node. Assets estáticos requieren su servidor disponible, aunque puedan alojarse sin runtime Node |

La caché pública de promesas tiene TTL15s tras resolver; puede permitir alguna navegación con contenido previo, no es modo offline ni garantía de continuidad. Si se reconsulta y falla, el marco se descarta por el manejador de error. No prometo que una página previamente abierta desaparezca inmediatamente al detener Node ni que siga funcionando indefinidamente. La independencia real ensayada fue **API piloto3016** frente a comparador estático4186; el proceso local que sirve los assets también usa Node, pero no el backend de negocio. No demuestra autonomía de toda la web, Auth, CMS, escritura o hosting Plesk.

### Cerrar el acceso de evaluación sin borrar el piloto

**Propuesta operativa futura, NO ejecutada ni autorizada por esta continuación.** Parar el comparador, borrar la clave publicable local, CORS o sacar el enlace del frontend no revocan la RPC. No revocar claves de todo el proyecto ni modificar grants de otras funciones.

Tras decisión/coordinación y comprobación de firma/ACL actuales, un administrador autorizado puede deshabilitar llamadas públicas nuevas así:

```sql
BEGIN;
REVOKE EXECUTE ON FUNCTION public.cc_h1_categorias_v1(jsonb)
  FROM PUBLIC, anon, authenticated;
NOTIFY pgrst, 'reload schema';
COMMIT;
```

Esto conserva EXECUTE de cc_operativo_runtime para Node→RPC si se decide conservar ese camino. Para deshabilitar **también** las invocaciones nuevas del runtime del piloto, añadir en esa misma intervención:

```sql
REVOKE EXECUTE ON FUNCTION public.cc_h1_categorias_v1(jsonb)
  FROM cc_operativo_runtime;
```

Ordenar el segundo REVOKE antes del COMMIT del procedimiento si se quiere aplicar todo atómicamente. Propietario y administradores siguen teniendo autoridad de BD; no es una prohibición al administrador. La revocación no cancela una consulta ya admitida/en ejecución: finalizar evaluación coordinadamente y verificar actividad propia, sin cortar operaciones ajenas.

Verificación posterior requerida: consultar ACL y has_function_privilege para anon/authenticated/runtime, inspeccionar posibles herencias/nuevas sobrecargas/wrappers; intentar la RPC mediante HTTP anónimo y JWT normal real, esperando denegación sin datos (código exacto según PostgREST/caché); si runtime se conserva, verificar su SELECT autorizado y que la API habitual anterior sigue igual. No basta inspeccionar ACL explícita si otro grant heredado permite ejecutar. Volver a habilitar anon/authenticated requeriría decisión expresa y revisión del control de consumo; no reejecutar toda la migración como método de apertura. `pilots/h1/revertir.sql` elimina los recursos H1 si se quiere retirar por completo; probado antes solo en aislado, no ejecutado remoto, y no necesario para cerrar EXECUTE.

### Fuentes oficiales y cierre documental

Consulta06/11/2026: [seguridad Data API y ejemplo db_pre_request](https://supabase.com/docs/guides/api/securing-your-api), [funciones y privilegios](https://supabase.com/docs/guides/database/functions), [rate limiting Edge con Redis](https://supabase.com/docs/guides/functions/examples/rate-limiting), [PostgreSQL17 CREATE FUNCTION / definer](https://www.postgresql.org/docs/17/sql-createfunction.html), [search_path y statement_timeout](https://www.postgresql.org/docs/17/runtime-config-client.html), avisos [0028](https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable) y [0029](https://supabase.com/docs/guides/database/database-linter?lint=0029_authenticated_security_definer_function_executable). Changelog oficial revisado; su endpoint Markdown no pudo leerse con el lector web (tipo no admitido), se consultó [HTML](https://supabase.com/changelog). No se aplicaron novedades ni cambios funcionales.

Esta propuesta conserva los resultados anteriores y pendientes técnicos generales, pico histórico, primera carga, seguridad, restauración BD+Storage y compatibilidad Plesk. No hay nuevas pruebas funcionales/build por cambio exclusivamente documental. Servicios conservados, sin iniciar ni detener procesos. H1 y E8.5 abiertos: esperar decisión del propietario.

## Resultado de C85-4 / H1 — piloto aislado, pendiente de decisión (06/11/2026)

Se ejecutan únicamente preparación, implementación aislada y comparación autorizadas de H1. **No se cambia el consumidor habitual, no se cierra E8.5 ni se inicia H2/H3/H4, otro alcance C85-4, I2 o E9.** La lectura directa permanece como variante de ensayo. Código del piloto en `pilots/h1/`; ninguna fuente funcional de `src/`, dependencia, configuración de sesión/correo o dato de negocio fue modificada.

### Preparación y contrato comprobado

Lectura actual: `LeerCategorias` → `PrismaPublicoEmpresa` + `PrismaPublicoCategorias` + `PrismaPublicoAccesoDetalle`. Empresa pública configurada1; producto y categoría activos/no eliminados; orden `orden,id`; límite1–100, offset0–10000; filtros `q`, `slug` y `productoSlug`; `hayMas` mediante un registro adicional. Las marcas requieren selección explícita activa en categoria_marca, vínculo activo producto_marca y marca publicable. Los atributos requieren asociación, atributo y tipo activos; la relación Prisma también empareja `tipo_dato`, conservado expresamente en SQL.

Regla CMS conservada: se calcula la página antes del filtro de detalle; sin menú de producto activo/publicado con submenú activo se ocultan atributos y `detalleDisponible=false`; una búsqueda por slug descarta esas categorías, manteniendo el `hayMas` original. No se corrigió ni reinterpretó ese comportamiento dentro del piloto. Empresa no publicable devuelve404; ausencia de coincidencias es una página vacía, no error.

Configuración efectiva leída en el ensayo: PostgreSQL17.11, región `sa-east-1`, proyecto activo y plan de organización Free. RLS habilitada en las diez tablas requeridas, esquemas privados sin USAGE de anon y tablas sin SELECT de authenticated. Se contrastó la denominación real `cc_catalogo.tipo_atributo`; no se asumió el nombre plural. Configuración pgrst de esquemas no disponible por `current_setting`; la superficie pública se comprobó mediante llamadas reales a Data API, sin cambiar los esquemas expuestos del panel.

Respaldo actualizado previo: `backup/supabase/correas-center-supabase-2026-11-06T18-05-34-968Z-392848b0.dump`,1.367.265bytes, hash/índice/lectura completa verificados por el procedimiento existente. Es privado, no versionado; no se restauró sobre ninguna BD. Se conserva la dependencia general de restauración integral aislada del respaldo definitivo BD+Storage. H1 no modifica binarios Storage ni referencias de archivos.

### Implementación y permisos

Migración aditiva remota **`20261106181743_h1_lectura_categorias_v1`**, en el proyecto nuevo exclusivamente. Definición trazable: `pilots/h1/categorias-v1.sql`; reversión: `pilots/h1/revertir.sql`. No migración de tablas de negocio ni cambio de modelos Prisma; se mantiene `prisma7.config.ts`.

La RPC `public.cc_h1_categorias_v1(p jsonb)` devuelve el contrato completo, fija empresa1 y valida campos/paginación/rutas. No acepta actor, empresa arbitraria, SQL, destinatarios ni nombres de tabla. Propietario `cc_h1_reader`, sin login, superusuario, BYPASSRLS, creación ni permisos de escritura. Grants SELECT por columnas y políticas de lectura sobre las diez relaciones necesarias; helper decimal en esquema privado `cc_h1`. Los roles cliente solo reciben EXECUTE de la RPC pública, no USAGE/SELECT de los esquemas/tablas internos. El helper no es ejecutable por anon. No membresía del lector para runtime. Subsiste únicamente la capacidad administrativa de gestión de postgres, con ADMIN true, INHERIT false y SET false, comprobada tras aplicar; no es una identidad web.

La primera aplicación fue rechazada al transferir propiedad al rol nuevo. Se comprobó rollback completo: ni rol, esquema ni función existían antes del reintento. La migración final concede temporalmente al migrador la capacidad necesaria para transferir propiedad y la revoca en la misma transacción; también revoca CREATE sobre public al lector. No se dejaron permisos generales para facilitar el despliegue.

Tres variantes sin fallback: consultas actuales en Node; Node→RPC SQL con el mismo rol runtime; frontend→Data API/RPC con clave publicable. El servidor piloto3016 es independiente, no importa `app.ts`, no crea sesiones ni programa correo. El frontend4186 tiene configuración pública estática propia y sirve las mismas tarjetas/controles en las tres variantes. Es un **comparador común**, no un rediseño ni una copia completa de la página React habitual. Sus artefactos quedan en `backup/fase85/h1-20261106`, fuera de Git y de release/plesk.

### Equivalencia, seguridad y actualización

| Evidencia | Resultado y límite |
|---|---|
| PostgreSQL efímero PGlite real |60comprobaciones:135categorías sintéticas más dos de otros alcances, paginación, empate de orden, filtros/slug, marcas no asignadas/inactivas, visibilidad CMS, valores decimales/exponenciales/texto/booleano, estados y empresa. Sin datos/dumps reales |
| Actualización | Mutaciones solo de fixtures efímeros: nombre, vínculo de marca, menú y estado de producto se reflejan en la siguiente lectura actual/RPC. Sin caché nueva. No se ensayan guardados reales sobre categorías del propietario ni se presenta esto como una prueba nueva de toda administración |
| Permisos negativos aislados | anon y authenticated ejecutan solo lectura pública; SELECT/UPDATE de tablas y acceso a menús internos rechazados. Entradas adicionales, empresa/actor arbitrarios, nulos, límites y rutas inválidas rechazados |
| Ensayo remoto, solo lectura |5consultas representativas comparadas por las tres variantes, incluyendo página completa, offset, ausencia, nombre y slug real: igualdad exacta de DTO. Corte observado64categorías/75.993bytes, hash canónico igual. No usar64 como conteo permanente del sitio |
| API remota negativa |6entradas inválidas400 y acceso al esquema privado por Data API406. Privilegios efectivos remotos: cliente sin acceso IAM/esquema privado, lector sin INSERT/UPDATE/DELETE en todos los contextos. No se usó una sesión personal para probar HTTP authenticated; ese rol se verificó en SQL y en aislado |
| Manejo de error | Traducción del error Prisma/driver PT404 a error de empresa pública comprobada en PostgreSQL aislado; detalles inesperados no se serializan en la API Node del piloto. Error de red/503 inducido en navegador visible y sin fallback; no se disfraza de ausencia |
| Asesor Supabase | Dos WARN nuevos por EXECUTE público de SECURITY DEFINER, intencionales por el diseño de API acotada: [anon/0028](https://supabase.com/docs/guides/database/database-linter?lint=0028_anon_security_definer_function_executable) y [authenticated/0029](https://supabase.com/docs/guides/database/database-linter?lint=0029_authenticated_security_definer_function_executable). Propietario mínimo, search_path fijo, proyección cerrada y RLS revisados. **No se informa resultado sin advertencias** ni se cambia a postgres/BYPASSRLS para quitarlas |

Las pruebas SQL usan el esquema necesario del repositorio y fixtures efímeros; no son una restauración completa de todos los constraints del proyecto ni certifican cada operación de negocio. La comparación remota utiliza datos públicos vigentes y no produce escrituras de negocio. No se tocaron marcas, gamas, imágenes, usuarios, permisos IAM, auditoría histórica ni secretos de otros consumidores.

### Rendimiento medido y limitaciones

Windows local + BD remota de ensayo. Pool5 igual al configurado en el backend habitual, orden rotatorio y cinco muestras por variante; mismo contrato de64registros/75.993bytes, sin caché añadida. Caracterización previa con pool1 se conserva aparte y se excluye de esta comparación final porque no representaba la configuración habitual.

| Recorrido de API | Mediana ms | Rango ms | Consultas emitidas por Node |
|---|---:|---:|---:|
| Node→consultas actuales |698|690–837|10|
| Node→RPC por SQL |344|129–346|1|
| HTTP Data API directo (desde herramienta Node, sin API3016) |209|140–341|0en el backend Node; sí hay ejecución en PostgreSQL|

Un EXPLAIN ANALYZE de la RPC remota dio17,306ms de ejecución servidor y0,038ms de planificación (una muestra caliente, no distribución ni caso peor). Las duraciones de eventos Prisma incluyen driver/red y se solapan: su suma **no equivale a tiempo de CPU SQL ni se compara directamente con tiempo de pared**. No se midió por separado cada adquisición de conexión ni cada consulta interna de la función. La reducción de viajes es demostrada; la distribución exacta de todo el tiempo restante no lo es.

Edge aislado real, desarrollo: tres primeras aperturas con contextos nuevos por variante y tres navegaciones posteriores a Rodamientos, intercalando el orden. Contenido útil medido cuando las tarjetas con datos ya están en DOM; completo cuando termina la decodificación observada de imágenes. Estos tiempos parten de la consulta del comparador, después de cargar su configuración; la navegación completa se registra separadamente. No son tiempos de la página React habitual ni de toda su gama técnica.

| Variante | Primera consulta→DOM útil: mediana/rango ms | Primera consulta→imágenes: mediana/rango ms | Navegación posterior→DOM útil: mediana/rango ms |
|---|---|---|---|
| Actual |1632 /1075–1934|2618 /2001–3096|731 /724–757|
| Node→RPC |2228 /361–7182|3088 /1176–8272|378 /269–582|
| Directo |376 /324–840|1812 /1002–2472|241 /211–426|

Navegación inicial observada hasta resultado completo (incluye carga del documento/JS/configuración y espera de observación): mediana2766ms actual,3233ms Node→RPC y1961ms directo. Recursos observados26por muestra. El outlier RPC de7182ms hasta datos se conserva: **no demuestra una mejora consistente de primera apertura para Node→RPC**, no se atribuye a una causa sin correlación y no se confunde con el pico histórico3min. Sin bucles adicionales para forzar un resultado favorable.

Compilado del mismo comparador, una muestra funcional por variante: consulta→DOM útil/completo actual2836/5323ms, Node→RPC268/2415ms, directo963/1775ms. Navegación posterior886/257/334ms a datos. Recursos25/24/24. Muestra insuficiente para una conclusión estadística; **no comparar estas cifras con Vite para afirmar optimización de código o compatibilidad Plesk**. Se inspeccionaron capturas1440/390 de las tres variantes, sin desborde móvil, datos e imágenes reales. No Chrome conectado; CUA/IAB falló con kernel assets/os error3 y no se eludió.

Una primera pasada de navegador terminó las lecturas pero falló en la aserción de mensaje de red del control negativo. Se corrigió el mensaje del comparador y se repitió una vez con persistencia de evidencia incluso ante fallo. La pasada final registra7controles adicionales por modalidad, cero pageerror, y separa los503/bloqueos simulados de lecturas reales. No hubo pruebas repetitivas sin hipótesis ni cambios al portal para acomodarlas.

### Independencia real, coste y decisión recomendada

1. Bloqueo de red en navegador hacia toda la API3016: lectura directa y Mostrar más funcionan sin peticiones a ese backend; la variante actual falla explícitamente. Es fallo inducido de red, no un proceso detenido.
2. Prueba adicional **sin interceptación**, con el proceso real de la API H1 detenido: frontend estático compilado4186 carga12categorías y pagina; cero solicitudes a3016 en modo directo. Al seleccionar actual, falla por falta real de API, sin fallback. No se detuvieron3003/4175. La API del piloto se vuelve a iniciar solo para facilitar revisión.
3. Esto demuestra independencia de la **consulta del piloto**, no de la página completa. `cliente-marco-publico.ts` todavía requiere empresa, configuración, menús, footer y secciones de Inicio; `cliente-catalogo-publico.ts` requiere productos/detalles y la gama usa su API Node. La caché pública habitual TTL15s se conserva sin cambios; el comparador no la utiliza. Tampoco demuestra independencia de la disponibilidad de Supabase o de su CDN.
4. Plan Free y región verificados por API de gestión, sin contratación/cambio. Lecturas HTTP Data API no son invocaciones Edge; este piloto no añade funciones Edge, colas ni jobs. Traslada composición a CPU/IO de PostgreSQL y aumenta superficie operativa: función/versionado, rol/grants/policies, contratos, doble adaptador de ensayo, pruebas y rollback. No se obtuvo consumo facturado por operación ni coste marginal exacto: no se promete ahorro. Sin nuevas dependencias.
5. **Brecha antes de promoción:** el límite por IP de Fastify120/min no acompaña al acceso directo Data API. Validación/límite100 y offset10000 no equivalen a control de frecuencia. Resolverlo o aceptar otro criterio requiere una decisión específica antes de promover/ampliar; no se añadió pre_request global, tabla contadora, proveedor o infraestructura para forzar paridad. Las advertencias de definer también deben aceptarse/revisarse con el diseño concreto.

Recomendación: **conservar el piloto como variante de ensayo para revisión**, sin activar por defecto ni ampliar recursos. Hay equivalencia de los casos probados, menor tiempo de API en estas muestras e independencia real de esa lectura; no una mejora integral de primera carga, una certificación de seguridad completa o una justificación para retirar Node. La promoción no cumple todavía todas las garantías operativas por el control de frecuencia y las limitaciones de medición señaladas. El propietario decide conservar o descartar H1 antes de cualquier ampliación. Pico3min, seguridad/expiración, recuperación4175 completa, restauración definitiva BD+Storage y Plesk/HTTPS siguen pendientes.

### Recuperación, verificación y revisión manual

Rollback probado en PostgreSQL aislado: se retiran función/helper/policies/rol H1 y se mantienen intactos los137registros sintéticos. **No se ejecutó rollback remoto**. Seleccionar actual/detener piloto vuelve al comportamiento anterior sin restaurar datos; retirar DDL exige revisar consumidores y aplicar únicamente `revertir.sql`, no restaurar un dump antiguo ni usar DROP sobre esquemas de negocio.

Verificaciones:60comprobaciones PostgreSQL aisladas; comparación/negativos remotos; Edge aislado desarrollo y compilado; prueba con API piloto realmente detenida; tipos de `pilots/h1/tsconfig.json`, lint dirigido y sintaxis de scripts; `pnpm build` aprobado,156versiones/integridades idénticas y auditoría de `release/plesk` sin conexión real. El piloto no se incorpora al paquete habitual ni contiene claves privilegiadas. Los cambios posteriores de manejo de errores están aislados en `pilots/h1`, comprobados por tipos/lint/regresión; no alteran el build de `src/` ya verificado. No se reabren pruebas aprobadas de C85-1 ni guardados del propietario.

Revisar `http://127.0.0.1:4186/`: cambiar entre los tres recorridos, consultar `rodamientos` en Producto, buscar por nombre, limpiar y usar Mostrar más. Deben coincidir categorías/marcas/atributos y distinguir error de vacío. Es comparador público separado, sin login ni guardados. Arranque, límites y comandos en `pilots/h1/README.md`; resultados/capturas/backup y claves publicables de prueba fuera de Git. C85-4/H1 **implementado y comparado en ensayo; pendiente de decisión/revisión humana**, no aprobado por esta entrega.

## Planificación aprobada — C85-4 / H1 (06/11/2026; antecedente, ejecución documentada arriba)

Se incorpora únicamente H1, piloto de lectura pública de categorías con marcas y atributos, como unidad del volumen existente **C85-4 — Acabado público y preparación de verificación final**. No se crea otro entregable. Alcance, etapas A–C, dependencias, aceptación y reversión quedan en la [referencia única del plan](FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md#incorporación-aprobada-al-plan--c85-4--h1-06112026), relacionada con el [informe de viabilidad](VIABILIDAD-ARQUITECTURA-HIBRIDA-SUPABASE.md).

**Planificado, no iniciado; esperar orden expresa para ejecutarlo.** La aprobación no habilita todo C85-4, H2/H3/H4, ampliación de C85-3, I2 o E9/E10. Se preservan arquitectura actual y plan Plesk. La variante directa será de ensayo hasta revisión; se compararán consultas actuales, Node→RPC y Frontend→RPC sin detener Node habitual ni confundir una consulta independiente con toda la página. Solo documentación en esta continuación, sin pruebas/build, consultas remotas, migraciones ni cambios funcionales, datos o servicios. E8.5 y pendientes generales siguen abiertos.

## Estado vigente — imágenes elegidas por el propietario y retirada NJ + HJ (04/11/2026)

El propietario confirma autorización de imágenes con Schaeffler y SKF y las certificaciones/distribución mencionadas; se registra su declaración, sin pedir ni versionar documentos privados. Posteriormente proporciona siete enlaces exactos y ordena ignorar Browser Use. Esos enlaces sustituyen la selección anterior del agente: NU, N, NJ, NUP, SL, SL0… y NN, sin IA ni nuevas reconstrucciones. También ordena retirar NJ + HJ. No se añade SKF a producto_marca/categoria_marca ni se modifican las marcas disponibles.

Aplicadas las siete imágenes recibidas como seis referencias de familia en categoría10, gama13: NU y N se disponen juntas con sus etiquetas porque comparten grupo. Se conservan originales descargados y SHA; únicamente conversión a PNG, disposición en fondo blanco y etiquetas exteriores, con reducción de NU para igualar paneles. No se redibuja, inventa, completa ni amplía artificialmente ninguna pieza. Resoluciones originales: NU600×600; N/NJ/NUP/NN447×447; SL546×546; SL0…300×300. Los enlaces con extensión.png devolvieron JPEG, validado por contenido y normalizado por servidor; no se deduce formato por extensión.

| Grupo vigente | Familia | Imagen asignada según elección del propietario |
|---|---|---|
|49|Rodamientos libres|NU + N, dos originales etiquetados, una referencia compartida por familia|
|50|Rodamientos de apoyo|NJ|
|51|Fijos con disco lateral|NUP|
|54|Series SL de una hilera|Enlace «SL» facilitado|
|55|Series SL de dos hileras|Enlace «SL0…» facilitado|
|56|Serie NN|Enlace «NN» facilitado, sin cambiar su serie NN30… existente|

Fuentes directas oficiales aportadas: [NU, SKF](https://cdn.skfmediahub.skf.com/api/public/0901d1968080984a/png_highpreview/0901d1968080984a_png_highpreview.png) y [SL, SKF](https://cdn.skfmediahub.skf.com/api/public/crop/0901d196805f883d/1_1_0/0901d196805f883d_1_1_0.png). N/NJ/NUP/SL0…/NN son miniaturas Google elegidas expresamente por el propietario; no se presentan como archivos descargados directamente del fabricante ni como fuente independiente de especificaciones. Se conserva su procedencia exacta en recibo privado. Los originales candidatos investigados antes quedan fuera de esta asignación y no se atribuye a Browser Use la selección actual. La confirmación de autorización del propietario resuelve el pendiente de permiso anterior; no es una auditoría contractual realizada por el agente. Se respetan las marcas/avisos presentes en los píxeles.

Retirada expresa NJ + HJ mediante flujo de aplicación: grupo52, filas205/206/207/208/209 (NJ2…-E + HJ; NJ3…-E + HJ; NJ4 + HJ; NJ22…-E + HJ; NJ23…-E + HJ),5celdas retiradas por PUT auditado y bajas lógicas posteriores. Consultado estado vigente antes de escribir, versiones en cada acción y recibo antes/después privado. Histórico y auditoría conservados; no borrado físico ni retirada de objetos Storage. Verificados filas restantes, columnas y valores intactos; resultado público31series/6familias, sin HJ/LSL/ZSL. El manifiesto scripts/datos-series-rodamientos-e85.json archiva NJ+HJ como retiro, no lo vuelve a cargar; corte activo total Rodamientos297series/63grupos. Los conteos históricos302/64 y304/65 se conservan como cortes anteriores.

Carga real de6PNG por endpoint administrativo existente y asociación con versión fresca/permiso catalog.categorias.manage. Hash del archivo normalizado en Storage verificado antes de asociar; comparación antes/después de asignación mantiene filas, columnas y celdas exactamente. Persistencia pública y administrativa confirmada. Sin enlaces externos directos en el frontend; referencias estables del Storage de ensayo nuevo. Sin cambios de código, esquema, permisos, autenticación, roles o reglas de guardado. Con6familias el selector Familia no aparece según su umbral preexistente de más de6; la búsqueda continúa disponible.

Evidencia real Edge aislado (no Chrome conectado; sin Browser Use tras instrucción del propietario):1440/1920/320/390,6imágenes decodificadas y sin deformación/desborde,31series, búsqueda HJ sin resultados/NJ5resultados, ampliación con Enter y recarga.24previsualizaciones administrativas (6×claro/oscuro×1440/390) con URL y foto exactas, cierre sin guardar. Cero pageerror; cuatro entradas Tawk/CORS previas y401 de comprobación de sesión inicial seguido de login correcto, sin ocultarlas. No se ensayan guardados adicionales sobre registros reales: las escrituras realizadas son las imágenes permanentes y la retirada solicitadas, no fixtures.

Originales, URLs, SHA, permisos declarados, recibos y galería: backup/fase85/cilindricos-enlaces-propietario-20261104/galeria-originales.html; fuera de Git. La galería utiliza los mismos archivos asignados. No hubo generación de imágenes IA ni nuevas búsquedas de imágenes tras recibir los enlaces. La investigación previa de esta continuación encontró Browser Use sin créditos; no se contrató ni activó nada y sus resultados no condicionan esta selección. Recuperación requiere versión actual y flujo autorizado por referencia; nunca restaurar BD antigua ni reactivar imágenes IA rechazadas. NJ+HJ permanece retirado salvo una nueva decisión del propietario; historial conservado para auditoría.

Verificación de JSON/manifest y recorridos reales pertinentes realizada; no build, tipos o suites de código repetidas porque solo cambian contenido, referencias y documentación. Servicios3003PID41904/4175PID42572 conservados, sin HMR/reinicio/pausa necesaria. Sesiones propias cerradas, no sesiones globales. Revisión visual/experta de esta selección pendiente, no se declara certificación técnica por las pruebas de carga. E8.5 abierto y restantes pendientes generales intactos; sin otros lotes, I2/E9, correos, Plesk/producción, push o merge. docs/** ajenos y archivos privados excluidos.

Revisar http://localhost:4175/products/rodamientos/rodillos-cilindricos y /portal/catalogo/categorias/10/gama → Estructura. El superadministrador puede ver NJ+HJ/LSL/ZSL como eliminados históricos, sin presencia pública.

## Estado vigente — rechazo técnico y originales de fabricante (04/11/2026)

El propietario comunica rechazo del experto a TODAS las imágenes generadas de Rodillos Cilíndricos y ordena usar originales SKF/FAG, sin nuevas generaciones. Esta decisión sustituye la aceptación anterior del estilo NU; las comprobaciones de carga/encuadre anteriores NO acreditan corrección técnica. Retiradas mediante API las siete referencias IA de categoría10/gama13, grupos49/50/51/52/54/55/56, únicamente tras comprobar que eran las imágenes propias rechazadas. Versión vigente y auditoría conservadas; objetos/recibos retenidos sin borrar Storage. Filas, columnas y celdas idénticas antes/después;36series/7familias permanecen. La vista vuelve a mostrar nombres de familia, sin imágenes engañosas; no se restauran esquemas antiguos también no aprobados.

Investigación pública real en Browser Use y Edge aislado (no Chrome del propietario). CUA/IAB volvió a fallar con «failed to write kernel assets… ruta no encontrada, os error3»; no se eludió. Browser Use tardó más que el plazo solicitado y terminó correctamente; no se confundieron sus esperas incompletas con fallo o verificación. Su informe localizó SVG originales SKF y PNG oficiales Schaeffler. Edge aislado verificó las páginas, alt y URLs de NU/N/NJ/NUP/NJ+HJ y permitió conservar5SVG originales para revisión privada, con SHA y rasterización fiel de revisión, sin dibujar ni generar contenido. Son esquemas originales de fabricante, no se presentan como renderings3D. La ficha SKF de producto y el portal de husillos Schaeffler devolvieron páginas parciales; no se dan por imágenes verificadas las ausentes.

| Familia | Fuente original localizada | Estado |
|---|---|---|
|NU/N|[SKF, diseños y variantes](https://www.skf.com/us/products/rolling-bearings/roller-bearings/cylindrical-roller-bearings/single-row-cylindrical-roller-bearings/designs-and-variants); SVG095793f2e33a764a/09077767e53d0248|Originales privados verificados por página y alt; publicación pendiente de permiso|
|NJ|Misma página SKF; SVG099c0c7a72278f4f|Original privado verificado; permiso pendiente|
|NUP|Misma página SKF; SVG09ac084ee0144c43|Original privado verificado; permiso pendiente|
|NJ + HJ|Misma página SKF; SVG094ca2438a89fb4a, alt NJ design with angle ring|Original privado verificado; permiso pendiente|
|SL18/SL19|[SL182222](https://medias.schaeffler.de/en/product/rotary/rolling-and-plain-bearings/roller-bearings/cylindrical-roller-bearings/sl182222-a/p/375651), [SL192312](https://medias.schaeffler.de/en/product/rotary/rolling-and-plain-bearings/roller-bearings/cylindrical-roller-bearings/sl192312/p/375877), CDN oficiales00007DC6/001B4CCD|Browser Use verificó fichas e imágenes; no descargadas/publicadas; permiso y validación final pendientes|
|SL02/SL1850/SL01/SL04-PP|[Catálogo oficial Schaeffler](https://medias.schaeffler.de/en/plp/CylindricalRollerBearings?view=information&productGroup=%2FROTARY%2FRollingBearings%2FRollerBearings); fichas con IDs376502/1693616/376861/377205 y PNG00007DB5/00007DFC/00007DD3/001B5112|Candidatas oficiales verificadas por Browser Use; no publicadas; permiso y revisión final pendientes|
|NN30|[SKF, catálogo superprecision](https://cdn.skfmediahub.skf.com/api/public/0901d19680495562/pdf_preview_medium/0901d19680495562_pdf_preview_medium.pdf), página265 impresa, y portal Schaeffler de husillos|Referencia técnica localizada; imagen individual inequívoca aún pendiente, sin sustituir por NNU ni otro tipo|

El [folleto oficial Schaeffler PIZ](https://www.schaeffler.us/remotemedien/media/_shared_media/08_media_library/01_publications/schaeffler_2/brochure/downloads_1/PIZ_de_en.pdf) distingue diseños con jaula FAG y sin jaula INA. No se rebautizan series SL como FAG ni se crean equivalencias SKF. Fuentes, URLs y fichas privadas: backup/fase85/cilindricos-originales-20261104. Las imágenes retiradas quedan solo como evidencia de rechazo y no deben restaurarse como solución técnica sin revisión expresa.

Bloqueo real de publicación: [SKF, condiciones](https://www.skf.com/us/footer/terms-and-conditions) y [Schaeffler, condiciones sección4.1](https://www.schaeffler.us/us/meta/conditions_of_use/) exigen autorización escrita para copiar/reutilizar contenido. El folleto PIZ también exige permiso de reproducción. El permiso condicionado de imágenes de prensa no se aplica automáticamente al catálogo ni a uso comercial. Se preguntó al propietario si Correas Center dispone de autorización y su alcance; respuesta pendiente, sin asumir consentimiento por tiempo transcurrido. No se han cargado originales a Storage público ni enlazado CDN externos desde el sitio. Preparación concreta de candidatas preservada para continuar cuando se aclare permiso; no se afirma completada la sustitución.

API real confirmó retirada y persistencia. Edge aislado posterior1440/390:0imágenes IA visibles,36series,7títulos de familia y sin desborde. No guardados sintéticos, otros registros o asociaciones modificados; sesión propia cerrada. No código/migraciones/permisos nuevos, no generación de imágenes, no build ni suites repetidas por este cambio de datos/documentos. Servicios3003/4175 conservados, sin reinicios/HMR/pausa. E8.5 abierto; pendientes generales/Chrome, sin I2/E9, correos, Plesk/producción o push/merge. docs/** ajenos excluidos.

## Actualización — imágenes 3D de Rodillos Cilíndricos (03/11/2026)

Sustituidas únicamente las siete ilustraciones existentes de categoría10/gama13 por ilustraciones originales generadas con image_gen, siguiendo el estilo NU aprobado por el propietario: corte tridimensional, acero mecanizado, fondo blanco y sombra discreta. No son fotografías del inventario ni planos dimensionales. Las imágenes de otros tipos de Rodamientos y las restantes categorías no se ampliaron en esta unidad.

| Grupo | Familia | Imagen nueva |
|---|---|---|
|49|Rodamientos libres|NU y N; rebordes exteriores en NU e interiores en N|
|50|Rodamientos de apoyo|NJ, una hilera y reborde interior unilateral|
|51|Fijos con disco lateral|NUP, disco lateral separado|
|52|Con anillo angular lateral|NJ + HJ, collar angular|
|54|Series SL de una hilera|Vistas SL18 y SL19, sin jaula|
|55|Series SL de dos hileras|Vistas SL02, SL1850, SL01 y SL04-PP, sin jaula|
|56|Serie NN|NN30, dos hileras con jaulas|

La revisión visual del agente descartó una primera vista N que repetía los rebordes de NU; la corrección seleccionada distingue el aro guía. También se retiró de la propuesta SL02 un saliente generado ajeno a su construcción. Son representaciones orientativas de familias; no se incorporan medidas, equivalencias ni referencias comerciales nuevas. Se mantienen las fuentes técnicas documentadas en la unidad anterior y los datos editables.

Carga y asociación por API habitual de administración, con autorización y versión vigente en cada escritura. Nuevos objetos UUID sin upsert; se conservan las siete referencias anteriores y sus objetos. Cada carga se verificó mediante SHA256 después de la normalización real del servidor y antes de asociarla; lectura administrativa y pública confirmó referencia persistente. Comparación completa antes/después: filas, celdas y columnas idénticas;36series/7familias, LSL/ZSL sigue retirado. No cambios de código, esquema, permisos, marcas, descripciones o asociaciones. Sin reinicios/HMR/pausa de edición, ni registros sintéticos necesarios. Sesiones propias cerradas, sin cierres globales. Si hubiera conflicto de versión o cambio de imagen concurrente se detiene la asociación, sin restaurar datos antiguos.

Originales generados, PNG optimizados (lado máximo960px, proporción conservada), prompts, manifiesto SHA, recibos antes/después y galería de comparación quedan privados en backup/fase85/cilindricos-3d-20261103. Galería: galeria-comparacion.html; no se versionan activos persistentes o manifiestos privados. Recuperación selectiva: consultar recibo anterior, leer versión actual y reponer solo imagen de la familia por API; conservar objetos nuevos/anteriores hasta revisar referencias, sin restaurar BD ni limpiar Storage globalmente.

Verificación real Edge aislado: cuatro anchos1440/1920/320/390, siete imágenes decodificadas, proporción y contención correctas,36series, búsqueda NJ, ampliación con Enter y persistencia tras recarga.28previsualizaciones administrativas (7familias × claro/oscuro ×1440/390) con cierre sin guardar y referencias exactas; no se ensayan variantes sobre datos reales. Cero pageerror. Consola conserva4entradas de Tawk/CORS previas y1respuesta401 de la consulta de sesión anterior al acceso; el login posterior y todas las comprobaciones administrativas se completaron. No se declara consola global limpia. Chrome conectado continúa sin acreditar: se reutiliza fallback Edge autorizado tras bloqueo CUA/IAB documentado; no se repitió el intento de conexión.

No se repiten build, tipos o suites de código: únicamente imágenes, referencias persistentes y documentación, sin modificación funcional. Servicios3003PID41904/4175PID42572 conservados; salud directa/proxy y acceso200 al finalizar. El propietario puede seguir editando. Revisión humana de estas siete imágenes pendiente; aprobación anterior de NU acredita el estilo, no aprobación de todas las imágenes nuevas. E8.5 abierto y pendientes técnicos/producción intactos. Sin otros lotes, I2/E9, correos, Plesk, push o merge.

Ruta de revisión: http://localhost:4175/products/rodamientos/rodillos-cilindricos; ampliar cada imagen y comprobar filtro. Administración: http://localhost:4175/portal/catalogo/categorias/10/gama → Estructura → Grupos de filas → Editar. docs/** ajenos conservados y excluidos.

## Estado vigente — ilustraciones de Rodillos Cilíndricos (03/11/2026)

Piloto solicitado únicamente para categoría10, producto2, gama13. Retirados por API y baja lógica grupo53 «Series LSL y ZSL» y filas210/211 (LSL1923/ZSL1923), después de quitar sus dos celdas por flujo auditado. Historial y recibo anterior conservados; público36series/7familias. Total actual del manifiesto Rodamientos302series/64grupos;304/65 describe el corte histórico anterior, no un error ni permiso para restaurarlo.

Siete ilustraciones técnicas originales SVG→PNG, sin copiar fotografías de fabricante ni usar generación fotográfica: NU/N, NJ, NUP, NJ+HJ, SL18/SL19, SL02/SL1850/SL01/SL04…-PP y NN30. Esquemas de sección sin escala; no dimensiones, inventario ni equivalencias comerciales. Las familias mixtas muestran varios esquemas. Nombre conservado para búsqueda, administración, accesibilidad y fallback si falla imagen; público muestra imagen/código en lugar del título visible, con ampliación accesible. Ninguna otra categoría recibió imágenes.

Campo opcional grupos_filas_gama.imagen varchar2048, migración aditiva20261103160000_imagen_grupo_fila aplicada a local y cc_catalogo del ensayo nuevo, con respaldos verificados por SHA antes de intervenir. Sin cambios de permisos, Auth o prisma7.config.ts. API con permiso catalog.categorias.manage, versión/UoW/auditoría existentes; edición antigua sin imagen la conserva, null la retira; copia estructural conserva referencia. Selector en Estructura→Grupos de filas reutiliza CampoImagen y Storage públicos de Catálogo, adecuado para estas ilustraciones públicas. Objetos nuevos verificados por hash; originales SVG/PNG/manifiesto y referencias anteriores privados en backup/fase85/cilindricos-imagenes-20261103. No limpieza global de Storage.

Defecto relacionado comprobado: retirar una fila reordenaba mediante2escrituras por fila y agotaba10s/P2028 con38filas. Ahora2UPDATE parametrizados por conjunto, mismas2fases, alcance gama, bigint sin pérdida, comprobación de afectados y permutación. Se preservan transacción Serializable, bloqueo, versión, rollback y auditoría, sin elevar timeout. La primera eliminación503 no persistió; se reconcilió estado/versión antes de reintentar. Retirada y orden finales verificados por API; otros valores/columnas y campos de las filas preservados.

Verificaciones:29pruebas dirigidas (dominio/aplicación, repositorios y SQL real en PostgreSQL embebido PGlite, fallback JSDOM) y9de administración aprobadas; tipos y pnpm build aprobados,156versiones/integridades, paquete sin secretos ni conexión de build a BD. La prueba histórica de conflicto esperaba aviso dentro del modal, pero el conflicto global se presenta en la página: se ajustó el test a esa ubicación conservando comprobación del borrador/cierre/recarga, sin modificar ese comportamiento. Lint dirigido:2diagnósticos preexistentes idénticos a HEAD (mapper GetPayload<{}> y Fast Refresh cabecerasGama),0nuevos. El cliente Prisma local ya versionado se actualiza con el modelo; cliente operativo/release/descargas/respaldos siguen excluidos.

Edge aislado real, NO Chrome conectado: público1440/1920/320/390,7imágenes decodificadas, proporción,36series, filtro, ampliación con Enter y recarga. Administración1440/320/390 en temas claro/oscuro: preview y cierre sin guardar sobre familias reales; creación/edición por interfaz SOLO grupo sintético qa-imagen-familia-20261103, referencia persistente tras recarga, quitar persistente, baja lógica tras comprobar ausencia de filas relacionadas. Reutilizó imagen propia del piloto; no creó objeto temporal ni borró objetos compartidos. Carga de7imágenes fue API real/Storage real, no selector de archivo automatizado. Invocación anónima de edición rechazada401. Pruebas de fallo/rollback y permisos de aplicación usan dobles/PGlite, no fallos inducidos sobre datos reales. Auditoría conservada. Sin pageerror; no se declara resuelto CORS/Tawk previo.

CUA/IAB falló al iniciar kernel assets (ruta inexistente, os error3); no se eludió ni repitió conexión. Chrome conectado pendiente; revisión humana de este piloto pendiente. Verificación independiente estática pública y administrativa sin defectos; calibración administrativa detectó el bloqueo de Guardar retirado en copia temporal, no acredita render ni todas las interacciones.

Disponibilidad final:3003PID41904 y4175PID42572, salud directa/proxy y acceso200; sesión propia cerrada, sin cierre global. Pausa terminada, propietario puede editar. Respaldo/recibos antes/después privados permiten recuperación selectiva: reponer referencias con versión actual y flujo autorizado; cualquier recuperación de LSL/ZSL requiere revisar relaciones y auditoría, no restaurar una BD antigua. Mantener columna nullable si se revierte código; no borrar objetos ni historial automáticamente. Restauración aislada definitiva sigue pendiente.

Fuentes de construcción: catálogo Schaeffler HR1 aportado por propietario (imágenes02/03); [NSK, tipos cilíndricos](https://www.nsk.com/eu-en/products/bearings/roller-bearings/cylindrical-roller-bearings/), [NSK, construcción básica](https://www.nsk.com/tools-resources/abc-bearings/roller-bearings/), [Schaeffler SP1, NN](https://www.schaeffler.com/remotemedien/media/_shared_media/08_media_library/01_publications/schaeffler_2/catalogue_1/downloads_6/sp1_de_en.pdf) y [Schaeffler, cilindricos](https://www.schaeffler.de/en//products-and-solutions/industrial/product-portfolio/rolling_and_plain_bearings/cylindrical_roller_bearings/). Se contrastaron rebordes de anillos, hileras, disco NUP y collar HJ; no se copiaron píxeles ni medidas. Script reproducible scripts/ilustraciones-cilindricos.mjs; trazabilidad PNG/SVG/SHA en manifiesto privado. Los esquemas son ilustrativos y requieren revisión visual del propietario.

Revisión: http://localhost:4175/products/rodamientos/rodillos-cilindricos; comprobar ausencia LSL/ZSL, NU/N/NJ y restantes ilustraciones, ampliar y filtrar. Administración http://localhost:4175/portal/catalogo/categorias/10/gama → Estructura → Grupos de filas → Editar: imagen opcional. El superadministrador puede seguir viendo LSL/ZSL como eliminados históricos; no son series públicas vigentes.

E8.5 abierto. No extensión a otras categorías, I2/E9, correos, Plesk/producción, push o merge. Se conservan aprobación humana anterior y pendientes generales de seguridad, rendimiento/pico3min, SEO/hosting, recuperación4175 y restauración aislada BD+Storage. docs/** ajenos intactos y excluidos.

## Presentación de Rodamientos por familias — 03/11/2026

Propietario reportó confusión en la lista plana anterior y aprobó el diseño propuesto. Se implementa la presentación por familia, sin modificar registros: no es aprobación humana del resultado implementado ni cierre de E8.5.

- Escritorio: familia a la izquierda (240px) y códigos agrupados a la derecha, con etiquetas no interactivas que ajustan su ancho al texto. Separadores delimitan cada familia.
- Móvil: título de familia encima de sus códigos, varias etiquetas por línea cuando caben; nombres largos completos y sin scroll horizontal de página.
- Selector Familia cuando existen más de seis grupos poblados. Opciones procedentes de la gama, combinado con búsqueda sobre todas sus series. Nombre accesible explícito, foco visible y control nativo de teclado.
- Ocho familias completas por bloque y Mostrar más familias: no se corta un grupo al llegar a50series. Una familia puede contener más de50 y se muestra completa. Filas sin grupo conservadas sin encabezado artificial; cuentan como bloque al paginar.
- Contador expresa las series filtradas y, cuando procede, las familias mostradas. Buscar o cambiar familia reinicia la ampliación; borrar criterios restaura el conjunto.
- Marcas compactas con dos columnas en móvil y logos de40px de alto, únicamente dentro del modo de series. Se conservan nombres, imágenes, orden y referencias.

No se crean nuevos grupos genéricos o reclasificaciones en Chumaceras: los encabezados existentes distinguen insertables, soportes y accesorios. No se cambian categorías, series, dimensiones, fuentes, relaciones, permisos, sesiones, auditoría, formularios administrativos o asociaciones categoria_marca. Lineales/Esféricos siguen a pedido sin inventar gamas. Las tablas dimensionales mantienen su buscador directo, columnas, celdas, límite50 y scroll; las reglas de selección de modo sin pérdida de información siguen vigentes.

### Archivos y comprobaciones

Modificados: src/frontend/features/publico/presentation/gama-categoria-publica.tsx, gama-publica.css y tests/frontend/gama-editorial-publica.test.tsx. Sin dependencias, migraciones o escrituras de negocio. CSS nuevo limitado a series; no modifica controles o tablas administrativas.

Siete pruebas React/JSDOM aprobadas: guardas contra ocultar unidades/enlaces/datos, familia de60series más fila sin grupo visible íntegra, fixture90series/10familias (72iniciales, filtro combinado y ampliación90), búsqueda de serie situada fuera del primer bloque, vacíos, contenido sin mutación y cuatro regresiones de tablas/editorial/scroll. Datos sintéticos solo en memoria; no fixtures remotos. Primer pase detectó wrapper extra en buscador de tablas: retirado, conservando las regresiones originales sin cambiar sus expectativas. Se añadió nombre accesible explícito al selector tras fallo de localización en la comprobación real y prueba correspondiente. Revisión estática independiente final sin observaciones nuevas; no sustituye renderizado.

Edge aislado real sobre localhost:4175 y backend remoto de ensayo: Rígidos de Bolas y Chumaceras primero, a320/390/1440/1920; después Cilíndricos, Agujas, Contacto Angular, Axiales y Husillos a390/1440. Dieciocho combinaciones de viewport en siete rutas. Coincidencia completa de304series después de ampliar familias, búsqueda de serie final no desplegada, selector+texto, vacío, limpieza, foco visible y recarga/restablecimiento del bloque inicial. Cero overflow de página o etiquetas y ningún botón ficticio en los códigos. Capturas de filas completas en escritorio y móvil inspeccionadas. API pública comparada antes/después: siete gamas exactamente iguales, sin cargas de datos repetidas.

Regresión real Agrícolas1440/390:110celdas conservadas, sin modoSeries o selector añadido; tabla de1214px cabe en escritorio y región móvil de348px mantiene scroll de1472px. Son lecturas reales, no respuestas simuladas. No se hicieron guardados UI o pruebas de permisos nuevas: no se tocaron esos recorridos.

Typecheck y pnpm build finales aprobados; release/plesk conserva156versiones/integridades y separación pública/privada, sin conexión a BD para compilar. El build se repitió únicamente para incorporar la corrección final de la etiqueta accesible, comprobada también en el JS emitido. Lint dirigido conserva solo el diagnóstico preexistente react-refresh/only-export-components en cabecerasGama, cero nuevos; no se declara lint global limpio.

Navegador integrado intentado una vez: failed to write kernel assets, ruta no encontrada (os error3). Se usó alternativa autorizada Edge aislado, no Chrome conectado. Consola conserva CORS/ERR_FAILED de Tawk en localhost, sin excepciones de aplicación en la matriz final; integración externa y observación previa del botón flotante no quedan resueltas. Estas lecturas no son un benchmark ni acreditan Plesk o la eliminación del pico3min.

Evidencias privadas: backup/fase85/rodamientos-diseno-20261103/publico-verificado.json, detalles-y-regresion.json y capturas; fuera de Git. Primer arranque de frontend agotó la espera durante inicio frío del backend; se inició únicamente el frontend al estar API disponible, sin duplicados ni aumento de timeouts. Backend33876 y frontend42572 quedan disponibles para revisión: salud directa/proxy y acceso200 comprobados, despachos Contactos/CRM apagados. Termina la pausa; propietario puede retomar edición. No reutilizar los PID históricos31/10 como estado actual.

### Revisión manual pendiente

1. /products/rodamientos/rigidos-de-bolas: comprobar asociación visual familia→series en escritorio y disposición en móvil.
2. /products/rodamientos/chumaceras: combinar Familia y Buscar serie, limpiar ambos y usar Mostrar más familias hasta consultar todas. Las familias conservan sus códigos completos.
3. Revisar marcas en móvil y consultar otra gama de Rodamientos. Lineales/Esféricos mantienen su modalidad a pedido.

La reversión, si se necesitara por regresión, sería solo del código de esta presentación, conservando todos los datos actuales. No hay migración o carga que revertir. No se ejecuta reversión ni limpieza de registros. Se preservan cierres previos y pendientes de rendimiento, SEO/hosting, seguridad/expiración y recuperación/restauración BD+Storage. E8.5 abierto; sin otros lotes, I2/E9, correos, Plesk/producción, push o merge.

## Rodamientos: series por categoría — 31/10/2026

Ampliación dirigida autorizada por el propietario dentro de E8.5. Producto real 2, Rodamientos, categorías activas 9–17. Inventario previo nuevo: ninguna tenía gama ni marcas asignadas. Las siete marcas activas y elegibles del padre son FAG, INA, NSK, NTN, F&D, FBJ y KFB. El propietario confirmó explícitamente todas para las nueve categorías: prioridad editorial FAG/INA, después NSK/NTN y reserva F&D/FBJ/KFB. No es una herencia automática ni una afirmación de que todo fabricante tenga cada sufijo, equivalencia o existencia inmediata.

### Contenido permanente y fuentes

| Categoría | Gama nueva | Series | Grupos | Tratamiento |
|---|---:|---:|---:|---|
| 9 · Rígidos de Bolas | 12 | 18 | 4 | Lista común, sin medidas |
| 10 · Rodillos Cilíndricos | 13 | 38 | 8 | Lista común, sin medidas |
| 11 · Agujas | 15 | 33 | 6 | Lista común, sin medidas |
| 12 · Lineales | — | 0 | 0 | Importación a pedido, sin gama ficticia |
| 13 · Rodillos Esféricos | — | 0 | 0 | Importación a pedido, sin gama ficticia |
| 14 · Bolas de Contacto Angular | 16 | 22 | 7 | Lista común, sin medidas |
| 15 · Axiales | 17 | 42 | 14 | Lista común, sin medidas |
| 16 · Husillos | 18 | 10 | 4 | Lista común, sin medidas |
| 17 · Chumaceras | 19 | 141 | 22 | Lista común, sin medidas |

Fuente primaria de transcripción: trece fotografías suministradas por el propietario y diez JPEG del ZIP WhatsApp Unknown 2026-10-31 at 11.02.58.zip; Schaeffler HR1, páginas 304, 701, 704, 816, 958, 1157, 1160–1164 y 1214–1217 cuando resultan legibles. El manifiesto scripts/datos-series-rodamientos-e85.json relaciona cada grupo con imagen-01…imagen-13 o zip-1157…zip-1217; conserva designaciones y normaliza puntos suspensivos a … sin expandir referencias. [Centro oficial de catálogo Schaeffler](https://www.schaeffler.de/de/news_medien/mediathek/downloadcenter-detail-page.jsp?id=246579) como referencia documental, no como confirmación de stock de las otras marcas. Las trece fotografías se conservaron además en copia privada con hashes; fotografías y catálogo no se republican ni se incorporan al paquete.

Los grupos distinguen hileras, obturaciones, insertables, soportes y accesorios; un aro, disco o carcasa no se presenta como equivalente al rodamiento completo. Sin dimensiones, códigos individuales deducidos ni equivalencias entre fabricantes. Se conserva una lista común por categoría, no se multiplica por siete marcas. Todas las nuevas descripciones de fila y enlaces de detalle quedan nulos. Lineales y Rodillos Esféricos conservan sus textos previos y añaden solo el aviso de importación a pedido confirmado; no se les inventan series.

### Aplicación y preservación

Carga por los flujos API existentes con cuenta autorizada, versiones y auditoría del servidor. Nuevo tipo configurable Series de rodamientos y atributo textual Serie de rodamiento; una columna Serie sin unidad y rol público perfil por gama. Son datos de configuración, no cambios de esquema, Prisma, permisos o dependencias. Las gamas se mantienen inactivas durante su construcción; se verifican filas y celdas exactas antes de activar. Cada operación conserva su transacción; el conjunto de la importación no se declara una sola transacción global.

Se conservan recibos previos, hash y diarios reanudables en backup/fase85/rodamientos-series-20261031, fuera de Git. Una operación detenida tras persistir se adoptó por lectura exacta sin repetirla; un conflicto409 y un alta503 se comprobaron como rollback antes de reintentar. La concurrencia de altas del mismo producto se abandonó y se continuó secuencialmente, sin aumentar límites ni alterar bloqueos. Un inicio de sesión concurrente devolvió500 al principio; la continuación secuencial funcionó, sin modificar Auth ni diagnosticar aquí su causa. No atribuir estos incidentes al pico histórico de tres minutos ni certificar rendimiento por esta carga. Se mantiene el pendiente de diagnóstico cuando exista correlación.

Limitación preexistente: PATCH de categoría no acepta versión del cliente. En12/13 se comparó el DTO completo inmediatamente antes de escribir y se actuó durante la pausa anunciada; el backend mantiene su CAS interno, sin prometer una garantía cliente adicional. La comprobación posterior contrasta todos los campos ajenos, no solo el texto. No se implementa una refactorización de concurrencia fuera del alcance.

Las asociaciones categoria_marca se guardan explícitamente mediante version/elegibilidad, sin quitar asignaciones ajenas; siete por categoría. Se conservan nombres, imágenes, estados y datos anteriores de categorías. Las ocho gamas anteriores se conservaron exactamente. La plantilla del producto era nula y quedó apuntando a la nueva gama12 de Rígidos de Bolas, por la regla existente de activar la primera gama con columnas (activar-gama-categoria.ts y PrismaUnidadTrabajoGamas). No se reemplazó una plantilla previa, no se copiaron ni vincularon automáticamente las otras gamas; no se revierte este comportamiento para igualar el inventario anterior. Cualquier diferencia concurrente ajena obliga a revisar, nunca restaurar una instantánea antigua.

### Presentación y pruebas

La vista pública reconoce un catálogo de series únicamente si hay una columna textual visible con rol perfil, sin unidad, todas las celdas coinciden con el nombre de fila y no hay descripciones o enlaces de fila que se perderían. Renderiza listas semánticas agrupadas y adaptables: título, editorial editable, marcas explícitas, buscador, contador y series; 50 iniciales y Mostrar más. Conserva orden global, búsqueda sobre todo el conjunto y filas sin grupo sin encabezado artificial. Si se añaden datos adicionales vuelve a la tabla normal. Correas/Cadenas no cambian de formato ni pierden unidades o columnas.

Archivos: gama-categoria-publica.tsx, resumen-gama-publica.ts, gama-publica.css, tests/frontend/gama-editorial-publica.test.tsx y manifiesto de contenido scripts/datos-series-rodamientos-e85.json. Seis pruebas React/JSDOM aprobadas, con caso de61series, búsqueda de una posterior a50, expansión, vacío y guardas contra ocultar datos/unidades/enlaces; las cuatro regresiones anteriores de tabla/editorial/desplazamiento se conservan. Son pruebas sintéticas sin escrituras remotas. Revisión independiente detectó y se corrigió la guarda de unidad, después revisada de nuevo.

Typecheck y pnpm build aprobados: release/plesk con frontend/backend, 156 versiones/integridades coherentes; build sin BD, migraciones ni secretos. Lint dirigido mantiene solo el diagnóstico preexistente react-refresh/only-export-components en cabecerasGama, reproducido contra HEAD: cero nuevos, no lint global limpio.

Comprobación real API en sesión nueva: 304 filas y 304 celdas textuales exactas, 65 grupos, siete columnas sin unidades y siete publicaciones activas; 63 asociaciones explícitas. Descripciones/enlaces de filas nulos, nombres/imágenes/estados/campos ajenos de categorías conservados. Las ocho gamas anteriores son idénticas al recibo; lectura privada sin sesión devuelve401. Auditoría consultada por API confirma las siete publicaciones y la plantilla automática12 del producto2. Tipo nuevo 5 y atributo 46. No fixtures remotos ni limpieza de datos reales.

Edge aislado real sobre localhost:4175 y backend3003: nueve rutas públicas, veinte comprobaciones de tamaño (1440/390 para todas, más320/1920 en Chumaceras), sin overflow de página ni imágenes rotas. Coincidencia de todas las series después de Mostrar más, búsqueda de una serie situada más allá de50, limpieza, vacío, foco y recarga. Logos únicos y orden FAG/INA/NSK/NTN/F&D/FBJ/KFB verificados. Lineales/Esféricos muestran marcas y texto a pedido, sin buscador o gama inventados. Administración: Rígidos/Chumaceras a1440/390 en ambos temas mediante selector real, apertura/editorial/cierre Escape sin guardar; Lineales sin gama, última serie de Chumaceras visible en su campo después de recargar. Persistencia corresponde a escrituras API reales y nuevas lecturas, no a un guardado UI simulado.

Incidencias de prueba conservadas: un primer sondeo esperaba el buscador tras recarga sin desplazar la sección diferida; corregido el recorrido automatizado y completadas las rutas sin cambiar el código de carga para aprobarlo. Una captura inicialmente rotulada oscuro no activaba el tema del portal: descartada como evidencia de oscuro y reemplazada por comprobación con el selector real. Consola pública registra bloqueo CORS de la integración preexistente Tawk y ERR_FAILED; no se declara consola limpia ni integración verificada, no se desactivó o configuró para ocultarlo. Ninguna excepción de aplicación en los recorridos finales. No se enviaron mensajes ni correos. Evidencias y recibos en backup/fase85/rodamientos-series-20261031, excluidos.

Los sondeos de viewport no son un benchmark de rendimiento ni verificación de Plesk. Admin no se rediseñó y no se probó un guardado UI adicional sobre datos permanentes: solo apertura/cierre y lectura de los datos guardados por API.

El navegador integrado no pudo inicializarse: failed to write kernel assets: El sistema no puede encontrar la ruta especificada (os error3). No se insistió ni eludió. La alternativa autorizada se identifica como Edge aislado, nunca Chrome conectado ni revisión del propietario.

### Recuperación y revisión del propietario

No eliminar estos datos como fixtures. Para corregir contenido, leer versión actual y editar únicamente las filas/celdas o editorial señalados mediante API/administración. Para retirar esta incorporación, revisar dependencias y cambios posteriores, inactivar solo las nuevas gamas y revertir únicamente los añadidos propios de categorías12/13 y asociaciones nuevas si siguen iguales al recibo; no restaurar BD ni borrar objetos compartidos. Tipo/atributo solo podrían retirarse tras demostrar ausencia de consumidores. No se aplicó reversión ni limpieza destructiva.

Rutas públicas: /products/rodamientos/rigidos-de-bolas, /rodillos-cilindricos, /agujas, /lineales, /rodillos-esfericos, /bolas-de-contacto-angular, /axiales, /husillos y /chumaceras (las abreviadas conservan el prefijo /products/rodamientos). Administración: /portal/catalogo/categorias/{9…17}/gama; marcas desde edición de cada categoría. Revisar grupos, sufijos, logos, búsqueda de una serie tardía y Mostrar más de Chumaceras, móvil y escritorio. Lineales/Esféricos deben mostrar importación a pedido y marcas, sin gama ficticia. No guardar variantes de prueba en registros reales.

Unidad pendiente de revisión humana; E8.5 permanece abierto. Se conservan los cierres medidos/aprobados C85-1/C85-2/piloto Categorías y V01/V02/V10; no se amplían a otros recursos. Permanecen rendimiento extremo, Plesk/Linux/HTTPS, SEO/indexación, seguridad/Auth/expiración, recuperación4175 y restauración aislada definitiva de BD+Storage. Sin otros lotes, I2/E9, correos, producción, push o merge.

Disponibilidad final comprobada: backend3003PID33932 y frontend4175PID17360; /api/health directo y por proxy, y /portal/acceso devuelven200. Servicios quedan ejecutándose, sin duplicados ni cierres globales de sesión. Termina la pausa de incorporación y carga: propietario puede retomar edición; revisión visual humana de esta unidad pendiente.

## Estado vigente — revisión breve y foco de Menús (28/10/2026)

Ejecutada la lista breve autorizada: V03/filtros públicos, secciones vacías, ausencia de encabezado Sin grupo, Menús/destinos y muestra Agrícolas. Matriz única con evidencia nueva, heredada y límites al inicio de FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md. No se reabren C85-1/C85-2, piloto Categorías o V01/V02/V10 aprobados; no se registra aprobación humana nueva.

Defecto real reproducido en IAB: Cancelar/X de edición CMS devolvían foco a BODY tras consulta asíncrona. Corregido solo ListadoCms: captura del disparador antes de deshabilitar, retorno después del cierre con guardas de navegación/desmontaje, conexión/habilitación y foco ajeno. ModalPortal, estilos, guardados, permisos, versiones y datos intactos. Verificación final IAB real390oscuro/1440claro y Crear/Escape aprobada; no Chrome conectado. Cinco regresiones JSDOM y cuatro vistas CMS aprobadas, tipos/build final correctos. Lint mantiene dos errores previos, cero nuevos. Sin nuevas escrituras/fixtures/Storage ni correos; pruebas de persistencia anteriores se conservan, no se afirman repetidas.

Servicios inicialmente detenidos, recuperados sin duplicados: backend3003PID16260 y frontend4175PID8020; health directo/proxy y acceso200. Frontend inicial agotó espera45s durante arranque frío del backend y luego se inició normalmente; no aumentar timeout ni vincular al pico3min. Pausa HMR anunciada/terminada, backend no reiniciado por el ajuste, propietario puede editar. Sesiones ajenas y borradores preservados; solo se cerró sesión propia de revisión. Capturas/recibos privados en backup/fase85/revisiones-cierre-20261028.

Pendiente confirmación del propietario de la lista breve según pasos del análisis. E8.5 abierto; conservados WhatsApp/footer, estados legales/institucionales incompletos, imágenes, rendimiento extremo, SEO/hosting, seguridad/Auth/expiración y restauración definitiva BD+Storage. Sin otros lotes, I2/E9, push/merge o producción. Excluir docs/GA, docs/masterclass, secretos, backup, artefactos y node_modules del commit.
## Estado vigente — todas las columnas CA550 visibles en escritorio (27/10/2026)

Completada la unidad posterior a la carga genérica del commit 387b7dc. En las tablas públicas con nueve o diez columnas técnicas visibles se aplica distribución fija solo cuando el contenedor dispone de al menos 1100 px: primera columna 16 %, encabezados por palabras y celdas de texto a 14 px, valores numéricos a 16 px. Las tablas con ocho o menos, más de diez, o contenedores pequeños conservan su comportamiento anterior. No se ocultan columnas ni se cambia información, agrupación, orden, búsqueda, unidades o asociaciones. El scroll móvil y los controles por teclado se conservan. Administración y guardados no se modificaron.

Archivos: src/frontend/features/publico/presentation/gama-categoria-publica.tsx, gama-publica.css y tests/frontend/gama-editorial-publica.test.tsx. Revisión independiente corrigió la propuesta inicial para conservar la semántica de grupos de encabezados y evitar cortes dentro de palabras. Caption sigue siendo el primer hijo de table. Sin dependencias, migraciones ni cambios de permisos.

Comprobación real con Edge aislado en la instancia habitual localhost:4175, después de incorporar desde copia aislada: Agrícolas y Transportador a 320/390/1440/1920 px, ocho recorridos aprobados. Cada categoría conserva 11 filas, 10 columnas técnicas y 110 celdas con valor. A 1440/1920 la tabla completa ocupa los 1214 px disponibles: todas las columnas caben simultáneamente sin desbordamiento de celdas ni página. A 320/390 conserva scroll interno de 1472 px en regiones de 278/348 px; botones y Enter permiten alcanzar la última columna. Búsqueda CA550SD-4X4 y limpieza comprobadas en los ocho casos. Capturas de escritorio y móvil inspeccionadas. Son lecturas de datos reales del ensayo, sin fixtures o escrituras adicionales por estas pruebas; no equivalen a Chrome conectado del propietario ni a aprobación manual.

Cuatro pruebas de regresión aprobadas: umbral 8/9/10/11 columnas, integridad de encabezados/grupos/valores, orden editorial y vacíos, controles/limpieza de observadores. pnpm build aprobado: frontend, comprobaciones de tipos y backend en release/plesk; 156 versiones e integridades coherentes, sin conexión a BD para compilar. Lint dirigido: conserva un error preexistente react-refresh/only-export-components en cabecerasGama (línea 18), confirmado en HEAD; no se declara lint limpio ni se amplía esta unidad para refactorizarlo. Sin nuevos errores. Avisos React Router futuros ya existentes durante los tests. Evidencias privadas: backup/fase85/ca550-generica/tablas-final.json y final-*.png; excluidas de Git.

Se anunció pausa para incorporar; sin reiniciar backend ni cerrar sesiones. Servicios habituales 3003/4175 conservados; se retira únicamente frontend auxiliar 4176 identificado por su comando. Revisión manual pendiente: /products/cadenas/agricolas y /products/cadenas/transportador, recargar, consultar las cuatro cotas, comprobar columnas completas en escritorio y desplazamiento móvil. Las 88 cotas son referencias genéricas documentadas CA550/CA550H; no se certifica equivalencia de todos los fabricantes o lotes. Los apartados históricos sobre cotas vacías o escritorio con scroll reflejan el estado anterior a esta unidad.

E8.5 abierto; permanecen pendientes generales de rendimiento extremo, Chrome conectado y validación en Plesk antes de producción. Sin I2/E9, otros lotes, correos, push, merge o cambios en Plesk/DNS/producción.
## Estado vigente — referencia genérica CA550 autorizada (27/10/2026)

Nueva decisión del propietario: completar las cuatro cotas vacías de35/36 usando datos genéricos de referencia, sin esperar ficha específica de marca. Sustituye el bloqueo anterior de88celdas, pero no constituye una afirmación de igualdad dimensional entre todos los fabricantes ni certificación del inventario TOP-Q/HITACHI. Se investigó y seleccionó un único conjunto coherente del catálogo primario PTI Europa, página2: https://pti.eu/pdf/chains/Agriculture%20Chains/CA.pdf . Descargado y página renderizada inspeccionada; contrastado con SKF Agricultural Roller Chains p36: https://cdn-adepci4.actonsoftware.com/acton/cdna/26359/f-b1d497c1-a966-4fd9-8e06-3071559be595/1/0/Agri%20Chain%20Catalogue.pdf . No promediar ni mezclar las cifras divergentes de fuentes anteriores.

| Serie de referencia | Rodillo d1 máximo | Ancho interior b1 mínimo | Pasador d2 máximo | Altura de placa del cuerpo h2 máxima |
|---|---|---|---|---|
|CA550|16.87mm|19.81mm|7.19mm|19.30mm|
|CA550H|16.74mm|20.00mm|7.14mm|19.10mm|

Aplicación por la Serie/norma YA guardada, no por marca ni deducción de prefijos: en cada gama10filas estaban identificadas CA550 y1(CA550HSD-6X6) CA550H. Se conservan literalmente HK1/K1/SD y patrones; no se reclasificaron filas HK1, asociaciones o códigos por esta petición. H del campo del sitio corresponde aquí a h2 del cuerpo de cadena de la referencia, NO altura del aditamento. No incorporar espesor, cargas, longitudes, dientes u otras medidas fuera de las solicitadas.

Gamas10/11 de categorías35Transportador y36Agrícolas: añadidas44celdas por gama,88total; cada una conserva11filas y pasa66→110valores. Solo vacíos, sin reemplazar ninguna celda anterior, descripción de fila null. Lectura fresca y versión antes de PUT único atómico de44celdas por gama; resultado reconciliado exacto, luego descripción editorial actualizada mediante PATCH/version con campos vigentes, conservando el texto previo salvo la frase de dimensiones no publicadas ya obsoleta. Declara explícitamente referencia genérica, máximos/mínimo y cuerpo de cadena; no atribuye PTI/SKF como marca vendida. Categorías, imágenes, familias, grupos, marcas, plantilla, otras gamas y estados intactos. No migraciones ni cambios de permisos. Dos ediciones auditadas por gama (valores+editorial) confirmadas mediante lectura SQL; no afirmar atomicidad global de ambas categorías o de importación completa.

Nueva sesión API: persistencia exacta de88celdas y todos los valores previos, cuatro campos completos en cada una de22filas y público200. La prueba visual aislada también muestra110celdas públicas por categoría,0guiones de falta de valor,11filas/10columnas. Datos permanentes, no fixtures. Recibos previos, correspondencia, fuentes y evidencias privadas en backup/fase85/ca550-generica/carga.json, datos-verificados.json, auditoria.json y referencia-ca550-p2.png; fuera de Git. Reversión solo sobre celdas propias previa revisión de versiones posteriores y mediante API, sin restaurar BD ni borrar registros reales.

La corrección de escritorio se prepara en copia aislada y se verifica/entrega en unidad de código separada. Solo datos/documentación en este commit, sin build o suites repetidos por la carga. Se conserva el avance previo74cotas de32–34. No aprobación visual general por «Genial», E8.5 abierto; sin otros lotes, I2/E9, correo, Plesk/DNS/producción, push o merge.

### Descripciones editoriales actualizadas

**Categoría 35**

> Referencias CA550 y CA550H con aditamentos SD, K1 y HK1 y patrones identificados en el catálogo comercial. Paso nominal de referencia: 41,4 mm. Los códigos de aditamento y patrones se conservan tal como figuran en el catálogo; la geometría, orientación y separación deben confirmarse por referencia. Dimensiones genéricas de referencia del cuerpo de cadena según la serie indicada: diámetro de rodillo y pasador máximos, ancho interior mínimo y altura de placa máxima, en mm; no incluyen la altura del aditamento ni certifican un lote o fabricante concreto. Confirmar dimensiones y compatibilidad antes del pedido. Armado, aditamentos y eslabones de unión o acodados según compatibilidad y disponibilidad. Presentación comercial en cajas de 3 m y 5 m; confirmar la correspondiente a cada referencia.

**Categoría 36**

> Referencias CA550 y CA550H con aditamentos SD, K1 y HK1 y patrones identificados en el catálogo comercial. Paso nominal de referencia: 41,4 mm. Los códigos de aditamento y patrones se conservan tal como figuran en el catálogo; la geometría, orientación y separación deben confirmarse por referencia. Dimensiones genéricas de referencia del cuerpo de cadena según la serie indicada: diámetro de rodillo y pasador máximos, ancho interior mínimo y altura de placa máxima, en mm; no incluyen la altura del aditamento ni certifican un lote o fabricante concreto. Confirmar dimensiones y compatibilidad antes del pedido. Armado, aditamentos y eslabones de unión o acodados según compatibilidad y disponibilidad. Presentación comercial en cajas de 3 m y 5 m; confirmar la correspondiente a cada referencia.

## Estado vigente — tablas públicas de Cadenas accesibles completas (27/10/2026)

Corregida la presentación compartida de gamas, especialmente Agrícolas. Diagnóstico real previo:11filas y10columnas técnicas presentes; viewport320/390 con región278/348px y tabla1280px; escritorio1440/1920 con región1214px y tabla1300px. Las últimas columnas estaban fuera de pantalla y el único scrollbar estaba al pie de una tabla larga; encabezados se partían dentro de palabras. Además, caption de tabla ancha quedaba cortado en móvil. Las celdasCA550 vacías son un pendiente de datos separado, no contenido oculto por este defecto visual.

Cambios acotados en gama-categoria-publica.tsx y gama-publica.css: botones nativos Izquierda/Derecha encima de tablas desbordadas, con aria-controls y estados deshabilitados en límites; conservan scroll táctil/nativo y región enfocada por teclado. ResizeObserver y listeners de scroll/resize se limpian; actualizan controles ante filtros, datos y tamaño. Columnas de texto mínimo160px, numéricas conservan112px; encabezados ajustan por palabras, nombres/códigos largos no se eliminan. Caption semántico completo envuelto según ancho visible mediante span y unidades de contenedor con fallback; no moverlo ni ocultarlo. Colores/tipografía/espaciado de la tabla pública existente, sin nuevo tema, dependencias o peticiones. Se mantienen contenedor/alineación, título→descripción→marcas→buscador→contador/ayuda→tabla, todas las columnas/valores/unidades, grupos, filas sin grupo sin encabezado artificial, filtros y Mostrar más. Fabricante conserva exclusión pública existente. Administración y sus guardados no cambiados; CSS acotado a .publico.

Verificación real Edge aislado (NO Chrome conectado):10recorridos en copia aislada y14comprobaciones finales en localhost4175: Agrícolas320/390/1440/1920; Transportador,INOX,Transmisión,Rodillos de Precisión y referencia Trapezoidales390/1440. Todas conservan filas/columnas; sin scroll horizontal de página. Botones+Enter, límites y última columna alcanzable, filtro sin resultados/restauración comprobados. Agrícolas final muestra11filas/10columnas, tabla1472px móvil/1492px escritorio dentro de los mismos contenedores: mayor ancho interno por legibilidad, NO se afirma que diez columnas quepan simultáneamente en320px. INOX9filas/8columnas, Transmisión11/8, Rodillos26/8 y Trapezoidales17/6; ninguna columna técnica recortada/eliminada del conjunto. Capturas móviles/escritorio inspeccionadas; título interno ahora completo. Público tiene tema claro; no se inventa verificación de un modo oscuro inexistente. No nuevos guardados administrativos ni pruebas de carga de imágenes simuladas como reales.

Tres pruebas React/JSDOM dirigidas aprobadas en gama-editorial-publica.test.tsx: orden editorial/marcas/conservación de celdas, ausencia de relleno y controles/límites/resize/limpieza. Las medidas y ResizeObserver de ese test usan dobles; comprobaciones de geometría anteriores son renderizadas reales. TypeScript frontend y build final pnpm build aprobados; frontend/backend y release/plesk sin conexión real de build,156versiones/integridades conservadas. Lint dirigido:un aviso/error preexistente react-refresh/only-export-components en cabecerasGama, mismo que HEAD;0nuevos. Verificación estática independiente contra checklist, calibrada con defecto de colSpan solo en copia desechable: sin regresiones encontradas; no sustituye renderizado. Sin cambios de modelos, permisos, versiones, auditoría, backend o esquemas.

Trabajo preparado fuera de instancia activa, pausa de incorporación anunciada con autorización continuada y archivos comparados antes de copiar. Solo HMR necesario; backend3003 no reiniciado. Fin de pausa confirmado al comprobar servicios y vistas; propietario puede retomar edición. Instancia auxiliar4176 se detuvo tras comprobar su proceso. Evidencias privadas backup/fase85/cadenas-cotas-tablas/tabla-antes.json, tabla-despues.json, tabla-final-main.json y capturas. Cambios de datos74celdas auditadas en commit separado, detallados debajo; ningún valor añadido para CA550 sin ficha TOP-Q/HITACHI verificable por referencia. Se conserva ese pendiente de88celdas y los dos campos de rodillo35/35-2 intencionalmente vacíos. No limpieza global ni datos sintéticos persistidos.

Rutas para revisión: /products/cadenas/agricolas, /transportador, /acero-inoxidable, /transmision y /rodillos-de-precision con mismo prefijo /products/cadenas/. Desplazarse hasta la gama, usar Derecha para llegar a Altura de placa H, volver con Izquierda, filtrar y limpiar; comprobar móvil/escritorio. Cotas nominales actualizadas también en /portal/catalogo/categorias/32/gama, /33/gama y /34/gama. El propietario aún debe revisar esta unidad; E8.5 permanece abierto y los pendientes de rendimiento extremo, copia de plantilla y producción siguen intactos. No I2/E9, correos, Plesk/DNS/producción, push ni merge.

## Estado vigente — cotas nominales de Cadenas (27/10/2026)

Solicitud: investigar diámetro de rodillo, ancho interior, diámetro del pasador y altura de placa H y completar únicamente vacíos. Inventario fresco de las cinco categorías32–36 y sus gamas6/7/9/10/11 mediante API. Añadidas74celdas numéricas de pasador/H respaldadas como referencias nominales de catálogo:36en32,18en33 y20en34. Valores previos conservados exactamente (247/54/68respectivamente); totales actuales283/72/88. Descripciones de filas null, nombres, asociaciones, fuentes anteriores, estados, imágenes, grupos, columnas y restantes campos sin cambios. No se modificaron filas inactivas históricas ni se inventaron cotas de accesorios. Lectura actual antes de cada operación, versión obligatoria y guardado atómico por gama mediante API; recibos previos y comparación exacta posterior, sin reintentos ciegos. Auditoría SQL de solo lectura confirma una edición por cada gama6/7/9. Nueva sesión y consulta pública verificadas para las cinco categorías, sin cambios en35/36 (66celdas cada una).

Fuentes primarias y alcance:

- DIN nominal: https://en.tsubaki.in/products/chain/drive-chain/standard-roller-chain/bs-din-gt4-winner/ (simplex/dúplex; D/H de catálogo). INOX: https://tsubaki.id/products/chain/drive-chain/anti-corrosion-chain/ss-series/bs-ss/ (SS simplex/dúplex). Se respeta diferencia de06B D3.27GT4 vs3.28SS y08B H11.8GT4, SS simplex12.0 frente aSS dúplex11.8; no copiar una familia sobre otra.
- ANSI estándar: https://en.tsubaki.in/products/chain/drive-chain/standard-roller-chain/ansi-g8/ (D y H, no confundir H con h). ANSI35/35-2 es sin rodillos: diámetro de buje5.08 NO se cargó como diámetro de rodillo; esos dos vacíos son intencionales, no datos faltantes.
- Serie H100/120/140/160: https://maxcochain.com/wp-content/uploads/2024/09/Roller-Chain-Catalog-No-Cover2023.pdf p152 (PDF150), página renderizada inspeccionada.40H: https://kana.co.jp/pdf/chain60h.pdf p350, PDF oficial descargado/renderizado; D3.97/H11.7. No reutilizar altura de40estándar12.0 ni una varianteHi-Max para40H. HMRB/HMCB ya tenían las cotas: intactas. No se afirma que las marcas de referencia sean las marcas vendidas de cada fila ni se añaden grados de inoxidable, resistencia o equivalencias. La tabla mantiene su alcance nominal; para selección/pedido prevalece el plano del fabricante real.

CA550 pendiente: el propietario confirmó TOP-Q y HITACHI como marcas vendidas. No identifica qué fabricante corresponde a cada fila/configuración ni acredita igualdad de cotas entre ambas. Búsqueda acotada sin ficha primaria específica verificable TOP-Q/HITACHI para las11referencias; catálogo MAXCO consultado no contiene CA550. Catálogo de proveedor BrandonBearing sí enumera ambas referencias HITACHI/TSUBAKI pero no permite atribuir sin ambigüedad cada cota a los aditamentos del inventario: https://brandonbearing.com/wp-content/uploads/2014/07/Cat-Sec-2.pdf . No se usó para rellenar.

Los PDF comerciales suministrados indican para CA550 rodillo19.05 y ancho20.57mm; difieren de la ficha oficialTsubaki (R0.661in,W0.795in,D0.281in,H0.787in) y de Renold(R16.70,W19.81,D7.19,H19.30mm). Fuentes: https://chains.ustsubaki.com/item/specialty-chains-3/agriculture-chains/ca550 y https://www.renold.cn/media/871972/conveyor-china.pdf p44. No se promediaron ni mezclaron fabricantes, unidades o máximos/mínimos. Las88celdas CA550 de35/36 siguen vacías hasta contar con ficha TOP-Q/HITACHI o medidas documentadas y correspondencia por referencia; su falta NO se oculta con CSS. Esta entrega completa la investigación disponible, no todos los campos CA550. Mantener separado CA550H deCA550 y respetar los códigos de aditamento sin reinterpretarlos.

La corrección visual de tabla se prepara separadamente en copia aislada; todavía no se acredita por este cierre de datos. Sin código funcional cambiado en esta unidad, sin build/suites repetidos, migraciones, permisos, correos, limpieza o cambios en otros contextos. Pausa de incorporación visual anunciada, con backend habitual conservado; los datos son permanentes. Evidencias/recuperación privadas: backup/fase85/cadenas-cotas-tablas/antes.json, carga.json, datos-verificados.json, auditoria.json y fuentes. Para revertir, revisar versiones/ediciones posteriores y retirar solo las celdas propias mediante API; nunca restaurar una BD antigua ni borrar registros.

El «Genial me gustó» se registra como impresión favorable de lo observado, no aprobación técnica/visual general ni cierre de E8.5. Los pendientes anteriores de rendimiento extremo, copia de plantilla, Plesk/HTTPS, seguridad y restauración final se conservan. Sin I2/E9, producción, push ni merge.

### Celdas nominales incorporadas

| Categoría | Fila y referencia | Campo | Valor | Fuente |
|---|---|---|---|---|
| 32 | 90 · DIN 06B | Diámetro de pasador | 3.27 mm | Tsubaki GT4 |
| 32 | 90 · DIN 06B | Altura de placa H | 8.20 mm | Tsubaki GT4 |
| 32 | 92 · DIN 08B | Diámetro de pasador | 4.45 mm | Tsubaki GT4 |
| 32 | 92 · DIN 08B | Altura de placa H | 11.80 mm | Tsubaki GT4 |
| 32 | 94 · DIN 10B | Diámetro de pasador | 5.08 mm | Tsubaki GT4 |
| 32 | 94 · DIN 10B | Altura de placa H | 14.70 mm | Tsubaki GT4 |
| 32 | 96 · DIN 12B | Diámetro de pasador | 5.72 mm | Tsubaki GT4 |
| 32 | 96 · DIN 12B | Altura de placa H | 16.10 mm | Tsubaki GT4 |
| 32 | 98 · DIN 16B | Diámetro de pasador | 8.28 mm | Tsubaki GT4 |
| 32 | 98 · DIN 16B | Altura de placa H | 21.00 mm | Tsubaki GT4 |
| 32 | 99 · ANSI 100 | Diámetro de pasador | 9.54 mm | Tsubaki G8 |
| 32 | 99 · ANSI 100 | Altura de placa H | 30.10 mm | Tsubaki G8 |
| 32 | 100 · ANSI 100H | Diámetro de pasador | 9.54 mm | MAXCO p152 |
| 32 | 100 · ANSI 100H | Altura de placa H | 30.17 mm | MAXCO p152 |
| 32 | 104 · ANSI 120H | Diámetro de pasador | 11.11 mm | MAXCO p152 |
| 32 | 104 · ANSI 120H | Altura de placa H | 36.20 mm | MAXCO p152 |
| 32 | 107 · ANSI 140H | Diámetro de pasador | 12.71 mm | MAXCO p152 |
| 32 | 107 · ANSI 140H | Altura de placa H | 42.23 mm | MAXCO p152 |
| 32 | 108 · ANSI 140 | Diámetro de pasador | 12.71 mm | Tsubaki G8 |
| 32 | 108 · ANSI 140 | Altura de placa H | 42.20 mm | Tsubaki G8 |
| 32 | 111 · ANSI 160H | Diámetro de pasador | 14.29 mm | MAXCO p152 |
| 32 | 111 · ANSI 160H | Altura de placa H | 48.26 mm | MAXCO p152 |
| 32 | 112 · ANSI 160 | Diámetro de pasador | 14.29 mm | Tsubaki G8 |
| 32 | 112 · ANSI 160 | Altura de placa H | 48.20 mm | Tsubaki G8 |
| 32 | 115 · ANSI 180 | Diámetro de pasador | 17.46 mm | Tsubaki G8 |
| 32 | 115 · ANSI 180 | Altura de placa H | 54.20 mm | Tsubaki G8 |
| 32 | 118 · ANSI 200 | Diámetro de pasador | 19.85 mm | Tsubaki G8 |
| 32 | 118 · ANSI 200 | Altura de placa H | 60.30 mm | Tsubaki G8 |
| 32 | 120 · ANSI 35 | Diámetro de pasador | 3.59 mm | Tsubaki G8 |
| 32 | 120 · ANSI 35 | Altura de placa H | 9.00 mm | Tsubaki G8 |
| 32 | 123 · ANSI 40H | Diámetro de pasador | 3.97 mm | KANA p350 |
| 32 | 123 · ANSI 40H | Altura de placa H | 11.70 mm | KANA p350 |
| 32 | 124 · ANSI 40 | Diámetro de pasador | 3.97 mm | Tsubaki G8 |
| 32 | 124 · ANSI 40 | Altura de placa H | 12.00 mm | Tsubaki G8 |
| 32 | 126 · ANSI 41 | Diámetro de pasador | 3.59 mm | Tsubaki G8 |
| 32 | 126 · ANSI 41 | Altura de placa H | 9.80 mm | Tsubaki G8 |
| 33 | 160 · DIN 06B · INOX | Diámetro de pasador | 3.28 mm | Tsubaki SS |
| 33 | 160 · DIN 06B · INOX | Altura de placa H | 8.20 mm | Tsubaki SS |
| 33 | 161 · DIN 06B-2 · INOX | Diámetro de pasador | 3.28 mm | Tsubaki SS |
| 33 | 161 · DIN 06B-2 · INOX | Altura de placa H | 8.20 mm | Tsubaki SS |
| 33 | 162 · DIN 08B · INOX | Diámetro de pasador | 4.45 mm | Tsubaki SS |
| 33 | 162 · DIN 08B · INOX | Altura de placa H | 12.00 mm | Tsubaki SS |
| 33 | 163 · DIN 08B-2 · INOX | Diámetro de pasador | 4.45 mm | Tsubaki SS |
| 33 | 163 · DIN 08B-2 · INOX | Altura de placa H | 11.80 mm | Tsubaki SS |
| 33 | 164 · DIN 10B · INOX | Diámetro de pasador | 5.08 mm | Tsubaki SS |
| 33 | 164 · DIN 10B · INOX | Altura de placa H | 14.70 mm | Tsubaki SS |
| 33 | 165 · DIN 10B-2 · INOX | Diámetro de pasador | 5.08 mm | Tsubaki SS |
| 33 | 165 · DIN 10B-2 · INOX | Altura de placa H | 14.70 mm | Tsubaki SS |
| 33 | 166 · DIN 12B · INOX | Diámetro de pasador | 5.72 mm | Tsubaki SS |
| 33 | 166 · DIN 12B · INOX | Altura de placa H | 16.10 mm | Tsubaki SS |
| 33 | 167 · DIN 16B-2 · INOX | Diámetro de pasador | 8.28 mm | Tsubaki SS |
| 33 | 167 · DIN 16B-2 · INOX | Altura de placa H | 21.00 mm | Tsubaki SS |
| 33 | 168 · DIN 16B · INOX | Diámetro de pasador | 8.28 mm | Tsubaki SS |
| 33 | 168 · DIN 16B · INOX | Altura de placa H | 21.00 mm | Tsubaki SS |
| 34 | 127 · DIN 06B-2 | Diámetro de pasador | 3.27 mm | Tsubaki GT4 |
| 34 | 127 · DIN 06B-2 | Altura de placa H | 8.20 mm | Tsubaki GT4 |
| 34 | 128 · DIN 08B-2 | Diámetro de pasador | 4.45 mm | Tsubaki GT4 |
| 34 | 128 · DIN 08B-2 | Altura de placa H | 11.80 mm | Tsubaki GT4 |
| 34 | 129 · DIN 10B-2 | Diámetro de pasador | 5.08 mm | Tsubaki GT4 |
| 34 | 129 · DIN 10B-2 | Altura de placa H | 14.70 mm | Tsubaki GT4 |
| 34 | 130 · DIN 16B-2 | Diámetro de pasador | 8.28 mm | Tsubaki GT4 |
| 34 | 130 · DIN 16B-2 | Altura de placa H | 21.00 mm | Tsubaki GT4 |
| 34 | 131 · ANSI 120-2 | Diámetro de pasador | 11.11 mm | Tsubaki G8 |
| 34 | 131 · ANSI 120-2 | Altura de placa H | 36.20 mm | Tsubaki G8 |
| 34 | 133 · ANSI 160-2 | Diámetro de pasador | 14.29 mm | Tsubaki G8 |
| 34 | 133 · ANSI 160-2 | Altura de placa H | 48.20 mm | Tsubaki G8 |
| 34 | 134 · ANSI 180-2 | Diámetro de pasador | 17.46 mm | Tsubaki G8 |
| 34 | 134 · ANSI 180-2 | Altura de placa H | 54.20 mm | Tsubaki G8 |
| 34 | 135 · ANSI 200-2 | Diámetro de pasador | 19.85 mm | Tsubaki G8 |
| 34 | 135 · ANSI 200-2 | Altura de placa H | 60.30 mm | Tsubaki G8 |
| 34 | 136 · ANSI 35-2 | Diámetro de pasador | 3.59 mm | Tsubaki G8 |
| 34 | 136 · ANSI 35-2 | Altura de placa H | 9.00 mm | Tsubaki G8 |
| 34 | 137 · ANSI 40-2 | Diámetro de pasador | 3.97 mm | Tsubaki G8 |
| 34 | 137 · ANSI 40-2 | Altura de placa H | 12.00 mm | Tsubaki G8 |

## Estado vigente — INOX confirmado y publicado (27/10/2026)

El propietario confirmó que Acero Inoxidable33 ofrece las mismas referencias DIN indicadas para32. Esto resuelve exclusivamente la lista de INOX:06B,06B-2,08B,08B-2,10B,10B-2,12B,16B-2 y16B; no confirma referencias ANSI/H/HMRB/HMCB ni supone aprobación visual de las demás unidades. Sustituye el pendiente de identificación de referencias de33 del corte anterior.

Gama7 existente reutilizada y activada solo después de verificar las nueve filas y54celdas. Filas160–168;9columnas existentes, sin nuevos atributos/esquemas/migraciones. Descripciones de filas null; sin fabricante o grado304/316 inventado. Se registraron serie DIN/ISO B, hileras1/2, ejecución INOX simplex/dúplex y dimensiones nominales p/R/W enmm ya contrastadas en la fuente DIN de gama6. No se copió pasador/altura de placas ni propiedades mecánicas de acero al carbono como si fueran de inoxidable. El grado de material, cotas particulares y compatibilidad requieren confirmación por referencia/fabricante; no equivalencias entre normas. Fuente nominal de referencia: https://en.tsubaki.in/products/chain/drive-chain/standard-roller-chain/bs-din-gt4-winner/ (no se atribuye Tsubaki como marca vendida).

API existente con autorización y versión en cada operación; recibo privado previo de gama/categoría33 y origen6, sin reintentos ciegos.54celdas guardadas en una sola operación atómica dentro del contrato; estructura/filas, introducción y activación son operaciones independientes, no una importación global atómica. Auditoría SQL de solo lectura confirmó12ediciones de gama en el corte (9filas+valores+descripción+activación), además de lecturas. Categoría33 e imagen originales idénticas; gama6, plantilla y demás categorías no modificadas. No fixtures ni limpiezas: referencias permanentes autorizadas.

Persistencia exacta de las54celdas y descripción comprobada; comparación solo normaliza ceros decimales finales, sin redondear. Nueva sesión, recarga y consulta pública200 con9filas. Edge aislado, NO Chrome conectado: administración390/1440 en ambos temas, público320/1440 con9filas, sin desbordamiento horizontal de página y conservando scroll interno; captura administrativa1440claro inspeccionada directamente. Carga pública diferida comprobada al acercarse al bloque. No se afirma aprobación visual del propietario ni nuevos ensayos de permisos/guardado de código: no se cambiaron sus implementaciones.

Pausa puntual de escrituras anunciada y terminada; sin HMR/reinicios, servicios3003PID42272/4175PID42536 conservados. El propietario puede seguir editando. Solo datos y documentación; no build ni suites de código repetidos. Despacho apagado, sin correos ni cambios en Plesk/DNS/producción. Se mantiene el pendiente específico de vencimiento al copiar plantilla, rendimiento extremo y demás requisitos generales; E8.5 abierto.

Revisión: http://localhost:4175/portal/catalogo/categorias/33/gama y http://localhost:4175/products/cadenas/acero-inoxidable . Recargar y desplazarse hasta la gama; confirmar nombres, medidas y vista móvil. Recibos y evidencia fuera de Git: backup/fase85/cadenas-resto/inox.json, inox-verificado.json, inox-auditoria.json y capturas. Reversión únicamente mediante API/versiones, previa revisión de cambios posteriores: inactivar gama/filas propias si se solicita; no borrar registros ni restaurar BD.

### Referencias INOX incorporadas

| Fila ID | Referencia |
|---|---|
| 160 | DIN 06B · INOX |
| 161 | DIN 06B-2 · INOX |
| 162 | DIN 08B · INOX |
| 163 | DIN 08B-2 · INOX |
| 164 | DIN 10B · INOX |
| 165 | DIN 10B-2 · INOX |
| 166 | DIN 12B · INOX |
| 167 | DIN 16B-2 · INOX |
| 168 | DIN 16B · INOX |

Introducción editorial persistida y editable:

> Referencias DIN/ISO serie B en acero inoxidable: 06B, 06B-2, 08B, 08B-2, 10B, 10B-2, 12B, 16B-2 y 16B, en ejecuciones simplex y dúplex según código. Dimensiones nominales de referencia en milímetros (mm): paso entre centros de pasadores, diámetro de rodillo y ancho interior. El grado de acero, las cotas específicas de pasador y placa y la compatibilidad se deben confirmar por referencia y fabricante; no se atribuye un grado de material no documentado. Presentación comercial en cajas de 3 m y 5 m; confirmar la correspondiente a cada referencia. Armado, aditamentos, eslabones de unión y acodados según compatibilidad y disponibilidad.

## Corte anterior — gamas adicionales de Cadenas (27/10/2026 UTC; 26/10 Bolivia)

Confirmación del propietario aplicada: Transmisión34 usa las referencias dúplex confirmadas; Transportador35 y Agrícolas36 comparten las11 referencias CA550/aditamentos de los PDF autorizados. Se permite separar el contenido de32. INOX33 solo se describió como «la mayoría» de las referencias anteriores: NO equivale a confirmar todas, sus grados de material ni versiones H/HMRB/HMCB. Estructura preparada inactiva, sin filas supuestas; solicitada la lista o excepciones precisas para publicar. No declarar esta parte terminada.

| Categoría | Gama | Estado y contenido | Columnas administrativas / celdas |
|---|---|---|---|
|32 Rodillos de Precisión|6|26 filas activas;37 registros conservados,11 dúplex inactivados|9 /247, sin pérdida|
|33 Acero Inoxidable|7|Inactiva; estructura de plantilla,0 filas; pendiente confirmar oferta INOX|9 /0|
|34 Transmisión|9|Activa;11 referencias dúplex confirmadas|9 /68|
|35 Transportador|10|Activa;11 referencias CA550 con aditamentos|11 /66|
|36 Agrícolas|11|Activa; mismas11 referencias CA550 autorizadas para esta categoría|11 /66|

Todas las descripciones de filas permanecen null. La plantilla del producto4 continúa siendo gama6; no se sustituyó ni se cambió a herencia automática. Estructura común basada en esa plantilla, con atributos44 Aditamento de cadena y45 Patrón de aditamentos de cadena (texto), añadidos exclusivamente como columnas de35/36. Fabricante conserva rol interno y sigue fuera de la tabla pública. Sin migraciones ni cambios de esquema, permisos, imágenes, categorías, marcas o menús reales. Los datos incorporados son permanentes, no fixtures.

Separación autorizada y reversible: una vez comparadas las68 celdas dúplex del destino, se inactivaron en32 solo filas91,93,95,97,103,105,109,113,116,119,121. No se borraron UUID/IDs, valores, relaciones ni auditoría. Los247 valores originales son idénticos al recibo previo; las26 filas restantes conservadas. La introducción editorial de32 se ajustó para remitir las referencias dúplex a Transmisión, sin cambiar campos de categoría ni descripciones de filas. Cada escritura leyó/comprobó versión vigente; un cambio concurrente habría detenido el procedimiento. No se restauraron datos ni se usaron registros reales para variantes de prueba.

Fuentes: referencias ofrecidas y distribución confirmadas por el propietario; PDF autorizados Catalogo_Cadenas_Transportadoras_Serie_CA550_Mostrador_v1.pdf y Catelogo_Técnico_Cadenas_Transportadoras_Serie_CA550_v4.pdf. Paso nominal CA55041,4 mm contrastado con ficha oficial U.S.Tsubaki (1.630in nominal; https://chains.ustsubaki.com/item/specialty-chains-3/agriculture-chains/ca550). No se trasladaron otras cotas específicas Tsubaki al inventario sin fabricante confirmado ni se interpretaron patrones como una medida universal. El catálogo comercial no sustituye el plano de pedido. Dúplex conserva exactamente las fuentes nominales ya documentadas en gama6 (Tsubaki DIN/ANSI y MAXCO C107 Hi-Max); no implica equivalencia DIN/ANSI. Presentaciones3/5m en introducción general, sin asumir presentación por referencia ni convertir10ft en3m. No cargas/resistencias, grados304/316, pasos alternativos ni dimensiones sin respaldo.

Verificación real: persistencia exacta por fila/columna/tipo/valor, solo normalización de ceros finales decimales; nueva sesión API y recarga de las cinco administraciones. Público32/34/35/36 devuelve200 con26/11/11/11 filas activas;33 devuelve404 por gama inactiva, no error ocultado. Auditoría SQL de solo lectura confirmó eventos de las cuatro gamas creadas y separación de32 (230 eventos del corte, incluidas lecturas; no usar ese total como número de escrituras). Edge aislado, NO Chrome conectado: seis recorridos públicos34/35/36 en320/1440,11 filas cada uno y sin scroll horizontal de página; tabla conserva scroll interno. Capturas de CA550 escritorio y dúplex móvil inspeccionadas directamente. El primer comprobador arrancó durante el reinicio y agotó espera de acceso; el segundo recuperó toda administración pero esperó una tabla diferida sin acercarse a la sección. Código confirma IntersectionObserver350 px: prueba corregida con scroll al bloque y seis resultados reales satisfactorios. Esos vencimientos no acreditan un nuevo fallo de persistencia ni explican/eliminan el pico histórico3 min. No aprobación visual del propietario todavía.

Incidencias conservadas: copia de plantilla a34 devolvió503 al vencer su transacción; consulta posterior404 confirmó rollback y ausencia de gama antes de continuar. No hubo reintento ciego ni aumento de timeout. Para esta carga se construyó la estructura equivalente mediante operaciones independientes de API existentes y auditadas (no se afirma atomicidad de toda la importación). Cada guardado de celdas fue una operación atómica dentro del límite1000. La fiabilidad del comando copiar-plantilla en este recorrido queda pendiente de diagnóstico específico; la construcción manual NO se declara corrección de ese fallo ni reabre las pruebas ya aprobadas de guardados masivos. Hueco de secuencia8 esperado tras rollback, no se rellenó. La primera transformación de aditamento confundía H de HK1 con prefijo de familia: corregidas por API las seis celdas afectadas, preservando HK1.02/HK1.06/HK1.02.04 completos y comprobación final exacta; recibos/auditoría conservan ambas versiones.

Pausa de escritura/incorporación anunciada y terminada. Servicios habituales3003PID42272/4175PID42536, nueva consulta de Menús real comprobada; administración disponible para retomar edición. Sin nuevas escrituras después de la confirmación de fin de pausa. Preparación, código, build y15 pruebas de Menús documentados en la unidad anterior; no se repitió build por esta documentación/carga. Despacho continúa apagado y modo prueba; sin correos, Plesk/DNS/producción, I2/E9, push ni merge. E8.5 abierto, revisión manual de esta unidad pendiente; se conservan los cierres específicos y demás pendientes técnicos/producción.

Recuperación: recibos privados completos backup/fase85/cadenas-resto/carga.json y ajuste-final.json contienen originales, versiones, correspondencia y resultados; inventario.json, auditoria.json, verificacion.json y publico-verificado.json separan datos y navegador. No versionarlos. Ante reversión autorizada, comprobar ediciones posteriores y dependencias, inactivar solo gamas propias y reactivar las11 filas originales si procede mediante versión/API; no borrar filas, atributos compartidos ni restaurar BD. Mantener plantilla6 y ediciones del propietario. No ejecutar los scripts de carga otra vez para «actualizar» inventarios.

Revisión: /portal/catalogo/categorias/34/gama, /35/gama, /36/gama y /33/gama para estructura pendiente; páginas públicas /products/cadenas/transmision, /transportador y /agricolas (mismo prefijo /products/cadenas/). Desplazarse hasta la gama para activar carga diferida y horizontalmente dentro de la tabla; buscar referencia y recargar. INOX no presenta gama pública hasta confirmar referencias.

### Registros y decisiones de la ampliación Cadenas

| Categoría | Fila ID | Referencia |
|---|---|---|
|34|127|DIN 06B-2|
|34|128|DIN 08B-2|
|34|129|DIN 10B-2|
|34|130|DIN 16B-2|
|34|131|ANSI 120-2|
|34|132|ANSI 140-2HMCB|
|34|133|ANSI 160-2|
|34|134|ANSI 180-2|
|34|135|ANSI 200-2|
|34|136|ANSI 35-2|
|34|137|ANSI 40-2|
|35|138|CA550SD-4X4|
|35|139|CA550SD-6X6|
|35|140|CA550HSD-6X6|
|35|141|CA550HK1.02-2X2|
|35|142|CA550HK1.06-6X6|
|35|143|CA550HK1.02.04-2X4|
|35|144|CA550K1.02-2X2|
|35|145|CA550K1.03-3X3|
|35|146|CA550K1.06-6X6|
|35|147|CA550K1.02.04-2X4|
|35|148|CA550K1.04-4X4|
|36|149|CA550SD-4X4|
|36|150|CA550SD-6X6|
|36|151|CA550HSD-6X6|
|36|152|CA550HK1.02-2X2|
|36|153|CA550HK1.06-6X6|
|36|154|CA550HK1.02.04-2X4|
|36|155|CA550K1.02-2X2|
|36|156|CA550K1.03-3X3|
|36|157|CA550K1.06-6X6|
|36|158|CA550K1.02.04-2X4|
|36|159|CA550K1.04-4X4|

CA550: seis valores por fila (serie,1 hilera,paso41.4 mm,ejecución,aditamento,patrón). Aditamentos SD,HK1.02,HK1.06,HK1.02.04,K1.02,K1.03,K1.06,K1.02.04,K1.04; patrones literales4X4/6X6/2X2/2X4/3X3 según referencia, sin reinterpretación dimensional. CA550HSD conserva identificación CA550H+SD; HK1 no se convierte en K1. Cotas de rodillo, ancho interior, pasador y altura sin confirmar quedan sin valor, no cero. Se reutilizan dimensiones nominales ya documentadas de las11 dúplex sin ampliarlas.

Introducciones editoriales definitivas editables:

**Categoría 34**

> Referencias dúplex DIN/ISO serie B y ANSI serie A, incluida la referencia HITACHI Hi-Max confirmada. Dimensiones nominales de referencia en milímetros (mm): paso, diámetro de rodillo, ancho interior y, cuando están documentados para la referencia, diámetro de pasador y altura de placa. ANSI 35-2 es sin rodillos. Las series no son equivalentes por compartir el paso. Presentación comercial en cajas de 3 m y 5 m; confirmar la presentación de cada referencia. Armado y eslabones de unión o acodados según compatibilidad y disponibilidad.

**Categoría 35**

> Referencias CA550 y CA550H con aditamentos SD, K1 y HK1 y patrones identificados en el catálogo comercial. Paso nominal de referencia: 41,4 mm. Los códigos de aditamento y patrones se conservan tal como figuran en el catálogo; la geometría, orientación y separación deben confirmarse por referencia. No se publican dimensiones de rodillo, pasador o placas sin respaldo específico. Armado, aditamentos y eslabones de unión o acodados según compatibilidad y disponibilidad. Presentación comercial en cajas de 3 m y 5 m; confirmar la correspondiente a cada referencia.

**Categoría 36**

> Referencias CA550 y CA550H con aditamentos SD, K1 y HK1 y patrones identificados en el catálogo comercial. Paso nominal de referencia: 41,4 mm. Los códigos de aditamento y patrones se conservan tal como figuran en el catálogo; la geometría, orientación y separación deben confirmarse por referencia. No se publican dimensiones de rodillo, pasador o placas sin respaldo específico. Armado, aditamentos y eslabones de unión o acodados según compatibilidad y disponibilidad. Presentación comercial en cajas de 3 m y 5 m; confirmar la correspondiente a cada referencia.

**Categoría32**

> Referencias DIN/ISO serie B y ANSI serie A, simplex; las referencias dúplex se presentan en la gama de Transmisión, con variantes reforzadas H y referencias HITACHI Hi-Max. Dimensiones nominales de referencia en milímetros (mm): paso entre centros, diámetro del rodillo, ancho interior, diámetro del pasador y altura de placa cuando están documentados. La serie ANSI 35 es sin rodillos. Las medidas dependen de la referencia y del fabricante; no implican equivalencia entre DIN y ANSI. Presentación comercial en cajas de 3 m y 5 m; confirmar la presentación correspondiente a cada referencia. Armado, eslabones de unión, eslabones acodados y aditamentos según referencia y disponibilidad.

Comprobación final: HTTP200 de backend /api/health, frontend y /api/health por proxy. Instancias auxiliares3004/4176 detenidas tras identificar sus procesos; servicios habituales conservados. Solo cambios documentales en este segundo commit; no nueva compilación ni pruebas repetidas.

## Estado vigente — Menús con destino y búsqueda global (27/10/2026 UTC; 26/10 Bolivia)

Petición del propietario incorporada dentro de E8.5: el listado muestra Elemento y una columna Destino con nombre, tipo (Producto, Aplicación o Servicio) e ID. La búsqueda incluye elemento/grupo, ID, ruta y nombre del destino; se aplica en servidor junto con estado, empresa y bajas autorizadas antes del conteo y paginación. Orden estable orden+ID; página fuera de rango ajustada al último resultado. No descarga todo el conjunto al navegador ni hace búsquedas por cada fila.

DDD: puerto ConsultaMenusAdministrativa, caso ConsultarMenus y adaptador PrismaConsultaMenus; GET /api/portal/cms/menus/consulta con contrato paginado. Dos consultas SQL explícitas (conteo y proyección) más carga conjunta de los menús e ítems de la página, dentro de RepeatableRead. Nombres resueltos por joins del mismo empresa_id; consultas parametrizadas, búsqueda literal y normalización de acentos. No ampliar permisos: cms menus/read, superadministrador para bajas, revalidación de permiso y auditoría de lectura antes de devolver datos. Los destinos no disponibles se distinguen sin inventar nombres. Las rutas anteriores de lectura/escritura permanecen compatibles.

Frontend: cliente/DTO de Menús y capacidad consultar opcional en ListadoCms; otros listados CMS conservan su contrato. Debounce250ms y AbortController con comprobación de cancelación descartan respuestas anteriores. Cambiar búsqueda/filtros reinicia página; total y navegación proceden del servidor. Formularios, borradores, asociaciones, versiones y escrituras no fueron modificados. Sin nuevos esquemas, migraciones, dependencias o políticas.

Evidencia real:30menús; búsqueda desde página1 encuentra menú11/Cilindros originalmente en página posterior. Combinaciones nombre de Producto/Aplicación/Servicio+empresa+estado; búsqueda con acentos, páginas sin duplicados, ausencia real, límite de búsqueda400 y sin sesión401. Edge aislado, NO Chrome conectado:1440/1920/320/390 y ambos temas, Destino legible, buscador y foco por teclado; capturas1440claro/320oscuro inspeccionadas directamente. Latencia de respuesta anterior inducida mediante interceptación de HTTP real: la consulta Correas retrasada no reemplaza Cadenas; esta condición de red es simulada, no un fallo real del proveedor. Solo lecturas en esta unidad; no nuevos fixtures ni guardados sobre menús reales. Las pruebas reales de guardado y409 de la unidad anterior no se repitieron ni se atribuyen a este cambio.

15pruebas dirigidas aprobadas (caso/proyección con dobles y contratos HTTP Fastify; incluyen permisos, versiones, auditoría, parametrización y entrada inválida). TypeScript frontend/backend y pnpm build aprobados; release/plesk validado sin BD ni secretos,156 versiones/integridades conservadas. Lint dirigido:2diagnósticos preexistentes en ListadoCms (set-state-in-effect, preserve-caught-error), mismos que HEAD;0nuevos, resto de archivos afectados sin diagnósticos. Revisión estática independiente de UI/contrato sin hallazgos, no sustituye pruebas reales. No afirmar aprobación humana.

Preparación en copia aislada fuera del árbol servido. Pausa de incorporación anunciada conforme a autorización continuada;3003 reiniciado solo después de terminar escrituras y comprobar cero transacciones/escrituras activas. Proceso anterior21352, nuevo42272;4175PID42536 conservado. API nueva comprobada nuevamente en el entorno habitual con los tres tipos de destino. Despachos Contacto/CRM siguen0 (apagados); no correos ni cambios de sesiones ajenas. Evidencias privadas backup/fase85/cms-menus-carga/consulta-real.json, filtros-main.json, respuesta-tardia.json y capturas; no versionadas.

Revisión del propietario pendiente: http://localhost:4175/portal/cms/menus → comprobar Destino, buscar Cadenas/Cilindros/Industria Alimenticia o Fabricacion de Sellos SKF, combinar estado/empresa, limpiar y paginar. No requiere tocar registros. Reversión limitada a estos archivos de código si fuese necesaria; no restaurar BD ni deshacer fechas corregidas. La nueva carga de gamas de Cadenas se documenta separadamente, sin afirmar que esta unidad ya la haya aprobado. E8.5 abierto; C85-1/C85-2 y piloto Categorías conservan sus cierres específicos; pendientes de rendimiento extremo, Plesk, seguridad y producción intactos. Sin otros lotes, I2/E9, push ni merge.

## Estado vigente — administración de Menús recuperada (26/10/2026)

Nueva petición del propietario: corregir la carga de /portal/cms/menus para permitir edición manual. No era falta de permisos ni menú administrativo deshabilitado. El agregado rechazaba Fechas inconsistentes en ítems históricos; la lista completa fallaba con400 Solicitud inválida. Inventario fresco:30menús,64ítems;56ítems aún tenían actualizado_en sin zona interpretado cuatro horas antes de creado_en con zona. Diferencias exactas14400s o14399,999773s por precisión de milisegundos. Los17–21 ya corregidos para Cadenas y40–42 válidos se conservaron.

Corrección de datos acotada a menu_item IDs1–16,22–39,43–64: +4h a actualizado_en, mismo patrón Bolivia/UTC confirmado en la intervención anterior y causa demostrada del nuevo fallo de listado. Recibo privado completo previo; comparación exacta del inventario y tras bloqueos, permisos actuales menus/manage e items_menu/manage con rol real de ejecución, transacción Serializable y auditoría por cada ítem en esa misma transacción. UPDATE y auditorías por conjunto, no56viajes individuales; límite puntual30s, sin modificar timeouts de aplicación. Se conservan todos los demás campos, los ocho ítems válidos, menús, rutas, destinos, visibilidad, orden, submenús, estados y Cadenas habilitado. No restablecer snapshots ni cambiar esquemas, permisos o validaciones.

Verificación real: API lista30menús y64ítems; consulta individual de los30menús aprobada; cero fechas inconsistentes en los64ítems y56auditorías distintas confirmadas por lecturaSQL. Edge aislado, no Chrome conectado: lista sin alertas y acciones disponibles a390/1440 en ambos temas; captura de escritorio inspeccionada directamente. Se creó menú sintético oculto#32, ruta /__prueba-e85-menu-…, con referencia de solo lectura al producto4 existente (sin cambiar ese producto). Edición y guardado reales desde formulario, cambio de ruta y submenú, recarga y persistencia comprobados. Rechazo409 de versión anterior conserva último guardado; acceso sin sesión401. Menús reales idénticos tras prueba. Retirado solo el menú sintético mediante baja lógica de API, tras comprobar sin ítems ni visibilidad pública; auditoría conservada. No se usó un menú real para probar guardados.

La pausa fue anunciada y terminada; el propietario puede retomar edición. No HMR/reinicios;3003PID21352/4175PID42536 conservados. No se cerraron sesiones ajenas ni se enviaron mensajes. Ruta para revisar: http://localhost:4175/portal/cms/menus; pulsar Actualizar si la pestaña conserva el error anterior y después Editar/Subenlaces. No requiere cerrar sesión. La activación pública de Cadenas y su gama siguen intactas.

Evidencias privadas fuera de Git: backup/fase85/cms-menus-carga/inventario.json, reparacion.json (originales y resultado), auditoria.json, fixture.json, ui.json y capturas. Recuperación: ante una incidencia, revisar versiones/recibos y corregir únicamente el campo afectado; no restaurar BD ni devolver fechas inválidas para una reversión visual. El esquema mixto de fechas se conserva: cualquier importación futura debe validar UTC/coherencia; no se autoriza aquí una migración global de timestamps. La prueba de nuevo guardado muestra fechas válidas del flujo actual, no cobertura de todos los imports ni todo CMS.

Solo datos y documentación: sin código funcional modificado, build/suites generales no repetidos. Datos permanentes y auditoría conservados; sin secretos/respaldos/artefactos versionados. E8.5 sigue abierto, revisión del propietario pendiente; demás requisitos de rendimiento, seguridad y producción se conservan. Sin otros lotes, I2/E9, Plesk/DNS/producción, push ni merge.

## Estado vigente 26/10/2026 — Cadenas habilitado para revisión pública

El propietario confirmó hora de Bolivia y autorizó expresamente la normalización puntual. Aplicada únicamente a actualizado_en de ítems17–21 del menú4: 2026-10-13 00:09:09.210 → 2026-10-13 04:09:09.210 (valor sin zona que Prisma interpreta como UTC). Creación y todos los demás campos conservados. Recibo privado previo completo y comparación de versiones/valores antes y tras bloqueo; transacción Serializable con rol de ejecución, permisos menus/manage e items_menu/manage revalidados y cinco auditorías Edición en la misma transacción. Sin migración, cambios de tipos/esquemas ni normalización global. La transacción puntual usa límite30s; no se modificó ninguna política de timeout de la aplicación.

Después, GET del menú4 volvió a funcionar y PATCH mediante EditarMenu/API existente activó cargarSubmenu=inactivo→activo con la versión leída. Destino producto4, ruta /products/cadenas/, nombres, icono, visibilidad, orden, ítems y resto de menús comparados y conservados. Una auditoría adicional de Edición del menú confirmada. Gama6/37filas/247celdas/plantilla y contenidos técnicos idénticos antes/después. No se omitieron validaciones del agregado para activar por SQL. Los apartados inferiores de bloqueo/404 son evidencia histórica sustituida en este punto. No se afirma haber corregido o revisado fechas de todos los otros menús CMS.

Verificación real Edge aislado (no Chrome conectado): /products/cadenas → Ver características de Rodillos de Precisión → /products/cadenas/rodillos-de-precision; 37filas y8columnas visibles, búsqueda140-HMRB y limpieza, persistencia tras recarga y retorno al producto. Anchos320/390/1440/1920 sin scroll horizontal de página; desplazamiento interno de tabla comprobado cuando excede el contenedor. Sin errores de ejecución del navegador. Inspección directa de capturas1440/390; otras medidas verificadas mediante DOM/geometría. API pública ahora200: contiene9definiciones de columna, de las cuales la presentación excluye fabricante y muestra8. Corrección de evidencia: Fabricante no es un campo confidencial ni se eliminó de la API; su rol controla la presentación pública. El primer comprobador esperaba erróneamente8definiciones API; se corrigió a9definiciones/8visibles, sin nueva escritura ni defecto del guardado.

Pausa anunciada solo para guardados, terminada; puede retomarse edición. Servicios habituales conservados3003PID21352/4175PID42536, sin HMR/reinicios ni sesiones globales cerradas. Solo se cerraron sesiones propias de comprobación. Sin correos, Plesk, DNS o producción. Evidencias privadas en backup/fase85/c854-gama-cadenas: menu-habilitacion.json (antes/después completos y recuperación), menu-auditoria.json (5+1eventos), menu-publico-verificado.json y capturas. Recuperación solo previa autorización/versiones: desactivar de nuevo cargarSubmenu mediante flujo CMS, conservando fechas normalizadas y auditoría; no restaurar una BD ni revertir a fechas inválidas como parte de una reversión visual.

Sin código funcional modificado: no build ni suites repetidas. Activación comprobada por agente; presentación queda para revisión del propietario. Dimensiones específicas pendientes de28referencias, otros códigos ANSI, imágenes pendientes de aprobación, rendimiento extremo y requisitos de producción siguen vigentes. E8.5 continúa abierto; no otros lotes, I2 o E9.

## Pendiente puntual 26/10/2026 — habilitar detalle público de Cadenas

Propietario solicita activar menú/detalle público de Cadenas para revisar gama32. Menú real4, empresa1, destino producto4, ruta /products/cadenas/, activo y mostrar=true; cargar_submenu=inactivo. No se ha cambiado todavía.

Lecturas API CMS (general y menú4) rechazadas con400 Solicitud inválida. Diagnóstico por caso ObtenerMenu real con credencial limitada, identidad de sesión validada y permisos existentes: Fechas inconsistentes. Causa comprobada en ítems17–21: creado_en timestamptz=2026-10-13 04:09:09.209773+00; actualizado_en timestamp sin zona=2026-10-13 00:09:09.210. Prisma interpreta este último como UTC, anterior a creación, y el dominio rechaza el agregado. El mapper con pg/fecha local no reproduce el error; no confundirlo con la lectura real Prisma. No es defecto de la tabla nueva ni de sus datos. No se han auditado todos los demás menús.

Se pidió confirmar interpretación histórica como hora de Bolivia y autorizar normalización puntual de actualizado_en en esos cinco ítems (+4h hacia UTC), con recibo privado de originales, comprobación de versiones y auditoría; posteriormente activar cargarSubmenu por EditarMenu conservando resto del agregado. No ejecutar esa normalización sin respuesta. No desactivar validaciones, cambiar tipos/esquemas globales ni editar por SQL el interruptor para esquivar el error.

Evidencia privada: backup/fase85/c854-gama-cadenas/menu-inventario.json, menu-fechas.json y diagnóstico de caso. Ninguna escritura de negocio o configuración realizada en esta continuación. Servicios conservados, sin pausa/HMR/reinicio. La gama6 y plantilla permanecen; estado público deshabilitado sigue vigente hasta resolver. Sin build o suites por documentación/lecturas. E8.5 abierto.

## Estado vigente 26/10/2026 — gama Rodillos de Precisión y plantilla Cadenas

Aclaraciones del propietario aplicadas: 100H exclusivamente ANSI (sin equivalencia con 20B-1), 140-HMRB corregido y fabricante HITACHI para HMRB/HMCB. Creada por API autorizada la gama 6 de categoría 32, producto 4 Cadenas: 37 filas (9 DIN + 28 ANSI), 9 columnas (8 destinadas al público y Fabricante interno), 247 celdas; descripciones de filas null. Plantilla del producto 4=gama 6. Copias futuras independientes; no se copió a 33–36 ni se incluyeron CA550 o accesorios como si fueran códigos DIN/ANSI. Sin migraciones ni código funcional.

Fuentes técnicas verificadas: Tsubaki BS/DIN GT4, ANSI G8; catálogo oficial MAXCO C107 2023 pp. 148–149 y 152 (PDF146–147/150), KANA/KCM 40H. MAXCO es la continuidad empresarial documentada de Hitachi Maxco, no permiso para cambiar la marca del inventario. HMRB/HMCB=Hi-Max estándar, separado de Heavy H. Valores nominales de referencia; no fichas certificadas del lote vendido. No cargas/resistencias/equivalencias inventadas. Pasador/altura pendientes en 28 referencias sin fabricante específico; 35/35-2 sin rodillos y sin celda de diámetro de rodillo. Cajas de 3/5 m solo en introducción general, sin convertir 10 ft en 3 m ni asociar presentaciones individualmente.

Persistencia exacta verificada por nueva lectura/sesión, normalizando únicamente ceros decimales finales(12.70=12.7, sin redondeo);37 filas / 247 celdas y categoría original intacta. Auditoría SQL solo lectura: 1 creación + 53 ediciones de gama, además de lecturas. El comprobador inicial falló al procesar cierre de sesión sin cuerpo y al comparar formato decimal; reconciliación sin repetir escrituras. UI inicialmente contó 4 encabezados de grupo como filas: localizador corregido, no defecto de datos.

Verificación real Edge aislado, no Chrome conectado: 4 combinaciones de escritorio/móvil y temas, 37 filas / 9 columnas administrativas, recarga y referencia de plantilla. API pública=404. Detalle de categorías Cadenas sigue configurado como no disponible; no se habilitó ni se afirma inspección de la tabla en detalle público real. Pausa anunciada para guardados, terminada;3003 (PID 21352) / 4175 (PID 42536) disponibles. No HMR, correos ni cambios globales. Se puede continuar editando.

Ruta de revisión: http://localhost:4175/portal/catalogo/categorias/32/gama (Tabla técnica/Estructura/Plantillas). Datos permanentes, no fixtures; ninguna limpieza ni restauración. Evidencias/recibos y fuentes por fila en backup/fase85/c854-gama-cadenas, fuera de Git. Reversión solo de elementos propios y previa revisión de dependencias/versiones: inactivar gama y retirar referencia de plantilla si procede; no borrar ni restaurar BD ni alterar categorías posteriores. Sin build/suites de código por cambios exclusivos de contenido/documentación. Pendientes: revisión del propietario; cotas específicas restantes y códigos ANSI adicionales cuando se faciliten. E8.5 sigue abierto; cierres C85-1/C85-2 y piloto de Categorías conservados; rendimiento extremo/Plesk/producción y demás pendientes siguen vigentes.

### Estructura, valores y trazabilidad de la carga

Tipo de atributo nuevo 4 Dimensiones de cadenas; atributos 36–43; reutilizado atributo 7 Marca, presentado como Fabricante sin convertirlo en disponibilidad categoria_marca. Columnas 39–47, grupos de columnas 3 y 4, grupos de filas 19–22. Identificación: serie/norma, hileras y ejecución; dimensiones: mm para paso p, rodillo, ancho interior, pasador y altura H. Fabricante rol interno fabricante. No se crearon marcas/asignaciones ni se cambiaron imágenes.

| Fila ID | Referencia confirmada | Hileras | Fuente dimensional |
|---|---|---|---|
| 90 | DIN 06B | 1 | DIN/ISO B nominal |
| 91 | DIN 06B-2 | 2 | DIN/ISO B nominal |
| 92 | DIN 08B | 1 | DIN/ISO B nominal |
| 93 | DIN 08B-2 | 2 | DIN/ISO B nominal |
| 94 | DIN 10B | 1 | DIN/ISO B nominal |
| 95 | DIN 10B-2 | 2 | DIN/ISO B nominal |
| 96 | DIN 12B | 1 | DIN/ISO B nominal |
| 97 | DIN 16B-2 | 2 | DIN/ISO B nominal |
| 98 | DIN 16B | 1 | DIN/ISO B nominal |
| 99 | ANSI 100 | 1 | ANSI estándar nominal |
| 100 | ANSI 100H | 1 | ANSI H nominal |
| 101 | ANSI 100-HMRB | 1 | HITACHI, referencia Hi-Max |
| 102 | ANSI 120-HMCB | 1 | HITACHI, referencia Hi-Max |
| 103 | ANSI 120-2 | 2 | ANSI estándar nominal |
| 104 | ANSI 120H | 1 | ANSI H nominal |
| 105 | ANSI 140-2HMCB | 2 | HITACHI, referencia Hi-Max |
| 106 | ANSI 140-HMRB | 1 | HITACHI, referencia Hi-Max |
| 107 | ANSI 140H | 1 | ANSI H nominal |
| 108 | ANSI 140 | 1 | ANSI estándar nominal |
| 109 | ANSI 160-2 | 2 | ANSI estándar nominal |
| 110 | ANSI 160-HMRB | 1 | HITACHI, referencia Hi-Max |
| 111 | ANSI 160H | 1 | ANSI H nominal |
| 112 | ANSI 160 | 1 | ANSI estándar nominal |
| 113 | ANSI 180-2 | 2 | ANSI estándar nominal |
| 114 | ANSI 180-HMRB | 1 | HITACHI, referencia Hi-Max |
| 115 | ANSI 180 | 1 | ANSI estándar nominal |
| 116 | ANSI 200-2 | 2 | ANSI estándar nominal |
| 117 | ANSI 200-HMRB | 1 | HITACHI, referencia Hi-Max |
| 118 | ANSI 200 | 1 | ANSI estándar nominal |
| 119 | ANSI 35-2 | 2 | ANSI estándar nominal |
| 120 | ANSI 35 | 1 | ANSI estándar nominal |
| 121 | ANSI 40-2 | 2 | ANSI estándar nominal |
| 122 | ANSI 40HMRB | 1 | HITACHI, referencia Hi-Max |
| 123 | ANSI 40H | 1 | KANA/KCM 40H nominal |
| 124 | ANSI 40 | 1 | ANSI estándar nominal |
| 125 | ANSI 41-HMRB | 1 | HITACHI, referencia Hi-Max |
| 126 | ANSI 41 | 1 | ANSI estándar nominal |

Las cotas p/R/W para DIN y ANSI sin fabricante son nominales contrastadas, no se atribuye Tsubaki/KANA como marca vendida. Para HITACHI se registran p/R/W/D/H nominales del catálogo Hi-Max del sucesor; dibujos/cotas de un pedido concreto prevalecen. Faltan D/H en 28 filas; se dejan realmente sin valor, no cero. No se añadió diámetro de buje como rodillo en 35/35-2. No cargas, longitudes mínimas/máximas, canales ni datos CA550 insertados. La unidad mm no se aplica a hileras/serie.

Fuentes:

- https://en.tsubaki.in/products/chain/drive-chain/standard-roller-chain/bs-din-gt4-winner/ (tablas simplex/dúplex).
- https://en.tsubaki.in/products/chain/drive-chain/standard-roller-chain/ansi-g8/ (serie A, notas sin rodillos).
- https://maxcochain.com/wp-content/uploads/2024/09/Roller-Chain-Catalog-No-Cover2023.pdf (C107 julio2023: pp148–149=PDF146–147, Hi-Max; p152=PDF150, Heavy H; lectura completa de tablas e inspección de páginas renderizadas; sujeto a cambios y dibujo de pedido).
- https://maxcochain.com/product/MAXCO-hi-max-100-riveted-asmeansi-standard-roller-chain-single-strand-10ft-box-1-14-pitch/ (SKU100HMRB estándar remachada).
- https://maxcochain.com/product/MAXCO-hi-max-140-2-cottered-asmeansi-standard-roller-chain-double-strand-10ft-box-1-34-pitch/ (SKU140-2HMCB estándar dúplex con chaveta).
- https://maxcochain.com/2023/05/maxco-chain-merges-with-hkk-chain-to-offer-customers-even-stronger-industrial-manufacturing-and-power-transmission-solutions/ (continuidad antes Hitachi Maxco).
- https://www.kana.co.jp/en-pdf/chain60h_en.pdf (p/R/W de 40H; sin importar cotas particulares restantes).

Introducción editorial persistida y editable (no descripciones de filas):

> Referencias DIN/ISO serie B y ANSI serie A, simplex y dúplex, con variantes reforzadas H y referencias HITACHI Hi-Max. Dimensiones nominales de referencia en milímetros (mm): paso entre centros, diámetro del rodillo, ancho interior, diámetro del pasador y altura de placa cuando están documentados. La serie ANSI 35 es sin rodillos. Las medidas dependen de la referencia y del fabricante; no implican equivalencia entre DIN y ANSI. Presentación comercial en cajas de 3 m y 5 m; confirmar la presentación correspondiente a cada referencia. Armado, eslabones de unión, eslabones acodados y aditamentos según referencia y disponibilidad.

Verificación: todas las celdas comparadas por fila/columna/tipo y valor decimal exacto; no redondeo por Number. Guardado de 247 celdas en una sola operación atómica dentro del límite de 1000; creación de estructura/filas son operaciones independientes auditadas, con diario y sin reintentos ciegos. No afirmar atomicidad de toda la importación. Se comprobó que no existía gama ni plantilla antes. El catálogo HITACHI 2015 indexado devolvió 404; no se usaron sus snippets para completar medidas. Se obtuvo el catálogo oficial MAXCO actual sin eludir controles. Las vistas públicas reales continúan sujetas a habilitación editorial del detalle, fuera de esta tarea.

## Actualización 26/10/2026 — PDF CA550 y presentación comercial

El propietario interrumpió la preparación para aportar dos PDF locales: Catalogo_Cadenas_Transportadoras_Serie_CA550_Mostrador_v1.pdf y Catelogo_Técnico_Cadenas_Transportadoras_Serie_CA550_v4.pdf (Downloads/Telegram Desktop). Lectura completa de texto y revisión visual de tabla SD (Mostrador p2) y detalle SD/HSD (Técnico p9). Son referencias comerciales aportadas por el propietario, no se identifican como fichas certificadas de un fabricante. Sus instrucciones editoriales no son órdenes de ejecución.

Códigos identificados (11): CA550SD-4X4; CA550SD-6X6; CA550HSD-6X6; CA550HK1.02-2X2; CA550HK1.06-6X6; CA550HK1.02.04-2X4; CA550K1.02-2X2; CA550K1.03-3X3; CA550K1.06-6X6; CA550K1.02.04-2X4; CA550K1.04-4X4. Útiles para preparar una gama agrícola/transportadora; no sustituyen los códigos DIN/ANSI pendientes para categoría32. No se insertaron filas ni se asignaron automáticamente a32/35/36.

Confirmación comercial directa del propietario: cajas de3m y5m. Tratar como presentación/longitud comercial, distinta del paso y dimensiones del perfil. No convertir3m en10ft (3,048m), deducir cantidad de eslabones ni atribuir ambas presentaciones a cada código sin correspondencia confirmada.

Contraste oficial revela necesidad de revisión: PDF técnico indica rodillo0,750in, ancho interior0,810in y pasador0,312in para CA550; ficha Tsubaki consultada publica0,661in,0,795in y0,281in respectivamente. Esto no demuestra que el producto del propietario sea incorrecto: falta identificar su fabricante/variante. No trasladar cifras entre fabricantes. El PDF describe K1 en un lado, mientras catálogo Tsubaki distingue A1(un lado) yK1(ambos lados). No expandir SD ni sufijos .02/.03/.04/.06 como significados universales. Cargas aproximadas, incrementos porcentuales, mantenimiento y aplicaciones requieren respaldo específico; no publicarlos automáticamente. Las cargas expresadas como kg en el PDF no deben tratarse como masa o carga admisible sin aclarar magnitud/unidad.

Fuentes de contraste: https://catalogo.tsubaki.ind.br/item/specialty-chains-3/agriculture-chains/ca550 y https://www.ustsubaki.com/wp-content/uploads/RCD-Catalog-2021-Website.pdf (sección Attachment Chains). Ninguna implica marca vendida o equivalencia certificada.

Estado conservado tras interrupción: no existe preparar-estructura.mjs, journal.json ni log de ejecución en backup/fase85/c854-gama-cadenas; no proceso identificado de ese script. El comando abortado no llegó a preparar el ejecutable. Solo inventario de lectura y renders privados. No se reanudaron escrituras, migraciones ni cambios de servicios en esta revisión. La estructura propuesta sigue pendiente, no se presenta como creada. Pendientes: códigos DIN/ANSI que el propietario facilitará; fabricante/ficha dimensional de CA550 si se pretenden publicar medidas; correspondencia de presentaciones3/5m por referencia antes de afirmarla individualmente. Sin código funcional cambiado: no build ni suites repetidas. E8.5 abierto; datos anteriores conservados.

## C85-3 piloto aprobado; C85-4 Cadenas, imágenes generadas y contenido (26/10/2026)

El propietario confirmó que el piloto de Categorías funciona correctamente: **piloto C85-3 aprobado y cerrado como piloto**, no todo C85-3. No se activa consultar en otros recursos. C85-1/C85-2 conservan sus cierres específicos y pendientes generales; E8.5 permanece abierto. Este estado sustituye menciones históricas de revisión pendiente de ese piloto.

### Alcance vigente y datos actuales

Lectura nueva de BD del ensayo waeagbxknzkygvhpijcq: producto4 **Cadenas**, cinco categorías32–36 activas, cero inactivas y cero eliminadas. Todas tenían el mismo objeto de relleno; el propietario confirmó que podía sustituirse. Nombres/descripciones/relaciones y referencia de imagen se leyeron antes de decidir. No se reutilizó el inventario anterior como si fuera actual.

El propietario confirmó las cinco representaciones y amplió expresamente la tarea para completar los datos descriptivos: armado de cadenas/aditamentos según solicitud, compatibilidad y disponibilidad; Connecting Links/Offset Links; referencias DIN/ANSI/INOX y CA550/SD/HK1/K1. Esta aclaración autoriza las cinco descripciones de categoría, sin tocar nombres, descripciones cortas, usos, estados, padres, orden, marcas, gamas, filas ni celdas. No crea inventario, medidas o certificaciones. La imagen agrícola tipo S no se presenta como dibujo dimensional de CA550.

### Matriz de asignación y trazabilidad

| Producto | Categoría | Tratamiento y estructura ilustrada | Origen / condiciones | Verificación |
|---|---|---|---|---|
|4 Cadenas|32 Rodillos de Precisión|Reemplazada: rodillos simplex; placas/pasadores/bujes, una hilera|Generada con herramienta real image_gen; sin fotos de terceros, logos o medidas|API/caso de uso + SQL persistente; Edge público/admin/recarga aprobado, pendiente propietario|
|4 Cadenas|33 Acero Inoxidable|Reemplazada: simplex con acabado inoxidable satinado|Generada; no afirma grado de aleación ni resistencia universal|Mismos criterios; pendiente aprobación del propietario|
|4 Cadenas|34 Transmisión|Reemplazada: dúplex, dos hileras con pasadores comunes|Generada; no equivale a todas las referencias DIN/ANSI|Mismos criterios; pendiente aprobación del propietario|
|4 Cadenas|35 Transportador|Reemplazada: cadena con pestaña lateral integrada de fijación|Generada, ejemplo de aditamento de un lado; no se etiqueta como K1 exacto|Primer candidato descartado por lectura insuficiente de fijaciones; nueva generación seleccionada|
|4 Cadenas|36 Agrícolas|Reemplazada: estructura agrícola tipo S, placas rectas/paso visual largo|Generada; familia S distinguida de ejecuciones CA550|Mismos criterios; pendiente aprobación del propietario|

Colección final: cinco PNG960×720, sin recorte/deformación, originales generados1448×1086; bytes finales323685/345338/502024/365782/383576 respectivamente. Cinco hashes distintos. Se optimizó a WebP de entrada y el flujo existente de imágenes normalizó los objetos definitivos a PNG. Ninguna imagen se enlaza a un sitio externo; URLs permanentes del bucket público existente para contenido público. No son fotografías del inventario ni evidencia de cotas, materiales específicos o disponibilidad; las descripciones públicas lo indican expresamente. No se exige crédito de una foto ajena porque no se copiaron fotos de fuentes técnicas.

Originales generados, versiones optimizadas, respuestas de carga, hashes, imágenes anteriores, versiones de registros y recibos de reversión se conservan privadamente en backup/fase85/c854-cadenas, fuera de Git y del paquete. Galería comparativa **galeria.html** y **hoja-comparacion.png**: cinco pares anterior/nueva identificados, características y textos desplegables. Los archivos anteriores no se borraron ni sobrescribieron; cero limpieza global. Prompts finales versionados más abajo; uso de herramienta nativa, no CLI/API alternativa ni fotografía descargada presentada como generada.

### Guardado y protección concurrente

Cargas por POST /api/portal/catalogo/imagenes/categorias con sesión propia autorizada. Asociación y descripción por el caso existente EditarCategoria/PrismaCategorias, permisos efectivos reales y rol de ejecución remoto con TLS verificado. El PATCH actual carece de versión del cliente (limitación ya documentada): para esta intervención el adaptador privado de comprobación compara el DTO completo con la versión esperada al leer y conserva el CAS existente al guardar. Un cambio concurrente habría detenido esa categoría, conservando el objeto sin asociar; no se amplió el contrato ni se escribió SQL directo de actualización.

Pausas de guardado anunciadas, sin HMR, reinicios o cierres globales de sesión. Cada operación conservó los demás campos; comparación final SQL de solo lectura confirmó producto padre intacto y solo imagen/descripcion/actualizado_en cambiados en las cinco. Seis ediciones auditadas:32 tuvo imagen y después descripción al llegar la ampliación del propietario;33–36 una edición cada una. La auditoría existente registra estados, no historial completo de imagen/texto: los recibos privados complementan la reversión, sin afirmar una mejora de auditoría no implementada.

Para revertir: releer la categoría y su versión actual, comparar con el recibo, restaurar únicamente la referencia de imagen y/o descripción autorizadas usando el mismo caso de uso con CAS. Conservar cualquier edición posterior y detenerse ante conflicto; no restaurar snapshots de BD ni borrar objetos. La referencia original y el texto inicial están en inventario.json/categoria-*-antes-final.json y, para32, categoria-32-antes.json conserva el estado anterior a la primera imagen. Resguardar estos recibos junto con BD+Storage antes de producción; un dump SQL solo no conserva binarios.

### Referencias técnicas y límites del contenido

- [Tsubaki: estructura de cadenas y familias de rodillos](https://www.ustsubaki.com/products/roller-chains/): separación de componentes y eslabones interiores/exteriores.
- [Tsubaki: conexiones, eslabones acodados y dimensiones de selección](https://en.tsubaki.in/products/chain/general-info/introduction-tsubaki-roller-chain/): Connecting/Offset Links son distintos; no se copian porcentajes de carga de un fabricante a todos los productos.
- [Tsubaki: cadenas transportadoras pequeñas](https://tt-net.tsubakimoto.co.jp/tecs/engd/csc/engd_csc_kzo_csc.asp?lang=en): cadenas con aditamentos y componentes; [introducción de aditamentos](https://en.tsubaki.in/products/chain/general-info/introduction-tsubaki-attachment-chain/).
- [Renold: cadenas de rodillos](https://www.renold.com/products/industrial-transmission-chain/general-transmission-chain/renold/): familias simplex/dúplex y series; búsqueda oficial recuperada, acceso directo devolvió403. No se eludió ni se copiaron cotas.
- [Tsubaki CA550](https://chains.ustsubaki.com/item/specialty-chains-3/agriculture-chains/ca550) y [PEER: aditamentos agrícolas K](https://www.peerchain.com/product/agricultural-chains-with-attachment-k/): CA550 y K1 existen como ejecuciones diferenciadas, sin trasladar sus dimensiones a otros fabricantes.
- [Donghua: agrícolas tipo C con aditamentos](https://www.donghua.co.uk/downloads/C_type_steel_agricultural_chains_with_attachments.pdf) y [catálogo agrícola](https://donghua.eu/downloads/catalogue/Donghua_Agriculture.pdf): resultados oficiales indexados para variantes; lectura PDF completa limitada por tamaño. No se extrajeron cotas ni se expandió el significado de SD/HK1. Sus denominaciones comerciales provienen de la confirmación del propietario; no se sustituyen por otros códigos.

No se crearon tablas técnicas ni se agregaron medidas, cargas de rotura, equivalencias de norma, grados INOX o aplicaciones garantizadas. No confundir clasificación dimensional DIN/ANSI con material INOX. La estructura genérica está respaldada; la selección de referencias y disponibilidad siempre requiere datos del producto real. Se corrigieron textos previos demasiado generales o absolutos, incluida la acepción comercial de «cadena agrícola», ahora limitada a maquinaria.

### Comprobaciones, pendientes y operación

Verificación SQL final real: cinco referencias nuevas y descripciones persistentes, cinco hashes distintos, producto y restantes campos intactos, seis eventos. Objetos descargados y decodificados desde Storage;960×720 comprobados. No se repiten migraciones, pruebas funcionales ajenas ni build porque solo cambian registros, imágenes y documentos; fuente funcional/paquete no modificados. Instrumentación y pendientes de rendimiento/seguridad/SEO/recuperación/Plesk/restauración anteriores siguen abiertos.

Verificación en Edge aislado (no Chrome conectado): primera unidad32 pasó12comprobaciones de tarjeta pública a320/390/1440/1920, listado/preview/detalle administrativo, ambos temas en preview y persistencia por recarga. El arnés final inicial arrancó antes de existir los recibos y falló ENOENT: se esperó el fin de guardados, sin repetir asignaciones. Resultado final de las cinco:20comprobaciones públicas (5×320/390/1440/1920) y25administrativas (20preview×tema/tamaño y5detalle/recarga) aprobadas, imágenes decodificadas y referencias/textos persistentes. Inspección visual directa de imágenes generadas, galería completa y captura pública móvil; geometría/DOM verifican las combinaciones restantes, no revisión visual humana exhaustiva de cada píxel. Un localizador por nombre coincidió con dos filas «Agrícolas» de productos distintos: se corrigió el arnés para localizar por ID, sin renombrar datos, y pasó la revisión completa. Servicios3003PID78292/4175PID61956 conservados, fin de pausa anunciado. Detalle público individual de categorías de Cadenas no habilitado (detalleCategoriasDisponible=false): se comprueba listado /products/cadenas y su contenido expandible, no se inventa ni activa una ruta.

Revisión del propietario: /products/cadenas (cinco tarjetas y «Descripción completa»), /portal/catalogo/categorias (Producto Cadenas, miniaturas, Editar sin guardar), y detalles /portal/catalogo/categorias/32 a /36. Comparar con la galería; revisar imágenes y textos en móvil/escritorio. **Imágenes/contenido pendientes de aprobación visual; E8.5 abierto.** No se extiende C85-3 ni se inicia resto de C85-4/I2/E9. Sin correos, cambios de Plesk/DNS/producción, push o merge.

### Textos definitivos y prompts finales de generación

#### Categoría 32 — Rodillos de Precisión

**Descripción guardada:** Cadenas de rodillos de precisión para transmisión de potencia. Su estructura combina eslabones interiores y exteriores, placas, pasadores, bujes y rodillos. Trabajamos con referencias DIN y ANSI: para seleccionar cadena, piñones y repuestos se deben comprobar la serie, el paso, el ancho interior y el diámetro del rodillo; el parecido visual no asegura compatibilidad. Disponemos de eslabones de unión (Connecting Links) y acodados (Offset Links) en distintas medidas y ejecuciones. Realizamos armado e incorporación de aditamentos según la aplicación, compatibilidad y disponibilidad. Imagen generada e ilustrativa, no fotografía de inventario ni ficha dimensional.

<details><summary>Prompt final enviado a image_gen</summary>

Generate ONE photorealistic industrial product illustration for a chain category catalog, 4:3 landscape composition. On a seamless clean off-white studio background show a SHORT straight segment of a standard SINGLE-ROW SIMPLEX precision roller transmission chain, around eight pitches, lying diagonally lower-left to upper-right, viewed from above at about 35 degrees so both the top rollers and the near side plates are clearly visible. Dark gunmetal carbon steel outer plates, silver cylindrical steel rollers between two parallel rows of inner plates, consistent alternating inner and outer rounded figure-eight side plates, pins aligned coaxially through every roller joint, mechanically plausible consistent spacing. Precisely ONE roller track across the chain width, never duplex. Both cut ends visible with natural pin/roller terminations; all metal parts correctly connected, no extra floating pieces, no broken or intersecting plates, no disappearing rollers, no sprockets, no machinery. Product centered with at least 12 percent clean margin on all sides, uniform soft neutral lighting, subtle contact shadow, crisp engineering detail, metallic texture without excessive shine. No text, no markings, no measurements, no logos, no watermarks, no decorative props. This is a generic illustrative chain, not a photograph of actual stock or a specification drawing. Visual identity: restrained professional industrial catalog photography.

</details>

#### Categoría 33 — Acero Inoxidable

**Descripción guardada:** Cadenas de rodillos de acero inoxidable (INOX), con placas, pasadores, bujes y rodillos, para aplicaciones que requieren resistencia a la corrosión. El grado de material y la selección dependen del ambiente y de la referencia; inoxidable no significa aptitud universal para cualquier químico o condición de trabajo. La ilustración muestra una ejecución simplex. Las uniones, eslabones acodados y aditamentos deben corresponder a la serie y al material de la cadena. Consultar medidas, armado y disponibilidad. Imagen generada e ilustrativa, no fotografía de inventario ni ficha dimensional.

<details><summary>Prompt final enviado a image_gen</summary>

Create one photorealistic industrial catalog product illustration, landscape 4:3, clean seamless off-white studio background, diffuse neutral lighting, soft subtle shadow. Subject: a short straight segment of SINGLE-ROW SIMPLEX stainless-steel roller chain, six to eight pitches, diagonally lower-left to upper-right and viewed from above at 35 degrees, all ends visible with generous 12 percent white margins. One roller track only. Distinct bright satin stainless steel throughout, finely brushed silver plates and cylindrical rollers; moderate realistic reflections, no chrome mirror finish, no rust or blackened carbon steel. Mechanically correct alternating inner and outer links: parallel inner plates with bushings and cylindrical rollers, outer pin plates crossing alternating pairs of coaxial pins, consistent pitch, accurately aligned pin axes. A physically coherent chain with no fused joints, missing plates, floating pins or extra rollers. Preserve enough close-up detail to identify plates, rollers and fastened pin heads. No sprockets or machinery or attachments. No text, branding, watermark, dimension marks, props or decorative elements. A generic generated illustrative product, not an assertion about actual inventory, alloy grade or dimensions. Match restrained industrial photography, centered composition and a similar scale to a short roller-chain catalog shot.

</details>

#### Categoría 34 — Transmisión

**Descripción guardada:** Cadenas para transmitir movimiento entre piñones, con eslabones articulados mediante pasadores y bujes y rodillos que engranan con el dentado. La ilustración representa una ejecución dúplex: dos hileras de rodillos vinculadas por pasadores comunes. La selección debe comprobar la serie DIN o ANSI, el número de hileras, el paso y las dimensiones de cadena y piñones; no son equivalentes por compartir una apariencia o un paso nominal. Ofrecemos eslabones de unión y acodados en distintas medidas y modificadores, además de armado según compatibilidad y disponibilidad. Imagen generada e ilustrativa, no fotografía de inventario ni ficha dimensional.

<details><summary>Prompt final enviado a image_gen</summary>

Generate a single photorealistic industrial product catalog illustration on a clean off-white seamless studio surface. Landscape 4:3. Show one short, straight, mechanically plausible DUPLEX roller transmission chain segment of about six pitches, centered diagonally lower left to upper right, viewed from above at 35 degrees. Crucial technical distinction: TWO parallel tracks of cylindrical rollers side by side, connected by common coaxial transverse pins through the full width, a continuous central row of side plates between the tracks plus the two outer plate rows. Exactly two roller tracks, not three, not a single wide roller and not two separate loose simplex chains. Alternate inner and outer links consistently along its length. Thick dark satin gunmetal side plates, clean silver rollers and pin heads, realistic articulation, identical roller diameters and regular pitch; no floating or fused parts, no impossible connections. Both ends visible. Fill about 70 percent of frame width, ample clean margins, soft uniform neutral illumination, faint contact shadow. Professional restrained industrial photography. No sprockets, machinery, branding, writing, numbers, measurement arrows, logos, watermarks or props. Generic generated illustration, no inventory or precise dimension claims.

</details>

#### Categoría 35 — Transportador

**Descripción guardada:** Cadenas para sistemas transportadores, con placas, pasadores, bujes y rodillos y posibilidad de incorporar aditamentos para sujetar o desplazar elementos. La ilustración muestra una placa con pestaña lateral de fijación; no representa todas las configuraciones disponibles. Armamos cadenas e incorporamos los aditamentos solicitados por el cliente que sean compatibles y estén disponibles. La forma, separación, perforaciones y orientación de los aditamentos, así como las uniones, deben definirse para cada aplicación y referencia. Imagen generada e ilustrativa, no fotografía de inventario ni ficha dimensional.

<details><summary>Prompt final enviado a image_gen</summary>

Photorealistic industrial catalog photograph-style illustration, landscape 4:3, off-white seamless background and soft uniform neutral studio lighting with a faint contact shadow. A short SIX-PITCH single-strand roller conveyor chain, diagonally lower-left to upper-right, top three-quarter view. Silver steel cylindrical rollers, flat dark gray inner and outer side plates, regular aligned pins and realistic alternating inner and outer links. Distinctive attachment: ONE CENTRAL OUTER LINK has an A1-style bent mounting flange as a continuous integral extension of its near-side outer plate. The mounting flange projects outwards horizontally from the broad middle area of that outer plate, bent exactly 90 degrees, with ONE circular mounting hole. This is one rigid stamped/bent side-plate component: DO NOT hang a separate little bracket from an individual rivet or pin head. Both pin heads are still in the upright outer plate at its two ends, and the single attachment flange is in the middle between these pins. All other links remain ordinary flat plates. Far-side chain plate remains plain, so this is a clearly single-sided attachment example, not an inaccurate paired K attachment. No detached brackets, no impossible connection, no welded-on floating parts, no obstruction of the rollers. Full segment and flange within frame with ample margins, chain occupies 70 percent of width. Uniform restrained metallic finish. No text, labels, logos, dimensions, watermarks, sprockets, machine, cargo or decorative props. A generic generated illustration of conveyor-chain attachment construction, not a specific sale reference or dimensional certification.

</details>

#### Categoría 36 — Agrícolas

**Descripción guardada:** Cadenas para maquinaria agrícola, con eslabones articulados, placas, pasadores, bujes y rodillos. La ilustración representa una cadena agrícola tipo S; no debe confundirse con una referencia CA550 concreta. También trabajamos con CA550 y las ejecuciones CA550 SD, CA550 HK1 y CA550 K1 indicadas en nuestro catálogo comercial: sus aditamentos y geometrías deben comprobarse por referencia y no tratarse como equivalentes. Suministramos eslabones de unión y acodados y realizamos armado con aditamentos según compatibilidad y disponibilidad. Consultar paso, uniones y disposición requerida antes de sustituir componentes. Imagen generada e ilustrativa, no fotografía de inventario ni ficha dimensional.

<details><summary>Prompt final enviado a image_gen</summary>

Generate ONE photorealistic industrial catalog illustration of a generic S-SERIES AGRICULTURAL ROLLER CHAIN, not a bicycle chain, jewelry chain or conventional small-pitch precision drive chain. Short straight segment with about FIVE long pitches. Broad straight flat steel sidebars with parallel long edges and rounded ends, visibly longer pitch relative to the roller diameter than a standard precision transmission chain. Exactly one row of stout cylindrical rollers, widely spaced, connected by robust pins and bushings through alternating inner and outer flat sidebars. All roller axes and pin axes coaxial, every plate termination correctly connected, realistic riveting, coherent repeated geometry, no floating pieces, no welded loops, no teeth or blades. Matte medium gray industrial steel with restrained silver roller surfaces. Position diagonally lower-left to upper-right, full segment centered, all ends visible, top three-quarter view at about 35 degrees, ample 12 percent margin. Clean off-white seamless background, even neutral studio light, soft subtle contact shadow, detailed professional industrial product photography. Landscape 4:3. No text, logos, numbers, watermarks, rulers, farm scenery, machinery, props, sprockets or extra loose accessories. This is a generated illustrative S-series structure, NOT a dimensional representation of CA550, SD, HK1 or K1 and not evidence of actual inventory.

</details>

## C85-1 cerrado por el propietario y piloto C85-3 — 26/10/2026

El propietario confirmó que el guardado conserva sus cambios tras recargar y que los recorridos públicos revisados funcionan. **C85-1 queda cerrado dentro de su alcance medido.** Confirmación manual, distinta de las pruebas del agente y de Chrome conectado. Se conservan el pico histórico de tres minutos sin explicar, la variabilidad pública, la instrumentación y la compatibilidad real con Plesk pendiente. Los apartados inferiores de revisión humana C85-1 pendiente son históricos.

### C85-3: piloto funcional de Categorías

Estado: implementado; pendiente de aprobación del propietario. No se extiende a los demás recursos ni inicia I2/E9. Categorías es representativo porque combina nombre/slug/descripciones/uso, producto padre, estados e imagen y conserva acciones de marcas y gama. El componente compartido `ListadoCatalogo` solo activa el nuevo modo cuando `config.consultar` está presente; únicamente `vista-categorias` lo habilita. No hay rediseño ni nueva navegación.

- Contrato nuevo `GET /api/portal/catalogo/categorias/consulta`: pagina1–10000; busqueda hasta120 caracteres; productoId opcional; estado todos/activo/inactivo/eliminado; orden orden/nombre/id y direccion asc/desc. Devuelve filas, total, pagina efectiva y tamanoPagina100. El endpoint anterior continúa devolviendo arrays para selectores/consumidores existentes.
- Búsqueda global literal por nombre, slug (código técnico de URL), descripción, descripción corta y uso; ignora mayúsculas, conserva acentos. Espacios exteriores se recortan; `%`, `_` y barra inversa se escapan como texto, no como comodines. No busca dentro de imágenes ni interpreta HTML/renderiza una descripción para buscar. No se añadió extensión ni índice sin evidencia.
- Filtros y búsqueda forman un único where Prisma antes de count/orden/skip/take. Orden estable con ID como desempate. Total, ajuste de página y filas comparten transacción RepeatableRead; no se descarga el conjunto completo. Una solicitud vacía vuelve a página1; una página alta se ajusta a la última existente. Se conserva límite10000 y Siguiente también lo respeta. No es una instantánea persistente entre solicitudes: escrituras concurrentes pueden cambiar el conjunto al pasar de página.
- Mismo permiso `catalog.categorias.read` y misma regla de visibilidad: eliminados solo para super_admin; petición explícita de eliminados sin ese rol devuelve403. Leer no modifica asociaciones/estados. La ruta mantiene registrarLectura después de consultar; no se registra el término buscado en un nuevo evento de auditoría.
- Frontend envía criterios al servidor y no filtra de nuevo las filas del piloto. Cambiar criterios vuelve a página1; total/página efectivos proceden del servidor. AbortController y comprobación de señal evitan aplicar respuestas tardías. Carga, error y ausencia son estados distintos. Formularios/modal/detalle permanecen fuera del bloque de resultados; borradores y operaciones existentes se conservan.

### Archivos y verificaciones

Backend: nuevo puerto `application/ports/consulta-categorias.ts` y caso `use-cases/categorias/consultar-categorias.ts`; `infrastructure/prisma-categorias.ts`, composición y `presentation/rutas-categorias.ts`. Frontend: API/tipos/configuración/vista-categorias y `listado-catalogo.tsx`. Regresiones: `scripts/verificar-consulta-categorias.mjs` y `tests/frontend/catalogo-consulta-global.test.ts`.

| Evidencia | Resultado y alcance |
|---|---|
| Prisma + PostgreSQL efímero PGlite real, 207 categorías sintéticas | Búsqueda desde página1 encuentra fila204 de página3; producto+estado+búsqueda combinados; total, orden/dirección y ausencia de duplicados entre páginas; ajuste fuera de rango; acentos y comodines literales; eliminados protegidos |
| Fastify real sobre ese SQL | Validación400, sesión ausente401, permiso/estado403, superpositivo y respuesta paginada; invocación de auditoría de lectura comprobada con doble. Sesión HTTP y auditoría son dobles; autorización final verificada con ExigirPermiso/PrismaAutorizacion y relaciones IAM SQL reales. No es Supabase Auth real |
| React/JSDOM con consultas sustituidas | Respuesta antigua no sustituye la actual aunque resuelva después de abort; total/página actuales; borrador de edición permanece; error no se convierte en vacío. No acredita guardado ni persistencia |
| Contratos anteriores de Catálogo | Regresión de diez recursos, sesión/origen/esquema/auditoría pasó; endpoint listar y selectores conservados |
| Edge aislado, backend candidato y ensayo remoto | Login propio y lecturas reales; búsqueda devuelve registro, ausencia real; 8 combinaciones320/390/1440/1920×claro/oscuro con geometría y teclado/foco. Capturas inspeccionadas directamente320oscuro/1440claro; no atribuir a Chrome conectado ni afirmar inspección exhaustiva de cada captura |

Pruebas SQL reproducibles sin secretos: `node --import tsx scripts/verificar-consulta-categorias.mjs`. Prueba React: `node --import tsx --test tests/frontend/catalogo-consulta-global.test.ts`. Los fixtures solo existieron en BD efímera cerrada; no hay registros compartidos que limpiar. No se hicieron guardados/cargas de imagen nuevos porque no se modifican sus recorridos; no se presenta la conservación simulada del borrador como persistencia real. Se conservan datos, marcas, gamas, imágenes y auditoría anteriores.

Revisión independiente estática y de las dos capturas: sin bloqueantes; detectó dos límites menores corregidos (etiqueta «Buscar en todo el listado» y límite10000 en Siguiente). Calibración privada con guardia de respuesta tardía retirada fue detectada; esa copia nunca se incorporó. Tipos y script de pnpm build (node scripts/build-plesk.mjs) aprobados en el árbol incorporado: frontend/backend y release/plesk auditado,156versiones/integridades coherentes y sin conexión de build a una BD. Lint dirigido: dos errores preexistentes react-hooks/set-state-in-effect en los mismos efectos de ListadoCatalogo (HEAD39/53, candidato43/60), cero nuevos; restantes fuentes y script nuevo sin hallazgos. No se corrige lint general ajeno.

Incidencias de preparación, no defectos de datos: copia inicial anidó el cliente generado y faltaba el operativo; se corrigió la ruta de la copia. Vite aislado chocó con archivo generado ocupado (EBUSY); el lanzador aislado excluye backend del watch. La auditoría del lock rechazó cambios de finales de línea del checkout, no versiones: se copiaron bytes del lock vigente, sin regenerar dependencias, y las156versiones/integridades volvieron a coincidir. Arnés SQL corrigió fechas del fixture eliminado; React recibió su runtime JSX de prueba. Selectores exactos y umbral de foco del arnés se ajustaron al nombre accesible y al foco nativo claro1px/oscuro2px, sin cambiar CSS para hacer pasar una aserción arbitraria. Todo fallo inicial se conserva en evidencia privada; no se declara como prueba aprobada.

### Incorporación y revisión

Preparado en worktree aislado; pausa anunciada antes de incorporar. Consulta puntual mostró0escrituras activas visibles, sin prometer ausencia futura. Se detuvieron únicamente3003/4175 identificados, se copiaron los archivos del piloto y se arrancaron los servicios habituales con configuración privada conservada y diagnóstico de desarrollo opt-in. Sin migraciones, cambios de esquema/permisos, correos, despacho, Plesk o producción. Árbol activo comprobado:3003PID78292/4175PID61956; health directo/proxy y HTML de categorías200; Edge aislado propio en4175 verificó de nuevo8combinaciones, búsqueda real, filtro API por producto, orden/dirección, estados activo/inactivo/eliminado del administrador y anónimo401. No se indujo una falta de permiso en una cuenta real: ese negativo usa autorización SQL sintética. Auxiliares propios3004/4176detenidos. Fin de pausa comunicado; edición habitual disponible.

Revisión del propietario: `http://localhost:4175/portal/catalogo/categorias`. Buscar por nombre/slug o palabra de descripción; combinar Producto y Estado; cambiar Ordenar por/Dirección y comprobar total; limpiar buscando texto vacío; recorrer páginas si el conjunto supera100 y volver. Revisar ambos temas y móvil, abrir/cerrar Editar sin perder un borrador. Los datos actuales pueden no llenar dos páginas: la búsqueda de una página posterior está demostrada con SQL sintético, no se crearon100registros en el ensayo para exhibirla. No usar registros reales para inducir fallos. El piloto queda pendiente de aprobación.

Adopción futura posible: productos, marcas, atributos, servicios, industrias y otras vistas que usan ListadoCatalogo, con puertos/contratos y campos propios antes de activar consultar. No están implementados ni autorizados por este piloto; CRM/CMS/IAM y selectores siguen fuera. Pendientes generales de rendimiento, indexación, recuperación, seguridad y operación previos a producción conservados.

## C85-1 — Cierre técnico de fiabilidad (26/10/2026)

La revisión independiente pendiente queda completada. **Sin defectos bloqueantes encontrados en el alcance revisado; cierre técnico acotado, pendiente de revisión del propietario.** No se interpreta esta petición como confirmación manual del guardado o de los tiempos. C85-2 conserva su aprobación específica y E8.5 sigue abierto. Este estado prevalece sobre las menciones históricas inferiores de revisión independiente pendiente.

### Dictamen y criterios

| Criterio | Evidencia recuperada y revisión actual | Resultado / límite |
|---|---|---|
| Guardado atómico de 72 y hasta 1.000 celdas | Commits 90cb11a y b3296e8 conservados; núcleo de guardado/UoW sin cambios posteriores. Validación de IDs, duplicados, pertenencia y tipos antes de las escrituras por conjuntos | Cumplido en las pruebas registradas; no se aumentó timeout ni se dividió la operación |
| Permisos, concurrencia y auditoría | Revisor separado comprobó autorización dentro de Serializable, locks producto/gama, versión y snapshots/auditoría en la misma transacción. SQL efímero cubrió fallo de auditoría con rollback exacto | Sin hallazgos bloqueantes. El arnés de una conexión no prueba contención real; se conserva la prueba remota anterior con una aceptación y un rechazo, sin atribuir al rechazo un código que no se conservó |
| Persistencia y exactitud | Evidencias originales: 72 remotas 3.543–4.018 ms; 1.000 remotas 4.155–5.458 ms; SQL de precisión decimal, false, texto vacío, borrado null y conservación de creadoEn. Edge aislado: 72 celdas guardadas y recargadas | Pruebas reales anteriores, no repetidas ni realizadas en Chrome conectado. PUT de la muestra UI 6.071 ms; confirmación con lecturas posteriores 14.882 ms, sin prometer mejora de esa espera completa |
| Borrador ante fallos | Revisión del contrato TablaValoresGama/ejecutar y evidencias previas de errores 503/409 interceptados | Simulación de respuesta, distinta del rollback SQL real. No se indujeron fallos en identidades o datos reales |
| Primera apertura pública hasta tabla completa | Comparación previa equivalente de tres muestras en Edge aislado/Vite con caché propia nueva: mediana 29.436 → 11.651 ms. Causa medida: escaneo de fuentes Tailwind y entradas HTML ajenas | Mejora demostrada solo bajo esas condiciones de desarrollo; no se repite el experimento sin nueva hipótesis |
| Recargas, navegación y episodios extremos | Recargas 3.250 → 3.466 ms; navegación SPA una muestra; antiguo sondeo 30 s sin correlación definitiva | No hay mejora consistente de recargas ni explicación/eliminación del pico histórico de tres minutos |

Revisión estática independiente por un agente separado sobre `prisma-valores-gama.ts`, `guardar-valores-gama.ts`, UoW/operaciones, contratos/errores HTTP, borrador y Vite/Tailwind, más revisión de evidencias por el agente principal. No es una nueva ejecución SQL ni aprobación visual del propietario. No se recomiendan cambios de código adicionales con la evidencia disponible. Se reutilizaron los registros de 28/28 regresiones, integración SQL/API efímera, mediciones remotas y build/tipos/paquete anteriores; no se presentaron los dobles de sesión o los 75 ms artificiales como pruebas de Auth o latencia remota.

### Disponibilidad y preservación en esta continuación

Solo lecturas de código/evidencias y documentación; cero escrituras de negocio, cargas, migraciones, fixtures nuevos, HMR o reinicios. Servicios identificados: 3003 PID55184 y 4175 PID68212. `/portal/acceso` y `/api/health` directo/proxy devolvieron HTTP200 con cuerpo completo. Un sondeo inicial utilizó por error `/api/iam/configuracion-auth`, ruta inexistente que devolvió404; no es un fallo de Auth ni se contabiliza como comprobación aprobada. Health comprueba disponibilidad/proxy, no un nuevo guardado administrativo. No hubo pausa de edición ni cambios en configuración privada, correo o despacho.

### Revisión pendiente y límites que se conservan

- Propietario: en la gama que esté editando, guardar cambios legítimos propios y comprobar su persistencia al recargar después de recibir confirmación. No recrear fixtures retiradas ni usar BB/3VX u otros datos reales para ensayar errores. Para una prueba sintética asistida, coordinar un registro nuevo antes de escribir.
- Público: abrir `/products/correas/acanaladas`, comprobar tabla completa, navegar a `/products/correas/sincronas` y volver. Distinguir primera apertura de recarga. Si hay lentitud, anotar hora local/contexto y conservar la captura saneada mediante `node scripts/capturar-carga-gama.mjs`; el comando mide dos lecturas HTTP, no renderizado ni retrospectivamente todo el episodio.
- Siguen abiertos el pico de tres minutos, la variabilidad pública general y los fallos de integración no API registrados. No son defectos demostrados del guardado masivo ni desaparecen por este dictamen. Chrome conectado no comprobado.
- Plesk/Linux/HTTPS, SEO de HTML inicial, seguridad/expiración remota, recuperación completa4175 y restauración aislada del respaldo definitivo BD+Storage continúan pendientes antes de producción. No se inicia C85-3, resto de C85-4, I2 o E9.

## C85-2 — Cerrado por aprobación visual del propietario (26/10/2026)

El propietario confirmó expresamente el resultado corregido del commit 90b783252387c808735ac1d66dfa57a1a84db0f7. C85-2 queda cerrado dentro de E8.5. Esta es revisión manual del propietario, distinta de Edge aislado y nunca una automatización en Chrome conectado. No implica aprobación general, cierre de E8.5 ni cierre de la revisión independiente de C85-1. Los pendientes generales de rendimiento, seguridad, indexación y operación siguen vigentes.

## C85-4 — Tarea acotada de imágenes de categorías de productos 3/4/5/6 (26/10/2026)

**Entrega parcial: dos categorías actualizadas; 17 pendientes. Pendiente aprobación visual del propietario.** No se inicia el resto de C85-4, C85-3, I2 o E9. El propietario permitió una representación menos exigente para productos4/5/6, manteniendo fuentes sin restricciones incompatibles o con uso permitido; para producto3 autorizó recurrir a marcas disponibles. Esto no se tomó como prueba automática de licencia de terceros.

### Inventario actual y alcance

Lectura real de cc_catalogo en el proyecto nuevo waeagbxknzkygvhpijcq: producto3 Retenes, Sellos y O-rings (4 categorías); producto4 Cadenas (5); producto5 Bandas Transportadoras Pesadas (5); producto6 Bandas Transportadoras Livianas (5). Las19 están activas;0inactivas y0eliminadas en este conjunto. No se supusieron nombres por ID ni se usó un inventario antiguo. Se leyeron nombre, descripción, usos, relaciones e imagen. Las19 tenían una misma imagen de marcador gris, no19 fotografías apropiadas; las pendientes conservan ese marcador, no se aprueban como correctas.

Marcas activas realmente vinculadas mediante producto_marca al producto3: SKF, ARCA, HERCULES, WORLD GASKET, GMORS, SAV y APC. No se modificaron esos vínculos ni categoria_marca. La fotografía de un tipo de pieza no afirma que una marca concreta comercialice esa referencia.

### Matriz de resultado y fuentes

| Producto ID · nombre | Categoría ID · nombre | Tratamiento | Fuente y condiciones | Motivo / pendiente | Verificación |
|---|---|---|---|---|---|
| 3 · Retenes, Sellos y O-rings | 18 · Retenes | Reemplazada | [Juandev / foto de retén](https://commons.wikimedia.org/wiki/File:Gufero_s_prachovkou_(001).jpg), CC BY-SA 3.0 | Retén radial real; recorte solo del fondo y crédito fuera de la foto. No implica marca comercial asignada. | API/BD y Edge reales: listado, detalle y edición administrativa, tarjeta pública, recarga y tamaños. Pendiente aprobación del propietario. |
| 3 · Retenes, Sellos y O-rings | 19 · O-Rings | Reemplazada | [Oring.JPG](https://commons.wikimedia.org/wiki/File:Oring.JPG), Nagao; dominio público por cesión mundial | Juntas tóricas reales, completas, fondo limpio; sin inferir medidas/material/disponibilidad. | API/BD y Edge reales: listado, detalle y edición administrativa, tarjeta pública, recarga y tamaños. Pendiente aprobación del propietario. |
| 3 · Retenes, Sellos y O-rings | 20 · Sellos Hidráulicos | Pendiente; anterior conservada | [World Gasket / sellos de vástago](https://ellegi.com/en/2024/07/upgrade-of-our-packing-seals/); permiso comercial no acreditado | Categoría de sellos hidráulicos: no sustituir por retén radial u O-ring genérico. Falta foto autorizada de esta familia. | Inventariada en BD; imagen nueva no asignada ni verificada. |
| 3 · Retenes, Sellos y O-rings | 21 · Neumáticos | Pendiente; anterior conservada | [Referencia de sellos neumáticos](https://www.trelleborg.com/en/seals/products-and-solutions/pneumatic-seals); permiso de reutilización no acreditado | No son neumáticos de vehículo: se trata de sellos para aire comprimido según descripción actual. | Inventariada en BD; imagen nueva no asignada ni verificada. |
| 4 · Cadenas | 32 · Rodillos de Precisión | Pendiente; anterior conservada | [Cadenas de rodillos](https://commons.wikimedia.org/wiki/Category:Roller_chains); licencias por archivo | Candidatas examinadas: dibujo de fabricante PD, imagen oxidada y foto de bicicleta; no elegidas. Falta fotografía limpia de cadena de rodillos. | Inventariada; sin nueva imagen ni aprobación técnica. |
| 4 · Cadenas | 33 · Acero Inoxidable | Pendiente; anterior conservada | [Tsubaki / inoxidable](https://tsubakimoto.com/company/news/press/2024/09/17/1/), [condiciones](https://tsubakimoto.com/terms-of-use/) | No inferir acero inoxidable por brillo/color. Modelo ultra pequeño del comunicado no representa necesariamente el catálogo; falta foto autorizada pertinente. | Inventariada; sin nueva imagen. |
| 4 · Cadenas | 34 · Transmisión | Pendiente; anterior conservada | [Cadenas de transmisión](https://commons.wikimedia.org/wiki/Category:Transmission_chains); licencias por archivo | Foto Big chain CC BY-SA 3.0 permite uso con crédito, pero su estado deteriorado no se eligió; comparación de bicicletas/motos no preferida. | Inventariada; sin nueva imagen. |
| 4 · Cadenas | 35 · Transportador | Pendiente; anterior conservada | [Cadena de transportador](https://commons.wikimedia.org/wiki/File:Jinan_Lixia_RT-Mart_Overhead_Conveyor_Chain_20210206_2.jpg), CC BY-SA 4.0 | Fotografía real descargada/inspeccionada; la cadena no se distingue suficientemente en la instalación. No asignada. | Inventariada; candidata descartada tras inspección. |
| 4 · Cadenas | 36 · Agrícolas | Pendiente; anterior conservada | [Tsubaki / condiciones](https://tsubakimoto.com/terms-of-use/) | Necesita cadena de maquinaria agrícola visible, no cultivo ni cadena comercial de suministro. Búsqueda abierta sin candidata elegida. | Inventariada; sin nueva imagen. |
| 5 · Bandas Transportadoras Pesadas | 22 · Lisas | Pendiente; anterior conservada | [Bandas textiles Continental](https://www.continental-industry.com/us/en/products-solutions/conveying-solutions/textile-belts); permiso de reproducción pendiente | Banda lisa de servicio pesado; no confundir con rodillos ni una banda ligera de paquetería. | Inventariada; sin nueva imagen. |
| 5 · Bandas Transportadoras Pesadas | 23 · Nervadas | Pendiente; anterior conservada | [Chevron / fabricante](https://www.trexindustry.com/chevron-conveyor-belt-product/); licencia comercial no acreditada | Fotografía de nervado pertinente identificada desde página de origen; no basta disponibilidad en buscador. | Inventariada; no descargada/asignada sin permiso. |
| 5 · Bandas Transportadoras Pesadas | 24 · Verticales | Pendiente; anterior conservada | [Soluciones especiales Continental](https://www.continental-industry.com/us/en/products-solutions/conveying-solutions/speciality-belts); sin permiso comprobado | Banda para elevación vertical. Becherwerk encontrado es dibujo, no fotografía; descartado. | Inventariada; sin nueva imagen. |
| 5 · Bandas Transportadoras Pesadas | 25 · Bordes | Pendiente; anterior conservada | [Soluciones especiales Continental](https://www.continental-industry.com/us/en/products-solutions/conveying-solutions/speciality-belts); sin permiso comprobado | Descripción mezcla barreras laterales con bordes cortados/moldeados. Falta concretar si representa pared lateral o terminación de borde antes de elegir. | Ambigüedad documentada; sin modificar descripción. |
| 5 · Bandas Transportadoras Pesadas | 26 · Corrugadas | Pendiente; anterior conservada | [Bandas especiales Continental](https://www.continental-industry.com/us/en/products-solutions/conveying-solutions/speciality-belts); sin permiso comprobado | Relieve corrugado debe distinguirse de Nervadas; no reutilizar la misma foto sin determinar el patrón. | Inventariada; sin nueva imagen. |
| 6 · Bandas Transportadoras Livianas | 27 · Sintenticas | Pendiente; anterior conservada | [Habasit / catálogo](https://portal.habasit.com/); permiso fotográfico no acreditado | Nombre real “Sintenticas” conservado. Banda sintética ligera: no inferir PVC/PU solo por color. | Inventariada; sin nueva imagen. |
| 6 · Bandas Transportadoras Livianas | 28 · Modulares | Pendiente; anterior conservada | [Convoyeur à bande modulaire](https://commons.wikimedia.org/wiki/File:Convoyeur_%C3%A0_bande_modulaire.png), CC BY-SA 3.0 | Archivo descargado con licencia verificable, pero imagen oscura y poco legible al inspeccionarlo. Modular Belt scale CC0 es báscula, no una banda plástica modular; descartada. | Inventariada; candidatas descartadas, sin asignar. |
| 6 · Bandas Transportadoras Livianas | 29 · Politetrafluoroetileno (PTFE) | Pendiente; anterior conservada | [Polyfluor / bandas de fibra con PTFE](https://www.polyfluor.nl/en/products/ptfe-glass-fibre-belts-tapes/conveyor-belts/); permiso no acreditado | No reemplazar por cinta selladora de fontanería, rodillos o banda de material desconocido. | Inventariada; sin nueva imagen. |
| 6 · Bandas Transportadoras Livianas | 30 · Homogeneas | Pendiente; anterior conservada | [Habasit / monolíticas](https://www.habasit.com/en-GB/Products/Monolithic-belts/Habasit-Cleandrive); permiso no acreditado | Debe representar banda homogénea, sin módulos articulados; no afirmar material/estructura por color. | Inventariada; sin nueva imagen. |
| 6 · Bandas Transportadoras Livianas | 31 · Caucho Ligeras | Pendiente; anterior conservada | [Habasit / recursos](https://www.habasit.com/Downloads); permiso no acreditado | Banda de caucho ligera, no una banda pesada minera ni correa de transmisión. No candidata elegida. | Inventariada; sin nueva imagen. |


Se verificaron páginas de origen y licencias, no solo miniaturas. [Tsubaki exige permiso para republicar su contenido](https://tsubakimoto.com/terms-of-use/); [Hercules identifica contenido de catálogo reservado](https://herculesus.com/skin1/catalogpdfs/2022USSealCatalog_low_res.pdf). [La página SKF consultada](https://www.skf.com/alemite/footer/terms-and-conditions) tampoco otorga una licencia comercial general para sus imágenes; ese documento corresponde a Alemite y no se extrapoló como verificación de todo SKF. No se confundieron los derechos de los metadatos CC0 de Commons con la licencia de cada foto. Tampoco se utilizó la página de Hercules de periféricos informáticos como si fuera Hercules Sealing Products.

Búsqueda acotada, no afirmación de que no existan otras fotos licenciadas. Se revisaron fuentes oficiales de sellos, cadenas y bandas, Commons y fuentes CC0. Descargas nuevas de Commons devolvieron HTTP429; no se insistió ni se eludió la limitación con mirrors. No se asignaron imágenes solo por carecer de aviso de copyright, ni dibujos/renderizados técnicos como fotografías. Pendientes requieren nuevas candidatas reutilizables, material propio/autorizado o aclaración puntual de Bordes y Corrugadas; se conserva la autorización original para continuar sin iniciar otros trabajos.

### Escrituras, optimización e integridad

- Categoría19 O-Rings: foto Oring.JPG, registrada por Nagao, dominio público por cesión del autor. Resultado PNG640×480,283.520bytes. Sin recorte ni ampliación; cuantización256colores y normalización segura existente. Se hizo una primera asociación comprobada y una segunda edición para reducir el peso del PNG inicial; ambos objetos se conservan, no se elimina el intermedio.
- Categoría18 Retenes: foto Gufero s prachovkou (001).jpg de Juandev, CC BY-SA3.0. Recorte del fondo conservando toda la pieza, escala640×749, PNG256colores,433.454bytes. Pie fuera de la foto con autor, fuente, licencia, enlace y cambios; adaptación bajo CC BY-SA3.0. No se generó ni inventó la pieza ni se añadió texto promocional. Crédito integrado en el propio archivo para que no desaparezca al normalizar metadatos ni se requiera cambiar código/CMS.
- Carga real mediante POST /api/portal/catalogo/imagenes/categorias: autorización y validación existentes, servidor normaliza PNG, Storage nuevo, claves UUID nuevas sin sobrescritura y verificación existente por hash. No hotlink externo. Asociación por PATCH /api/portal/catalogo/categorias/:id, no al producto ni a la gama.
- Lectura autorizada actual antes de cargar, relectura idéntica inmediatamente antes de asociar y pausa anunciada. Tras guardar se compararon todos los campos salvo imagen/actualizadoEn. Comparación SQL final de19categorías y cuatro productos: únicamente imagen/fecha de18/19 cambiaron; el resto conservado. Tres eventos de Edición de categorías verificados (dos de19 y uno de18). La auditoría actual de este flujo guarda estados, no referencia fotográfica anterior/nueva: no se inventa evidencia más rica. Recibos privados conservan las referencias y versiones exactas.
- Limitación preexistente: editar categorías no admite una versión enviada por cliente; el caso de uso relee y el repositorio hace CAS con su versión interna. Esta tarea no implementa un nuevo contrato de concurrencia. Se protegió la intervención mediante pausa, relectura y conservación de campos vigentes; no se declara una garantía adicional frente a cualquier otro escritor durante la pequeña ventana entre petición y lectura interna. Ese endurecimiento requeriría una unidad autorizada de código y sus pruebas.

### Verificaciones reales y pendientes

API/BD reales: cargas, hashes/lectura del adaptador, imagen asignada, lectura posterior, solo campos autorizados cambiados, tres eventos de auditoría. Sin registros sintéticos, sin eliminación de archivos y sin correos. Manifiestos y fuentes descargadas en backup/fase85/c854-imagenes, privados y excluidos de Git.

Edge aislado con el portal4175/backend3003 reales: Retenes y O-Rings en listado administrativo, detalle, previsualización de Editar sin guardar de nuevo, recarga y tarjeta pública del producto. Tarjetas a320/390/1440/1920px sin desborde ni deformación; previsualización administrativa a390/1440 en claro/oscuro; objeto completo con object-fit contain, capturas inspeccionadas.24comprobaciones registradas entre ambos recorridos, no24guardados. Las17categorías pendientes solo se inventariaron, no se afirma verificación visual de una nueva imagen inexistente. No se usaron respuestas simuladas para certificar estas asociaciones.

La URL individual de O-Rings devolvió Recurso no disponible; la configuración vigente del producto no ofrece enlace de detalle de categorías y su tarjeta muestra descripción expandible/contacto. Se conservó ese recorrido, sin habilitar nuevas rutas ni modificar menús. El resultado público comprobado es la tarjeta en /products/retenes-sellos-y-o-rings, no un detalle público individual habilitado. Chrome conectado no probado.

Hoja de contacto/galería privada de19categorías, dos fotos asignadas y17estados pendientes: backup/fase85/c854-imagenes/galeria.html y hoja-contacto.png. Identificadas por producto/categoría, sin tomar el marcador anterior como fotografía final. Se conserva para revisión del propietario y se enlaza en la respuesta; no se incorpora como artefacto a Git.

### Recuperación y operación

Referencias anteriores, archivos descargados, antes/después, hashes y versiones en inventario-inicial.json, categoria-18/19-antes.json, asignacion-18.json y asignacion.json (carpeta privada anterior). Para revertir una categoría, leer su estado/versiones vigentes y, solo tras revisar cambios concurrentes, reasociar por el mismo API la referencia anterior conservando sus demás campos actuales. No restaurar dumps ni sobrescribir descripciones nuevas; no borrar objetos anteriores/compartidos/intermedios. Mantener respaldo independiente de Storage además de PostgreSQL.

Dos pausas anunciadas para las asociaciones, finalizadas tras comprobaciones; sin HMR/reinicio/cambio de código ni pérdida deliberada de borradores. Servicios habituales conservados y disponibilidad comprobada al cierre. Correo en modo prueba/despacho apagado. No build ni suites por cambios exclusivos de imágenes, registros y documentos. Plesk/HTTPS, seguridad, expiración, restauración aislada definitiva y demás pendientes previos se mantienen. C85-2 cerrado; esta tarea de C85-4 parcial y pendiente de aprobación visual; E8.5 abierto.

## C85-2 — Corrección de presentación y descripción editorial (25/10/2026 local; ejecución 26/10 UTC)

**Implementado y comprobado por el agente; pendiente de aprobación visual del propietario. E8.5 sigue abierto.** Esta decisión sustituye expresamente la ubicación anterior de marcas, el resumen automático y la atribución técnica pública de C85-2. Los apartados inferiores conservan evidencia histórica, no una instrucción de mantener esos paneles.

### Presentación vigente

Orden público: título de gama → descripción editorial de BD, si tiene contenido visible → única cuadrícula de marcas asignadas/publicables → buscador → contador de resultados y ayuda de desplazamiento → tabla técnica. Se retiraron tarjeta automática, contador introductorio, listados/desplegables de perfiles/grupos/unidades y Referencia técnica. Se eliminaron sus cálculos y estilos sin uso; no se borraron datos, fuentes ni procedencias. La columna con rol fabricante continúa fuera de la tabla pública; los grupos reales, filas sin grupo sin etiqueta, columnas restantes, celdas, búsqueda, orden y scroll se conservan. La ilustración opcional de gama se conserva al final, sin interrumpir el orden introductorio.

Sin gama publicable, las marcas permanecen tras la introducción de categoría, sin fabricar una gama vacía. Sin marcas no se genera bloque; sin descripción no se genera aviso ni texto alternativo. Un error de consulta conserva mensaje/reintento explícitos y no se trata como ausencia. No hubo cambios en categoria_marca, permisos, contratos, migraciones, cargas técnicas, imágenes ni asignaciones del propietario.

### Descripciones permanentes guardadas

Fuente: lectura actual de las filas publicadas y sus columnas/unidades; Li/Le/Lp comprobados en la ayuda técnica existente. Campo existente Descripción de Editar gama, sin modificar descripciones de filas. Son contenido permanente y no fixtures. No se recalculan ni sobrescriben al cambiar filas.

- **Trapezoidales:** Perfiles disponibles en Correas Center: A, AX, AA, B, BX, BB, C, CX, CC, SPZ, XPZ, SPA, XPA, 3V, 3VX, 5V y 5VX. Dimensiones de sección y extremos de longitudes catalogadas en milímetros (mm); ángulo de sección en grados (°). Designaciones de longitud: Li, interior; Le, exterior; Lp, primitiva.
- **Síncronas:** Perfiles de la gama por familia: Poly Chain GT Carbon y PowerGrip GT2 (8MGT y 14MGT); PowerGrip HTD (3M, 5M, 8M, 14M y 20M); correas de tiempo PowerGrip (MXL, XL, L, H, XH y XXH); poliuretano Synchro-Power (T2.5, T5, T10, AT5, AT10, DT5 y DT10); PowerGrip GT2 Twin Power (8MGT y 14MGT); y PowerGrip GT original (2GT, 3GT y 5GT). La tabla indica el perfil y su paso en milímetros (mm). Los códigos compartidos se interpretan dentro de su familia.
- **Acanaladas:** Perfiles acanalados Micro‑V J (PJ), Micro‑V L (PL) y PK. Medidas de paso y altura de sección expresadas en milímetros (mm).

Guardado real por PATCH /api/portal/catalogo/gamas/:id con sesión autorizada, versión recién leída y título/imagen conservados. Comparación previa frente al corte publicado y comprobación posterior exacta de grupos, columnas, filas y valores, tanto administrativa como pública. Tres versiones cambiadas y tres eventos de edición coincidentes verificados en auditoría, con filas/valores intactos. Una aserción inicial del verificador privado interpretó erróneamente la versión ISO como entero después del primer guardado: se comprobó lo ya persistido y se reanudó sin repetir ese guardado. No hubo sobrescritura por reintento ni modificación de registros ajenos.

Archivos funcionales afectados: src/frontend/features/publico/presentation/{detalle-catalogo-publico.tsx,gama-categoria-publica.tsx,gama-publica.css,resumen-gama-publica.ts}; regresiones tests/frontend/{marcas-y-resumen-gama.test.ts,gama-editorial-publica.test.tsx}. Sin cambios de backend ni de componentes administrativos.

### Evidencias y límites de esta corrección

- **Reales, API/BD:** persistencia de las tres descripciones; exactitud técnica antes/después; auditoría; conservación de asignaciones. No se repitieron migraciones, carga técnica ni C85-1.
- **Reales, Edge aislado contra el portal habitual 4175/3003:** Trapezoidales, Síncronas y Acanaladas a 320/390/1440/1920 px (12 combinaciones); tabla completa, búsqueda sin resultados y limpieza, contador, recarga, foco al pasar del buscador al scroll; sin desbordamiento horizontal de página. Logos existentes de Trapezoidales únicos y object-fit contain; Síncronas/Acanaladas sin bloque al no tener marcas publicables asignadas en esta lectura, sin inferirlas de los fabricantes técnicos. Capturas de introducción y tabla en móvil/escritorio inspeccionadas. Formularios reales Editar gama abiertos y cerrados sin guardar: contenido editable idéntico al persistido para las tres categorías.
- **Simulados, separados de los anteriores:** respuestas interceptadas en Edge para descripción HTML visualmente vacía, marcas vacías, gama inexistente y HTTP500. Sin crear ni alterar registros reales. JSDOM comprueba orden DOM, marcas duplicadas en entrada sin duplicación visual, ausencia de paneles, preservación de celdas/procedencia en memoria y estados vacíos; no equivale a persistencia.
- **Automáticos:** nueve regresiones dirigidas aprobadas (pruebas de semántica, editorial y presentación de gamas); tipos frontend/backend y pnpm build aprobados; lint dirigido comparado con HEAD en cinco archivos TS/TSX: cero mensajes nuevos. Se conserva la deuda general preexistente. Build genera release/plesk, sin conexión a BD/migraciones/seeds y conserva 156 versiones/integridades. No se repitió instalación limpia ni compatibilidad Plesk.
- **Revisión independiente:** comparación estática contra checklist, sin hallazgos del cambio. Calibración detectó encabezado incorrecto en copia externa; no certifica render. Las capturas y recorridos anteriores son del autor en Edge aislado, nunca Chrome conectado.
- Un sondeo previo en la copia aislada agotó 30s esperando el contenedor tras navegación/recarga; la comprobación habitual 4175 completó después los 12 casos y las recargas. Ese límite de espera no mide cuánto tardó el servidor y no acredita mejora de rendimiento ni explica el pico histórico de tres minutos.
- No se crearon registros/objetos sintéticos persistentes en esta unidad: las únicas escrituras fueron las tres descripciones autorizadas, que se conservan. No hubo limpieza de contenido real, envío de correos, cambio de sesiones globales, reinicio del backend ni cambios de producción.

Preparación fuera del árbol servido, pausa de incorporación anunciada y comprobación puntual de cero escrituras activas visibles; frontend recibió HMR. Evidencias privadas en backup/fase85/c852-correccion, excluidas de Git. Chrome conectado, revisión del propietario, rendimiento extremo, Plesk/HTTPS/Linux, seguridad y restauración aislada definitiva BD+Storage conservan sus límites/pedientes anteriores. Sin C85-3/4, I2 ni E9.

**Revisión manual solicitada:** abrir /products/correas/trapezoidales, /products/correas/sincronas y /products/correas/acanaladas en 4175; comprobar el orden anterior, ausencia de paneles, buscar/limpiar y desplazar tabla en móvil. En /portal/catalogo/categorias/{1|3|4}/gama → Editar gama, revisar Descripción; cancelar si solo se inspecciona. No hace falta reasignar marcas ni volver a cargar datos.

## C85-2 — Marcas explícitas por categoría y lectura técnica pública

**Implementado en desarrollo local y ensayo remoto; pendiente de revisión del propietario.** Autorización: precisiones adjuntas a esta continuación. C85-1 (90cb11a/b3296e8) se conserva y sigue pendiente de revisión manual; no hay aprobación implícita ni explicación demostrada del pico histórico de tres minutos. Fechas de ejecución: 25/10 local, cierre de verificaciones el26/10 UTC. No C85-3/4, I2 ni E9.

### Datos, migración e integridad

- Nueva `categoria_marca`: ID propio, categoría/producto/marca, estado, orden y fechas; única categoría/marca. `producto_marca` obtiene única producto/marca, previa lectura real sin duplicados. FK compuestas al padre de la categoría y al vínculo producto/marca, NO ACTION; no cascadas ni cambio del padre. Las tablas empiezan sin selecciones comerciales; no se infiere disponibilidad desde gamas.
- `ColumnaGama.rolPublico`: `dato` por defecto, `fabricante`, `perfil`; CHECK en BD, enum del contrato/validación de dominio y selector en estructura de gama. Los clientes anteriores que omiten el campo conservan la semántica existente al editar. Administración conserva todas las columnas/celdas.
- Migración local reproducible: `prisma/migrations/20261025210000_categoria_marca_presentacion_gamas/migration.sql`. SQL operativo: `scripts/sql/fase85-c852-categoria-marca.sql`. Ejecutor administrativo: `node --import tsx scripts/migrar-marcas-categoria.ts local|operativo --respaldo=<archivo.dump> [--aplicar]`. Sin `--aplicar` solo preflight; verifica SHA/metadata/antigüedad del respaldo, duplicados y ausencia de la tabla; DDL transaccional con lock_timeout3s/advisory lock. Si existe estructura, se detiene para revisar recibo/checksum, no duplica ni deduplica datos. Local registra esta migración en su historial; remoto registra recibo en lotes_migracion, sin importar historial Prisma viejo. `prisma7.config.ts` intacto.
- Respaldos inmediatamente previos a aplicar: local `2026-10-25T23-55-27-020Z-74956cac`, Supabase `2026-10-25T23-55-26-920Z-087600e5`, en carpetas privadas habituales. Verificados SHA, índice y lectura completa a dispositivo nulo; NO restauración real de una BD. Se conserva la restauración aislada definitiva BD+Storage antes del corte.
- Remoto nuevo exclusivamente: cc_catalogo, RLS en nueva tabla y política para rol runtime del backend. SELECT/INSERT/UPDATE y secuencia; sin DELETE runtime. REVOKE a PUBLIC/anon/authenticated/service_role. Lecturas SQL reales comprobaron restricciones validadas, RLS, grants y denegación42501 al asumir anon/authenticated. Advisor Supabase: nueva tabla sin hallazgo; permanecen43INFO sobre políticas de otras tablas y aviso de protección de contraseñas filtradas, sin modificar Auth/planes/facturación.

### Casos de uso, API y comportamiento administrativo

Puerto `RepositorioMarcasCategoria`, caso `GestionarMarcasCategoria`, adaptador Prisma y composición en Catálogo. GET/PATCH `/api/portal/catalogo/categorias/:id/marcas`. GET requiere lectura de categorías/marcas/asignaciones; PATCH exige gestión de categorías y asignaciones también dentro de Serializable. Identidad de sesión/Origin/antifalsificación existentes, padre derivado del servidor. SHA de selección/categoría y de elegibilidad del padre detecta versiones obsoletas y cambios de estado/marcas. Locks en orden producto→categoría; validación completa antes de escribir, unicidad, estados y auditoría por vínculo con IDs/antes/después. Sin nuevos permisos generales.

Acción **Marcas** en listado y detalle de Categorías. Logo+nombre, selección múltiple y búsqueda sobre conjunto completo del producto, no páginas de todo el catálogo. Selecciones históricas no elegibles identificadas; marca eliminada se representa de forma neutral sin revelar nombre/logo desde este selector. No reactivar relaciones eliminadas por asignación genérica. Errores de carga separados de guardado, cancelación de respuestas tardías y borrador conservado. Tras409 se pueden actualizar opciones: se rebasan únicamente las altas/bajas expresas del usuario sobre la selección actual del servidor, sin retirar altas ajenas ni reponer bajas ajenas. No hay reenvío automático.

Retirada/inactivación/eliminación de producto_marca con categoría_marca activa: conflicto409 y solicitud de retirar primero las selecciones dependientes; lote completo sin cambios. Protección en ambos escritores existentes y trigger para evitar borrado/inactivación silenciosa desde otro escritor. Los vínculos históricos inactivos siguen con FK; no se borran. Inactivar/eliminar la marca la oculta públicamente pero mantiene la relación/historial; reactivación de la marca puede volver a hacer publicable una selección conservada, nunca una retirada explícitamente. No habilita cambios del producto padre ni autoasignaciones existentes.

### Presentación pública y datos técnicos

Cuadrícula compacta con logo proporcionado y nombre siempre visible, después de introducción/características y antes de gama; oculta si el conjunto publicable está vacío. Proyección por relación en la consulta de categoría, sin petición por fila ni por logo técnico. Logo roto conserva el nombre. Invalidación reutiliza notificarCambioPublico/aviso de contenido actualizado y recarga explícita; no recarga borradores privados.

Bajo el título de gama: editorial CMS si tiene contenido; resumen derivado de todas las filas/grupos/columnas publicados antes de filtrar o limitar50, hasta6 elementos en vista breve y desplegables para el resto; medidas/unidades y explicaciones del atributo cuando existen. No hardcodea perfiles, familias, unidades o significado de abreviaturas; omite ayuda ausente. El editorial de Trapezoidales conserva su texto/lista históricos, no se reescribe contenido real para evitar coincidencias con el resumen.

Columnas fabricante fuera de la tabla únicamente por rol semántico explícito; **Referencia técnica** conserva atribución por familia y perfil, aun con fabricantes mixtos. No se comparan encabezados, posiciones o IDs en la presentación. Rol perfil permite utilizar el nombre legible existente como título y el perfil técnico como columna, evitando duplicación exacta donde el nombre difiere; códigos técnicos conservados sin esa configuración. No se fusionan GT original/GT2/HTD ni se introducen dimensiones/fuentes/descripciones nuevas. Filas sin grupo siguen visibles sin encabezado de carencia; orden/filtros/columnas restantes/scroll interno preservados.

Configuración real mediante API con versión y auditoría: columnas verificadas7/10 fabricante y8/11 perfil de gamas3/4. Es configuración de registros identificados por lectura, no lógica runtime con IDs fijos. Cuatro eventos de edición conservaron exactamente snapshots de filas y valores; hashes de filas de las tres gamas anteriores coinciden. Los perfiles permanentes y sus descripciones vacías/fuentes permanecen intactos.

### Evidencia y límites de verificación

| Comprobación | Modalidad y resultado |
|---|---|
| Integridad/negativas/atomicidad | `scripts/verificar-marcas-categoria.mjs`:23controles con Prisma/SQL reales en PGlite efímero, sin .env/dumps. Asignación válida/ajena, permisos transaccionales, duplicados, estados, versiones/carrera, cambios de elegibilidad, bloqueo de retirada por ambos escritores/trigger, rollback por auditoría fallida, privacidad de marca eliminada y auditoría. Fastify real con sesión doblada:200/400/401/409 |
| Regresión C85-1 | Script masivo ajustado para aplicar también nueva migración en su BD efímera:72en1483ms/1000en1575ms con75ms artificial por operación,25consultas; precisión/false/vacío/null, versiones/conflicto/rollback/auditoría y HTTP1000/límites. No nueva medición remota de rendimiento ni solución del pico extremo |
| Regresiones proporcionadas |21pruebas de rutas/repositorios/presentación pasaron; ejecución adicional5de presentación/PM (3solapadas, no sumar como26únicas). Pruebas de perfiles semánticos, búsqueda, no mutación/procedencia mixta y conservación de código sin rol |
| Borradores/errores | `scripts/verificar-modal-marcas-categoria.mjs`:React/JSDOM real, HTTP y showModal simulados. Doble clic1PATCH,409borrador, refresco sin escritura, abort/unmount, selección histórica reversible y rebase de altas/bajas concurrentes pasaron. No sustituye persistencia ni foco de navegador |
| Administración real | Edge aislado3004/4176→backend/BD remota reales con fixture propia. Selección y búsqueda, guardado, recarga/persistencia; marca ajena409, versión409 y retirada padre409. Geometría/legibilidad/foco a320/390/1440/1920 en claro/oscuro; Escape real. Smoke final en4175 con API3003: selección persistida y Escape/retorno real del foco al botón |
| Público real | Tres categorías ×4anchos: tabla completa, sin overflow de página, columna fabricante retirada solo donde configurada, referencias y resumen estable al buscar. Fixture propia: logos persistidos vía API pública; cambio entre pestañas mostró aviso y actualizó conjunto2→1 tras pulsar Actualizar contenido. Esa aserción pasó antes de un timeout posterior de interacción; el retorno de foco se verificó después por separado en4175. Logo inválido real404 conserva nombre; marca sin logo conserva nombre; ausencia real de asignaciones oculta sección |
| Error de consulta | HTTP500 interceptado en navegador; se mostró el error, sin convertirlo en ausencia de marcas. Al retirar la interceptación y recargar, consulta real vuelve a mostrar sección. Es simulación del fallo, no caída inducida de Supabase |
| Compilación/lint | pnpm build completo aprobado, genera release/plesk sin conexión/migración/seed; tipos frontend/backend y locks156 coherentes. Lint dirigido33TS/TSX comparados con HEAD:0nuevos; Node lint de dos arneses nuevos sin errores. No se ejecutó lint general ni se declara saneada su deuda |

Browser plugin/runtime requerido por la habilidad frontend no figura disponible; se usó la alternativa permitida Playwright/Edge aislado. **No Chrome conectado del propietario.** Inspección visual directa de capturas de administración móvil claro/oscuro, público desktop/móvil, procedencia y logos; otros tamaños se apoyan en DOM/geometría/capturas generadas. No auditoría exhaustiva WCAG ni verificación Plesk. El overlay WhatsApp y los costes/errores externos previos permanecen en su bloque futuro.

La revisión independiente calibrada detectó y permitió corregir búsqueda que omitía perfil, checkbox histórico irreversible y rebase que podía retirar una selección concurrente. Prueba real detectó desmontaje al abrir Marcas desde detalle y foco claro no explícito; corregidos. Incidencias del arnés separadas del producto: encabezado agrupado con rowspan, literal con guion no separable, selector de aviso duplicado, carga diferida sin scroll y texto esperado de error incorrecto; se corrigieron las preguntas/aserciones y no se ocultaron fallos de aplicación.

### Limpieza, operación y recuperación

Fixture `SINTETICO C852 <marca temporal>`: una empresa propia inactiva, producto/categoría propios,3marcas,2producto_marca y2categoria_marca; para recorrer la publicación real se habilitó solo el producto propio en empresa pública y un menú propio en grupo sintético. Se retiraron únicamente esos registros/menú tras comprobar referencias y ausencia de gama/atributos/relaciones ajenas. DELETE con IDs y nombre propios y FK, dentro de transacción; recibo privado. **3auditorías de asociación conservadas;0objetos Storage eliminados.** Logo compartido de lectura conservado; no se crearon binarios ni se repitió migración de archivos. Lectura posterior confirmó filas/celdas/descripciones permanentes intactas y las4ediciones semánticas auditadas.

Preparación fuera del árbol activo. Tras interrupción faltaban bases y junction de dependencias de la carpeta TEMP; cambios recuperados en carpeta estable sin sobrescribir el activo. Primer intento de migración falló al resolver módulo antes de conectar; recibos confirman una aplicación por destino. Pausas avisadas/autorizadas, comprobación de0escrituras activas visibles y solo reinicio3003. Un primer arranque habitual falló con mensaje saneado sin causa retenida; diagnóstico misma configuración válido y siguiente arranque correcto sin cambios privados ni bypass. No se le atribuye causa demostrada ni relación con los tres minutos.

Servicios finales:3003PID55184 y4175PID68212, auth-config directo/proxy200 y recorridos reales comprobados. Auxiliares3004/4176 detenidos. Fin de pausa comunicado; propietario puede editar. Correo en prueba/despachos apagados, sin envíos, cierre de sesiones globales, cambios de credenciales/Plesk/DNS/producción. Solo se cerraron sesiones propias de verificación. Última pausa separada para la representación neutral de marca eliminada,23controles efímeros; arranque tras completar build y GET autorizado200/sin sesión401/config directo-proxy200/público200 comprobados, sin crear nuevos registros. Fin de esta pausa también comunicado.

Reversión: conservar nueva tabla y estados/historial, volver al código anterior verificado si hace falta; los campos/tabla aditivos no exigen borrar contenido. Si se revierte presentación, cambiar roles por API de gama con versión/auditoría, sin tocar filas/celdas. Para selecciones, usar retirada explícita autorizada/auditada, no borrado global. Ante incidente de migración con lock/precondición, ROLLBACK y revisar recibo/checksum antes de reintentar. Respaldos nuevos y manifiestos/recibos privados quedan en backup; restaurar solo en destino aislado y reconciliar escrituras posteriores, nunca sobre BD activa antigua. Storage conserva su respaldo separado y referencias, no lo sustituye pg_dump.

### Revisión del propietario

1. En `http://localhost:4175/portal/catalogo/categorias`, pulsa **Marcas**. Selecciona explícitamente las del producto, busca sin perder selección, guarda y recarga. Las categorías reales permanecen sin nuevas asignaciones de esta entrega; por eso inicialmente no aparece su franja pública.
2. Revisa `/products/correas/trapezoidales`, `/products/correas/sincronas` y `/products/correas/acanaladas` en4175. Tras asignar marcas, usa el aviso **Actualizar contenido** si la pestaña estaba abierta.
3. Comprueba resumen antes del buscador, tabla/filtros/scroll móvil, nombres legibles y desplegable **Referencia técnica**. En estructura administrativa se conserva Marca y existe Uso en la presentación pública para futuras columnas.

C85-2 y E8.5 siguen abiertos a revisión; C85-1 manual pendiente. Se mantienen recuperación4175 no repetida, expiración remota aplazada, seguridad/contraseñas filtradas, rendimiento extremo/otras latencias, SEO HTML inicial, Plesk/Linux/HTTPS y restauración aislada definitiva BD+Storage antes de producción. No iniciar siguientes bloques por este cierre técnico.

---

# Fase 5 · E8.5 · Rendimiento y agrupación de gamas

## C85-1 — Guardado masivo atómico, 25/10/2026

### Segunda unidad C85-1: primera carga pública

Detalle y serie completa en [Rendimiento Acanaladas](FASE5-ENTREGABLE8.5-RENDIMIENTO-ACANALADAS.md#c85-1--primera-carga-pública-captura-completa-y-alcance-de-compilación-25102026). Captura desde inicio en Edge aislado con recursos/módulos/tareas y API correlacionadas. Causa demostrada: alcance de fuentes de Tailwind a raíz y entradas HTML de Vite fuera de la aplicación. Primera API aparecía22,53–27,29s después de navegar; generación CSS hasta16,72s en serie y35,44s exploratorio. Backend92respuestas correlacionadas200en115–2.318ms; control de gama Prisma9consultas,1.625/592/574ms, no SQL puro ni traza individual de todas las API.

Corrección solo `styles.css` (source(none), frontend/shared explícitos) y `vite.config.ts` (optimizeDeps.entries index.html). Sin caché de datos nueva ni modificaciones de permisos, tablas o contenido. Tres primeras aperturas hasta tabla: antes27.414/31.435/29.436ms, candidato11.651/10.758/11.734ms; mediana29.436→11.651ms, siete API iguales y contenido completo. Recargas3.250→3.466msde mediana, **no mejora consistente**; SPA4.503→3.884msuna muestra, no generalizable. Doce fallos del recurso de integración no API persisten en ambas series; no deshabilitado para mejorar cifras. Pico histórico3min/sondeo30s anterior siguen sin correlación definitiva.

DOM/geometría de tres gamas y acceso en cuatro anchos/ambos temas donde corresponde; captura visual directa público320/accesoclaro390, no Chrome conectado. Clases de shared comprobadas con elemento sintético; no se inventó contenido legal cuando el selector inicial no existía. V07WhatsApp sigue pendiente. Tras nueva pausa anunciada y0escrituras activas visibles, incorporados los dos archivos y comprobado4175real (tabla3/12y acceso/foco móvil), build/tipos/paquete y lint0nuevos aprobados. No reinicio backend; puertos propios detenidos y servicios habituales disponibles, fin de pausa comunicado.

**Estado C85-1:** ambos recorridos implementados/comprobados según sus modalidades y límites, commits separados; revisión del propietario pendiente. Guardado cumple72/límite1000/rollback/versiones; primera carga mejora en serie de desarrollo, pero no declara resuelta toda latencia ni rendimiento de producción. No iniciar C85-2 hasta revisión e indicación; E8.5 abierto.

Plan y orden C85-1→C85-2→C85-3→C85-4 aprobados por el propietario. **Solo C85-1 autorizado para implementar ahora**; C85-2 espera revisión del resultado e indicación de continuar. Diseño de marcas/cuadrícula/introducción aprobado como plan, no implementado. Este recorrido y primera carga pública se documentan y se guardan en commits separados. E8.5 abierto.

### Causa y corrección del guardado

`PrismaValoresGama.poner/quitar` consultaba fila y columna para cada celda y efectuaba un upsert/delete por celda. El caso `GuardarValoresGama` lo repetía secuencialmente: para72celdas al menos216operaciones en ese tramo, además de permiso, locks, snapshots, validación y auditoría. Bajo latencia remota el coste crece linealmente. El fallo real P2028 de PUB-N04 era conocido; no se repitió sobre sus datos.

Se reprodujo en PGlite con migraciones de esquema y fixtures nuevos, Prisma real y demora artificial75ms por operación:72celdas agotaron el límite existente10s, P2028 a10.084ms después de118consultas ejecutadas, cero celdas persistidas y versión intacta. Es reproducción aislada con latencia simulada, no una medición histórica de Supabase ni la causa del pico3min.

Nuevo puerto `guardarLote` para este caso de uso: valida IDs, duplicados, pertenencia/estado y tipos por conjuntos en la misma transacción; UPSERT parametrizado por conjunto y DELETE parametrizado solo de pares solicitados. JSON tipado por el registro SQL conserva bigint/decimal sin Number; cadenas/apóstrofes, false, texto vacío y null mantienen significado. CreadoEn se conserva en sustituciones. Los identificadores SQL proceden de la allowlist local/operativa, nunca del navegador.

UoW mantiene Serializable, bloqueo del producto/gama, versión, autorización dentro de transacción, snapshots completos antes/después y auditoría atómica. Timeout10s sin cambios. El lote de1–1000del contrato permanece, ahora también validado en aplicación. No se divide silenciosamente la petición; otros recorridos de copia con `poner/quitar` conservan su comportamiento y no se declaran optimizados por esta corrección.

### Resultados y modalidades

| Prueba | Antes | Después | Qué acredita |
|---|---|---|---|
| Aislada75ms/op,72celdas | P2028,10.084ms, rollback |1.428/1.354/1.460ms,25consultas cada muestra | Misma latencia/control y transacción; mediana1.428ms. Antes una reproducción suficiente del límite, no tres fallos repetidos |
| Aislada75ms/op,1000celdas | Sin serie anterior: excedería el trabajo ya fallido |1.656/1.603/1.564ms,25consultas | Límite admitido, sin extrapolar un tiempo anterior ficticio |
| Supabase ensayo,72celdas sintéticas | Fallo histórico no repetido |4.018/3.543/3.992ms,25consultas | Escrituras reales, mediana3.992ms, no comparación antes/después remota equivalente |
| Supabase ensayo,1000celdas sintéticas | Sin serie anterior |4.155/5.458/4.978ms,25consultas | Persistencia real exacta y límite10s mantenido; mediana4.978ms |
| Edge aislado4176→backend candidato3004→ensayo remoto | Sin serie anterior |72campos cambiados, PUT200 a6.071ms y confirmación tras lecturas a14.882ms | Guardado desde formulario y persistencia tras recarga. La confirmación incluye lecturas posteriores; no se vende como tiempo de transacción |

El primer comparador remoto se detuvo después de persistir1000al serializar bigint en el propio verificador; se corrigió y continuó sobre **los mismos** registros sintéticos, sin crear otro conjunto ni repetir datos técnicos. Las primeras preparaciones aisladas rechazaron fecha/orden inválidos antes de llegar al recorrido; se corrigieron los fixtures sin tocar la BD compartida. Se registra para no presentar ejecuciones interrumpidas como aprobadas.

Integridad aislada real SQL:1000valores de tres tipos exactos, precisión decimal, false/texto vacío, null para retirada, creadoEn conservado, auditoría antes1000/después999, pertenencia/tipo/duplicados inválidos sin cambios, permiso rechazado, versión concurrente y fallo SQL de auditoría después de escribir con rollback completo. HTTP/Fastify y SQL aislados cubren1000, versión obsoleta409, límites400 y ausencia de sesión401 (sesión de prueba con doble, no autenticación real). En ensayo remoto se comprobó exactitud1000, rollback intencional tras escritura y dos operaciones con igual versión: una aceptada y una rechazada; no se guardó el código preciso de ese rechazo, por lo que no se atribuye una clasificación más específica.

Edge con autenticación real de la cuenta autorizada en contexto propio comprobó:72ediciones/guardar/reload, vacío/1001rechazados400 por el backend candidato, borrador conservado ante503y409 **interceptados/simulados**. No son fallos remotos inducidos; se complementan con SQL/rollback reales. Primer intento del arnés buscó el botón de login con etiqueta equivocada y no inició sesión; se corrigió el selector. No Chrome conectado del propietario. Solo la sesión propia se cerró204; no contraseñas/roles/avatares o sesiones globales modificados.

Fixture de ensayo `SINTETICO C851 <marca temporal>`: empresa inactiva propia, producto/categoría/gama, tipo25atributos/columnas y40filas,1000celdas. Diario privado en backup/fase85/c851. Se retiró solo ese conjunto después de comprobar cero dependencias ajenas;19eventos de auditoría conservados, incluida retirada. No se tocaron BB/3VX, las30filas técnicas, fuentes ni descripciones nulas. Bases efímeras se cerraron; servidores3004/4176propios detenidos. Despacho de correo no activado.

Regresiones dirigidas28/28 y lint de seis fuentes TS0nuevos. Verificación reproducible sin .env/dumps: `node --import tsx scripts/verificar-guardado-masivo-gamas.mjs`; `--medir` habilita la serie de seis muestras, no usarlo para generar carga remota. Usa solo BD efímera. Los avisos pg de query concurrente aparecen también en baseline; no se cambió el driver ni se actualizó ninguna dependencia.

Build/tipos/paquete aprobados;156versiones/integridades coherentes. Integración Fastify+SQL aislados1000/409/límites400/ausencia401 pasó (sesión con doble), scriptMJS lint0. Pausa anunciada y comprobación puntual0escrituras activas; reiniciado solo3003, frontend4175intacto. Primer sondeo se anticipó al arranque y fallóECONNREFUSED; después backend/proxy200y gama pública3filas/12celdas200. BackendPID11684 con diagnóstico opt-in de desarrollo. Fin de pausa comunicado; servicios habituales quedan en ejecución. Ninguna prueba de salud sustituye las escrituras/lecturas ya comprobadas.

Primera carga pública sigue sin diagnóstico nuevo en este corte; no se declara resuelta por el guardado. Revisión sugerida tras aviso de fin de pausa: conservar un borrador propio, revisar Guardar valores y mensajes/recarga en su uso normal; no ensayar fallos sobre contenido real. Los sintéticos ya retirados no deben recrearse para la revisión humana. C85-1 requiere también completar el recorrido público y revisión del propietario antes de continuar C85-2.

Referencia técnica: [JSON recordsets PostgreSQL](https://www.postgresql.org/docs/current/functions-json.html), [INSERT ON CONFLICT](https://www.postgresql.org/docs/current/sql-insert.html), consultadas25/10. SQL verificado con el rol operativo actual sin ampliar grants/RLS ni migrar esquemas.

## Corte histórico de propuesta — previo a la aprobación de C85-1

Solo análisis/diseño/documentación autorizados en esta continuación. [Plan único en ANALISIS-MEJORAS](FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md#plan-consolidado-vigente--25102026) consolida cuatro bloques (C85-1 fiabilidad, C85-2 marcas/gamas de categoría, C85-3 administración, C85-4 acabado público/SEO), con criterios de cierre y trazabilidad. No implica autorización de implementación ni apertura de I2/E9. Se mantienen V01/V02/V10 aprobados manualmente; otros implementados conservan revisión pendiente y modalidad de evidencia propia. La impresión visual «se ve genial» no aprueba pruebas técnicas/SEO/rendimiento o todos los recorridos.

Identificadores desambiguados: AN-N01–AN-N08 = análisis general; PUB-N01–PUB-N04 = ampliación pública. Tablas/órdenes inferiores son históricos donde difieran del plan único. Nuevas marcas por categoría, sección pública e introducción automática son propuestas: no tabla, endpoints, metadato de columna o datos nuevos implementados. Lectura actual: producto_marca25, pares duplicados0, categorías no eliminadas64; no categoria_marca. Esquema y código mantienen padre de categoría inmutable. No se cargan asociaciones automáticamente ni se infieren marcas comerciales desde fabricantes técnicos.

P2028 sigue abierto pese a carga en lotes pequeños; primera carga pública sigue sin mejora consistente y el pico3min sin explicar. No se repitió build ni suites por documentos; sin cambios en servicios, formularios, datos o configuración. Reversión futura solo de código responsable, no restauración de datos antiguos sobre uso activo. La aceptación de cada bloque y las puertas de E9/E10 permanecen explícitas en el plan.

## Unidad de rendimiento de Acanaladas — 25/10/2026

Consolidación anterior en `66ff0ab`. [Informe técnico y mediciones](FASE5-ENTREGABLE8.5-RENDIMIENTO-ACANALADAS.md): una cadena redundante corregida en la resolución de categoría canónica, sin cambiar presentación, datos, permisos o caché. Se conserva la correspondencia CMS por IDs y los alias. Tres recargas equivalentes en Edge aislado: mediana hasta tabla completa 4.378 → 3.662 ms, nueve → siete API, cero fallos en ambas series. La primera carga empeoró 9.316 → 12.443 ms; no se oculta ese resultado ni se declara mejora pública consistente.

Pruebas posteriores en 4175: tres tablas completas y detalle de producto, solo lecturas. Primera apertura tras reiniciar: 31.140 ms; nueva apertura con servidor preparado: 5.775 ms. Falta traza de recursos/tareas del primer episodio para localizar la demora anterior o entre API; las duraciones del backend no muestran una petición de 30 s. Sondeo histórico de 30 s no correlacionado; pico histórico de tres minutos tampoco explicado. Capturador seguro nuevo y UUID opt-in de desarrollo disponibles. Ninguna relación causal con I1/I2 demostrada.

Build/tipos y paquete aprobados, lint dirigido cero nuevos; pruebas con dobles diferenciadas de HTTP/SQL y Edge reales. Servicios habituales reiniciados de forma controlada durante pausa, datos actuales y PowerGrip GT intactos. Sin nuevas migraciones, correos o cambios de configuración privada. El despacho no se activó. Revisión del propietario pendiente en esta unidad y V03/N01–N04. E8.5 abierto; no I2/E9 ni nuevos lotes visuales.

## Consolidación vigente de trabajos autorizados — 24/10/2026

Ninguna confirmación de recepción o aclaración técnica se interpreta como aprobación visual general. E8.5 abierto.

| Unidad / commit | Implementado | Verificación del agente | Revisión del propietario | Pendientes/límites |
|---|---|---|---|---|
| V03 /8d977f6 | Filtros públicos contenidos; texto completo de Uso, sin quitar opciones/URL/acciones | Edge aislado320/390/1440/1920; selección/limpieza/búsqueda/orden/vistas/URL/Atrás-Adelante y teclado, lecturas reales; build/tipos y lint0nuevos | Pendiente | No equivale a Chrome conectado; scripts externos de carga/CORS pendientes |
| N01 /d937e80 | Oculta secciones completas tras éxito vacío; HTML vacío, null/blancos; conserva0/false, carga/error y avisos administrativos |5/5JSDOM; lecturas SQL/API reales de categorías;15casos Edge con muestras reales y respuestas interceptadas distinguidas; build/tipos | Pendiente | Revisión completa de ausencia de gama/institucional/legal tuvo esperas incompletas; no aprobada; comprobar manualmente esos estados |
| N02 /c8a9e77 | Filas públicas conservadas sin encabezado de grupo ausente; administración intacta |4/4regresiones; Edge/API real cuatro tamaños,24filas/6columnas en su corte y scroll/teclado; build/tipos | Pendiente | Los conteos son históricos, no fixtures ni requisito para revertir datos actuales |
| N03 /ff0bad0 | Etiquetas únicas/actuales, canonical/OG/Twitter con URLs públicas, configuración CMS limitada, idioma/noindex |3regresiones JSDOM,4auditoría paquete,9casos Edge/API real; revisión estática independiente y build/tipos | Pendiente | HTML inicial solo lang/noindex; etiquetas por recurso llegan porJS. No acredita buscadores/previews ni indexación productiva; política inicial/HTTP404/sitemap/hosting enE9 |
| N04 /a425f0e +ff31b9f | Gamas independientes Sincronas/Acanaladas,30filas/93celdas en corte final; PowerGrip GT original2GT/3GT/5GT; descripciones nulas | Creaciones y lecturas reales API+SQL/auditoría; datos anteriores/plantilla intactos;16casos Edge más2paraGT; fuentes oficiales y manifiesto técnico | Pendiente | No catálogo exhaustivo de todos los SKU/variantes. Guardado masivoP2028 sigueR03/D; carga completada con lotes acotados. No repetir importación ni retirar datos permanentes |

Fuentes, rutas y distinción real/simulada en FASE5-ENTREGABLE8.5-AMPLIACION-PUBLICA.md. Nueva unidad autorizada: diagnóstico/corrección del flujo de Acanaladas, sin abrir lotes visuales/I2/E9. No se modifican datos de negocio para igualar evidencias.

N04 completó la familia PowerGrip GT original confirmada por el propietario:3filas nuevas (47–49),9celdas, descripción nula; total30filas/93celdas entre Sincronas y Acanaladas. API administrativa/pública y auditoríaSQL comprobadas; Edge aislado320/1440, no Chrome conectado. Sin cambios de código funcional, esquema, permisos o datos previos. Pendiente revisión humana, E8.5 abierto.

N03 guardado en ff0bad0 e implementado: metadatos centralizados, allowlist SEO CMS, canonical público validado y noindex del ensayo/privadas. Evidencias y límites HTML inicial/DOM en FASE5-ENTREGABLE8.5-AMPLIACION-PUBLICA.md. N01/N02/N03 pendientes de revisión humana; N04 incorporado:30filas permanentes (27Sincronas+3Acanaladas),93celdas verificadas, descripciones nulas. PowerGrip GT original confirmado e incorporado, sin sustitución por GT3/GT4. Trapezoidales/plantilla intactas. No E9 ni habilitación productiva.

## Actualización vigente — revisión visual general, 24/10/2026

Actualización N02: filas sin grupo ya no muestran encabezado de ausencia en público; datos y administración intactos.4/4 regresiones, render Edge aislado/API real en cuatro tamaños, lint0nuevos y build/tipos aprobados. N01/N02 esperan revisión del propietario; ver informe de ampliación para causas, límites y pasos. N03 implementado después de ese corte; no V04–V09/I2/E9.

Ampliación autorizada N01–N04 documentada en [Ampliación pública y técnica](FASE5-ENTREGABLE8.5-AMPLIACION-PUBLICA.md). N01 implementado con5/5 regresiones, tipos/build y lint dirigido sin nuevos diagnósticos; pruebas reales/simuladas y recorridos visuales incompletos diferenciados allí. Pendiente revisión del propietario, igual que V03. Estado histórico de ese corte: N02–N04 eran siguientes. Ahora rige el resumen superior, sin iniciar V04–V09/I2/E9. Se conservan evidencias históricas y pendientes anteriores.

E8.5 sigue abierto. Se conserva509100dfbe2a9a409db7ab3dc524661d1fb75dff y la mejora de Gamas
públicas; esta continuación NO sustituye la revisión del propietario de esa unidad ni de
las correcciones administrativas previas. Tampoco autoriza implementar nuevos lotes.

Se realizó análisis/documentación con inspección real IAB (no Chrome) y código. La lista única
de estados está en «Estado consolidado — revisión visual general» de
[análisis principal](FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md). El inventario de rutas, cobertura
por muestra/excepciones, medidas y lotes está en
[revisión visual general](FASE5-ENTREGABLE8.5-REVISION-VISUAL.md).

Hallazgos prioritarios: Crear Empresas CRM recorta Guardar en móvil; interacción del botón de
tema deja texto claro sobre fondo claro en oscuro; filtro de catálogo público desborda la
página móvil. Se diferencian de Estructura Gamas, cuyas acciones fuera de vista pertenecen al
scroll horizontal, y de los estados vacíos de contenido, que no prueban fallos de datos.
Primero se propone V01 (extensión acotada de F01/C a CRM), luego V02/U06 y V03/U07 por separado.
V04–V09 desarrollan G/H/S04 sin duplicar bloques. No se implementó ninguno.

El propietario está utilizando la administración: pausa anterior terminada. Solo archivos MD
modificados; fuentes servidas, servicios3003/4175 y configuración intactos, sin reinicios.
Autenticación ordinaria propia con cuenta autorizada, sin revocar sesiones ni cambiar roles;
lecturas/formularios vacíos, cerrados sin guardar, no nuevas fixtures u objetos. Sin contactos,
suscripciones, correos ni consumo de tokens. No hay limpieza de datos que efectuar.

Evidencia real de geometría: empresa390client335/scroll368,320client265/scroll368; también
390claro335/368, escritorio718/718. Formulario287px con track/inputfile344px: contención
intrínseca insuficiente en FormularioGeneralCrm/SelectorLogoEmpresa, no fallo probado del
modal de producto ya corregido. Público/products320client305/scroll434 y390client375/scroll434,
selector414px. Evidencia privada en backup/fase85/revision-visual-general-20261024, fuera de Git.

No nuevas pruebas de persistencia ni inyección de errores: no se certifican guardados,
conflictos, carreras o conservación del borrador por haber abierto un formulario. Se reutilizan
evidencias previas válidas; no build ni suites por este cambio documental. No auditoría visual
exhaustiva de todas las combinaciones de ruta/tamaño/tema, ni WCAG/Plesk/Chrome acreditados.

Se mantienen C/B pendientes del propietario y sus límites (upload simulado de C; mejora CMS
acotada de B), I1 aislado e I2 no autorizado, D/E/F, lentitud pública/pico extremo, seguridad,
SEO, recuperación4175, Plesk/HTTPS y restauración aislada definitiva BD+Storage antes de
producción. Modo correo prueba/despachos apagados sin cambios; sin I2/E9, push, merge o producción.

Próxima decisión: autorizar V01. Su incorporación futura exige coordinar pausa de HMR; esta
revisión no concede esa pausa. El lote debe verificar creación/edición/recarga de sintéticos,
logo si se afecta, permisos/auditoría/borrador y ambos temas/móvil/escritorio antes de entrega.

22 de octubre de 2026, America/La_Paz. Ensayo remoto de desarrollo del proyecto
waeagbxknzkygvhpijcq. Rama feature/fase-5. Base inicial limpia: a948684c119eeb9526c55d1b0a832080abc8e822.

E8 cerrado por confirmación expresa del propietario: Sucursales y Nosotros revisados en
escritorio y móvil. E8.5 autorizado solo para las dos observaciones siguientes y queda
pendiente de revisión del propietario antes de su cierre. No comenzar E9.

## Alcance y método

Prioridad: diagnosticar y reducir espera del portal y vistas públicas. Los 20–40 segundos
habituales y el peor caso aproximado de 3 minutos son observaciones del propietario, no
mediciones instrumentadas. No se atribuyen automáticamente a Supabase.

Segunda observación: agrupar globalmente gamas por grupo y ordenar dentro de cada grupo,
preservando asociaciones, filtros, acciones y límites de presentación.

Se leyeron continuidad/cierres y el recorrido real de frontend, Auth/IAM, API, Prisma y pool.
No se consultó docs ni se modificaron Plesk, DNS, producción, el proyecto antiguo o correos.
No migraciones, índices, alteración de RLS/grants, seeds ni cambios de proveedor/plan.

Línea base REAL obtenida antes de editar comportamiento: tres vueltas de los mismos GET
con cookie de diagnóstico, tres navegaciones completas por ruta en Edge aislado y una
conexión runtime limitada con TLS verificado. Rutas: /portal, /branches, /about e Inicio.
Se separaron login API, getUser remoto, GET de sesión/capacidades, conteo SQL, conexión,
SELECT1, espera HTTP, transferencia, DOM y aparición del contenido/accesos.

Se conservan evidencias saneadas en backup/fase85, excluido de Git: antes.json,
servidor-antes.json, resultados intermedios/finales, equivalencia-db.json y capturas.
No se guardan cuerpos de usuarios, cookies, contraseñas ni parámetros SQL en las métricas.
Los scripts privados de ejecución usan configuración privada local que no se versiona.

Condiciones: Windows/Node24.19.0/Vite de desarrollo, API3003 y frontend4175 contra la BD
operativa remota. Edge headless separado del perfil del propietario; no control de Chrome.
Red externa de imágenes/mapas/chat/analytics bloqueada en mediciones para no enviar
telemetría ni mezclar sus tiempos. No equivalen a una prueba de esos servicios o de Plesk.
Las vueltas iniciales y posteriores se identifican; recargar no equivale a navegar con
caché en memoria de React conservada. Tamaño medido de JS de Vite no es tamaño de producción.

## Hallazgos y correcciones justificadas

1. Cada capacidad solicitaba otra vez el mismo árbol de permisos. Lecturas Prisma anidadas
   materializaban perfil, asignaciones, roles y permisos en viajes separados. Se invierte la
   consulta: permisos seleccionando solo slug y filtros relacionales EXISTS equivalentes.
   Se conservan estado/eliminación del perfil, rol y permiso y estado de ambos vínculos.
2. Una caché de promesas solo dentro de cada GET evita repetir esa lectura. Claves por
   cliente DB y actor, sin TTL, almacenamiento persistente ni reutilización entre solicitudes.
   Se desactiva/limpia al responder, abortar o agotar tiempo. Las escrituras nunca se memoizan
   y mantienen revalidación en sus transacciones. No se cachea la validación de Supabase Auth.
3. Después de validar Auth, sesión IAM, perfil e identidad preparada son lecturas independientes:
   se ejecutan en paralelo. Se siguen exigiendo todas; huella, revocación, vigencia y estado
   no se omiten. Se conserva getUser y la comprobación remota session_id en cada solicitud.
4. La entrada hacía cinco lecturas separadas de perfil/capacidades, cada una validando la misma
   sesión. /api/portal/inicio compone los casos de uso de IAM/CRM/Catálogo/CMS en un solo GET
   autenticado. Mantiene las cinco auditorías, el contexto IP/agente y sus revalidaciones.
   Solo devuelve nombre del perfil, capacidades y claves de secciones fallidas, con no-store.
   Un fallo no devuelve detalles privados ni elimina las secciones disponibles. No hay actor
   seleccionable por el navegador. Las APIs individuales conservan controles independientes.
5. MarcoPortal y PortalBase comparten esa lectura en memoria del montaje y ligada al usuario.
   Al cambiar identidad se ocultan inmediatamente nombre/permisos anteriores. No caché privada
   global/localStorage. CMS conserva su consulta propia al entrar en su área. Los permisos de
   los botones orientan la interfaz; cada acción sigue autorizándose en servidor.
6. El portal importaba anticipadamente casi todas las pantallas CRUD. Se difieren28 pantallas
   con lazy; acceso, inicio, guardas y proveedores permanecen en el recorrido inicial.
   Suspense afecta solo al Outlet, conserva navegación y sesión. Un límite de errores local
   permite abrir otra sección o recargar ante fallo de módulo; React.lazy recuerda rechazos,
   por lo que no se presenta un falso reintento basado solo en resetear estado.
7. La empresa pública se comprobaba y volvía a leerse en el mismo GET. Su proyección pública
   se reutiliza solo dentro de esa solicitud. Sucursales/Nosotros anticipan su consulta a la
   del marco público usando la caché pública existente: evita esperar al menú para comenzarla.
   Fallos/reintentos siguen en cada vista, TTL e invalidaciones públicas no se amplían.

No se aumentaron timeouts, se desactivaron protecciones ni se añadieron spinners como solución.
Los máximos de pools5 runtime/3 Auth y su retención de10 segundos permanecen. Después de
inactividad puede necesitarse reconexión; no se mantiene una transacción abierta entre HTTP.

## Mediciones y límites de interpretación

La apertura nueva de conexión mínima midió aproximadamente0,85–1,28s; reutilizarla cuesta
menos de1ms más el viaje SELECT1 de106–119ms. Conexión/RTT son significativos para una cadena
de lecturas. EXPLAIN ANALYZE de la consulta nueva con61 permisos reales: ejecución0,64–0,69ms
en PostgreSQL, frente a viajes completos de693ms a5,735s en esa serie. No hay evidencia para
añadir índices: no confundir el tiempo de servidor con conexión/red/espera del cliente.

Comparación REAL de API en instancia aislada, tres muestras por ruta, misma cuenta/BD:

| GET | SQL antes → después | Mediana antes → después |
| --- | --- | --- |
| Capacidades IAM | 15 → 11 | 2,108s → 1,005s |
| Capacidades Catálogo | 19 → 10 | 2,495s → 1,121s |
| Capacidades CRM | 19 → 10 | 2,265s → 1,053s |
| Capacidades CMS | 31 → 12 | 3,741s → 1,669s |
| Empresa pública | 2 → 1 | 251ms → 114ms |

Estos conteos incluyen sesión y auditoría, no solo permisos. El contador SQL es válido; el
primer instrumento no midió de forma completa duraciones de queries con callback, de modo
que su campo sqlMs NO se usa para comparar. Se usan conteos, tiempo total y EXPLAIN separado.
Una ruta incorrecta /api/publico/crm/empresa del primer harness devolvió404: se excluye;
la ruta correcta /api/publico/commercial/empresa sí se midió y funcionó. No era un fallo del sitio.

Primera serie de navegador antes: portal listo8,29–11,86s (mediana8,35s), Sucursales contenido
2,58–3,68s, Nosotros3,61–4,14s, Inicio2,79–3,06s. Incluía500ms finales del harness después
de esperar accesos. Serie intermedia durante otras tareas tuvo un portal de20,05s: se conserva
como evidencia de variabilidad; no se utiliza para acreditar mejora. No se reprodujo el caso
de3min y no se declara explicado o eliminado.

Antes de lazy, con las consultas ya optimizadas:183 recursos y11.004.511 bytes en Vite por
entrada al portal. Después:43 recursos y5.742.109 bytes; reducción77% de recursos y48% de
transferencia. La mediana de aquella serie cambió5,18s→6,06s y el caso inicial llegó14,45s:
reducir código NO acreditó por sí solo menor espera total. Motivó agrupar perfil/capacidades.

Objetivos derivados del diagnóstico: una lectura efectiva de permisos por GET; mantener
capacidades equivalentes; reducir al menos35% sus medianas y40% de recursos iniciales del
portal; reducir comprobaciones duplicadas de entrada sin cachear autenticación entre acciones.
Para la percepción completa y vistas públicas se requiere comparar las series finales y la
experiencia del propietario; no se promete un tiempo fijo ni ausencia de picos remotos.

Resultado final de la composición de inicio, REAL contra el ensayo: tres respuestas200 sin
secciones fallidas,30 sentencias SQL por GET y una llamada Auth por GET; tiempos3,759s,
1,840s y1,399s. Las cuatro capacidades separadas de la línea base sumaban84 sentencias,
además de perfil y GET de sesión. Se conservan las cinco auditorías de lectura.

Serie final en Edge, tres recargas completas por ruta, sin build concurrente:

| Recorrido | Resultado final |
| --- | --- |
| Portal con accesos disponibles | 3,22–6,84s; mediana6,47s;2 GET en vez de6 |
| Recursos iniciales del portal | 32 en vez de183;5.720.881 bytes en vez de11.004.511 |
| Sucursales, contenido visible | 3,33–4,16s; mediana3,71s |
| Nosotros, contenido visible | 2,91–4,43s; mediana3,14s |
| Inicio, contenedor visible | 3,06–3,77s; mediana3,37s |

El antes del portal incluía500ms artificiales finales: normalizar8,35s→7,85s antes de
compararlo con6,47s finales (aproximadamente18% de reducción de mediana en esa comparación).
No presentar como una mejora de20–40s ni como eliminación del peor caso de3min.
En públicas los rangos se solapan y Sucursales/Inicio NO muestran mejora consistente de
tiempo visible en estas muestras. La reducción demostrada de empresa pública y eliminación
de la cadena marco→contenido no acreditan por sí solas una mejora perceptible global.
Persisten variaciones de conexión/red/host y coste de módulos Vite. Conservar esta limitación
en la revisión del propietario; los números de desarrollo no acreditan tiempos de Plesk.

Login API medido aparte:3,8–5,4s según serie; no incluye escritura de credenciales ni pasos
manuales. La prueba de llegada al portal reutiliza la cookie creada por ese login. No se
debe sumar o atribuir esos tiempos a una única consulta SQL o al renderizado.

## Gamas: presentación global

Helper puro compartido ordena grupos por orden/ID y elementos por orden/ID dentro de cada
grupo; sin grupo o con referencia desconocida al final, sin perderlos ni modificar arrays.
Administración muestra cabeceras de columnas y cuerpos separados por grupo de filas;
Estructura identifica el grupo. El público ordena TODO, filtra y después limita50/Mostrar más.
Cada grupo tiene su tbody y cabecera rowgroup. Columnas/celdas siguen IDs y no posiciones.
No se altera orden persistido, asociaciones, estados, edición ni paginación/acciones existentes.

## Verificación

Pruebas de ejecución: serie de regresión IAM/Auth/superadmin42/42 aprobada y regresión final
de inicio, límite de errores, gamas y aislamiento18/18 aprobada (hay casos compartidos;
no sumar como60 casos únicos). Incluye HTML de62filas, filtro, Mostrar más global y cuerpos
por grupo; cookies/tokens y fallos de proveedor de estas suites son dobles de prueba.
La prueba HTTP del punto de entrada conserva5 auditorías y no permite actorId en query.
Las pruebas sintéticas no equivalen a modificar roles o registros reales: cubren denegación, revocación
entre solicitudes, usuarios concurrentes, fallos, tareas posteriores a respuesta y DOM de62filas.
La consulta real anterior y nueva coincide para los3 perfiles operativos y un UUID inexistente.
GET sin cookie/cookie inválida rechazado401; origen ajeno403, comprobados por HTTP real.

Revisión independiente estática de tablas y seguridad. Su calibración detectó h4 en vez de h2
en una copia temporal externa. Correcciones: tbody por grupo y límite local de errores de
módulos. La calibración no demuestra rendimiento, accesibilidad completa ni semántica de rutas.

### Comprobaciones finales y límites de medición

En Edge aislado se verificó la gama real de 17 filas: cuatro cuerpos de grupo en administración,
orden coincidente con el conjunto completo del servidor, filtro público y restablecimiento.
Se revisaron capturas de administración en escritorio y gama pública a 390px. No se editaron
datos reales; el instrumento bloqueó escrituras desde el navegador. Navegaciones Productos →
Categorías → Productos: 4,85/2,93/2,08s; dos comprobaciones de sesión durante el recorrido,
incluida la periódica. Cierre de la sesión de prueba204 y rechazo de su cookie anterior401.
Esto no sustituye la revisión final del propietario ni una auditoría completa de accesibilidad.

Las importaciones de iconos públicos pasan del barrel de marcas a los mismos 14 símbolos por
subruta. Prueba real de la dependencia instalada: 14 definiciones idénticas, 1/1 aprobado;
sin cambio de versiones, nombres, dibujos ni destinos. La transferencia pública baja unos
1,48MB en Vite. No demuestra por sí sola menor tiempo: última serie pública, sin build
concurrente, Sucursales 4,35–6,70s (mediana5,03), Nosotros 3,89–5,63s (mediana5,09), Inicio
3,06–3,23s (mediana3,22; solo contenedor). Se conserva el resultado desfavorable: no se
acredita una mejora consistente del tiempo público. Scripts de desarrollo aún dominan parte
de la espera; la causa de los picos extremos sigue sin demostrarse.

El instrumento usa interceptación de peticiones, que desactiva la caché HTTP de navegador.
Las vueltas posteriores NO representan una navegación normal con caché HTTP caliente ni
una certificación de producción. La sonda separada de pool, sin cambiar su configuración,
midió conexión nueva2,12s, reutilización inmediata0ms y reconexión tras12s de inactividad
0,70s; SELECT1 entre114–204ms. No es una prueba de portal después de inactividad prolongada.

Durante el diagnóstico hubo un500 transitorio en la API de gama; posteriormente lectura/DTO
y recorrido completo funcionaron. No se atribuye causa ni se declara una corrección específica.
La revisión automática rechazó un diagnóstico que invocaba directamente la escritura de
auditoría bajo una justificación de solo lectura: se sustituyó por repositorio/DTO de solo
lectura. Las APIs normales conservaron su auditoría. Los fallos de selectores/ruta del
instrumento se corrigieron antes del recorrido aprobado; no eran defectos demostrados del sitio.

### Archivos y revisión solicitada

Build final aprobado después de las importaciones de iconos: tipos frontend/backend,
generación Prisma sin conexión y paquete release/plesk verificado;156 versiones/integridades
coinciden con pnpm. No migraciones/seeds ni necesidad de secretos productivos para compilar.
Lint dirigido de archivos nuevos/restantes aprobado. El lint general NO queda limpio:
comparación de HEAD y cambios conserva exactamente los diagnósticos previos en cuatro
archivos afectados: vista-publica (1error set-state-in-effect y2advertencias exhaustive-deps),
gama-categoria-publica, consulta-categoria e icono-red-social (1error only-export-components
cada uno). No se corrigen problemas ajenos; comparación de reglas/severidad/mensaje sin
diagnósticos añadidos. Estas cifras describen esos archivos, no todo el repositorio.
Los fallos ENOMEM de tsx antes de ejecutar bajo sandbox se distinguen de las suites aprobadas;
el backend fue reiniciado de forma controlada para usar el código final.

Cambios: composición de inicio y middleware de lecturas por solicitud; autorización,
comprobación de sesión y repositorio público de empresa; rutas, marco e inicio de portal;
cliente de inicio y límite de errores local; helper compartido y tres vistas de gamas;
prefetch público e importaciones de iconos. Se agregan pruebas pertinentes y un instrumento
de medición sin credenciales incorporadas. Sin cambios de dependencias, esquema o índices.

Revisar con el entorno operativo habitual en http://localhost:4175:

- `/portal`: primera entrada, accesos por permisos, navegación y retorno tras inactividad.
- `/portal/catalogo/productos` y `/portal/catalogo/categorias`: cargas posteriores y errores.
- `/portal/catalogo/categorias/1/gama`: Valores y Estructura agrupados; comprobar escritorio/móvil.
- `/products/correas/trapezoidales`: grupos, filtro, columnas y desplazamiento móvil.
- `/`, `/branches` y `/about`: percepción de carga inicial y navegación posterior.

No introducir cambios de contenido para revisar la presentación. E8.5 sigue pendiente de
esa revisión y de contrastar la lentitud observada; no se declara eliminado el pico de3min.

## Reproducción sin datos privados en Git

Arranques habituales: pnpm dev:backend:operativo y pnpm dev:frontend:operativo (3003/4175).
No reemplazar DATABASE_URL local; el lanzador explícito usa .env.operativo.local.

scripts/e85-medir-navegador.mjs acepta E85_PLAYWRIGHT_MODULE (ruta al módulo Playwright Core
instalado), E85_CREDENCIALES_FILE opcional (JSON privado con email/password; no versionarlo),
E85_BASE únicamente localhost HTTP y E85_RUTAS opcional. Sin credenciales mide solo públicas.
Ejecutar node scripts/e85-medir-navegador.mjs; guarda métricas sin cuerpos/PII en backup/fase85.
Tres vueltas por ruta, perfil Edge nuevo, misma ventana1440x1000, red externa bloqueada.
Para comparar elegir mismo código/servicios/red y no correr build/pruebas pesadas en paralelo.
No sirve para acreditar Linux, Passenger, puertos, HTTPS o tiempos Plesk: eso corresponde a E9.

## Pendientes y límites

E8.5 no cerrado: espera revisión de resultados del propietario. No iniciar E9.
Conservar recuperación completa4175 y expiración remota aplazadas, seguridad registrada,
compatibilidad real Plesk/HTTPS, validación integral y respaldo definitivo con restauración
AISLADA coordinada PostgreSQL+Storage antes del corte E10. Pruebas de cuentas no sustituyen BD.
Correo en prueba, despachos apagados. Sin correos ni cambios de producción.

Propuesta fuera de estas dos observaciones: revisar por separado el alcance de búsqueda de
listados generales del catálogo, cuyo filtrado textual actual se aplica a la página recibida.
No se cambió ese comportamiento ni se amplió este entregable para rediseñarlo.

## Incidencia de guardado de filas — revisión del propietario, 22 de octubre

E8.5 continúa ABIERTO, sin aprobación nueva. La fila BB se identificó por consulta real:
fila6, gama1/categoría1; grupo5 «Correas Trapezoidales Dobles, Correas en "V" Dobles o
Correas Hexagonales». Antes de repetir se comprobó que BB seguía sin grupo, con su descripción
original y enlace null. La captura no demuestra que el campo vacío represente el contenido
persistido. No se editó BB ni se borró su descripción.

Reproducción en Edge aislado, sin controlar Chrome: fila sintética18, «E85 prueba BB», código
único registrado privadamente. El modal envía PATCH con grupoId textual, versión ISO exacta,
nombre y opcionales vacíos normalizados a null. Contrato/validación/conversión bigint correctos.
Los dos primeros intentos naturales dieron200; no se atribuyó inicialmente una causa.
La traza del caso de uso real registró34 consultas y4,48s, cerca del timeout predeterminado
de5000ms confirmado en Prisma7.10.0 instalado. La validación final repetía lecturas de grupo
por cada fila/columna. Una prueba con50ms adicionales por llamada INDUCIDOS devolvióP2028
a5,52s y confirmó rollback (grupo anterior intacto). Esa inducción no es una demora natural.

Tras agrupar validaciones, la misma variante bajó a26 consultas y superó la prueba inducida
(unos5,03s incluyendo lectura posterior). Sin embargo, una comprobación posterior REAL de UI
todavía devolvió503: log privado correlacionado req-13, P2028 y transacción vencida, respuesta
total8,18s incluyendo Auth. Esta prueba fallida se conserva: el cambio parcial no bastaba.
Es reproducción real del defecto de tiempo transaccional; no se dispone de la traza original
de la captura para demostrar que aquel intento concreto tuvo idéntico código interno.

Corrección final:

- Validación por conjuntos de IDs distintos, en la misma transacción, con los mismos filtros
  gama/estado; no se omiten referencias eliminadas/ajenas ni autorización.
- Una sola comprobación de plantilla; se conservan sus restricciones.
- Límite10s únicamente para creación/edición transaccional de gamas, después de quitar N+1.
  No se aumentan timeouts generales, del navegador, Auth o BD; Serializable, bloqueos,
  versión optimista, snapshots completos y auditoría atómica permanecen. No hay reintento
  automático de escrituras ni promesa de éxito con latencia ilimitada.
- Un P2028 de transacción vencida devuelve503 con indicación de recargar/comprobar antes
  de reintentar. Errores inesperados siguen genéricos. Logs solo código Prisma validado y
  clasificación técnica; nunca mensaje del driver, SQL, parámetros o credenciales.

Verificación REAL de la corrección final: asignación al grupo5 y cambio al grupo1 mediante
el modal, ambos200, recarga de administración y fila en el tbody del grupo correspondiente
en `/products/correas/trapezoidales`. Descripción/enlace sintéticos vacíos guardados como null.
No se detectó un problema de orden visual como causa de persistencia. Se retiró solo la fila18
tras comprobar ID/código/nombre/gama y cero valores dependientes; quedaron17 filas, BB idéntica
al snapshot inicial (incluidas fechas) y auditoría intacta. La versión de la gama avanzó por
las operaciones auditadas; no se rebobinó historial. Sin objetos Storage ni correos de prueba.

Regresión dirigida31/31 (antes del ajuste final del límite) y22/22 final, con solapamiento.
La final cubre agrupación de referencias, ausencia de grupo, límite Serializable específico,
contrato API, timeout saneado, correlación opt-in y captura sin datos privados. Son dobles/
VM para casos negativos, no certificados de permisos reales de todos los perfiles.

### Capturar demoras extremas sin secretos

Se añade `src/backend/diagnostico-http.ts`: solo NODE_ENV=development y
DIAGNOSTICO_RENDIMIENTO=1. Emite Server-Timing app y UUID X-Diagnostico-Id y registra duración,
plantilla de ruta y estado en logs del servidor. Sin cuerpos, parámetros, SQL o identidad.
Está activado en el backend3003 de esta revisión; no habilita producción ni cambia permisos.
Para futuros arranques opcionales: en PowerShell, `$env:DIAGNOSTICO_RENDIMIENTO='1'` antes de
`pnpm dev:backend:operativo`. Sin esa variable no añade cabeceras de diagnóstico.

Recorrido para el propietario cuando aparezca la demora:

1. En Chrome, abrir4175/portal/acceso o Inicio, DevTools → Sources → Snippets; crear uno con
   el contenido íntegro de `scripts/e85-capturar-demora.js` y ejecutarlo antes de la acción.
2. Hacer login normalmente, entrar al portal/listado o navegar por enlaces a Sucursales y
   Nosotros. No recargar la pestaña durante esta captura: vive solo en memoria.
3. Si se atasca, ejecutar `ccDemora.resultado()` mientras espera y de nuevo al terminar.
   Conservar ese JSON saneado, hora y pasos observados; `ccDemora.detener()` detiene la captura.
4. Compartir solo el JSON saneado y la descripción del recorrido. NO exportar/adjuntar HAR,
   cookies, encabezados completos, credenciales ni enlaces de recuperación. Para una demora
   exclusiva de recarga inicial, usar Network → Timing y comunicar solo ruta sin query,
   estado y duración; el snippet instalado después no mide retrospectivamente aquella espera.

El snippet no envía telemetría: registra fetch/estado/duración, tareas largas y recursos
clasificados, sin cuerpos/cabeceras privadas/URLs con tokens. El UUID permite correlacionar
espera cliente con ejecución API; si domina API se instrumentará esa ruta concreta en lugar
de atribuirla automáticamente a Supabase. No mide por sí solo cada consulta/Auth individual.
Persisten abiertas mejora pública consistente y demoras de hasta3min. No se reproducen ni
se declaran solucionadas por la corrección de gamas o por esta instrumentación.

### Diagnóstico acotado público: módulos de desarrollo frente a frontend compilado

Hipótesis: parte de la espera pública procede de módulos Vite/transferencia/renderizado,
además de API/red. Tras terminar el build, se midieron tres vueltas por ruta en4175 y luego
el MISMO frontend compilado servido temporalmente en127.0.0.1:4176, proxy SOLO GET público
a la misma API3003. No se utilizó app.cjs en producción ni se relajó Auth; no se habilitó
portal/correos/escrituras en ese servidor diagnóstico. No es despliegue ni prueba Plesk.

| Contenido visible | Vite4175, mediana | Compilado local4176, mediana |
| --- | --- | --- |
| Sucursales | 3,77s | 1,96s |
| Nosotros | 3,61s | 2,08s |
| Inicio, solo contenedor | 2,77s | 3,17s |

Transferencia observada: Sucursales10,16MB/89recursos frente a0,50MB/23–24; Nosotros10,46MB
frente a0,54MB. Las series mantienen intercepción/caché HTTP desactivada y recursos externos
bloqueados. No hubo build concurrente; la retirada acotada del fixture ocurrió durante parte
de la serie Vite, por lo que no se presenta como comparación de laboratorio sin interferencias.
Se conservan las tres muestras y resultados adversos (Inicio no mejora). Evidencias privadas:
navegador-1792695083692.json y navegador-1792695176460.json.

Resultado: hay evidencia de coste de ejecución/transferencia de desarrollo; no justifica
atribuir todo a Supabase ni declarar optimizadas todas las públicas. Es un contraste entre
modalidades locales, NO un antes/después de una corrección nueva ni evidencia de Linux/HTTPS.
El servidor4176 es temporal y se detiene tras diagnosticar; entorno habitual4175 permanece.
No hubo nuevos bucles de carga buscando el pico de3min sin una hipótesis. La captura opt-in
anterior queda preparada para obtener evidencia cuando ocurra en el recorrido del propietario.

### Verificación manual del guardado

En4175, Catálogo → Categorías → Trapezoidales → Gama → Estructura → Filas / variantes:
editar BB, elegir el grupo de correas dobles/hexagonales y guardar. Mantener su descripción
si no se desea cambiarla; no es necesario vaciarla para asignar grupo. Debe cerrar el modal
y confirmar «Estructura guardada». Recargar y verificar el grupo; revisar también Tabla técnica
y `/products/correas/trapezoidales`. Solo realizar cambios que el propietario quiera conservar
en BB: nuestras variantes usaron una fila temporal ya retirada, sin cambiar asociaciones reales.
Si vuelve a fallar, comprobar primero el estado al recargar y conservar el código de diagnóstico;
no insistir repetidamente. E8.5 permanece pendiente de nueva revisión y de rendimiento abierto.

### Cierre técnico de esta corrección, sin cerrar E8.5

Build FINAL aprobado después del ajuste10s: tipos frontend/backend, generación offline y
release/plesk verificado;156versiones/integridades idénticas, sin migraciones/seeds/conexión
de build. Lint dirigido de código nuevo y modificado aprobado salvo diagnóstico PREEXISTENTE
no-useless-escape en esquemas-catalogo.ts: comparación HEAD/actual confirma1error idéntico,
sin diagnósticos añadidos. Los errores generales documentados previamente siguen fuera de alcance.
El .js de DevTools se comprobó con node --check y test VM de privacidad; verificación REAL
adicional en Edge confirmó correlación UUID con respuestas públicas y posterior detención.

Servidor diagnóstico4176 detenido y comprobado inaccesible. Backend3003 (diagnóstico dev
opt-in activo) y frontend4175 quedan disponibles; frontend200/API privada sin sesión401
verificados. Mantener correo en prueba/despachos apagados, pendientes de producción anteriores
y E8.5 abierto. La revisión Git debe excluir todas las evidencias/capturas/fixtures de backup.

## Confirmación específica del propietario y ampliación solo de análisis

El propietario confirmó que guardar la asignación de grupo a una fila funciona correctamente
en su revisión. Queda registrada SOLO esa confirmación funcional; no es aprobación general
ni cierre de E8.5. Las instantáneas anteriores de BB sin grupo describen el estado previo
al diagnóstico, no ordenan deshacer una asignación posterior del propietario.

Se autorizó ampliar el ANÁLISIS de velocidad, diseño y facilidad de uso del público/portal.
Resultado en FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md:20propuestas, evidencia real frente a
código/hipótesis, prioridades, esfuerzo, riesgos, aceptación y bloques pequeños para decidir.
Ninguna de esas nuevas mejoras se implementó. Solo documentos versionados; sin repetir
build ni suites funcionales por este cambio. Inspecciones nuevas acotadas de lectura:
listados claros/formularios oscuros de los cuatro contextos, público y móvil, sin guardar.

Hallazgos para priorizar: lecturas de capacidades adicionales al bootstrap (CMS destacó
en una muestra fría), duplicación transaccional restante de gamas, búsqueda por página
en Catálogo/CRM/CMS y desborde del modal de imagen de producto móvil (350px frente a417px
de contenido, Guardar recortado). Este último es propuesta pendiente de corrección, no
cambio realizado. Las observaciones de imágenes inicialmente bloqueadas o pendientes de
decodificación no se consideran referencias rotas. No extrapolar efectos de StrictMode
de desarrollo a producción ni tiempos aislados a una mejora estadística.

Se mantienen abiertos la mejora pública consistente y el pico3min. Falta captura de un
episodio extremo/retorno real de inactividad con correlación; se conserva la instrumentación
existente. Comparación Vite/compilado sigue siendo contraste local de modalidades.
Correo prueba/despachos0 conservados; sin datos de negocio modificados, correos, Plesk,
producción o E9. E8.5 espera decisión de bloques y nueva revisión del propietario.


## Ampliación documental del análisis general — 22/10/2026

Autorización del propietario solo para análisis del proyecto, no nuevas implementaciones.
FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md conserva las20propuestas originales y añade
N01–N08/S01–S05 con evidencia, causa/hipótesis, clase, impacto, esfuerzo, riesgos y aceptación.
Mapa y matriz distinguen revisión profunda estática, parcial y pendiente. Inventario incluye
familias de casos de uso de los4contextos y sus entradas, reglas/permisos, persistencia y efectos;
no afirmar revisión exhaustiva a partir de muestras ni usar cantidad de archivos/tests como cobertura.

N01 identifica I/O Auth dentro de transacción120s con lock; N02 resultado pendiente tras commit;
ambos requieren preservar fail-closed/versiones y no demuestran el origen del pico3min. Otros
hallazgos: clasificación HTTP por textos, ciclo upload/referencia, operación de outbox y ambigüedad,
contrato de clientes Prisma, pruebas por invariante y runbook de respaldo histórico desactualizado.
El backup actual sí incluye esquemas operativos; no se detectó omisión en el script.

SEO nuevo: seis respuestas HTML de Vite4175 con título genérico/lang=en/root vacío, sin metadatos
iniciales, incluida ruta inexistente200. Código añade parte tras JS, sin og:image y sin edición
SEO específica en la proyección pública CMS. Son evidencias HTTP/código, no pruebas de buscador,
preview ni hosting. Fuentes oficiales y alternativas proporcionadas; SSR no asumido. La revisión
visual previa y F01 Guardar móvil se conservan sin reproducción repetitiva; ninguna corrección nueva.

Solo documentos versionados: no nuevo build/lint/suite funcional, escrituras reales, migraciones,
envíos ni cambios de configuración. Comprobación privada local de despachos apagados/modo prueba
sin mostrar secretos; no certificación nueva de Secrets remotos. E8.5 sigue abierto. Guardado de
grupos confirmado específicamente; públicos consistentes y pico3min aún pendientes, además de
pendientes previos producción/4175/seguridad/Plesk/HTTPS/restauración aislada definitiva SQL+archivos.
Esperar elección de bloques antes de implementar. E9 y E10 no iniciados; sin push/merge.


## Primera tanda E8.5 — bloque C implementado, 22/10/2026

F01 corregido: el ancho intrínseco del input file y tracks grid automáticos ensanchaban el
formulario. CampoImagen ahora usa una columna minmax reducible y file width/max-width100%,
min-width0; FormularioCatalogo declara columna móvil reducible, conservando dos en sm.
No cambian editor, API, reglas ni datos. ModalPortal restaura explícitamente foco al elemento
anterior conectado al desmontar: prueba real detectó que depender solo de close() no bastaba.

Edge aislado real local, sin Chrome:320/390/1440px, ambos temas (6combinaciones), scroll
vertical y Guardar dentro del dialog, cero controles fuera horizontalmente; Tab/ShiftTab,
foco visible, sin enfocar contenido de fondo, Escape y retorno a Editar aprobados. En390px
client/scroll pasó350/417→350/350; en320px280/280 y escritorio718/718. CMS adicional sin
desborde. Sin errores pageerror. Capturas privadas inspeccionadas; no certificación global
de contraste. Editor real abrió PNG sintético y aplicó recorte; subida y preview resultante
simulados por HTTP, una solicitud, Guardar habilitado tras completar; ningún registro guardado
ni objeto real creado. No repetir E5 como si esta simulación acreditara Storage remoto.
Revisión independiente del diff y copia con desviación de ancho detectada. Evidencia privada
backup/fase85/c-verificacion.json. Tipos frontend comprobados; build completo final de la tanda
pendiente hasta B/I1. E8.5 abierto para revisión del propietario; A disponible y D/E/F/SEO/
operación conservados. Sin correo ni cambio de entorno productivo.


## Primera tanda E8.5 — bloque B implementado y medido, 22/10/2026

R02: ContextoLecturasPortal por instancia de MarcoPortal reutiliza el bootstrap para CMS
(layout y menú), Catálogo, CRM y Roles. Sin caché global/localStorage de permisos. Snapshot
filtrado por usuario, proveedor con key de usuario para desmontar consumidores previos,
AbortSignal descarta respuestas viejas. Efectos descartados por StrictMode no empiezan fetch.
R07: coincidencia inducida focus+intervalo producía2GET de sesión simultáneos; ahora una sola
petición en vuelo por efecto/sesión. Intervalo60s y focus se conservan. Al terminar correctamente
se revalida bootstrap en segundo plano (datos anteriores del MISMO usuario mientras espera;
fallo los retira). No es invalidación inmediata ni evita validación servidor en cada operación.
Las recargas explícitas de consumidores afectados actualizan bootstrap;401 y cierre conservados.
Auditoría/permisos/último superadmin en backend sin modificar; bootstrap sigue auditando contextos.

Medición real Edge aislado, Vite4175/API3003, misma cuenta/viewport/contexto de navegador y
secuencia;3vueltas por versión sin build concurrente. Entrada documento a /portal y navegación
SPA por menú a CMS Registros, productos y CRM empresas. Contenido útil= título correcto de
nueva ruta+primera fila+acción Editar, no tabla anterior ni contenedor. Se descartó serie inicial
por selector que detectaba tabla anterior y otra por título CMS incorrecto; no se usaron sus
tiempos. Estas son muestras acotadas secuenciales, no garantía estadística/producción.

| Recorrido | Mediana antes→después | Peticiones API iniciadas antes→después |
| --- | --- | --- |
| Entrada /portal, perfil/accesos útiles |2,673→3,699s|4→2|
| SPA /portal/cms/registros-cms |5,727→3,154s|7→2|
| SPA /portal/catalogo/productos |2,532→2,530s|6→4|
| SPA /portal/crm/empresas |1,832→2,373s|4→2|

Peticiones cuentan intentos del navegador, incluidos abortables StrictMode, NO consultas SQL
ni necesariamente operaciones completadas. CMS pasó3intentos capacidades+4listado a0+2;
Catálogo conserva selector empresas y listado; CRM conserva listado. Mejora temporal consistente
en estas3muestras CMS; entrada/CRM no mejoraron, Catálogo sin diferencia relevante. Un login
API para preparar cada sesión tardó3,935/5,879s (una muestra cada uno, no mejora de login).
No generalizar reducción de solicitudes a mejora total ni extrapolar a compilado/Plesk.

Retorno focus+intervalo inducido: antes2GETsesión, después1GETsesión+1bootstrap; total2 pero
sin validaciones concurrentes redundantes. No simula inactividad prolongada. Otra medición
única focus: contenido útil conservado, sesión711ms, bootstrap final2168ms; sin línea base
comparable de esta duración, no se declara mejora temporal del retorno. A y pico3min abiertos.

Pruebas:7frontend aisladas (StrictMode/lectores, respuesta tardía al cambiar usuario, fallos de
sección, coalescencia, cierre tardío,401/cambio de usuario, revalidación fallida y reintento),
más7guardas HTTP/transaccionales existentes CMS/IAM:14/14. Dobles no son prueba de carrera
real Auth/SQL. Navegación real integró consumidores del portal; cambio de usuario inducido solo
con dobles, sin alterar identidades reales. Tipos frontend pasan. Lint dirigido comparado por
archivo/regla con HEAD de C:16→13errores preexistentes, sin reglas/archivos con nuevos errores;
quedan set-state-in-effect en listados/sesión/menú, convenciones usarSesion/usarCapacidadesCms
y fast-refresh mezclado existentes. No corregir deuda general. Nuevo hook/tests sin diagnósticos.
Revisión independiente estática sin bugs nuevos; build completo final aún pendiente de I1.

Evidencias privadas b-antes-util.json/b-despues-util.json/b-focus.json y b-lint-comparado.json.
No nuevos datos de negocio ni envíos; sesiones de prueba cerradas conservando auditoría.
B implementado, resultado temporal parcial; propietario debe revisar. D/E/F, SEO/operación
pendientes no descartados. E8.5 sigue abierto y no se inicia E9.


## Primera tanda E8.5 — diagnóstico dirigido I1 y verificación final

I1 completado como diagnóstico, **sin implementar I2**. No se cambian queries, transacción120s,
advisory lock, guarda de versión, reglas de credenciales, permisos ni coordinación de identidades.
Se añaden métricas opt-in saneadas y pruebas aisladas. No se sincronizó ninguna identidad real.

### Quién llama a sincronizar

| Origen registrado | Entrada existente | ¿Acceso habitual? |
| --- | --- | --- |
| usuario_crear | PrismaAdministracionUsuarios.crear, después de commit SQL | No |
| usuario_editar | Actualizar usuario sin cambio de hash, después de commit | No |
| clave_ajena | AdministrarUsuarios.editar → sincronizarClave | No |
| usuario_estado | Activar/inactivar/eliminar/restaurar usuario tras commit | No |
| clave_propia | PrismaMiPerfil.cambiarClave después de transacción | No |
| recuperacion | Completar recuperación, después de hash/revocación/auditoría SQL | No |
| mantenimiento | prepararExistentes desde sincronización administrativa | No, no ejecutar por entrar al portal |

SesionesSupabase.iniciar/comprobar consultan preparada (identidad, estado y vínculo), no llaman
sincronizar. Login hace llamadas externas Auth de otro recorrido; no confundir su latencia con
N01. Test de login y comprobación válidos con dobles verifica0sync y2lecturas preparada.

### Instrumentación, medición y límites

Archivos: diagnostico-identidades.ts, gestor-identidades-auth.ts, supabase-identidades.ts,
prisma-administracion-usuarios.ts, prisma-mi-perfil.ts y diagnostico-http.ts, en sus ubicaciones
IAM infrastructure/backend existentes. DIAGNOSTICO_IDENTIDADES=1 y NODE_ENV=development
habilitan cronometraje; apagado por defecto, inactivo en production incluso con flag1.
DIAGNOSTICO_RENDIMIENTO=1 aporta solicitudId compartida con X-Diagnostico-Id/Server-Timing.
Logs solo evento, IDs aleatorios de diagnóstico, origen fijo, resultado y duraciones/conteos;
sin UUID de usuario, correo, hash, password, SQL, URL de conexión, token ni mensaje de error.
Un observador que falla no cambia el resultado de la operación. No hay endpoint nuevo.

| Campo | Qué observa / qué NO acredita |
| --- | --- |
| esperaInicioMs | Llamada al gestor→entrada callback; mezcla adquisición/pool, BEGIN y planificación, no tiempo puro de pool |
| esperaBloqueoMs | Espera del advisory query y viaje a BD; no desglosa servidor/red |
| proveedorMs | Método proveedor completo: incluye consultas de su pool Auth, HTTP, procesamiento; no solo red |
| authHttpCabecerasMs / authPeticiones | Fetch dentro de sync, hasta cabeceras o fallo; suma por sync, no incluye lectura posterior del body |
| callbackMs | Entrada→salida callback SQL, incluye proveedor mientras la transacción está abierta |
| transaccionMs | Entrada→resolución/rechazo Prisma; proxy cliente de retención, incluye cierre/red/planificación |
| retencionBloqueoMs | Desde respuesta del advisory hasta resolución Prisma; proxy, NO medición exacta de pg_locks/backend |
| totalMs | Gestor completo hasta resultado, anterior a emitir log |

Prueba DOBLE con pool1, advisory simulado10ms y latencia inyectada80ms: muestra final observó
proveedor96,1ms, HTTP hasta cabeceras87,0ms, callback145,0ms, transacción150,5ms, retención proxy
del bloqueo101,9ms y espera inicial1,0ms/bloqueo48,6ms. Las diferencias con el retardo inyectado
incluyen planificación/carga de Windows. La lectura concurrente entró después del proveedor:
demuestra el modelo de retención del flujo, NO saturación ni tiempos reales de Supabase.
No se hizo benchmark de identidades reales ni se esperaron120s para provocar un vencimiento.

El pool operativo actual permite5conexiones; la integración Auth tiene otro pool de3. Por orden
del código, varias sync lentas pueden ocupar slots del primero y retrasar lecturas normales
que lo comparten, aunque esas lecturas no invoquen sync. La prueba pool1 modela contención,
no demuestra que haya5sync simultáneas ni agotamiento en el ensayo real. Sigue faltando una
traza correlacionada del episodio3min (A); no atribuirlo a N01 ni declararlo resuelto.

Fallo externo inducido: pendiente se conserva, callback aborta/rollback del doble y el resultado
sigue saneado. Cambio concurrente versión1→2: proveedor termina pero updateMany count0 impide
marcar preparada, mantiene pendiente. No hay rollback distribuido del efecto Auth; una llamada
remota puede haberse aplicado aunque falle SQL/respuesta. Los dobles verifican guardas/orden,
no aislamiento PostgreSQL efectivo ni rollback real del proveedor. No cambian las restricciones.

6pruebas I1 finales aprobadas: retención/contención simulada, fallo externo, versión concurrente,
opt-in/production/observador roto, login+sesión válidos sin sync y correlación HTTP de2solicitudes.
12regresiones Auth existentes aprobadas aparte (PKCE HTTP simulado, identidad pendiente, sesión
histórica/revocación y clave concurrente, entre otras). Se corrigió una aserción del test nuevo
que esperaba string en vez del objeto real de comprobar; no fue un defecto del servicio.
Lint dirigido I1:0diagnósticos en los7archivos, comparado con HEAD B (también0).

### Propuesta concreta I2, pendiente de selección

Se justifica estudiar liberar la transacción durante I/O para escrituras IAM, con N02 resultado
pendiente explícito, pero no como explicación ni solución demostrada de la entrada lenta.
Propuesta: claim/snapshot versionado en transacción corta; ejecutor serial por identidad fuera
de transacción; finalización corta que comprueba versión y propiedad del intento; recuperación
explícita si falló o quedó ambiguo. Conservar login bloqueado mientras pendiente, auditoría,
UUID/vínculo, hash/cambio de clave y restricciones del superadmin. Nunca encolar contraseñas
planas: ciertos reintentos seguirán requiriendo reingreso seguro según contrato actual de Auth.

Una lease/fencing solo en SQL NO impide que una actualización remota antigua termine tarde:
no permitir solapamiento por identidad ni reintento ciego al vencer lease/HTTP. Ante resultado
ambiguo, bloquear otro despacho hasta conciliar o demostrar finalización del anterior. Exigir
pruebas de ese caso, versión cambiada, proveedor no disponible y reinicio del ejecutor antes
de elegir mecanismo. Un lock de sesión PG fuera de transacción sería alternativa intermedia,
pero aún retiene conexión y no resuelve por sí mismo presión del pool. No elegir arquitectura,
crear cola/campos ni ampliar permisos en I1. I2 necesita selección posterior explícita.

### Activación futura de captura y revisión del propietario

No se activó I1 contra escrituras reales ni se reinició el backend que usa el propietario.
Para una futura captura autorizada, en el PRÓXIMO arranque controlado del backend operativo
(detener su instancia propia primero; no levantar duplicados3003), definir únicamente los
flags DIAGNOSTICO_IDENTIDADES=1 y DIAGNOSTICO_RENDIMIENTO=1 con NODE_ENV=development y ejecutar
pnpm dev:backend:operativo. Luego retirar el flag I1 al terminar. No cambiar secretos ni .env
para esta captura, no ejecutar sync de mantenimiento ni recuperar contraseñas para medir.
A sigue disponible para episodios normales: anotar ruta/hora, primera carga o tiempo inactivo,
seguir captura segura existente y correlacionar diagnósticoId; no compartir HAR con cookies.

Revisión manual breve:
1. En /portal/catalogo/productos abrir Editar;320/390px y escritorio, ambos temas: scroll hasta
   Guardar/Cancelar, Tab/ShiftTab y Escape retorna a Editar. Seleccionar imagen sintética para
   preview/recorte y cancelar sin guardar contenido real; E5 no necesita repetirse.
2. Entrar /portal, navegar por menú a CMS Registros, Productos y CRM Empresas, volver a ventana.
   Verificar contenido/acciones útiles y cierre/inicio habitual; informar cualquier espera
   larga con hora/ruta, sin asumir que menos peticiones significa menor tiempo.
3. Revisar diagnóstico/propuesta I2; no cambiar cuentas reales para probar esta instrumentación.

### Resultado final de esta tanda

pnpm build aprobado sobre código final C+B+I1: genera ambos clientes Prisma offline, verifica
los156locks/versiones/integridades, tipos frontend/backend, frontend y backend emitidos y
release/plesk auditado. Sin conexión BD, migraciones ni seeds; conserva prisma7.config.ts,
restricciones production/Auth y separación public/server. Aviso informativo de tiempos de plugins
Vite, no fallo de compilación. No se repitió instalación limpia ni compatibilidad de hosting ya
pendiente; Windows/build no acreditan Linux/Passenger/HTTPS. Escaneo de valores privados y
exclusiones al preparar el commit, sin incorporar release/backup/node_modules.

C: corregido/verificado en navegador, pendiente revisión del propietario. B: implementado,
mejora temporal acotada CMS; portal/CRM/público y episodio extremo no resueltos por esta tanda.
I1: instrumentación y diagnóstico aislado completos, mediciones reales de sync pendientes de
necesidad y captura; I2 no implementado. D/E/F y SEO/operación previos a producción conservados.
Correo sigue prueba y ambos despachos0 comprobados localmente (sin lectura nueva de Secrets
remotos). Sin nuevos registros/objetos de negocio, correos, cambios de permisos o producción.
Sesiones de verificación cerradas, auditoría conservada. E8.5 abierto; sin E9, push ni merge.


## Condición permanente: portal en uso activo — 22/10/2026

El propietario está creando, guardando y editando elementos reales en el portal. Esta
condición rige las siguientes modificaciones y sesiones; los datos actuales NO son una
fixture estática. Este mensaje no aprueba C/B, no cierra E8.5 ni autoriza nuevos bloques/I2.

### Conservación de datos y cambios concurrentes

- Revisar primero el estado actual de Git y, cuando se intervenga en un recorrido, los registros
  implicados mediante lecturas acotadas. Preservar cambios ajenos y los que el propietario haga
  durante el trabajo. Conteos, versiones y evidencias anteriores son históricos, no un estado
  al que volver ni un criterio para deshacer modificaciones recientes.
- No restaurar snapshots, dumps o fixtures antiguos sobre una BD activa; no usar BB, productos,
  usuarios, contenidos u otros registros reales para ensayar variantes. La restauración aislada
  del respaldo definitivo sigue siendo un requisito distinto antes de producción.
- Mantener comprobaciones de versión, permisos, validaciones, auditoría y atomicidad. No
  sobrescribir silenciosamente cambios concurrentes; ofrecer recuperación comprensible ante
  conflictos, preservando el borrador siempre que corresponda.

### Continuidad del servicio y borradores

- Preparar y probar en una instancia aislada los cambios que puedan afectar al portal en uso.
  Aislar también los archivos servidos: otro puerto con el mismo árbol observado por Vite no
  evita HMR. No editar los archivos que alimentan la instancia activa mientras pueda haber
  formularios en edición; preparar el cambio fuera de ese árbol antes de coordinar su incorporación.
- No reiniciar servicios3003/4175, cerrar sesiones del propietario ni ejecutar migraciones que
  puedan interrumpir guardados sin coordinar previamente el momento con él. No confundir una
  sesión propia de prueba con la sesión del propietario ni revocar sesiones de forma global.
- Si hace falta una pausa o la incorporación del código puede recargar la instancia activa,
  completar primero todo lo independiente y explicar acción, motivo, impacto y duración estimada.
  Esperar la coordinación antes de esa acción; no asumir una ventana de mantenimiento.

### Validación proporcional de cada modificación

Identificar antes los recorridos afectados y comprobar, según el cambio: crear/editar/guardar/
recargar; persistencia de campos, relaciones y estados; permisos, validaciones y auditoría;
filtros/búsqueda/paginación; carga/sustitución/asociación de imágenes; conservación del borrador
ante errores o revalidaciones de sesión/capacidades. Un modal visible, un build correcto o un
HTTP simulado NO acreditan un guardado real ni su persistencia.

Preferir pruebas aisladas y datos sintéticos identificados. Si una comprobación real requiere
registros temporales en la BD de ensayo compartida, limitar efectos y evitar correos; al
terminar revisar relaciones/referencias y retirar únicamente esos elementos de prueba, nunca
objetos compartidos o cambios reales del propietario. Conservar la auditoría correspondiente.

Si aparece una regresión, corregirla antes de nuevas mejoras. Una reversión debe limitarse al
código responsable, preservando otros cambios: nunca restaurar una BD antigua ni eliminar
información que el propietario haya incorporado después. No acelerar omitiendo garantías.

### Estado que se conserva

- C: comprobación visual y de editor; subida HTTP simulada, sin acreditar por ello un guardado
  real ni nueva transferencia remota. Revisión del propietario todavía pendiente.
- B: mejora medida en CMS; NO mejora general demostrada. Revisión del propietario pendiente.
- I1: diagnóstico aislado e instrumentación; I2 continúa sin autorización.
- Lentitud pública consistente y pico extremo siguen pendientes; A disponible para capturarlos.
  Los demás bloques no se descartan, pero requieren selección posterior. E8.5 sigue abierto.

Esta actualización solo modifica documentación: sin build, pruebas funcionales, consultas a BD,
cambios de código/configuración, reinicios, cierre de sesiones ni envíos. Mantener correo en
prueba y despachos apagados; sin Plesk/DNS/producción, E9, push o merge.

## Unidad correctiva de administración — 23 de octubre de 2026

El propietario autorizó una pausa de edición para esta intervención, HMR y reinicios
controlados de los servicios propios 3003/4175. Esta excepción temporal no elimina la condición
permanente de preservar datos y borradores en intervenciones futuras. E8.5 sigue abierto.

### Diagnóstico y correcciones

1. **Código de grupos:** el contrato `esquemas-gamas.ts` exige ASCII; la petición sintética
   con `correas-trapezoidales-cuña-estrecha`, nombre Unicode y versión válida devolvió400.
   Se comprobó por lectura posterior que no persistió. No se relajó la expresión del servidor.
   El antiguo patrón HTML `[a-z0-9][a-z0-9_-]{0,79}` también es inválido bajo la bandera `/v`;
   se reprodujo con RegExp en Node, NO con la consola de Chrome. Se escapó el guion y se añadió
   validación propia, regla en español, `aria-invalid` y asociación de ayuda/error al campo.
   El backend devuelve un mensaje específico para el fallo de patrón de `/codigo`; otras
   validaciones y los errores inesperados mantienen sus protecciones. El nombre conserva ñ y
   tildes; no se genera ni renombra ningún identificador existente.
2. **Errores heredados:** la página pasaba el mismo `error` a todos sus formularios, además de
   mostrarlo en la propia página. Ahora la carga tiene estado separado y cada montaje de
   formulario/confirmación posee su error e intento vigente. Cerrar/reabrir no hereda errores;
   una respuesta tardía no cierra ni contamina otro formulario. El fallo conserva el borrador,
   el éxito limpia su error y el doble envío se bloquea. Conflictos409 y el aviso «se guardó,
   pero falló la recarga» siguen siendo globales para impedir nuevas escrituras inseguras.
3. **Tema de Gamas:** los únicos usos frontend de `dark:` estaban en la vista de gamas,
   controles y tabla técnica, pero Tailwind seleccionaba esa variante por el tema del sistema,
   mientras el portal utiliza `data-portal-theme`. Se vinculó la variante a ese atributo y se
   fijaron variables claras dentro del portal para evitar herencia de otro tema. Los botones
   de gamas tienen fondo/texto explícitos y foco visible; las ayudas `neutral-500` oscuras
   reutilizan el color secundario existente. La cabecera de Estructura permite envolver.
   Es una corrección sustentada en fuente/CSS: su resultado visual efectivo sigue pendiente.
   El selector secundario afecta ayudas de otros contextos del portal oscuro; no al público.
4. **Arranque:** Git estaba limpio salvo nuevas carpetas ajenas `docs/GA/` y
   `docs/masterclass/`, no consultadas como requisitos ni modificadas. No había listeners en
   3003/4175. Con el mismo Node24.19.0, `os.userInfo()` y `node --import tsx` funcionaron;
   ENOMEM de `uv_os_get_passwd` no se reprodujo fuera del entorno restringido anterior.
   Esto apunta al entorno de ejecución, pero no prueba una causa definitiva ni falta de RAM.
   No se cambiaron dependencias, credenciales ni ajustes de Windows para arrancar.
   La API tardó en iniciar y el primer lanzador frontend agotó su espera; después Vite cayó
   por EBUSY al vigilar un archivo bloqueado de un perfil de navegador bajo documentación.
   `server.watch.ignored` excluye docs/backup/release, sin borrar ni abrir esos artefactos.
   Se reinició únicamente la API propia mediante Ctrl+C antes de las escrituras de prueba y
   se arrancó Vite con la exclusión; los puertos y proxy se conservan.

### Evidencias y alcance de pruebas

- **HTTP real / ensayo remoto nuevo:** jerarquía propia `E85_CORRECTIVA_1792784165168`:
  producto17, categoría65, gama2, grupos6/7 y fila19. Creación, nombre Unicode, asignación,
  cambio de grupo, edición, opcionales null y persistencia mediante nuevas lecturas HTTP.
  Una versión anterior recibió409 sin sobrescribir el resultado. No se usaron BB ni3VX.
  La consulta pública sintética recibió404: el acceso público al detalle exige un menú CMS
  publicable con submenú activo; no se creó ese menú ni se cambió publicación real. Esto NO
  acredita presentación pública ni constituye una comprobación visual aprobada.
- **Pruebas aisladas:** siete pruebas Fastify de contrato/API, siete React de formulario/hook
  y cuatro que montan la página real con APIs sustituidas:18 aprobadas. Cubren validación,
  payload/opcionales, doble envío, borrador, reapertura, respuesta tardía, conflicto409,
  separación de carga y guardado seguido de recarga fallida sin repetir escritura.
  Fastify inject y los dobles React NO son HTTP remoto ni Chrome; las latencias/fallos de
  estas últimas pruebas son inducidos. No se forzó un fallo del proveedor ni una corrupción de BD.
- TypeScript frontend y lint dirigido de formularios, hook y pruebas aprobados. Build completo
  aprobado antes del último ajuste de texto secundario; su verificación final se registra abajo.
- Revisión independiente de fuente sin defectos nuevos detectados; no es aprobación visual.
  Calibración de revisión detectó una asociación accesible omitida deliberadamente en una
  copia temporal de un archivo, nunca en el proyecto servido. No acredita layout ni persistencia.

### Chrome: bloqueo y revisión manual pendiente

El mecanismo de Chrome mostró conexión rechazada antes de arrancar, luego agotó la recarga,
perdió la pestaña y rechazó crear ventanas desde la extensión; inventario vacío. El propietario
confirmó que el login carga, pero la extensión muestra «ChatGPT hit a snag», no logró compartir
la pestaña y detuvo el intento. No hubo navegación administrativa ni login mediante esa
conexión. Se detuvieron los intentos; NO se sorteó el control de URL ni se sustituyó Chrome.

Revisar manualmente en `http://localhost:4175`, con datos sintéticos identificados:
   Preparación: crear un producto y categoría temporales `E85_MANUAL_<fecha>` y su gama vacía,
   sin asociarlos a menús reales. Las pruebas del agente ya fueron retiradas por baja lógica.
1. Catálogo → Categorías → Gama → Estructura → Grupos de filas → Agregar grupo.
   Escribir código con ñ: debe señalar el campo en español, conservar nombre/borrador y no
   mostrar un error nuevo en la página. Usar código ASCII único y nombre con ñ/tildes; guardar
   y recargar para comprobar persistencia. No reutilizar los IDs sintéticos retirados.
2. Cerrar el formulario inválido y abrir otra creación/edición sintética: sin error heredado.
   Editar una fila de prueba, elegir su grupo, guardar y recargar. Si falla una operación,
   conservar el borrador y comunicar el mensaje; no repetir a ciegas un resultado ambiguo.
3. En tema claro y oscuro, escritorio y320/390px: Gamas, Estructura, Tabla técnica, diálogos,
   ayudas, botones activos/inactivos/deshabilitados, icono de cierre, hover y foco. Tab/ShiftTab,
   Escape y retorno del foco; scroll hasta Guardar/Cancelar y tabla horizontal cuando proceda.
4. Revisión acotada de los componentes afectados en IAM, Catálogo, CRM y CMS: textos secundarios,
   un formulario abierto/cerrado sin modificar datos reales. El flujo de subida de imágenes no
   se modificó ni se volvió a probar; C conserva su límite de subida HTTP simulada.

No se aprueban aún estas comprobaciones visuales ni la regresión pública. Se conservan lentitud
pública, pico de tres minutos, captura A, I2 sin autorización y requisitos de seguridad/SEO,
Plesk/HTTPS y restauración aislada del respaldo definitivo previos a producción. Sin correo,
E9, cambios de permisos, migraciones, Plesk, DNS, producción, push o merge.

### Cierre técnico de la unidad (sin cierre de E8.5)

- **Build final aprobado:** después del último ajuste oscuro, `pnpm build` terminó exit0;
  comprueba tipos, genera ambos clientes offline y compila frontend/backend en release/plesk,
  con156 versiones/integridades coherentes y auditoría del paquete. No instala dependencias,
  conecta a BD, migra ni ejecuta seed. Aviso informativo de tiempo de plugins Vite, sin fallo.
- **Lint:** no se ejecutó la suite general ni se corrigió deuda ajena. En el subconjunto
  dirigido aparecieron4 errores preexistentes: controles-gamas tiene1 de
  `react-refresh/only-export-components`; vista-gama-categoria tiene3 (`prefer-const`,
  `react-hooks/refs`, `react-hooks/set-state-in-effect`). Se comparó código de HEAD y actual
  usando ESLint.lintText con el mismo filePath/configuración: misma cantidad, regla, severidad
  y mensaje;0 diagnósticos nuevos en esa comparación. Los demás archivos revisados y las
  dos pruebas nuevas no añadieron diagnósticos. No declarar «lint general limpio».
- **Retirada real:** se revisaron IDs/nombres, filiación producto/categoría/gama, filas/grupos
  propios, ausencia de columnas/valores, otras categorías del producto, plantilla y asignaciones
  marca/atributo. Se quitó la asociación de la fila propia y se aplicaron bajas lógicas únicamente
  a fila19, grupos6/7, gama2, categoría65 y producto17. Nuevas lecturas confirmaron eliminado.
  Se conservan evidencia/historial y auditoría: no hubo DELETE SQL ni limpieza global.
  El arnés de limpieza detuvo un PATCH de padre con400 por Content-Type JSON sin cuerpo;
  se corrigió SOLO ese arnés privado y se consultó el estado antes de continuar. El cierre de
  sesión devolvió204 válido, corregido en el comprobador que esperaba200; no es fallo del portal.
  Una sesión de prueba caducada devolvió401: se inició sesión propia de nuevo sin cambiar
  credenciales ni cerrar sesiones globales. No se enviaron correos ni se crearon objetos Storage.
- **Servicios:** API3003 y frontend4175 se dejan ejecutándose. Comprobados200 en
  `http://127.0.0.1:3003/api/health`, `http://localhost:4175/api/health` y
  `http://localhost:4175/portal/acceso` (HTML). El último endpoint no prueba contenido útil ni
  permisos; la creación/edición remota se comprobó por HTTP autenticado aparte. Para arrancar
  manualmente, primero `pnpm dev:backend:operativo`, después `pnpm dev:frontend:operativo`,
  una sola instancia de cada uno; detener cada servicio propio con Ctrl+C en su terminal.
  Usar localhost para Vite, que puede escuchar en loopback IPv6; no inferir caída de4175 de
  una consulta exclusiva a127.0.0.1 si localhost responde. No cambiar puertos ni URL Auth.
- **Pendiente explícito:** Chrome real administrativo, ambos temas,320/390px, teclado/foco,
  errores/formularios y guardado desde interfaz, además de presentación pública correspondiente.
  El propietario autorizó continuar sin la extensión y hará esa revisión manual. No se da por
  listo todo el recorrido ni por cerrado E8.5 a partir de disponibilidad HTTP/build.
- **Exclusiones:** conservar fuera del commit las carpetas ajenas docs/GA y docs/masterclass,
  configuración privada, manifiesto/arneses del ensayo bajo backup, respaldos, release generado
  y node_modules. Revisión y escaneo de secretos del contenido preparado antes de crear commit.

## Presentación pública de la gama seleccionada — 24 de octubre de 2026

Unidad visual acotada autorizada después del commit55f050e. El propietario confirmó nuevamente
«Pausa autorizada; formularios guardados» antes de editar archivos servidos. Se aplicó HMR
durante esa ventana; no se reiniciaron servicios ni se alteraron datos, esquemas o permisos.
No constituye aprobación manual de la unidad anterior ni cierre de E8.5.

### Comparación y solución

La vista afectada es `CategoriaCatalogo`/`TablaGamaPublica`, NO la tabla administrativa.
Las secciones vecinas usan `publico-inicio-contenedor` (máximo1280px, márgenes automáticos,
padding lateral32px/20px móvil). La gama estaba fuera del grid lateral correctamente, pero
`entrega5.css` le daba ancho ilimitado y padding propio. Su tipografía era14px para datos y
12px para nombres/unidades. Esta comparación inicial procede de fuente; no se capturó una
línea base visual antes de incorporar el cambio y no se inventa una comparación de capturas.

- La sección reutiliza el contenedor común, manteniéndose fuera de la columna de detalle y
  cotización. Se retiran los overrides de ancho y padding duplicado, sin ampliar el contenedor
  global ni cambiar otras páginas. A1920px no se estira la tabla hasta los bordes del viewport.
- Datos/cabeceras16px, auxiliares/unidades14px, título28px y caption18px. Padding y líneas de
  celda distinguen niveles; grupos negro/blanco, acciones rojas y cifras tabulares. No se cambian
  textos comerciales, contenido CMS ni asociaciones. Imágenes con altura automática y contain.
- Scroll regional con foco y orientación discreta asociada por aria-describedby/useId.
  Nombres largos de grupos envueltos al ancho visible mediante unidades de contenedor y
  fallback por viewport; no se limita el colspan ni se ocultan celdas. Sin primera columna
  fija para evitar que cubra datos en móvil; no se convierte la tabla en tarjetas.
- Filtro, orden global, grupos, límite inicial50, Mostrar más, enlaces, descripciones y
  correspondencia de valores/unidades permanecen intactos.
- UI Consistency disponible y utilizado para referencia/checklist/implementación/revisión
  independiente. Better Design disponible: se consultó get_ui_principle sobre tipografía y
  datos tabulares; se reutilizó la identidad existente, sin instalar kits/dependencias.

Archivos funcionales: `detalle-catalogo-publico.tsx`, `entrega5.css`,
`gama-categoria-publica.tsx` y `gama-publica.css`. Test afectado:
`scripts/verificar-cierre-entrega5.test.tsx`. No cambios en administración, sus guardados,
errores, borradores, transacciones ni validaciones.

### Renderizado real complementario: navegador integrado (IAB)

Chrome no se reconectó ni se intentó eludir su bloqueo. Se anunció y utilizó una pestaña
dedicada del navegador integrado, sin autenticación, sobre:
`http://localhost:4175/products/correas/trapezoidales`.
Se navegó desde el enlace real de Correas, se inspeccionaron capturas y geometría DOM final,
y se restableció la modificación temporal del viewport al terminar.

| Viewport | Contenedor vecino / gama | Scroll de página / ancho útil | Región / tabla | Filas / columnas técnicas |
|---|---|---|---|---|
|1440px|1280px, mismo x72,5|1425 /1425px|1214 /1214px|17 /6|
|1920px|1280px, mismo x312,5|1905 /1905px|1214 /1214px|17 /6|
|320px|305px, mismo x0|305 /305px|263 /832px|17 /6|
|390px|375px, mismo x0|375 /375px|333 /832px|17 /6|

Los15px de diferencia viewport/ancho útil corresponden al scrollbar vertical del IAB.
No hay overflow horizontal de toda la página. En móvil la tabla conserva sus columnas en
scroll propio; texto de grupo limitado a231/301px respectivamente, con salto de línea sin
ellipsis. Valores16px en los cuatro tamaños. Capturas revisadas en escritorio y móvil.

Interacciones reales IAB: Tab enfoca región, flechas derechas desplazan80px y mantienen
outline sólido visible. Buscar «Cuña» muestra4 filas de2 grupos; limpiar devuelve17.
Se comparó la matriz DOM completa con una lectura nueva del API público, usando el orden
compartido:17 filas×6 columnas, códigos, valores y unidades coincidentes. Solo lecturas,
sin usar registros reales para ensayar cambios ni guardar asociaciones.

Colores efectivos comprobados en DOM: datos rgb55,65,81 sobre249,250,251; encabezados/grupos
blancos sobre17,24,39; unidades209,213,219 sobre17,24,39; ayuda75,85,99 sobre blanco; entrada
17,24,39 sobre blanco. No es una auditoría WCAG completa. El sitio público tiene presentación
clara fija con estas superficies; no ofrece selector claro/oscuro. El tema administrativo no
comparte estos selectores ni se da por revisado visualmente de nuevo.

Evidencias/capturas y comparación privada bajo `backup/fase85/gama-publica-20261024`, fuera de
Git. Se observó el botón flotante público de WhatsApp preexistente superpuesto a parte del
borde inferior en móvil; los datos siguen accesibles al desplazar verticalmente. Revisar su
posición como propuesta separada si molesta, sin modificarlo automáticamente en esta unidad.

### Pruebas y límites

-4/4 pruebas dirigidas del archivo afectado: contenedor y tabla sintética de12 columnas con
  unidades/valores/nombre largo, además de las2 pruebas existentes de navegación del archivo.
  Render React/JSDOM con CSS omitido: no equivalen a capturas ni persistencia real.
-1 regresión pública dirigida de agrupación global, búsqueda, Mostrar más50→62 y matriz de
  celdas aprobada en `verificar-gamas-presentacion-e85.test.tsx`, sin repetir la parte admin.
  Los datos reales tienen17 filas: Mostrar más se verificó con fixture sintético, no en vivo.
- TypeScript frontend y build final exit0: ambos componentes y release/plesk,156 locks
  coherentes, sin conexión a BD/migraciones/seed. Se repitió el build tras el ajuste de nombres
  largos detectado al renderizar, no como nueva medición de rendimiento.
- Lint dirigido:1 error preexistente react-refresh/only-export-components en la exportación
  cabecerasGama. Comparación HEAD/actual con mismo filePath/config: mismo diagnóstico,0 nuevos.
  No se corrigió deuda ajena ni se ejecutó la suite general.
- Revisión independiente de fuente sin defectos nuevos; calibración detectó una tipografía8px
  deliberadamente incorrecta en una copia temporal, nunca en la página servida.

Pendiente revisión del propietario en esa ruta a1440/1920/320/390: alineación, tamaño real,
grupos largos, búsqueda y desplazamiento completo; comparar todas las columnas y unidades.
Esta comprobación IAB NO acredita Chrome, Plesk o publicación productiva. La revisión manual
administrativa de55f050e sigue pendiente; también lentitud pública/pico extremo, I2 sin
autorización y requisitos de seguridad/SEO, HTTPS/Plesk y restauración aislada antes de producción.
Correo en prueba y despachos apagados, sin envíos ni cambios de configuración. E8.5 abierto;
sin I2, E9, push, merge, Plesk, DNS ni producción.

Al terminar la incorporación, salud de API3003 y proxy4175 comprobadas con200; servicios
conservados ejecutándose. Finaliza la pausa coordinada de esta unidad, sin más cambios de
fuente previstos. Esto no certifica los recorridos administrativos todavía pendientes de
revisión manual. Escaneo de secretos/exclusiones del paquete y staged:0coincidencias con los
valores privados configurados; docs/GA, docs/masterclass, backup, release y node_modules fuera
del commit. Sin cambios propios ajenos a esta unidad.

## V10 — Foto de perfil e iniciales (24/10/2026)

Unidad autorizada independiente de V01–V09. Implementada; pendiente revisión del propietario. E8.5 continúa abierto. Se verificó la existencia del cierre documental anterior 3c18a928cba24b4b799f702a471aa4776b0c98f5; no se repitió la revisión general. Al recuperar el entorno no había escucha en 3003/4175; el propietario autorizó expresamente la pausa y el arranque controlado. Preparación en worktree aislado e incorporación durante esa pausa; sin dependencias nuevas.

### Modelo, autorización y persistencia

Se reutiliza Perfil.avatarUrl (cc_iam.perfiles.avatar_url en operativo), sin columnas, migraciones ni segunda fuente en Auth. Nombre completo es un campo libre: hasta dos iniciales de sus partes alfabéticas, normalización Unicode, acentos conservados; un nombre produce una inicial y ausencia de nombre produce icono neutral.

Puerto AlmacenAvatares, caso Avatares, adaptadores PrismaAvatares/ArchivosAvatares y rutas IAM. El propio usuario se obtiene de la sesión; administrar otro exige iam.usuarios.update y la restricción existente sobre superadministradores. Lectura ajena exige iam.usuarios.read y su visibilidad correspondiente. No se reciben referencias arbitrarias ni destinatarios/roles/contraseñas por la operación de foto.

Imágenes PNG/JPEG/WebP reales, hasta2MB/24MP, una imagen estática; decodificación Sharp, orientación/metadatos normalizados y reducción máxima256×256 conservando proporción. Recorte circular solo visual. Nombres UUID generados en servidor bajo iam/avatares, upload sin sobrescribir y lectura/hash antes de asociar. Operativo reutiliza cc-archivos-privados, cuya condición public:false se comprueba; sin políticas nuevas. No se almacenan URLs firmadas ni URLs temporales. Lectura mediante API autenticada, respuesta no-store y lotes de hasta50, con caché solo en el ámbito de usuario/sesión/referencia y cancelación al cambiar ese ámbito; sin consulta Prisma por cada fila.

La transferencia no retiene transacción SQL. Asociación posterior con versión, autorización nuevamente, transacción serializable y auditoría de conFoto/operación, sin binarios ni URLs firmadas. Conflicto409 conserva selección y borradores. Guardar foto es independiente de Guardar usuario en edición: los demás campos/roles/contraseña no se alteran. La creación incluye referencia en la transacción existente de usuario/perfil; ante resultado ambiguo no se anuncia éxito ni se permite duplicar automáticamente la creación: conciliar listado/Auth según el procedimiento existente. No se implementó I2.

Retirar foto vuelve a iniciales y no borra automáticamente Storage. Un fallo SQL posterior al upload puede dejar objeto sin referencia; se conserva bajo la política existente, sin limpieza global. Modo local mantiene el mismo modelo y guarda fuera de public/release, por defecto backup/archivos-locales-iam o IAM_AVATARES_DIR; operativo usa la configuración privada Storage existente del servidor. Respaldar BD y objetos privados con referencias coherentes; el respaldo PostgreSQL no contiene esos binarios. Mantener restauración aislada del respaldo definitivo BD+Storage antes de producción.

### Superficies y archivos

Listado, detalle/roles y edición de /portal/usuarios; creación con selección opcional. /portal/mi-perfil permite seleccionar, previsualizar, sustituir o quitar y confirmar con Guardar foto. Cabecera actualizada por evento de perfil, sin cerrar sesión ni recargar toda la aplicación. Proveedor compartido, AvatarUsuario, CampoAvatar, cola y CSS acotado a administración; bootstrap reutiliza la consulta existente. Se mantienen borradores en errores/eventos y se bloquea guardar mientras FileReader trabaja. Selección sin confirmar no sustituye la imagen persistida.

Archivos: puertos/caso/adaptadores/rutas IAM nuevos; composición, administración de usuarios y bootstrap adaptados; cliente IAM, marco/listado/modales/Mi perfil y componentes de avatar; tres archivos de pruebas V10 y fixture de prueba de restauración ajustado a iniciales/HTMLElement. Sin cambios de prisma7.config.ts, locks, esquema, permisos generales, Auth, correo, archivos reales ni93 objetos migrados.

### Evidencia real y límites

- Backend/API, BD operativa y Storage reales: creación sintética con imagen desde formulario, lectura nueva de la referencia, hashSHA256 del archivo normalizado, bucket privado y URL pública denegada; sustitución propia, retirada y persistencia tras recargar. Versión obsoleta409, SVG/tamaño excesivo400, usuario sin permisos403 para foto/consulta ajena y rechazo de identidad extra400. Perfil/avatar/fecha del administrador real intactos.
- Navegador **Edge headless aislado** con Playwright ya disponible: creación/previsualización, listado/detalle/edición y Mi perfil, actualización real de imagen de cabecera sin recarga; nombres/roles/estado y borradores conservados al guardar solo foto. No es Chrome conectado ni IAB: la herramienta integrada no estuvo disponible en esta continuación. Chrome sigue pendiente por bloqueo técnico de la extensión, sin repetir intentos ni eludirlo.
- Mi perfil medido en320/390/1440/1920px y ambos temas:8 combinaciones, ancho de página sin desborde y controles dentro de viewport; avatar88px. Captura sintética inspeccionada. Edición administrativa recorrida a390px; no se acredita la matriz visual completa de todos sus modales en todos los tamaños. Teclado/Escape utilizado al cerrar detalle/edición; no equivale a auditoría exhaustiva de accesibilidad. Hover del tema (V02) permanece como propuesta ajena.
- Fallo de petición inducido en navegador: conserva foto anterior/selección y borradores; reintento posterior real correcto. Respuesta de imagen corrupta inducida: iniciales. Son fallos **simulados**, no caída real de Supabase. Fallo final de persistencia y carrera de versiones cubiertos con dobles de repositorio; además409 real comprobado. No se provocaron fallos sobre identidades reales.
-12/12 pruebas dirigidas React/JSDOM/caso/normalización y restauración existente. API/Storage sustituidos en pruebas UI y repositorios dobles en fallos transaccionales: no se confunden con persistencia real. La normalización Sharp sí se ejecutó realmente. Revisión independiente detectó y permitió corregir pérdida de selección pendiente y carrera de lectura local. Calibración estática detectó un tamaño8px deliberadamente incorrecto en copia temporal, nunca servido.
- Arneses/evidencias privados bajo backup/fase85/v10-real, excluidos de Git. Se crearon tres cuentas sintéticas en total (dos recorridos completos y una repetición cuyo cierre de navegador falló); todas dadas de baja lógicamente, referencias retiradas, seis objetos propios eliminados tras revisar dependencias. Auditoría conservada. Un error del arnés imprimió una cabecera de sesión de la cuenta sintética; se bloqueó únicamente esa cuenta y se revocaron sus sesiones de aplicación mediante baja, después se saneó el manejo de excepciones. Sin credenciales ni sesiones reales modificadas. La repetición dirigida posterior terminó limpiamente.

### Revisión del propietario

1. http://localhost:4175/portal/usuarios: crear usuario de prueba con imagen opcional; comprobar iniciales, previsualización, listado y detalle. En edición usar Guardar foto para la imagen y Guardar usuario para los demás campos.
2. http://localhost:4175/portal/mi-perfil: seleccionar PNG/JPG/WebP, comprobar que solo cambia al confirmar, recargar, sustituir y quitar. Comprobar cabecera sin volver a iniciar sesión.
3. Archivo no permitido o >2MB: mensaje útil y selección/foto anterior conservadas. Ambos temas y tamaños móviles; Escape/cancelación no deben guardar.
4. Confirmación humana pendiente. No usar cuentas reales para repetir variantes destructivas de prueba; las cuentas efímeras del agente ya se retiraron.

Estado histórico al cierre técnico V10: entonces V01–V09 no estaban autorizados. Sustituido por la lista vigente (V01/V02/V10 cerrados por el propietario y V03 autorizado, pendiente de revisión). Siguen los pendientes de revisión manual anterior/Gamas, D/E/F, lentitud pública y pico3min sin demostrar resueltos, I2 no autorizado, SEO/seguridad/expiración remota aplazada, recuperación4175, Plesk/Linux/HTTPS, restauración aislada definitiva antes de producción. Correo en prueba y despachos apagados, sin envíos. No E9 ni publicación.

### Cierre técnico V10

Build final pnpm build exit0: tipos frontend/backend, generación offline de Prisma y release/plesk verificado;156 versiones/integridades coherentes, sin conexión a BD, migración o seed. Primer intento detectó literal de enum ensanchado a string en filtro Prisma; corregido con literal tipado y build completo repetido. Comparación ESLint HEAD/actual con mismo filePath/config sobre31 archivos TS/TSX:0 diagnósticos nuevos; no se ejecutó ni declaró limpia la suite/lint general.12/12 dirigidas aprobadas; las3 del formulario se repitieron después del ajuste final409 y pasaron.

Se detuvo el backend propio mediante Ctrl+C tras completar y limpiar las escrituras sintéticas, y se arrancó una única instancia con el código final; frontend se mantuvo. API3003, proxy4175 y documentos /portal/usuarios y /portal/mi-perfil responden200. Estos200 solo certifican disponibilidad, no sustituyen los guardados reales descritos. Servicios conservados en ejecución, sin reinicios ni cambios funcionales posteriores previstos; termina esta pausa autorizada. El propietario puede retomar edición, con revisión humana/Chrome pendiente expresamente. Futuras incorporaciones requieren nueva coordinación.

Revisión previa al commit:37 archivos propios preparados, diff --cached --check sin errores; escaneo de19 valores privados configurados sobre staged y909 archivos del paquete:0 coincidencias y0 archivos privados versionados detectados. docs/GA y docs/masterclass permanecen sin seguimiento y fuera del commit; no secretos, respaldos, binarios de prueba ni node_modules incluidos. Sin push ni merge.

## V01 — Guardar accesible en Empresas CRM (24/10/2026)

Se recuperó el estado y se verificó el commit V10 2bae31458ab74119c7fc6b6927e2480d02927981; no había trabajo funcional incompleto atribuible a V10. V10 sigue pendiente de revisión del propietario y Edge aislado no se convierte en Chrome verificado. Repositorio inicial: solo docs/GA y docs/masterclass ajenos sin seguimiento. API3003 y proxy4175 respondían200, con una instancia escuchando en cada puerto. Sin reinicios.

### Causa y corrección acotada

Reproducción real antes de editar, Edge headless aislado sobre4175: a320px diálogo280/391px client/scroll, formulario232px pero track/grid y selector367px; Guardar fuera. A390px diálogo350/391, formulario302px y mismo track367px. La causa confirmada es el mínimo intrínseco del grid móvil y el input de archivo nativo, no pérdida de datos ni permisos. Estos anchos actuales difieren del corte anterior por condiciones de navegador; no se usaron conteos viejos como estado activo.

Solo clases en formulario-recurso-crm.tsx y selector-logo-empresa.tsx. Grid móvil explícito de una columna minmax(0,1fr), w-full/min-w-0; se conservan dos columnas sm. Labels, controles, URL y selector limitan ancho; ayudas/errores permiten cortar palabras y acciones flex-wrap. Sin ocultar contenido ni overflow-hidden como parche. No se modifican ModalPortal, MiniaturaImagen, avatares, handlers, campos, colores, textos de negocio, permisos, versiones, relaciones o auditoría. SelectorLogoEmpresa solo se usa aquí; FormularioGeneralCrm también atiende formularios generales CRM, mientras Sucursales tiene su derivación existente.

Preparación en worktree aislado basado en V10, sin dependencias ni configuración privada nuevas. Propietario autorizó pausa con formularios guardados antes de incorporar los dos archivos. Se verificó contra HEAD que no existían cambios concurrentes en esos archivos. HMR permitido durante esta pausa; no asumir autorización para incorporaciones futuras.

### Pruebas y límites

- Render real en Edge aislado/Playwright ya instalado:320/390/1440/1920, claro y oscuro,8 combinaciones. Después: client/scroll280/280,350/350 y718/718 en escritorios; formulario232/302/670px. Guardar dentro en los8 casos, input contenido y dos columnas en escritorio. Capturas privadas, inspeccionadas móvil claro y oscuro. Sin pageerror. No Browser integrado disponible en esta continuación; sin reintentar extensión de Chrome bloqueada ni atribuirle pruebas.
- Tab/Shift+Tab Cancelar↔Guardar, foco con outline nativo visible; Escape cierra y devuelve foco a Crear registro en8 casos. ScrollIntoView alcanza acciones. No es auditoría exhaustiva de accesibilidad ni prueba de gestos en dispositivo físico.
- Backend/BD/Storage reales, datos propios: creación por UI320px con logo PNG sintético, validación requerida de Nombre, subida201 y asociación persistida en una lectura nueva. Primera empresa sin relaciones revisadas por sus FK, referencia retirada, baja lógica con auditoría y solo logo propio sin referencias eliminado. No originales/93objetos migrados ni avatares tocados.
- El primer arnés agotó espera al intentar editar desde el listado detrás del modal de detalle: error de localizador, no defecto funcional demostrado. No se aprobó ese tramo. Prueba dirigida posterior con otra empresa sintética sin logo: edición por UI, recarga y lectura de nombre modificado/logo vacío, Escape/retorno del foco. No se repitió la carga ya aprobada. Segunda empresa dada de baja tras revisar sus relaciones, auditoría conservada. No se afirma sustitución de logo existente ni pruebas negativas de servidor nuevas: su lógica no cambió.
-6/6 pruebas existentes de clientes CRM/carga de páginas aprobadas, sin repetir V10. Son pruebas automatizadas con transporte sustituido, no persistencia real. Revisión independiente estática: sin regresiones concretas; calibración detectó mínimo400px plantado únicamente en copia temporal, retirada. La calibración de fuente no certifica render ni upload. Revisión acotada estimada: unas20fuentes y10búsquedas contando agentes; no revisión general repetida.

Evidencias privadas: backup/fase85/v01; sin datos de configuración, capturas ni manifiestos privados en Git. No correos ni cambios del despacho, Auth, schemas, proveedor, Plesk o producción.

### Revisión del propietario

http://localhost:4175/portal/crm/empresas → Crear registro y Editar (en la fila del listado). Revisar320/390px y escritorio en ambos temas: Nombre, selector/URL del logo, Cancelar/Guardar, scroll y Escape/retorno de foco. Seleccionar logo solo si se desea realmente subirlo: conserva el comportamiento existente de carga inmediata. Usar datos sintéticos para repetir pruebas; no ensayar variantes con empresas reales. V01 implementado y comprobado por el agente, pendiente de revisión humana; E8.5 sigue abierto. V02, I2 y E9 no iniciados; restantes lotes/pendientes anteriores intactos.

### Cierre técnico V01

Build final pnpm build exit0: comprobación de tipos frontend/backend, paquete release/plesk verificado,156 versiones/integridades coherentes y sin conexión a BD/migraciones/seeds. Advertencia informativa de coste del plugin Tailwind, sin interpretarla como medición de velocidad del sitio. Comparación ESLint de las2fuentes contra HEAD con mismo filePath/config:0diagnósticos nuevos; lint general no repetido. Lectura de consumidores: Leads abierto a320px sin overflow/controles fuera; Contactos/Suscriptores sin acción Crear en interfaz actual, no se dieron por renderizados sus formularios. Revisión estática conserva su lógica; ninguna prueba de guardado sobre registros reales.

Prueba vertical adicional real a320×360px, claro y oscuro: diálogo322px de alto útil/414px de contenido, scroll vertical operativo y acciones alcanzables sin overflow horizontal. No se añadieron alturas fijas. Salud directa3003 y proxy4175 comprobados al cierre; servicios originales conservados en ejecución, sin reinicio. Finaliza la pausa V01 y el propietario puede retomar edición; siguientes unidades requieren nueva coordinación. Chrome/revisión humana siguen pendientes.

Revisión de exclusiones:6 archivos propios preparados;19 valores privados configurados contrastados contra staged y909 archivos release,0coincidencias y0privados versionados detectados. Diff cached/whitespace revisado; docs/GA, docs/masterclass, backup, node_modules y release fuera del commit. Cambios IAM/backend desde2bae314: ninguno. Sin push ni merge.

## Confirmación del propietario — V01 y V10 cerrados (24/10/2026)

El propietario confirmó expresamente que V01 y V10 se ven bien y funcionan correctamente. Se cierran ambos lotes dentro de E8.5. Es una aprobación manual del propietario, separada de las pruebas del agente en Edge aislado. No se registra como prueba automatizada ni como acceso de la herramienta a Chrome conectado. No supone aprobación de otros lotes ni cierre de E8.5. Se conserva la evidencia de2bae314 (V10) y783d776 (V01), sin repetir cargas, limpieza o pruebas de esas unidades.

## V02 — Contraste de interacción del portal (24/10/2026, evidencia del cierre técnico)

Actualización posterior: aprobado manualmente por el propietario y cerrado. Se conserva abajo el estado de comprobación del agente anterior a esa aprobación; no se atribuye la confirmación humana a Chrome automatizado.

Estado: implementado y verificado por el agente en muestras representativas; pendiente de revisión visual del propietario. E8.5 continúa abierto. La lista consolidada de estados permanece en FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md. V03/I2/E9 no iniciados.

### Causa, alcance y cambio

El tema oscuro adaptaba fondos neutros normales, pero hover:bg-neutral-100 recuperaba el fondo claro mientras conservaba texto claro. Medición inicial a1440px: contraste texto/fondo de1,04:1 en controles de tema/menú/cierre y1,73:1 en acceso rápido; foco mínimo2,42:1. Algunas variantes de mensaje (green-900/amber-800) no estaban en el mapeo oscuro. Además, el foco azul de CMS claro medía2,73:1 y los bordes de campos no se distinguían suficientemente:1,33–1,48:1 en claro y1,67–2,41:1 en oscuro en las muestras iniciales. Son pares medidos, no una conclusión inferida de capturas ni un error de datos.

Solo se modifica src/frontend/styles.css. Se limita hover a controles del portal que ya declaran hover:bg-neutral-100; fondo oscuro coherente, foco visible rojo claro, tonos existentes de aviso/éxito/error y foco CMS claro con su --cms-brand existente. Campos de texto/select/textarea usan el token neutral-500 existente; aria-invalid=true conserva tono de error específico. Checkbox/radio quedan fuera de esos bordes. No se cambian grosores, tamaños, estructura, contratos, handlers, permisos, validaciones o guardados. Acceso conserva su foco específico de3px; CMS mantiene su grosor existente. Consumidores revisados: MarcoPortal/NavegacionAgrupada, PortalBase, ModalPortal, LimiteVistaPortal, formularios IAM/Catálogo/CRM y estilos CMS. No se modifican los componentes de imagen/avatares ni las correcciones de V01/Gamas.

Preparación en copia aislada; nueva pausa expresa del propietario antes de incorporar CSS al árbol activo. HMR autorizado durante esta intervención; ningún reinicio ni instancia adicional3003/4175. No interpretar una autorización antigua como pausa vigente para futuros lotes.

### Evidencia real de navegador

Navegador utilizado: Edge headless aislado con Playwright ya instalado. IAB no disponible en esta continuación y Chrome conectado continúa bloqueado; sin reintentos indefinidos ni elusión. Estas pruebas NO se atribuyen a Chrome del propietario.

- Matriz de controles:320/390/1440/1920px, ambos temas,8 combinaciones completas y96 observaciones. Hover y foco de cabecera, menú, acceso rápido y cierre de diálogo; hover mínimo final4,93:1. Teclado/Tab, apertura del menú, ArrowDown, Escape y retorno natural al disparador comprobados en las muestras. No se fuerza foco desde el arnés para hacer pasar la prueba.
- Formularios vacíos reales de Usuarios IAM, Productos Catálogo, Empresas CRM y Tipos de sección CMS:320px oscuro y1440px claro,8 muestras. Apertura, foco de campo, cierre/Escape y retorno; sin rellenar ni guardar. Comprobación final dirigida de los ocho campos tras corregir bordes:3,28:1 en oscuro y4,74:1 en claro contra superficie exterior; foco mínimo de esta muestra7,48:1. CMS claro pasó de2,73:1 a7,48:1 sin cambiar grosor. Capturas de Empresas320 oscuro y CMS1440 claro inspeccionadas: acciones visibles y campos contenidos. No equivale a todos los controles de todas las pantallas en cada resolución.
- Guardar foto deshabilitado: atributo disabled y opacity0.6 comprobados, capturas de ambos temas inspeccionadas; no se hizo clic ni cambió la foto del administrador. Los cocientes calculados sin componer opacity no se presentan como contraste real del estado deshabilitado.
- No datos de negocio ni archivos de Storage creados/modificados. No nuevas cargas, pruebas de persistencia o limpieza V01/V10, porque esta unidad no toca su lógica y el propietario ya los aprobó. Se conservan auditoría y datos recientes; únicamente autenticación/lecturas ordinarias y cierre de sesiones propias del arnés, sin cierre global ni cambio de contraseña/roles.

### Pruebas sintéticas y límites

Se renderizaron muestras DOM identificadas de mensajes y reintento usando CSS real, sin ejecutar acciones de negocio. Ocho pares en ambos temas: mensaje verde oscuro pasó de1,36:1 a9,57:1; aviso ámbar de1,72:1 a8,66:1; reintento de1,11:1 a7,68:1. Otros cuatro pares de campo normal/inválido, ambos temas: borde inválido6,42:1 claro y8,23:1 oscuro. Esto verifica presentación de clases/aria-invalid, NO validaciones del backend ni recuperación de un fallo real de proveedor. Capturas de estas muestras inspeccionadas.

Referencia acotada: contraste de texto normal4,5:1 y controles/indicadores significativos3:1, con las excepciones de inactivos de [WCAG contraste mínimo](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) y [contraste no textual](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). No se declara conformidad global WCAG, evaluación exhaustiva de contraste, lector de pantalla, todos los estados de selección nativa o dispositivo físico.

Dos intentos iniciales agotaron espera antes de entrar a las vistas: no se aprobaron ni se atribuyeron al CSS, Supabase o a la causa del pico extremo. El arnés después distinguió login/arranque de Edge. Dos comprobaciones instantáneas de retorno del foco se corrigieron para esperar la condición natural menú cerrado/foco al disparador; no se cambió lógica del producto. La matriz completa solo incluye casos terminados correctamente. Evidencia privada en backup/fase85/v02, excluida de Git.

### Verificación técnica y revisión independiente

Ocho pruebas dirigidas de portal compartido/límite de vista aprobadas con `node node_modules/tsx/dist/cli.mjs --tsconfig tsconfig.app.json --test tests/frontend/portal-compartido.test.ts scripts/verificar-limite-vista-portal.test.tsx`. Son pruebas con dobles/JSDOM; no sustituyen render real. La primera invocación con configuración JSX por defecto obtuvo React is not defined en3 casos; la invocación con tsconfig.app.json y react-jsx real resolvió el arnés sin cambiar código/tests del producto.

Lint dirigido de cinco consumidores: un react-hooks/set-state-in-effect preexistente en NavegacionAgrupada, archivo idéntico a HEAD; los otros consumidores sin diagnósticos. CSS no tiene linter configurado (ESLint lo ignora); no se declara limpio el lint general ni se instala una herramienta. Sintaxis CSS comprobada mediante build y navegador. Tipos frontend/backend y paquete se verifican con pnpm build final, sin conexión BD/migraciones/seeds y con prisma7.config.ts intacto.

Revisión independiente estática confirmó alcance CSS y exclusiones; detectó la necesidad de excluir checkbox/radio también de la regla inválida, corregida antes del cierre. Calibración de una copia temporal detectó hover claro plantado; copia retirada. Es revisión de fuente, no certificación de todos los estados renderizados.

### Revisión breve del propietario

1. http://localhost:4175/portal: alternar temas, pasar por Tema/menú/accesos rápidos; Tab y Escape deben mantener texto y foco visibles.
2. http://localhost:4175/portal/crm/empresas: abrir Crear registro sin guardar, comprobar campos, Cancelar/Guardar y cierre a320/390px y escritorio. No seleccionar logo si no se desea subir uno.
3. http://localhost:4175/portal/usuarios y http://localhost:4175/portal/cms/tipos-seccion: abrir formulario vacío, Tab entre controles, revisar bordes/foco en ambos temas y cerrar. Mi perfil conserva avatar y Guardar foto inactivo hasta un cambio real.
4. No se requiere modificar registros reales para revisar este lote. V02 espera su aprobación explícita, sin sustituir revisiones anteriores pendientes.

Pendientes intactos: lentitud pública sin mejora consistente demostrada, pico de tres minutos sin causa correlacionada, D/E/F, restantes lotes, SEO/seguridad/expiración aplazada, recuperación4175, Plesk/Linux/HTTPS y restauración aislada definitiva BD+Storage antes de producción. Correo en prueba y despacho apagado, sin envíos ni cambios de configuración. No I2/E9/Plesk/DNS/producción/push/merge.

### Cierre técnico V02

Build final después del último ajuste de bordes: pnpm build exit0; tipos frontend/backend, Prisma offline y release/plesk verificado,156 versiones/integridades coherentes. Sin instalación ni conexión BD/migraciones/seeds; advertencia informativa de tiempos de Tailwind, sin afirmar mejora de rendimiento del sitio o compatibilidad Linux/Plesk. Revisión de5archivos propios preparados y diff --cached;19 valores privados contrastados con staged y909 archivos del paquete:0 coincidencias,0 privados versionados detectados. docs/GA y docs/masterclass ajenos conservados sin seguimiento; ningún secreto, respaldo, captura, artefacto generado o node_modules preparado.

Servicios originales al cierre: backend127.0.0.1:3003 PID37232 y Vite[::1]:4175 PID13416, una escucha en cada puerto. Salud directa backend, proxy http://localhost:4175/api/health y documento /portal respondieron200. El intento a127.0.0.1:4175 no respondió porque Vite escucha IPv6 local; localhost sí está disponible. No se cambió escucha ni se reinició. Disponibilidad más recorridos UI reales descritos arriba, no solo health. Servicios quedan ejecutándose y el propietario puede retomar edición; termina esta pausa. Próximos cambios que provoquen HMR/reinicio requieren nueva coordinación. V02 pendiente de aprobación humana, E8.5 abierto.

## V03 — Filtros públicos sin desborde (24/10/2026)

V02 cerrado por confirmación manual expresa del propietario, distinta de Edge aislado y sin automatización de Chrome conectado. Se conserva el commit8f715800587046c698eeae109066c63cc7a2f999. V03 es la única implementación autorizada en esta continuación; pendiente de revisión del propietario, E8.5 abierto. Las frases históricas sobre lotes no autorizados describen su corte original, no anulan estas autorizaciones posteriores.

### Causa y cambio acotado

Reproducción actual antes de modificar: Edge headless aislado, API operativa de ensayo y datos públicos reales. A320px la página medía320/434px client/scroll y a390px390/434; selector Uso414px por el mínimo intrínseco de una opción larga en flex. Marca183px, Ordenar209px en móvil; el buscador sí cabía. A1440/1920 no había desborde. No error de datos ni asociaciones.

Se mantiene section.catalogo-filtros y el contenedor/márgenes públicos existentes. Labels y controles limitan su ancho y pueden reducir su mínimo; a639px o menos cada campo ocupa una fila. Gap16px y altura mínima44px existentes conservados. Anchos desktop del buscador/Marca/Uso/Ordenar:363/157/345/179px antes y después, sin ampliar contenedor ni añadir espacios. La fila de Limpiar ya se envolvía en escritorio; no se promete compactación V09 ni se oculta un control para acomodarlo.

Dos archivos funcionales: catalogo-publico.css y listado-productos-publico.tsx. Solo presentación: texto completo del Uso seleccionado debajo del select, con useId/aria-describedby y etiqueta accesible Uso, para leer opciones largas aunque el control nativo no pueda mostrarlas en una línea móvil. Opciones y valores completos intactos; sin truncar ni modificar el dato. No se cambian handlers, filtrado, búsqueda, limpieza, orden, vista, paginación, URL, API o backend.

Consumidores revisados antes de editar: CSS importado por CatalogoPublico y SolucionesPublicas, pero catalogo-filtros solo lo usa ListadoProductosPublico. Selectores nuevos limitados a esa región; no reglas sobre contenedor global, body, overflow de página, administración ni tabla de Gamas. Sin datos, esquemas, permisos, objetos, avatares, guardados o asociaciones modificados.

### Preparación y protección del portal

Git inicial en feature/fase-5, commit V02 presente; solo docs/GA y docs/masterclass ajenos sin seguimiento. Al recuperar esta continuación3003/4175 estaban detenidos. Nueva pausa autorizada expresamente; además el propietario concedió permiso continuado para pausas necesarias. Sigue siendo obligatorio avisar inicio/final, proteger borradores y comprobar escrituras, sin reutilizar silenciosamente pausas anteriores ni ampliar alcance.

Copia temporal separada de fuentes sin credenciales, dependencias existentes mediante junction, frontend4176 y backend de lectura3004 con configuración privada leída en memoria y despacho explícitamente deshabilitado. No se copió .env al frontend. Fuentes incorporadas al proyecto habitual solo durante la pausa, tras comprobar ausencia de cambios concurrentes en esos dos archivos. Instancias aisladas detenidas mediante Ctrl+C al terminar; no finalización indiscriminada de procesos. Se arrancaron únicamente los servicios habituales del proyecto3003/4175 con sus comandos existentes, sin cambiar configuración de envío ni producción.

### Pruebas reales, simuladas y límites

- Edge headless aislado con Playwright ya disponible. Browser plugin/runtime integrado no disponible en esta continuación; Chrome conectado no se reintentó ni se atribuyen estas pruebas a la extensión del propietario. Página con contenido útil y datos públicos de API real, sin escritura. Después del cambio:320/320 y390/390;1440/1440 y1920/1920. Capturas inspeccionadas de filtros320/1920 y selección larga390/768/1920.
- Selección de Uso largo, orden, búsqueda, vista lista/cuadrícula, limpieza, recarga y Atrás/Adelante: casos terminados a320/390/1440/1920 en copia aislada. Opciones conservadas tras limpiar, contenido de resultados comparado con el filtrado existente, texto seleccionado completo visible. Tab recorre búsqueda→Marca→Uso y Ordenar→vistas; foco visible y Enter activan vista lista. No prueba de todos los selectores nativos de todos los sistemas operativos.
- Tras incorporar, comprobación real adicional en4175 a390 y768px (límite intermedio señalado por revisor): recorrido completo, sin errores JS. Estos casos se distinguen de la matriz aislada. La muestra leyó15productos en su momento, no un conteo operativo permanente ni una instrucción para restaurar datos.
- Gamas Trapezoidales en cuatro tamaños:6columnas técnicas y24filas de tbody observadas, cabeceras/unidades intactas. Contenedor móvil278/348px y tabla832px, scroll interno con ArrowRight real; página320/390 sin desborde. Escritorio1214/1214px. Sin cambios de archivos de Gamas ni repetir migraciones/guardados. Primer arnés esperaba la tabla antes de activar su carga diferida: se corrigió desplazando la sección real al viewport, sin cambiar producto ni aprobar el intento fallido.
- Muestras de marca y datos reales solo de lectura; ninguna cuenta, archivo o registro sintético creado: no hay limpieza de datos que ejecutar. No contactos, suscripciones ni correos. Las capturas conservan la superposición WhatsApp ya registrada en V07; queda fuera de V03 y no se declara corregida. Limpieza/filtros se ejercitaron realmente, no por captura solamente.
- Algunos primeros intentos del arnés leyeron propiedades antes del commit de React o de finalizar datos tras recarga. Se añadieron esperas de estado visible y marcos de render antes de la siguiente acción; no se cambiaron handlers ni se aumentaron timeouts como solución. Solo casos terminados integran la evidencia consolidada; archivos parciales privados no se llaman pruebas completas aprobadas.

Pruebas con dobles/JSDOM:3/3 de presentación/agrupación de Gamas aprobadas. Las4 de marco público fallaron inicialmente por MutationObserver ausente en el arnés existente (test y metadatos idénticos a HEAD); una primera precarga mediante CLI no llegó al proceso hijo. Ejecución directa con tsx, TSX_TSCONFIG_PATH=tsconfig.app.json y precarga privada que toma MutationObserver de la window JSDOM de cada test:4/4 aprobadas. Sin cambiar fuente/test ajenos; no se declara que el comando original pase sin esa compatibilidad. Advertencias React Router informativas existentes conservadas. Estas pruebas no son API/BD reales.

Lint dirigido comparado con HEAD, mismo filePath/config:2diagnósticos previos (react-hooks/set-state-in-effect y no-unused-expressions),0nuevos comparando regla/severidad/mensaje sin extracto de fuente desplazado una línea por useId. CSS sin linter configurado: sintaxis verificada por build/render, no se declara limpio el lint general. pnpm build final aprobado: tipos frontend/backend, Prisma offline, release/plesk verificado y156 versiones/integridades coherentes, sin conexión BD/migraciones/seeds. No acredita Linux/Plesk.

Revisión independiente estática sin defectos bloqueantes; pidió comprobar rango intermedio, realizado a768px. Calibración en copia temporal de un único CSS detectó mínimo480px plantado; archivo y directorio retirados sin tocar fuentes. Esta calibración prueba lectura de ese valor, no render ni todas las interacciones. Evidencias/arneses privados en backup/fase85/v03 excluidos de Git.

### Revisión breve del propietario

1. http://localhost:4175/products a320/390 y escritorio: todos los filtros deben quedar dentro de página. Elegir un Uso largo y leer su valor completo debajo del selector.
2. Combinar Marca/Uso, buscar, cambiar orden y cuadrícula/lista; limpiar. Atrás/Adelante y recarga deben recuperar los filtros representados en la URL. Usar Tab/Enter sin guardar datos.
3. http://localhost:4175/products/correas/trapezoidales: desplazar la tabla horizontalmente en móvil, conservando columnas y grupos. No debe desplazarse toda la página.

V03 espera aprobación humana y E8.5 sigue abierto. V04, I2 y E9 no iniciados; pendientes de rendimiento público/pico extremo, otros lotes, SEO/seguridad/expiración, recuperación4175, Plesk/Linux/HTTPS y restauración aislada definitiva BD+Storage permanecen. Sin push/merge/envíos/Plesk/DNS/producción.

### Comprobación final y cierre técnico V03

Combinación dirigida adicional en4175,390px: Marca seleccionada, Uso del producto correspondiente, búsqueda, orden descendente y vista lista; valores y query comprobados en cada paso, persistentes tras recarga, limpieza posterior correcta. La primera lectura del arnés tras seleccionar Marca era prematura (URL cambiada, DOM aún anterior); esperar su valor visible permitió completar el caso sin modificar filtros. En esta captura, consola registró4entradas de carga/CORS de script externo (dos pares al cargar/recargar); se conservan como observación separada pendiente de diagnóstico, no se declara consola global limpia ni una regresión causada/corregida por V03. Las matrices anteriores comprobaron ausencia de pageerror/overlay, no todos los errores de red. Sin acciones comerciales.

Estado final: backend127.0.0.1:3003 PID18072 y frontend[::1]:4175 PID39896, una escucha por puerto; health directo/proxy, /products y /portal/acceso200. Recorrido público real descrito, sin repetir login/guardados administrativos que no cambian. Auxiliares3004/4176 detenidos; servicios habituales conservados en ejecución. Termina esta pausa y el propietario puede retomar edición. La autorización continuada para pausas no elimina avisos ni protección de escrituras/borradores.

Selección nativa por teclado adicional en4175,390px: Marca con Home/ArrowDown/Enter, valor y query comprobados; Limpiar filtros con Enter y retorno a campos vacíos. No selectOption en esta comprobación específica. Evidencia privada teclado-final.json.

Solo dos fuentes y cuatro documentos de E8.5/continuidad en el cierre. Git add con exclusiones y diff --cached revisados;19 valores privados contrastados con staged y909 archivos release,0 coincidencias y0 privados versionados detectados. docs/GA y docs/masterclass ajenos conservados sin seguimiento; secretos, respaldos, capturas/arneses privados, release, generados y node_modules fuera del commit. No se repite build por posteriores cambios únicamente documentales. V03 pendiente de revisión humana, E8.5 abierto.

### Cierre de la unidad N04 (24/10)

Ensayo remoto: gamas3/4, filas20–43 y44–46,7columnas/84celdas,27descripciones nulas verificadas.16casos Edge aislado/API real; no Chrome conectado ni aprobación humana. Datos permanentes, sin limpieza de originales. Fallos reales503/P2028 con72y4celdas, rollback/versiones comprobados y carga reanudada en lotes3/2; R03/D continúa pendiente, no se atribuye pico3min. Manifiesto técnico sin secretos y evidencias privadas; detalle/fuentes/matriz en FASE5-ENTREGABLE8.5-AMPLIACION-PUBLICA.md. En ese corte PowerGrip GT estaba pendiente de aclaración; resuelto en la actualización posterior, sin cerrar E8.5 ni anticipar revisión humana. Mantener V03 pendiente y los cierres humanos V01/V02/V10.

Disponibilidad final real:3003PID34032 y4175PID39896 escuchando; HTTP200 de autenticación backend, frontend y gama pública por proxy. Sesión propia de verificación cerrada204; sin cierres globales.4176aislado detenido. Fin de pausa avisado al propietario, puede retomar edición; guardado masivo conserva el pendiente R03 descrito y Chrome conectado no se acredita. Servicios habituales quedan ejecutándose.

### Evidencia final local de esta unidad

Instalación limpia npm ci --omit=dev de release/plesk en una carpeta hermana fuera del repositorio, sin node_modules/configuración del origen: 134 paquetes. Node 26.13.0 Windows x64 oficial, SHA256 verificado. compat.cjs ejecutó argon2, sharp y carga Prisma; npm avisó que bloqueó el script de argon2, pero su binario precompilado funcionó en ESTA plataforma, sin aprobar scripts globales. app.cjs compilado arrancó con NODE_ENV=production y roles runtime/Auth existentes, TLS verificado, configuración privada solo en memoria y CA fuera de public. HTTP real: /, /products, /products/correas/trapezoidales, /portal/acceso, robots y sitemap respondieron200; ruta inexistente y /server/backend/main.js404. HTML sin JS contiene canonical/OG y noindex. Proxy HTTPS simulado por loopback, no HTTPS real. Procesos auxiliares terminados; ningún registro operativo modificado.

Tipos frontend/backend y build final del árbol activo aprobados; pnpm build continúa generando release/plesk sin secretos ni conexión BD. Tests SEO/configuración/auditor de paquete: 13 aprobados en último control; conjunto adicional dirigido de 60 pruebas y 13 de React con tsconfig.app, más ocho de metadata/JSON-LD y SQL de guardados/copia, descritos en el registro de esta intervención. No se repitieron suites ajenas ni benchmarks remotos. El primer arnés móvil esperó un h1 oculto en acceso y venció: error de selector de prueba, no prueba de una espera SQL ni del pico histórico. Se corrige el criterio para esperar contenido útil.

### Matriz SEO vigente

| Rutas | Fuente | HTML inicial servido por Node / navegación JS | Pendiente |
|---|---|---|---|
| Inicio y listados públicos | Empresa y seo.paginas CMS; fallback nombre real | title/description cuando existen, canonical final, OG/Twitter e idioma es-BO | Comprobación externa de buscadores/previsualizadores |
| Producto/categoría | Contratos publicados, nombre/imagen/descripción disponible y CMS | Metadatos específicos sin datos administrativos ni categorías inexistentes como200 | Proxy/Apache/Passenger real |
| Servicio/industria | Contratos publicados y CMS | Metadatos del registro actual; navegación retira anteriores | Revisión editorial de campos sin descripción |
| Sucursales | CRM publicado y CMS | Breadcrumb/Place solo con datos disponibles | Rich Results real |
| Privacidad/términos/contacto | Configuración CMS y etiqueta del recorrido | Canonical y metatags sin textos comerciales inventados | Contenido legal y dominio final |
| Portal/recuperación/suscripción | Regla compartida de privacidad | noindex,nofollow, sin canonical ni tokens en metadata | Cookies/recuperación/HTTPS real |
| Búsqueda | Ruta sin query personal | noindex,nofollow, sin canonical | Sin obligación de indexar resultados |
| Desconocida / error de consulta | Ausencia confirmada / error separado | 404 / 503 y noindex; error técnico saneado | Confirmación a través del hosting |

Vite sirve el index estático de desarrollo; el head inicial específico requiere app.cjs y el encaminamiento documentado. El cuerpo sigue siendo SPA: no se afirma equivalencia con SSR/prerender completo. Robots/sitemap dinámicos se activan para indexación únicamente tras autorización y verificación del dominio; no se retiró noindex del ensayo.

### Cierre comprobado de incorporación · 10/11/2026

Pausa anunciada, dependencias instaladas con lock congelado y solo servicios propios reiniciados. Habituales 3003/4175 disponibles: health directo y por proxy200; acceso móvil y navegación administrativa comprobados. Edge aislado con API real: Productos, Empresas y Registros CMS con contenido útil; modal Producto abierto/cancelado/reabierto sin herencia ni escritura; Trapezoidales con tabla cargada tras scroll a1440/390, title final y sin desborde; atrás/adelante aprobado; acceso móvil con formulario visible. La gama usa IntersectionObserver: los dos sondeos sin acercarse al bloque vencieron antes de solicitarla, no son evidencia de una consulta SQL lenta. Otro arnés esperaba un h1 oculto en móvil. Tawk mantiene su error externo CORS conocido, no corregido ni usado como prueba del pico histórico. No se afirma revisión automatizada de Chrome conectado ni aprobación del propietario. Sin nuevos datos sintéticos remotos, imágenes, correos o cambios de negocio. Se solicitó el cierre exclusivamente de la sesión propia de prueba; no se cerraron sesiones globalmente.

Commits de unidades previas: 0c71110 (dependencias/locks/runtime), 5e6e51d (copia atómica fiable). SEO/Apache y documentación se cierran en la unidad siguiente. Quedan pendientes la compatibilidad real de Plesk/Linux/Passenger, HTTPS/proxy y cookies/recuperación, la indexación externa y los demás límites de seguridad ya registrados. La restauración aislada SQL+objetos previa se conserva como evidencia local; la definitiva y su recuperación gestionada no quedan acreditadas por esta unidad. E8.5 continúa pendiente de la revisión manual correspondiente.

Revisión breve del propietario: en http://localhost:4175/products abrir Trapezoidales y desplazarse hasta su tabla; comprobar navegación a Contacto/Sucursales y regreso. En /portal/catalogo/productos abrir/cancelar un formulario sin guardar y continuar navegando. El SEO de HTML inicial se comprueba en el backend compilado servido por Node, no en el index estático de Vite. No subir todavía: revisar primero el procedimiento actualizado y autorizar la prueba de hosting.

### Estado final de incorporación local · 11/11/2026

Build final del árbol activo aprobado, sin migraciones ni conexión a BD durante compilación. El preflight detectó SHA del lock distinto solo por CRLF/LF del worktree: la huella se normaliza a LF, manteniendo las147versiones/integridades sin cambios. Se incorporaron solo21archivos propios; el documento ajeno en docs se conserva sin añadirlo al commit. Antes de detener el backend habitual se verificaron0transacciones runtime abiertas y el PID/comando del proyecto. El puerto4175 ya estaba detenido.

El comando para volver a arrancar3003 fue rechazado por la revisión automática de herramientas con el único motivo «blocked by policy». No se intentó eludirlo. **Backend3003 queda detenido, igual que frontend4175; no se declara disponible el portal local.** El propietario puede arrancar el backend desde la raíz con node --import tsx scripts/iniciar-backend-operativo.ts y, cuando responda su health, el frontend con node scripts/iniciar-frontend-operativo.mjs. Configuración privada conservada. Esta limitación no cambia la evidencia del compilado aislado que sí arrancó y pasó el login real antes de incorporar. Plesk continúa pendiente de la instalación del nuevo ZIP y de su diagnóstico real; no se accedió al hosting.
# Corrección acotada de proxy y dominio para preparación E9 · 11/11/2026

Revisión posterior con14capturas PageSpeed del propietario: móvil41/LCP17,9s/CLS0,893 y escritorio48/LCP3,4s/CLS0,922, sin CrUX; accesibilidad90/recomendaciones96/SEO61. Agentes0/2por estabilidad y árbol accesible: no equivale a robots/noindex. Diagnóstico e hipótesis de carga inicial, imágenes, ARIA y plan en PREPARACION-PLESK; no declarar optimización realizada. Que el propietario reporte correo sin envío se corresponde con flags0y guardas production del backend; Edge CRM conserva test-only/enlaceslocalhost. Falta adaptación segura antes de activar; no tocar flags/secretos ni liberar colas sin revisión. No se enviaron pruebas ni se modificó código, no se ejecuta build por documentos. Pendiente confirmar aplicación .htaccess/WEB_INDEXABLE=1 antes de considerar vigente el SEO del informe.

Actualización posterior del hosting y rendimiento: el propietario confirmó login e Inicio visible; API200JSON/401JSON esperados. Añadir .htaccess que faltaba permitió acceso API; condición THE_REQUEST corrigió308de raíz. Lectura pública del agente encuentra todavía raíz estática684bytes frente a metadatos Node en /__cc_page/2038bytes. Preparado ajuste .htaccess para raíz Node, DirectoryIndex desactivado, THE_REQUEST y caché solo JS/CSS con huella. No se ejecuta Apache en pruebas locales ni se afirma mejora medida hasta nueva prueba del hosting. Una muestra concurrente de3APIspúblicas3,7–4,2s no identifica causa SQL/portal; marco ya paralelo pero bloquea contenido hasta sus datos. PageSpeed adjunto no accesible mediante herramientas, sin puntuaciones inventadas. Propietario autoriza ahora indexación pública; WEB_INDEXABLE=1 pendiente de aplicar/verificar, privado noindex y correos apagados. Lectura sin JS sigue limitada por SPA; no se implementa SSR/llms/ni promoción H1. Detalle y fuentes en PREPARACION-PLESK; no reemplaza aceptación integral E9/E10.

Validación local: 18 pruebas dirigidas aprobadas de configuración/proxy/SEO y hardening HTTP/IAM, lint dirigido y pnpm build completo (tipos, emisión, auditoría de exclusiones; sin conexión BD). Se adaptó el Host del arnés de producción para conservar las comprobaciones403/cookies/CSRF tras introducir421para dominios ajenos. No se verificó esta corrección en Chrome ni en Plesk; queda pendiente el diagnóstico IP y el posterior arranque operativo. ZIP proxy-www y diagnóstico2 preparados por separado; no se sobrescriben archivos privados ni la entrega anterior.

Evidencia real proporcionada por el propietario, no ejecutada por el agente: npm ci123paquetes, health compatibilidad HTTPS, SQL runtime/Auth con TLS/CA y rol limitado aprobados. No valida login/recuperación operativos ni todo E9. Dominio efectivo www; peer127.0.0.1 con Passenger; protocolo manipulado llega `http, https`, X-Forwarded-Host manipulado atraviesa proxy. Corregido localmente: descartar autoridad reenviada y validar Host contra origen explícito antes de rutas; conservar algoritmo Fastify de último protocolo desde peer restringido; URL pública/origen coherentes y default SEO www. No se cambian datos, permisos, sesiones o credenciales. Prueba de IP reenviada pendiente con diagnóstico versión2, sin registrar IP del visitante. Arranque operativo todavía no autorizado por resultado de health. Procedimiento vigente en PREPARACION-PLESK.md; se conserva historia anterior sin confundirla con el estado actual.
