## Respaldo actualizado, hosting confirmado e historial saneado · 30/11/2026

El propietario confirma que funcionó correctamente y da por correcta la validación del hosting. Se registra como confirmación manual del propietario; no como nuevas pruebas automatizadas del agente de cada variante Auth/PKCE. Autoriza expresamente respaldo SQL actualizado y saneamiento de historia antes del push. Esa autorización sustituye el aplazamiento del saneamiento del 12/11 para esta intervención.

Respaldo completo generado por scripts existentes, con conexión TLS y snapshot READ ONLY REPEATABLE READ: backup/validacion-tecnica/corte-20261130-Fnxtgw. Corte 2026-11-30T10:37:35.073Z y fin 10:40:57.440Z. base_datos.sql de 21849256 bytes, SHA256 a21d57369596e414392bae2de3da54708b22343e865ea24dd742a31687c241aa. Incluye estructura y datos de los 11 esquemas configurados, 126 tablas y 25265 filas; roles sin contraseñas y scripts restaurar.sql/validación por separado. Storage se conserva como 187 binarios más manifiestos, 89112842 bytes; el SQL de storage.objects no contiene esos binarios. Todos esos archivos son privados/ignorados, no se publican en Git.

Restauración aislada real aprobada en backup/validacion-tecnica/restaurado-7KJtKV: conteos/huellas de 126 tablas, 64 secuencias, 59 políticas, ACL/RLS de 126 tablas y 131 FK validadas; 187 objetos restaurados por hash, cero referencias operativas faltantes. Tres referencias históricas de auditoría apuntan a objetos antiguos ausentes y se conservan como evidencia; no se recrean ni borran datos del origen. Cluster nuevo loopback detenido al finalizar. Recuperación SQL y de archivos locales; no instala servicios gestionados Auth/Storage ni sus Secrets. No hubo restauración sobre la BD activa ni reinicio del sitio. Queda pendiente la custodia externa cifrada con copia separada de la configuración y claves remotas para el cierre formal de E10.

Saneamiento realizado sobre los 129 commits no publicados: retirado .env y reemplazados los valores históricos de contraseña repetidos en versiones antiguas de .env.example. El ejemplo final ya era seguro. Autores, fechas, mensajes, padres y orden topológico verificados; HEAD anterior fe649b23289e20d6e8e42c6d68bbe437b81ecda2 se corresponde con bc7395bf06a2f6fb00a4f818ffc692ebe6cd4ca5. Árbol final idéntico dc14b6a87ebf7cf1f96e3f856b46cb0e84a349ac y estado limpio al aplicar mediante update-ref con comparación del HEAD esperado. No se cambió el contenido funcional ni la configuración privada del árbol de trabajo. Rama feature/fase-5 conservada; develop/master y referencias remotas conservadas.

Bundle original completo verificado y huella SHA256 privada en backup/publicacion-git-20261130/historial-original.bundle; mapa completo de hashes en mapa-saneado.json. Primer candidato bare falló al usar update-index --force-remove sin worktree, antes de tocar la rama activa. Se preservó y se preparó saneado-v2.git mediante index-info, verificado antes de su importación y aplicación. No se descartó trabajo. El control final del candidato revisó 1241 blobs de texto salientes y no encontró los valores históricos conocidos ni los patrones concretos de clave privada/tokens GitHub/sb_secret inspeccionados. No equivale a una auditoría exhaustiva ni a retirar antecedentes ya publicados en ramas compartidas; el saneamiento se limita al historial saliente.

Publicación de feature/fase-5 preparada tras estos controles; registrar resultado remoto cuando exista. No force-push, merge ni git-flow finish. Los pendientes de cosmética/imágenes editoriales y H1/Node→RPC/H2–H4/I2 conservan sus estados previos. El pico histórico de tres minutos sigue sin explicación comprobada. No hay cambios de código funcional, dependencias, datos de negocio, correos o Plesk por esta unidad; no procede repetir build ni suites. Los apartados anteriores que indicaban saneamiento aplazado y respaldo limitado al 10/11 son antecedentes sustituidos por este estado.

## Revisión vigente de cierre de Fase 5 y publicación Git · 30/11/2026

Revisión de código versionado, commits, documentos autorizados y evidencias privadas posteriores al 12/11. Rama feature/fase-5, HEAD previo a esta actualización 46437e9; árbol limpio al comenzar. Fetch de origin realizado y referencias remotas consultadas. origin/develop sigue en 51c59b9, origin/master en 85cc2ae; feature/fase-5 todavía no existe en el remoto. No se aplica el saneamiento de historia aplazado, ni merge, git-flow finish o push durante este análisis. La petición actual retoma el objetivo de publicar después del control previo; el impedimento de credenciales del historial y los criterios pendientes de cierre siguen presentes.

### Terminado y evidencia que se conserva

- IAM, Catálogo, CMS y CRM y las mejoras funcionales/visuales de E8.5 están implementados según sus informes. Conservar aprobaciones concretas de C85-1 dentro de su alcance medido, C85-2, piloto Categorías de C85-3 y lotes visuales confirmados por el propietario. Correo operativo aplicado y recepción confirmada por el propietario. No volver a presentar esos cambios como código pendiente.
- Cambios posteriores fueron datos remotos y objetos Storage, sin actualización de frontend: seis referencias ANSI 50/60/80 y sus dúplex en categorías 32/34, 48 celdas, orden ascendente dentro de cada grupo; imágenes de cuatro grupos de Rígidos de Bolas y seis de Agujas; cuatro grupos de Husillos. Las imágenes de Rodillos Cilíndricos anteriores se conservan. Las composiciones de Agujas reúnen los enlaces aportados por el propietario.
- Regla permanente de Rodamientos: conservar presentación de imágenes por grupo y códigos al lado. Cada código nuevo requiere también su celda Serie con el mismo texto; ausencia de la celda en 32…/33… había hecho caer la presentación a tabla técnica. Ambas celdas completadas y orden 32… → 33… → 42…-B → 43…-B verificado en API pública. No cambiar a tabla para agregar otra serie.
- Incidente del 26/11 resuelto: dos fixtures propios de correo del 12/11 tenían estado inactivo y fecha de eliminación. La rehidratación de Perfil rechazaba todo el listado. Con autorización expresa del propietario se cambió exclusivamente su estado a eliminado, conservando fechas/relaciones y creando dos eventos de auditoría. Verificación real posterior: diez perfiles rehidratables, Usuarios/Roles/capacidades/Mi perfil HTTP 200; sesión propia cerrada. No publicar recibos, datos personales o credenciales de estas pruebas.
- Lecturas anónimas del 30/11: Inicio 200 HTML con description/canonical y X-Robots-Tag index,follow; health 200 JSON; sesión anónima 401 JSON; acceso portal 200 HTML; robots 200 texto; sitemap 200 XML con 56 URL. Son controles de disponibilidad/contrato, sin nuevas pruebas de correo o escritura. No acreditan tiempo de contenido útil, indexación de Google ni eliminación del pico histórico de tres minutos.

### Pendientes esenciales para el cierre

1. E9: evidencia final representativa en hosting de recuperación/PKCE, expiración/revocación, permisos y archivos privados. Alta y cambio de contraseña delegados a Auth real conservan sus límites cuando solo se probaron dobles. HTTPS/proxy, instalación Linux/Passenger, login y API ya tienen evidencia parcial real; no repetir su preparación como si el despliegue no existiera. Completar únicamente los recorridos que carezcan de resultado y registrar la revisión manual correspondiente.
2. E10: generar un respaldo actualizado de BD mediante scripts SQL más binarios/manifiestos de Storage, restaurarlo en un destino nuevo aislado y verificar referencias/huellas; custodiar una copia cifrada externa y los secretos por separado. El ensayo restaurado del 10/11 está aprobado dentro de ese corte, pero antecede a las cargas y correcciones recientes. No restaurar el origen ni retroceder datos para igualar el respaldo antiguo.
3. Reconciliar el cierre documental E8.5/E9/E10 y revisión del propietario. Conservar como límites el pico histórico de tres minutos, rendimiento residual y comprobaciones de navegadores/hosting que no se hayan realizado; no exigir reproducir indefinidamente ese episodio para cerrar el alcance medido.
4. Antes del push: sanear el .env que sigue en la historia saliente. La sustitución de hashes fue aplazada expresamente el 12/11; la copia preparada entonces es anterior a este estado y no debe publicarse como si fuera HEAD. Preparar y verificar la copia actual al autorizar esa intervención, preservando el original y el árbol final. Nunca enviar el historial original con los valores detectados.

Las imágenes aún faltantes de otras familias de Rodamientos son contenido editorial pendiente y pueden continuarse después; no obligan a rehacer el frontend o el catálogo ya aprobado. Cosmética adicional y las iniciativas H1/Node→RPC/H2–H4/I2 conservan su aplazamiento; no se proponen como siguiente paso ni forman parte de esta revisión.

### Peso e integridad antes de publicar

Control reproducible sobre 46437e9: 128 commits sin publicar, 1887 archivos actuales, 104780528 bytes de archivos actuales; 1252 blobs salientes. Pack local comprimido estimado respecto de las referencias actuales de origin: 27653769 bytes (26,37 MiB); no se envió al remoto. Archivo mayor de toda la historia alcanzable y del conjunto saliente: docs/Proyecto de Grado/arielCano16072026_V1.docx, 11934951 bytes (11,38 MiB). Cero archivos mayores de 50 MiB o 100 MiB en el conjunto saliente y cero mayores de 100 MiB en la historia alcanzable. Conservar la documentación autorizada; el control por tamaño no exige retirarla ni introducir LFS.

GitHub advierte sobre archivos mayores de 50 MiB, bloquea mayores de 100 MiB y limita un push a 2 GiB. La estimación es local, no una aceptación del servidor ni garantía de red. Fuentes oficiales consultadas 30/11/2026: https://docs.github.com/en/repositories/working-with-files/managing-large-files/about-large-files-on-github y https://docs.github.com/en/get-started/using-git/troubleshooting-the-2-gb-push-limit .

El .env actual está ignorado y fuera del índice, pero el blob histórico 80371060c372cc17d2aa9a6d40140030b0b1bf92 sigue saliendo de la rama. Contiene configuración con credenciales históricas de BD/administrador y clave JWT; jamás registrar sus valores en estos informes. El control de peso satisfactorio no resuelve ese bloqueo de publicación.

Control dirigido de 1239 blobs de texto salientes: las coincidencias con valores históricos conocidos aparecen en .env y en una versión antigua de .env.example (blob 4e7930fdc49e1019ea04a43f7c6a8a1228f8b702). Esta última repite las contraseñas históricas de BD/seed; el .env.example actual ya no contiene esos valores. No se acredita que sigan vigentes. El saneamiento debe revisar ambas rutas antiguas y conservar el ejemplo actual seguro; la copia de 12/11 que solo retiraba .env necesita ampliarse. Sin coincidencias adicionales de los patrones concretos de claves privadas, tokens GitHub y sb_secret revisados; no equivale a auditoría exhaustiva.

git fsck --connectivity-only --no-dangling terminó con salida 0. git count-objects señaló además un pack local residual de 42444800 bytes sin índice. Se verificó su estructura/checksum con index-pack escribiendo únicamente un índice de comprobación en backup; resultado correcto. El pack original queda preservado; no se debe confundir el tamaño completo de .git o de backup con el pack que se subiría. No se borran objetos ni se ejecuta garbage collection para este análisis.

Evidencias privadas en backup/revision-cierre-20261130 (medidas, pack de estimación y control de secretos), y recibos de las cargas en backup/fase85/ansi-50-60-80, imagenes-9-11 e imagenes-husillos-20261116. Diagnóstico y control posterior de Usuarios en backup/diagnostico-portal-20261126. Permanecen ignorados. Esta actualización solo modifica documentos; sin build o suites repetidas, sin arranques/reinicios, cambios remotos de datos o configuración ni correos.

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

## Estado vigente · Revisión esencial de E8.5 (10/11/2026)

## Capturas PageSpeed y correo no habilitado · 11/11/2026

14capturas ya permiten leer laboratorio: móvil41/LCP17,9s/CLS0,893/TBT10ms, escritorio48/LCP3,4s/CLS0,922/TBT40ms, accesibilidad90/recomendaciones96/SEO61ambos; agentes0/2porCLS/árbol accesible, no por robots. Corregida explicación previa: rastreo/GoogleIA y categoría Lighthouse agentes son distintos; WebMCP experimental no se activa para resolver estos2fallos. Imágenes≈5.260KiBoptimizables sobre≈8.550KiB, falta geometría/estabilidad y erroresARIA; identificar nodos de paneles/trace antes de atribuir. Marco público espera datos y sustituye contenedor pequeño: candidato aCLS; hero ya tiene eager/high/dimensiones. Rendimiento portal/SQL/pico3minno explicado. Informe detallado incorporado a PREPARACION-PLESK. Aplicación remota del último .htaccess/WEB_INDEXABLE=1 no confirmada; pregunta pendiente.

Correo sigue deliberadamente apagado, pero también faltan adaptaciones de producción: validarProduccion exige flags0/prueba; despacharContactos/Crm rechazan production, CRM usa cabecera test-only y enlaces Edge localhost4175. No instruir solo flags1: bloquearía arranque/no habilita flujo final. Preparar validación explícita, URL segura de Edge, diagnóstico agregado de outbox y configuración; ninguna liberación de cola ni prueba real sin autorización puntual de destinatario/contenido/cantidad. No se revisó SMTP remoto ni recepción en esta continuación; Auth correo separado. Sin cambios funcionales/BD/secretos/permisos/hosting; análisis documental, sin build repetido.

## Autorización vigente: indexación pública y primera revisión de rendimiento · 11/11/2026

Entrega:9pruebas pertinentes y build completo correctos; .htaccess nuevo también en release/plesk/public y copia txt en release/subida/htaccess-public-inicio-seo-cache.txt. Pendientes reales: aplicar archivo en Plesk, activar WEB_INDEXABLE=1 autorizado, comprobar HTML/sitemap/privado, obtener métricas de PageSpeed y diagnosticar lentitud de API/portal. No afirmar optimización global ni agentes sin JS comprobados. ZIP proxy-www anterior no contiene este ajuste: evitar restaurarlo encima.

Propietario confirma login en Plesk e Inicio visual; APIhealth200JSON/sesiónsin cookie401. .htaccess faltaba en public y se subió manualmente; bucle308de raíz resuelto con THE_REQUEST en hosting. Agente encontró luego raíz estática684bytes/noindex mientras /__cc_page/entrega metadatos; corrige localmente DirectoryIndex/raíz explícita y conserva THE_REQUEST. JS principal gzip pero sin Cache-Control: cabecera immutable solo bundles versionados, no datos privados. Lecturas públicas únicas empresa/config/secciones3,7–4,2s, payloadspequeños; no prueban SQL ni tiempos de usuario ni explican lentitud portal/pico3min. Informes PageSpeed no legibles por herramienta web; Browser Use sin créditos; no inventar puntuaciones. Documentado en PREPARACION-PLESK.

El propietario autorizó retirar ahora noindex exclusivamente público y publicar sitemap. WEB_INDEXABLE=1 se aplicará manualmente tras corregir/verificar raíz; mantener origen y URLwww, correo prueba/despachos0, portal/recuperación/suscripción noindex. NO constatar activación remota sin evidencia. Navegación de agentes pública con JS no implica cuerpo SSR ni acceso IAM; no se crea llms.txt como falsa solución, no se habilitan APIs privilegiadas ni H1. Cambios de código o arquitectura adicionales requieren diagnóstico/propuesta concreta; E8.5/E9con límites previos, sin declarar corte completo.

## Hosting: evidencia del propietario y corrección de proxy · 11/11/2026

Validación de la corrección: 18 pruebas dirigidas aprobadas, lint y pnpm build con tipos/auditoría del paquete correctos. ZIP proxy-www separado, sin secretos ni node_modules; diagnóstico2 separado. La primera regresión requería Host explícito en el arnés de producción (421nuevo); corregido el arnés y conservadas las pruebas403/cookies/CSRF. No es prueba en hosting. Los puertos locales3003/4175 estaban sin listener; no se iniciaron procesos del portal ni se cambió su configuración.

Instalación npm Linux123paquetes y health diagnóstico HTTPS correctos; diagnóstico privado confirmó TLS/CA y roles limitados de runtime/Auth. El ejecutor npm carece de variables, el proceso web sí las recibe. No es todavía autenticación operativa comprobada. Dominio observado redirige a www; Passenger/peer127.0.0.1, protocolo añadido al final `http, https`. X-Forwarded-Host del cliente sí atraviesa proxy. Corrección local descarta esa cabecera/Forwarded, valida Host421, exige URL pública y origen coherentes y adapta default SEO a www. No secretos, roles, datos, dependencias ni servicios cambiados. Falta verificar X-Forwarded-For para límites por IP/auditoría antes de confiar en proxy y usar app.cjs. Diagnóstico versión2 en deploy/plesk/diagnostico-proxy.cjs, resultados privados saneados. Mantener diagnóstico/prueba/despachos0/noindex; no activar operación aún. Detalle de pruebas y actualización en PREPARACION-PLESK.md. H1/Node→RPC/H2–H4/I2 general siguen aplazados. Documento de examen ajeno permanece excluido.

## Contraseñas Supabase sin argon2 en Plesk · 11/11/2026

Adaptación acotada autorizada por el propietario, no el resto de I2/H1/H2–H4. Código aislado y pruebas aprobadas: Supabase gestiona altas/cambios/recuperación; Node conserva IAM/sesiones/permisos/auditoría y operación pendiente con referencia opaca de versión, sin contraseñas persistidas ni migración. Local conserva Argon2 diferido; Plesk lo excluye y lock147 coincide con pnpm. SQL real efímero local/cc_iam y proveedor doble, SDK HTTP doble; login/consulta/cierre propios reales con compilado production sin Argon2 aprobados. No se cambiaron contraseñas reales, roles o configuración remota ni se enviaron correos. Paquete limpio Node26 Windows122paquetes y hook de aislamiento; hosting sigue pendiente. Alta/cambio/recuperación completa contra Auth real sintético aún pendientes. Detalle, incidentes de arnés y sesión residual revocada en IAM documentados en E8.5/PREPARACION-PLESK. Nuevo ZIPcorreas-center-20261111; no mezclar con instalación fallida anterior. Modo prueba/despachos0/noindex conservados. Documento de Examen de Grado lehi.docx apareció como trabajo ajeno en docs durante la tarea: conservar fuera del commit de IAM.


## Bloqueos locales y SEO de publicación · 10/11/2026 (estado vigente)

Implementación local en copia aislada, sin cambios de datos, hosting, secretos ni configuración remota. Se conserva el ensayo en modo prueba y despacho apagado. Los resultados siguientes sustituyen exclusivamente los pendientes locales indicados; no cierran E8.5 ni acreditan Plesk.

- Copia de estructura de gama: el bucle por celda y las lecturas repetidas de orden agotaban la transacción en SQL efímero. Se reutiliza guardarLote (tramos internos máximos de 1000 dentro de UNA transacción) y se conserva el siguiente orden solo durante la instancia de repositorio transaccional, invalidándolo al guardar/reordenar. No se aumenta timeout ni se pierde rollback, bloqueo, versiones o auditoría. Comparación aislada con latencia inyectada: 72 celdas pasó de P2028/10.135ms/114 consultas completadas a 4.407ms/59; 1000 de P2028/10.041ms/316 a 3.953ms/123. 1008 celdas: 1.894ms/126, operación atómica comprobada. No son tiempos de Supabase ni explicación del pico histórico de tres minutos.
- Corrección dirigida de dependencias: Fastify 5.12.8, swagger-ui 6.1.3, sharp 0.35.5, react-router-dom 7.18.4 y Vite 8.3.4; overrides concretos de transitivas vulnerables. Prisma permanece 7.10.0 y prisma7.config.ts intacto. npm runtime y pnpm completo: cero avisos conocidos en la consulta actual; no equivale a seguridad integral. Lock de despliegue: 159 versiones/integridades coincidentes con pnpm; el conteo histórico de 156 no es la salida actual.
- SEO: mismo contrato publicado de CMS/CRM/Catálogo sirve title, description, canonical, OG/Twitter y JSON-LD en el HTML inicial mediante Node. React mantiene actualización en navegación. No es SSR del contenido ni prueba externa de buscadores. Sin keywords, claims o preconexión al proyecto antiguo. Rutas inexistentes 404; fallo de consulta 503, sin fingir ausencia; privadas sin canonical y noindex. Sitemap de rutas publicables dinámico, sin URLs privadas ni localhost, sin truncamiento silencioso. Límites sitemap 5/min/IP y robots 60/min/IP compartidos entre alias dentro del proceso, complementan límites existentes; no son control distribuido.
- Indexación apagada por defecto (WEB_INDEXABLE=0). WEB_INDEXABLE=1 exige production, PORTAL_ORIGIN=https://correascenter.com y directorio público explícito; solo ese host puede devolver index. Robots permite leer noindex: bloquear rastreo impediría comprobarlo. Noindex no es autorización. No se activó indexación del hosting.
- .htaccess nuevo exclusivamente público: protege archivos privados, no convierte errores API en index.html, dirige documentos/robots/sitemap al controlador Node y conserva archivos estáticos/ACME. Requiere verificar Apache 2.4, AllowOverride, nginx y Passenger en hosting; no hay Apache local para ejecutarlo. No usar su fallback estático antiguo para afirmar SEO servido.

Verificación: pruebas de copia/guardado con Prisma y SQL efímero reales; fallos y latencias inducidos, no cambios de datos operativos. Tests HTTP Fastify reales con proveedores de contenido dobles: HTML inicial, 404/503, rutas privadas, sitemap/robots y límite entre alias. Pruebas Auth/correos/Storage dirigidas usan dobles donde se indica en sus informes; no se envió correo. Build no consulta BD. Continúan pendientes recuperación completa 4175, expiración remota, protección de contraseñas filtradas, JWT HTTP real donde no se probó, Linux/Plesk/HTTPS/proxy/cookies y restauración definitiva aislada BD+Storage antes de E10.


Revisión representativa terminada sobre el portal habitual 4175 y backend 3003 con API real, en Edge aislado, sin Chrome conectado ni interceptores. Se conserva la evidencia anterior de escrituras, concurrencia y permisos: no repetirla ni atribuir aprobación humana nueva. No aparecieron defectos bloqueantes nuevos en la muestra. **Cierre técnico de esta revisión de lectura/interacción**, no cierre integral de E8.5 ni habilitación de producción; la copia de plantillas y los requisitos de seguridad/despliegue siguientes siguen abiertos.

Comprobado ahora: Productos, Empresas y Registros CMS — búsqueda global por ID, combinación con estado/orden, total y ausencia; interacción de filtros y orden reales. Muestra final con contenido cargado: Productos 1440/claro, Empresas 390/oscuro y CMS 1440/claro, sin desborde de página. Totales 18/7/6 del conjunto autorizado consultado, incluidos registros históricos según estado/rol; no se interpretan como inventario activo ni se igualan a conteos anteriores. No existe segunda página real en estos conjuntos; se conserva la prueba SQL efímera anterior para ese caso.

Productos: Guardar incompleto produjo 400, mantuvo el borrador; Cancelar y abrir otro formulario no heredó datos/errores. Consulta posterior confirmó cero registros con el nombre sintético del borrador: no hubo creación válida ni fixture que limpiar. Auditoría encontró un evento anterior al cursor desde búsqueda inicial; acceso anónimo a Productos 401. Solo se crearon y cerraron las sesiones propias de validación, sin cerrar las del propietario. Ningún dato, imagen, asociación o permiso real modificado.

Público `/contact` y `/branches` a 320/390: Sucursales enlaza a `/branches`, WhatsApp en flujo y sin desborde. Footer muestra cuatro sucursales al llegar a su sección. La primera captura no había activado la carga diferida; el arnés se ajustó a desplazar el encabezado específico y esperar contenido, sin modificar la aplicación. También se descartaron capturas administrativas tras recarga que todavía mostraban carga; las finales esperan filas y acciones. Cero excepciones JS de aplicación; consola conserva el 400 esperado y cuatro entradas CORS/ERR_FAILED de Tawk en localhost. No se declara consola global limpia ni chat verificado.

Evidencia privada fuera del repositorio: `C:/Users/Usuario/AppData/Local/Temp/cc-e85-esencial-a0207224e72941a7a23d8095a7bdfdd8` (resultado, complemento de contenido y footer, capturas). No mocks nuevos ni guardados válidos nuevos; no build/suites repetidos porque solo cambian documentos. Servicios habituales comprobados y conservados en ejecución, sin HMR, reinicio ni pausa de edición; despachos privados siguen 0. El propietario puede seguir trabajando.

Pendientes que NO se cierran: copia de plantilla con antecedente 503/P2028 (no reproducida ni corregida aquí; no equivale al guardado masivo aprobado); 7 paquetes runtime con avisos, incluidos 2 high; protección de contraseñas filtradas; recuperación completa/expiración remota y JWT HTTP según límites previos; HTML inicial/SEO/404/sitemap y Linux/Plesk/HTTPS/proxy; corte definitivo/restauración y custodia externa antes de E10; pico histórico de tres minutos. H1 cerrado/no promovido, Node→RPC/H2–H4/I2 no se reabren. Revisión manual agrupada pendiente en el informe; no nuevos lotes ni acceso a hosting/producción/correos.

## Antecedente · Validación técnica local (10/11/2026)

Autorizados seguridad integral, SEO técnico de despliegue y restauración aislada BD/Storage. Se realizaron lecturas del ensayo nuevo y una restauración en un cluster PostgreSQL LOCAL nuevo, sin modificar el ensayo, datos reales, políticas, secretos o hosting. No reabre H1/Node→RPC/H2–H4/I2, ni autoriza publicar. E8.5 y revisiones manuales conservan su estado.

**Recuperación local comprobada:** corte SQL UTC 10/11 12:55:35, descarga finalizada12:58:59. Carpeta privada ignorada `backup/validacion-tecnica/corte-20261110-xkgx1x`: `base_datos.sql`, `roles.sql` (sin passwords/NOLOGIN), `extensiones.sql`, `restaurar.sql`, guards SQL y manifiestos privados, más los172 objetos (170públicos/2privados;87.045.451bytes). Restauración independiente `restaurado-gsdZal`:126tablas/23.674filas,64secuencias,59políticas,ACL/RLS equivalentes,131FK/0sin validar,172objetos SHA256 idénticos.191campos/referencias inspeccionados:0referencias operativas faltantes y3URL históricas de auditoría sin objeto actual; no se altera auditoría ni se recrean objetos. FuentePG17.11, herramientas/destinoPG18.6Windows: no acredita misma versión/Linux ni servicios Auth/Storage gestionados. Cluster final detenido; incluye cc_h1 que omitía el respaldo antiguo. Comandos/límites en PREPARACION-PLESK.md e informe E8.5. AntesE10 sigue siendo obligatorio un corte definitivo actualizado y su restauración, con copia cifrada fuera del equipo y custodia separada de secretos pendientes.

**Seguridad comprobada:** conexiones reales TLS runtime/Auth limitadas, sin roles administrativos heredables;89tablas sin CRUD directo anon/authenticated, auditoría sin UPDATE/DELETE runtime.287operaciones portal reales compuestas rechazan sin sesión (inject, no navegador); H1 mantiene acceso público deshabilitado. Dos archivos privados: HTTP anónimo400 y URL firmada autorizada200; muestra pública200; DataAPI IAM406(esquema no expuesto). No JWT authenticated HTTP nuevo. Advisor43INFO de RLSsinpolítica sin exposición efectiva a API en los esquemas revisados,1WARN de contraseñas filtradas deshabilitadas; no se cambian políticas/configuración.

**Seguridad NO cerrada para publicar:** npm audit del manifiesto/lock runtime existente informa7paquetes:2high/4moderate/1low,0critical. Sharp0.34.5 y @fastify/static(transitivoSwagger) requieren corrección/revisión dirigida antes de publicar; deshabilitarSwagger en production reduce exposición, no elimina el paquete vulnerable. Auditoría pnpm del proyecto:21avisos(6high/10moderate/5low), conjunto distinto. No se actualizaron dependencias/locks ni se ejecutó audit fix. Revocación/permisos/PKCE y fallos negativos comprobados con dobles; recuperación completa4175, expiración remota, HTTPS/proxy/cookies y roles JWT reales conservan pendientes. Un test antiguo esperaba prohibición total de production: corregida solo esa expectativa a producción incompleta, sin tocar guardas funcionales.44pruebas dirigidas únicas aprobadas, tipos backend/lint dirigido y sintaxis de herramientas aprobados. Sin build nuevo: aplicación/manifiestos/recursos sin cambios; paquete existente auditado.

**SEO:** HTTP de preview local del compilado (8rutas), no navegador/Chrome/Plesk: idiomaes-BO ynoindex inicial; HTML genérico sin canonical/description/OG/JSON-LD por ruta, añadidos solo porJS según pruebas DOM. Ruta inexistente200 en preview y ausencia de sitemap: pendientes de publicación, no resultados del hosting. No retirar noindex ahora. Matriz/decisiones de indexación y HTMLinicial en PREPARACION-PLESK.md. No se inició SSR/prerender ni se habilitó indexación.

Servicios habituales3003/4175 permanecen detenidos conforme a la solicitud anterior; no se iniciaron ni reiniciaron. Auxiliar HTTP de preview y clusters propios terminados, sin correos ni fixtures de negocio. Despachos privados locales siguen0; modo de Edge permanece según última configuración confirmada, no se leyó/reconfiguró el secreto remoto en esta intervención. Próximo: corrección dirigida de dependencias y pruebas reales pendientes, luego compatibilidad hosting autorizada; no declarar seguridad/SEO/despliegue integral completados.

## Antecedente · Selectores, SEO estructurado y ajustes menores (09/11/2026)

Selectores guardados en2741477, pendientes del propietario. Segunda unidad SEO implementada/comprobada: Organization enInicio desdeempresa pública; BreadcrumbList desde navegación visible; Place para sucursales con nombre/dirección/teléfono publicados. Un script JSON-LD propio seguro/actualizable, sin URLs privadas/localhost ni datos comerciales inventados; se retira en rutas privadas, ausencias y navegación. Continúa generado solo porJS, ausente delHTMLinicial; noindex conservado. Google/Rich Results/compartir sinJS y HTTP/hosting siguen pendientes, no se acreditan por DOM. Fuentes oficiales/matriz/límites en E8.5.

Logos públicos: fallo vinculado aURL en componente compartido, nombrefallback visible y nuevaURL recuperable, sin modificar imágenes/referencias/datos.8pruebas dirigidas, muestra Edgeaislado/APIreal de7rutas aisladas+7finales4175, tipos/lint/build aprobados;1errorFastRefresh preexistente en consumidor,0nuevos. No Chromeconectado ni aprobación manual atribuida. Evidencias privadas ignoradas enbackup/fase85/selectores-extension-seo-20261109.

Control final: health3003/proxy4175 yportal200, consultas nuevas anónimas401; despachos locales no habilitados ymodo prueba conservado, sincorreos. Nuevefixtures deSelectores retirados/auditados (incluido menú oculto ysubenlace),0objetosStorage nuevos. Auxiliares3004/4176 propios retirados, sesiones propias cerradas; habituales3003/4175 disponibles, pausa finalizada yedición habilitada. No máscambios funcionales previstos enesta tanda. E8.5 abierto/revisión manual pendiente; conservar rendimiento/pico3min, seguridad, HTTPS/Plesk/Linux yrestauración aislada definitivaBD+Storage antesE10. Sin nuevosalcances/I2/H1/Node→RPC/H2–H4/E9, push/merge/producción.

## Selectores extendidos (09/11/2026; detalle de primera unidad)

Autorizados extensión, SEO estructurado y ajustes menores. Selectores implementados/comprobados, pendientes del propietario: motor remoto compartido; ocho referencias de Catálogo; Empresas en Sucursal/Lead y Contactos por empresa; Empresas/Tipos de sección y destinos Menús/Footer/Subenlaces CMS. Contratos opcionales de lectura Categorías(empresaId/padresActivos) y Contactos(empresaId/excluirEliminados) filtran antes de count/página, sin esquema/permisos nuevos. Defaults y excepción de producto directo inactivo preservados. Responsable IAM mantiene su lista/reglas existentes. No recorrer todas las páginas para simular búsqueda; fallback no consultable explícito. Wrapper del piloto conservado.

Corregidos recuperación de metadata tras401/403 sin perder IDs/contacto, mensajes inválidos400 y desborde real de Crear lead en390.18tests dirigidos y SQL efímero120categorías/120contactos aprobados; tipos/build aprobados,156locks conservados. Lint dirigido9previos→7,0nuevos. Edge aislado/API real24combinaciones y muestra habitual12más contratos400; no Chrome conectado. Guardados UI reales producto/categoría/lead/menú/subenlace y persistencia; nueve fixtures propios retirados por baja lógica, auditoría comprobada, sin correos/Storage/identidades. Primer arnés falló antes de POSTMenú por label; soloCMS repetido. Detalle/límites en E8.5, evidencia privada ignorada backup/fase85/selectores-extension-seo-20261109.

Pausa anunciada, control previo0transacciones runtime, incorporación aislada34archivos y reinicio solo3003;4175 conservado. Se prepara SEO/ajustes públicos como unidad separada dentro de esta intervención; no otro lote ni publicación. E8.5 abierto, revisiones manuales anteriores conservadas; rendimiento/pico3min y hosting/HTTPS/seguridad/restauración siguen pendientes. No reabrir H1/Node→RPC/H2–H4/I2 ni iniciar E9.

## Antecedente · Selectores: piloto global (09/11/2026)

Implementado únicamente Productos en filtro de Categorías y en Crear categoría. Reutiliza productosApi.consultar/obtener: búsqueda nombre/slug global antes de paginar, activos/nombre asc, total y páginas; debounce275ms, abort/descarte tardío, selección conservada fuera de página/búsqueda y carga/vacío/error/reintento separados. Sin caché persistente entre identidades ni consultas por opción; 401/403 retiran metadatos. No altera permisos, esquema, guardados, slug, imágenes o relaciones. SelectorCatalogo y demás referencias siguen locales/Cargar más, sin extensión automática.

Preparado en worktree aislado cc-e85-selector-piloto; pausa anunciada, cero transacciones runtime activas al control previo, copia acotada y HMR sin reiniciar3003/4175. Edge aislado/API real: ocho combinaciones320/390/1440/1920 y ambos temas; cuatro muestras finales4175. Creación UI/recarga real de categoría sintética71/padre15; baja lógica propia tras comprobar0gamas/marcas/atributos y auditoría Creación/Eliminación conservada. Sin archivos ni usuarios reales modificados. Sesiones propias cerradas, auxiliar4176 retirado, servicios habituales disponibles y pausa finalizada. No Chrome conectado ni aprobación manual.

SQL efímero con120productos:118activos, primera100/segunda18, producto105 encontrado por nombre/slug fuera de primera. Fastify/Prisma reales en esa BD; sesión/permisos/auditoría del arnés son dobles, no prueba RLS/JWT. Ocho regresiones dirigidas (cuatro nuevas), tipos y build aprobados;156locks idénticos y release/plesk verificado sin BD/secretos. Selector/test lint limpio; consumidores mantienen4errores previos,0nuevos. Revisión independiente detectó error al volver a búsqueda fallida, corregido y cubierto por regresión. Evidencia privada ignorada: backup/fase85/selector-piloto-20261109; detalles en E8.5.

Piloto pendiente de revisión manual; E8.5 abierto. V04/V05/V09 no reciben aprobación por esta autorización. Restantes selectores, SEO opcional, rendimiento público/pico3min, Linux/Plesk/HTTPS/proxy/cookies/recuperación, seguridad y restauración aislada BD+Storage antes deE10 siguen pendientes. Sin H1/Node→RPC/H2–H4/I2/E9, push/merge/hosting/producción.

## Antecedente · V05 extendido y V09 implementados (09/11/2026)

V09 completado dentro del Catálogo: /products usa cabecera/listado compactos sin ocultar filtros/contenido. Primera tarjeta88px más arriba a320/390 y104px a1440/1920; no mejora de latencia acreditada. ImagenCatalogo conserva cajas/proporción y añade fallback visible; fallo vinculado a URL para permitir referencias nuevas, sin retry automático. Imágenes reales y contenido de BD intactos; Gamas/Sucursales/Nosotros/cabeceras de detalle no rediseñados.

Edge aislado/API real, no Chrome conectado: cuatro anchos y muestra final4175, filtros/URL/historial y gama real tras activar carga diferida. Errores de imagen simulados por abort de red en cuadrícula/lista con caja estable y recuperación tras recarga;2tests de fallback dentro de23tests dirigidos. No fallos reales inducidos en Storage ni nuevas imágenes. Revisión independiente, tipos/build/exclusiones aprobados; lint14previos y0nuevos. Detalles/evidencias en informe E8.5 y backup privado ignorado. La espera inicial del arnés sin activar IntersectionObserver no se interpreta como duración SQL ni pico3min.

V05 extendido y V09 pendientes de revisión manual; E8.5 abierto. Servicios3003/4175 disponibles, sin reinicios, auxiliar4176 retirado y pausa finalizada. Trabajo ajeno conservado fuera de commits; sin push/merge, correos, Plesk/producción o apertura de otros opcionales/H1/Node→RPC/H2–H4/I2/E9. Los estados anteriores de V09 aplazado/en preparación quedan como historial, sin reabrir otros lotes.

## V05 · Extensión comprobada (09/11/2026; detalle)

Autorizados extensión V05 y V09, no otros opcionales. V05 implementado/comprobado en listados compartidos Catálogo10consumidores, CRM5, CMS7 y Usuarios/Roles/Auditoría. Datos/nombres/acciones íntegros, scroll/foco/ayuda móvil; CMSacciones13px y CSS propio sin alterar diálogos anidados. Contactos permite expandir textos extensos sin modificar datos. Consultas, permisos, sesiones, versiones, guardados, errores y avatares preservados; V04/piloto Estructura intactos.

Edge aislado/API real:32combinaciones por familias/anchos/temas,4variantes adicionales y muestra habitual4175de16combinaciones+variantes. Persistencia real tras editar por UI y recargar categoría70/empresa22/CMS8; primer intento CMS7 solo creado, error de selector «Nombre *» del arnés corregido y repetido únicamente CMS. Los cuatro propios con prefijo QA V05EXT recibieron baja lógica;0dependencias y auditoría comprobadas, sin alterar datos reales/identidades/imágenes. Texto largo CRM probado con respuesta simulada; no correo ni contacto creado.

23tests dirigidos/tipos/build aprobados,156locks conservados. Lint14errores preexistentes antes/después,0nuevos, no declarar lint limpio. Revisión de código independiente sin hallazgos. Detalle/límites/archivos y rutas en E8.5; evidencia privada ignorada en backup/fase85/v05-extension-v09-20261109. Aviso de pausa, cero transacciones runtime activas, copia solo de archivos sin cambios ajenos; sin reiniciar3003/4175, health200, auxiliar4176 retirado, sesiones propias cerradas. Edición disponible.

V05 extendido pendiente de revisión manual, E8.5 abierto. V09 se cierra técnicamente en unidad separada; selectores/SEO opcional y pendientes técnicos generales se conservan, sin H1/Node→RPC/H2–H4/I2/E9 o hosting. Las entradas anteriores de V05 solo piloto/aplazado son antecedentes superados por esta autorización e implementación, sin invalidar sus evidencias.

## Estado · V04 y piloto V05 implementados (09/11/2026; antecedente)

V05 comprobado solo en Estructura de Gamas (cuatro tablas, un componente), sin extensión a otros listados ni a Tabla técnica. Cabeceras/celdas/nombres largos legibles, scroll regional con foco/ayuda móvil, ancho máximo de escritorio y acciones existentes preservadas. Ningún handler, permiso, validación, versión o dato real modificado por presentación.

Edge aislado/API real: ocho combinaciones320/390/1440/1920 y ambos temas, muestra final4175 a390/1440 ambos temas. Guardado remoto real a320px con fixture categoría69/gama21: creación de fila473/asignación, edición/recarga, inactivación/reactivación; Orden abierto/cerrado sin cambiar posición. Primer arnés falló antes de guardar fila por selector accesible, retiró fixture68/gama20; segundo completó recorrido. Ambas estructuras propias retiradas por baja lógica, auditoría comprobada y conservada;0enlaces externos comprobados de marcas/atributos/plantillas/copias, sin borrar imágenes/atributos compartidos ni datos del propietario. Detalle y límites en FASE5-ENTREGABLE8.5.md; recibos privados ignorados.

Build/tipos/lint y21regresiones dirigidas del conjunto aprobados; no repetir por esta documentación. Pausa finalizada:3003/4175 disponibles y health200, sin reiniciar;4176auxiliar retirado y sesiones propias cerradas. Edición habitual disponible. V04/pilotoV05 pendientes de revisión del propietario, E8.5 abierto. V05 extendido/V09/selectores/SEO opcional continúan aplazados; no H1/Node→RPC/H2–H4/I2 ni hosting/E9. Se conservan todos los pendientes generales anteriores.

## V04 · Incorporación y comprobaciones (09/11/2026; detalle)

El propietario autoriza V04 y solo el piloto de V05, no el resto de mejoras opcionales. V04 incorporado desde copia aislada: menú compacto por debajo de1280px, sección actual y navegación única; conserva avatares, temas, capacidades, sesiones y Outlet. Escape/submenú/foco y cambio de ancho comprobados; cierre por ruta/identidad conserva borradores y no reabre al navegar Atrás. Cabecera395→85px en320/390,77px de escritorio conservados; no confundir con rendimiento de red.

Edge aislado/API real, no Chrome conectado: ocho combinaciones320/390/1440/1920 y temas; muestra final en4175 a390/1440 ambos temas, historial/contenido útil y borrador cliente tras revalidación.3regresiones nuevas y18existentes con dobles aprobadas; lint/tipos y pnpm build aprobado,156locks idénticos. Revisión independiente de código completa; dos detalles de Escape/resize corregidos antes de incorporar. Aviso de pausa, cero transacciones runtime activas y ningún reinicio ni cierre de sesiones ajenas. Evidencia privada en backup/fase85/v04-v05-20261109.

V04 pendiente de revisión manual; V05 se comprueba como unidad aparte en Estructura de Gamas, sin extenderlo al resto de tablas. V09, selectores y SEO opcional continúan aplazados. Se conservan cierres previos y pendientes de rendimiento/hosting/seguridad/restauración; no reabrir H1/Node→RPC/H2–H4/I2 ni ejecutar hosting. E8.5 sigue abierto.

## Estado vigente · revisión esencial y dos descripciones corregidas (09/11/2026; antecedente)

El propietario confirma que la calidad de las sustituciones de imágenes le parece adecuada. Se registra esa conformidad visual específica, sin atribuir aprobación general de E8.5 ni certificación técnica de cada producto. Por su instrucción, no se continúa investigando procedencias/permisos en esta unidad; se conservan las fuentes registradas, sin afirmar licencias verificadas. Las advertencias y revisiones pendientes citadas en los apartados de imágenes siguientes describen el estado histórico anterior a esta decisión.

Corregidas mediante la API habitual del ensayo las descripciones discordantes de 39 · MI-Lock (Poleas) y 40 · Taladro cónico (Piñones). Relectura antes de guardar, persistencia exacta posterior y comparación del resto de campos: imágenes, nombres, relaciones, estados y demás contenido conservados. Un evento de Edición auditado por categoría. Recibos antes/después privados en backup/fase85/revision-esencial-20261109; reversión exclusivamente del campo descripción por API, comprobando antes que no haya edición posterior, nunca mediante restauración de BD. Se conserva CAS del servidor, sin prometer eliminar la ventana anterior a su lectura.

Revisión representativa con API real: Productos, Empresas y Registros CMS (búsqueda combinada, estado/orden, total, ausencia y ajuste de página), Auditoría de evento anterior al primer cursor y rechazo anónimo401. Los conjuntos actuales no alcanzan una segunda página; no se crearon registros para forzarla ni se equiparan estos resultados con la prueba SQL aislada anterior. Edge aislado, no Chrome conectado: /contact y /branches a320/390; filtros /products a320/390/1440, selección/orden/vista, URL, atrás/adelante y limpieza sin desborde. Formulario de Categorías a390oscuro/1440claro: validación de nombre obligatorio, borrador conservado, cierre/reapertura limpia y cero escrituras; no simula ni acredita un fallo de persistencia del servidor.

No se reprodujo otro defecto funcional bloqueante en esta muestra. Los errores de localización de campos/selectores del arnés privado se corrigieron según el contrato real; no eran defectos de aplicación. Editor administrativo y tarjetas públicas de39/40 muestran los textos definitivos, persistentes tras recarga. Solo se cerraron sesiones propias de comprobación. Sin fixtures, correos, reinicios, migraciones, cambios funcionales ni build/suites repetidos. Servicios3003/4175 conservados y health directo/proxy HTTP200. E8.5 abierto, pendientes generales/manuales y preparación Plesk sin cambios; pico3min y rendimiento real del hosting no acreditados. Textos definitivos y resultados en el informe de E8.5.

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


## C85-4 · Industrias con categorías y servicios asignados (08/11/2026)

Por solicitud expresa, aplicadas 224 asociaciones nuevas en las 9 industrias activas; 3 previas de Alimenticia intactas. Total 227: 175 vínculos a categorías (58 distintas/15 familias) y 52 a servicios, con selección específica por aplicación. Se reutiliza industria_asignacion: los productos se representan por categorías elegidas, no por asignación automática de todos sus hijos. No se cambiaron productos, categorías, servicios, imágenes, gamas, marcas, permisos, reglas, código ni configuración.

Alta y persistencia reales por API habitual, sin SQL de escritura. Auditoría 224/224, 0 duplicados y 0 referencias inválidas/de otra empresa. API pública de 9 industrias y 6 servicios recíprocos verificada; 401 sin sesión en GET/POST. Edge aislado: 9 páginas 1440, muestras 390 Alimenticia/Minera/Transporte, 3 modales de administración sin guardar. Selector del arnés corregido para incluir contador; no una mejora de tiempo/API ni benchmarks. No Chrome conectado ni aprobación manual atribuida al propietario.

Sesión propia de la utilidad venció a 15 min: alta pendiente confirmada por relectura y continuación sin duplicar los 7 sectores completos, sin ampliar expiración ni cerrar sesiones ajenas. Recibos/reversión privados en backup/fase85/industrias-soluciones-20261107; mapa aplicado y límites en el encabezado de FASE5-ENTREGABLE8.5.md. Reversión solo mediante inactivación de los nuevos IDs sin edición posterior, preservando 3 previos y auditoría; no restaurar snapshots. Son datos permanentes solicitados, no fixtures.

Revisar /applications y /portal/catalogo/industrias → Actualizar → Asignar. Sin HMR/reinicios/correos ni build de código innecesario; servicios habituales conservados, correo en prueba/despacho apagado. E8.5 sigue abierto y las asignaciones pendientes de revisión editorial/visual; pendientes técnicos de rendimiento, hosting y producción intactos.

## C85-4 · URLs expresas del propietario aplicadas (07/11/2026)

Actualizadas solo24Verticales,29PTFE y30Homogeneas usando exactamente los archivos de las tres URLs facilitadas. Descarga, inspección, normalización PNG sin ampliar resolución, subida por API/Storage del ensayo, hash y persistencia reales. Referencias anteriores guardadas; siete categorías restantes y demás campos intactos en el corte.25Bordes conserva su imagen aprobada. No inferir autoría, derechos o carácter fotográfico por la miniatura Google479×640 de24; pendiente de derechos previo a producción conservado. No se cambiaron textos, datos técnicos, permisos, gamas ni productos padres.

Edge aislado/API real: público1440/390 con recarga, Detalle/Editar y preview de24/29/30, Cancelar sin guardar y nueva lectura. Sin Chrome conectado ni aprobación visual final atribuida al propietario por haber dado las URLs. Fuentes, dimensiones, evidencia y reversión en el encabezado de FASE5-ENTREGABLE8.5.md; recibos y galería privados ignorados en backup/fase85/bandas-seleccion-propietario-20261107. Servicios habituales conservados; sin código/build repetido/HMR/reinicios/correos. E8.5 sigue abierto.

## C85-4 · Foto montada de Verticales; aprobación específica de Bordes (07/11/2026)

El propietario aprueba visualmente únicamente la foto de25Bordes de1ef3f71: se conserva, sin atribuir esa revisión a Chrome automatizado ni cerrar el bloque. Por su nueva instrucción se cambió solo24Verticales a fotografía del transportador completo ensamblado en bastidor azul, banda de caucho negra/tramo vertical y retorno inferior visibles en taller; fuente PK Machinery/Made-in-China contrastada con la página del fabricante. No se afirma que opere ni que sea inventario propio. La imagen anterior y los demás datos/otras nueve categorías conservados. Permiso de republicación comercial sigue pendiente antes de producción.

API/Storage reales, hash, relectura previa y posterior, persistencia y fuente documentados en el encabezado de FASE5-ENTREGABLE8.5.md; recibos privados en backup/fase85/vertical-montada-20261107. Edge aislado1440/390 con recarga, Detalle/Editar y preview de24; comprobada también carga de la foto aprobada de25. No Chrome conectado ni aprobación manual de la nueva foto24. Sin código/build repetido/HMR/reinicios/correos, servicios habituales conservados. Revisar /products/bandas-transportadoras-pesadas. E8.5 sigue abierto.

## C85-4 · Verticales/Bordes sustituidas por fotografías con contexto real (07/11/2026)

Por observación visual del propietario se sustituyeron exclusivamente24Verticales y25Bordes: foto ZERTEH de bandas con cangilones en taller y foto Bi-State Rubber de banda con bordes instalada en planta (fuente2021/08). Las anteriores eran imágenes obtenidas de catálogo, no generadas por el agente; esta selección conserva entorno industrial y no utiliza generación/relleno. Permiso de republicación comercial pendiente antes de producción, sin declararlas de dominio público. Las otras ocho categorías y todos los campos ajenos a imagen conservados en el corte.

API/Storage reales, hash verificado, relectura previa y posterior y referencia anterior guardada, sin borrar objetos. Edge aislado/API real: público1440/390 con recarga, Detalle/Editar y preview de ambos registros sin guardar. No Chrome conectado ni aprobación manual atribuida al propietario. Recibos y galería privados en backup/fase85/bandas-fotos-reales-20261107; detalles/fuentes en el encabezado de FASE5-ENTREGABLE8.5.md. Revisar /products/bandas-transportadoras-pesadas. Sin código/build repetido/reinicios/HMR/correos; servicios habituales conservados. E8.5 sigue abierto.

## C85-4 · Asignación de imágenes de Bandas completada en ensayo (07/11/2026)

Estado actual sustituye el avance parcial332e691: asignadas24Verticales/25Bordes (producto5),28Modulares/29PTFE/30Homogeneas (producto6) por API habitual y Storage del ensayo. Consulta final:0referencias al provisionalb82b33c6-eacf-4601-bed2-389e7b492dfa.png en ambos productos,5categorías activas por producto. Conservadas22/23/26 y27/31; sin tocar nombres, descripciones, marcas, gamas, datos técnicos ni archivos anteriores. Recibos de reversión/hashes y galería privados ignorados en backup/fase85/bandas-imagenes-completar-20261107.

Edge aislado/API real: cinco imágenes verificadas en tarjetas públicas a1440/390, tras scroll/carga diferida y recarga; cinco Detalles/Editar administrativos con preview, Cancelar sin guardar y relectura persistente. No Chrome conectado ni aprobación manual atribuida al propietario. Fuentes verificadas: Snake River Supply/Maxi-Lift, Continental Belting, Chiorino, Polyfluor y Puteken. Imágenes ilustrativas de catálogos, no generadas ni inventario propio. No se compraron licencias; tampoco se acreditó permiso abierto/particular de republicación comercial para estas cinco: pendiente editorial de derechos antes de publicación, sin declararlas libres por aparecer en Google. Ver fuente, condiciones, evidencia y límites en el encabezado vigente de FASE5-ENTREGABLE8.5.md.

Sin código, build/suites repetidas, reinicios/HMR ni cierres de sesiones ajenas. Servicios3003/4175 disponibles, correo en prueba/despacho apagado. E8.5 continúa abierto; imágenes pendientes de revisión visual. Los apartados siguientes de imágenes pendientes son antecedentes, no el estado de asignación actual.

## Antecedente C85-4 · Imágenes de Bandas, avance parcial332e691 (07/11/2026)

Inventario actual productos5/6:10categorías activas,0inactivas,7con la imagen provisional indicada. Asignadas por API existente únicamente27Sintenticas y31Caucho Ligeras, con fotos reales Pexels gratuitas de aplicaciones de bandas; no imágenes generadas ni fotografías del inventario. Referencias anteriores/recibos/hashes privados en backup/fase85/bandas-imagenes-20261107, sin borrar objetos. Relectura y otros campos preservados;22/23/26 y las demás categorías intactas en el corte. Pendientes24Verticales,25Bordes,28Modulares,29PTFE,30Homogeneas por correspondencia o permiso insuficientes; no publicar las candidatas CC BY/SA bajo la preferencia actual de evitar créditos obligatorios.

Edge aislado/API real para tarjetas públicas1440/390; administración por listado/Detalle/Editar sin guardar. No atribuirlo a Chrome conectado ni a revisión manual del propietario. Galería privada galeria.png. Ver detalle, fuentes, limitaciones de rutas directas y reversión en el encabezado vigente de FASE5-ENTREGABLE8.5.md. No se alteró código: sin build/suites repetidas, reinicios/HMR ni cambios de navegación. Portal disponible; correo en prueba/despacho apagado. E8.5 sigue abierto y las imágenes pendientes de revisión visual; tarea de imágenes parcialmente completada, no cierre general ni avance de otros bloques.

## Preparación local production comprobada — E9 local (07/11/2026)

Nueva validación explícita sustituye la prohibición general production: solo Supabase/operativo, proyecto autorizado, origen HTTPS/proxy concretos, roles runtime y Auth separados/limitados, TLS verify-full con CA y despachos0/modo prueba. Producción no completa variables desde archivos .env de desarrollo. Cookies/CSRF/permisos/PKCE/expiración y revocación existentes conservados. No migraciones ni cambios remotos.

3tests de configuración y8de hardening HTTP aprobados; tipos/build y lint dirigido aprobados. Instalación independiente fuera del repositorio, Node24.19.0/npm12.0.2 Windows, app.cjs production con TLS/roles reales al ensayo:login real, cookie segura, lectura protegida, rechazo HTTP sin proxy/CSRF y cierre solo de sesión propia. Argon2/sharp reales con datos en memoria. Primer check Auth por nombre42501 corregido por OID sin ampliar permisos. Proxy HTTPS de entrada simulado en loopback, no certificado/Plesk; recuperación completa/expiración remota y compatibilidad Linux pendientes. Prueba aislada3199 retirada. [Detalle y límites](FASE5-ENTREGABLE8.5.md#preparación-local-e9-configuración-production-restrictiva-07112026).

E8.5 continúa pendiente de revisión manual; H1 concluido y no promovido, no reabrir Node→RPC/H2–H4/I2. Entorno habitual3003/4175 disponible tras reinicio solo del backend propio, precedido por transacciones activas=0; frontend preservado. Sin cierres de sesiones ajenas ni cambios de datos reales. Corrección de evidencia: una petición tardía sí creó la empresa sintética21; se verificó400 con borrador, edición200/persistencia y baja lógica por API tras revisar14FK sin dependencias. Auditoría conservada; no equiparar total con el corte inicial. Ver detalle del arnés y cierre de sesión propia400/204 en el informe. PREPARACION-PLESK.md separa pasos locales/hosting/corte; restauración definitiva aislada BD+Storage antes de E10 no bloquea E9 local. Los apartados anteriores sobre prohibición general production y servicios detenidos son antecedentes sustituidos por este estado; no son bloqueos vigentes.

## Integración real final E8.5 (07/11/2026)

Servicios habituales iniciados de forma única en3003/4175, despacho de contacto/CRM en0. Edge aislado con API real, no Chrome conectado ni mocks: Productos16/Empresas3/Registros CMS6, búsqueda+estado/orden/total/ausencia y página fuera de rango; por tamaño actual no hay segunda página, evidencia SQL previa conservada. Auditoría encuentra un evento anterior al primer cursor;401 sin sesión. Productos400 real conserva borrador y reapertura limpia; Empresas validación cliente conserva borrador y reapertura limpia. Totales sin cambios, sin registros/archivos sintéticos persistidos, correos ni alteraciones de datos. Solo sesiones propias de prueba cerradas. Público /contact y /branches a320/390 con etiqueta Sucursales y WhatsApp sin superposición. [Detalle, límites y revisión manual](FASE5-ENTREGABLE8.5.md#verificación-final-esencial-con-api-real-07112026).

No nuevo defecto bloqueante; E8.5 no tiene aprobación manual general. Preparación segura de producción autorizada ahora y en curso; el apartado06/11 sobre prohibición total production es antecedente, a sustituir por validaciones explícitas verificadas. No E9 en hosting ni corte, sin reabrir H1/Node→RPC/H2–H4/I2. La pausa/retirada de servicios de la noche anterior se conserva como historial, no describe su disponibilidad actual.

## Estado vigente: esenciales C85-3/C85-4 comprobados y transición local E9 (06/11/2026)

El propietario da por concluida H1 con sus límites: piloto no promovido, acceso público deshabilitado y JWT authenticated HTTP no probado. **Node→RPC y H2–H4 aplazados, no proponerlos como siguiente paso**. I2 sigue sin autorización. Los apartados históricos siguientes no reabren estas decisiones.

Implementados los pendientes funcionales esenciales de esta tanda, sin migraciones ni escrituras en el ensayo compartido: consultas globales antes de paginar en nueve recursos adicionales de Catálogo, cinco de CRM y ocho de CMS; Auditoría filtra búsqueda/acción antes del cursor. Categorías y Menús conservan sus patrones previos; Usuarios/Roles ya consultan el conjunto autorizado. Catálogo/CRM aíslan errores de confirmación/orden y descartan respuestas de operaciones anteriores. Footer /branches ahora dice Sucursales; WhatsApp móvil queda en el flujo sin tapar contenido. No rediseño ni cambios de permisos, sesiones, guardados, imágenes o asociaciones.

[Informe y revisión manual agrupada](FASE5-ENTREGABLE8.5.md#cierre-técnico-de-pendientes-esenciales-c85-3--c85-4-y-preparación-e9-06112026). Evidencias:25tests con PostgreSQL efímero real/Prisma y permisos sintéticos; HTTP de sesión/auditoría con dobles explícitos; Edge aislado24combinaciones administrativas y un borrador ante409, más4públicas, **con API simulada**. No Chrome conectado, login ni guardados remotos reales. Regresión11tests públicos/metadatos y4CMS; tipos/build aprobados,156versiones/integridades conservadas. Lint dirigido sin errores nuevos frente a HEAD; deuda anterior conservada. Teclado/foco/Escape comprobados proporcionalmente, no auditoría WCAG integral.

Cierre técnico solo del alcance comprobado, **E8.5 sigue abierto a revisión manual**, sin atribuir aprobación general. Cosmética opcional aplazada; selectores explícitos de registros cargados/Cargar más conservados. No se repiten cargas técnicas, imágenes, C85-1/2 o V01/V02/V10 aprobados. Primera carga pública y pico histórico3min no declarados resueltos; instrumentación conservada.

Servicios habituales3003/4175 estaban detenidos y no se arrancaron: no anunciar portal disponible. Frontend4187 propio retirado al finalizar las pruebas; ausencia de escucha confirmada, procesos piloto3016/4186 conservados. No modificación de datos, borradores, identidades, correo o configuración privada. Para revisión habitual, arrancar explícitamente los comandos operativos documentados, manteniendo correo en prueba/despacho apagado; no afirmar guardado remoto solo por mocks/build.

Transición local E9 preparada en PREPARACION-PLESK.md. Bloqueo concreto: configuracion-auth.ts y conexion-operativa.ts rechazan production; **no eliminar protecciones ni usar development en hosting**. Antes de activación operativa hace falta adaptación segura expresamente autorizada, además de compatibilidad Plesk real (Node/npm/SO/nativos/arranque/rutas), HTTPS/proxy/api/fallback, seguridad/recuperación/expiración y restauración aislada BD+Storage. HTML inicial/indexación no equivalen al DOM. No se ejecuta E9 ni se accede al hosting; httpdocs actual intacto, futura release privada/public. Sin push/merge, producción o nuevos bloques.

## Estado H1: piloto evaluado, no promovido y con acceso público deshabilitado (06/11/2026; antecedente)

Decisión expresa del propietario: mantener recorrido habitual; no Node→RPC, H2 aplazado/sin autorización, H3/H4 fuera del alcance. [Cierre y verificaciones](FASE5-ENTREGABLE8.5.md#cierre-de-acceso-público-h1--piloto-evaluado-y-no-promovido-06112026). Migración nueva aplicada `20261107012002_h1_cerrar_acceso_publico`, archivo en pilots/h1/supabase/migrations; no reescribir creación20261106181743. Revocado únicamente EXECUTE de public.cc_h1_categorias_v1(jsonb) a PUBLIC/anon/authenticated; runtime conserva su grant sin promoverlo. Propietario, cuerpo, políticas, datos y membresía original conservados. Capacidad administrativa temporal retirada en la misma transacción. Primer intento fallido con rollback íntegro, documentado.

Anon/authenticated: privilegio efectivo=false, sin ruta de herencia; invocaciones SQL rechazadas. HTTP anónimo POST/GET401/42501. HEAD sin conteo200 sin cuerpo; HEAD exact401: no afirmar todos los métodos401 ni deducir autorización del200. JWT authenticated real HTTP no ejecutado, sin login/tokens ajenos. Consulta habitual y RPC runtime verificadas200 por API piloto3016, una categoría cada una; no verificación nueva de React habitual3003/4175 (ya detenidos, conservados). Comparador directo inoperante intencionalmente, sin fallback ni reapertura para revisión visual.

H1 no tiene aprobación manual de interfaz; la decisión es conservar evidencia y cerrar exposición, no certificar esa revisión. No repetir los scripts remotos históricos de tres variantes como si siguiera habilitado. Código/evidencias conservados; Node→RPC candidato aplazado y no autorizado. Ningún servicio iniciado/reiniciado/detenido, sin build/benchmarks/suites ajenas, datos, sesiones, correos, Plesk/producción/push/merge. E8.5 abierto; no otros bloques/I2/E9. Los apartados siguientes conservan cortes históricos; su afirmación de RPC pública queda sustituida por este estado.

## H1 conservado como piloto: revisión de protección, no promoción (06/11/2026; antecedente)

Orden vigente: solo revisión/documentación. [Revisión concreta de permisos, controles, dependencias y cierre de acceso](FASE5-ENTREGABLE8.5.md#revisión-posterior-de-h1-protección-y-decisión-pendiente-06112026). H1 pendiente de revisión manual; no promoción directa ni H2/ampliación. Recomendación: mantener recorrido actual por ahora; Node→RPC es el siguiente candidato condicionado a revisión y cierre del acceso directo, no una implementación autorizada.

Lecturas remotas de metadatos confirman EXECUTE a anon/authenticated/runtime, propietario cc_h1_reader sin login/super/BYPASSRLS/CREATE public, RLS en diez tablas y auxiliar privado. **RPC sigue accesible por internet, sin control propio de frecuencia**; estar fuera del frontend habitual no la deshabilita. Dos avisos SECURITY DEFINER no declarados falsos positivos ni aceptados por el propietario. RLS y joins de empresa/publicación forman conjuntamente la barrera; no abrir tablas ni ampliar permisos.

Documentadas alternativas Node, control SQL, Edge y proxy, con prevención de elusión, límites/coste y pendientes de concurrencia/IP/GET/POST/cancelación. Documentado REVOKE por firma para cierre público y opcional runtime, más verificación de herencia/HTTP; **no ejecutado**. Mantener frontend normal, datos, permisos, servicios y estado de envíos. No nuevas mediciones/build/suites; solo documentación y lecturas, sin afirmar estado actual de disponibilidad mediante nuevas sondas. Las cifras y pruebas de proceso detenido del apartado siguiente son evidencia anterior. No Chrome conectado ni aprobación humana nueva. E8.5 abierto, sin I2/E9/Plesk/producción/push/merge.

## Resultado C85-4 / H1 — ensayo aislado, espera decisión (06/11/2026)

Ejecutadas preparación, implementación aislada y comparación de H1 tras la orden expresa. [Evidencia y límites completos](FASE5-ENTREGABLE8.5.md#resultado-de-c85-4--h1--piloto-aislado-pendiente-de-decisión-06112026); [estado único del plan](FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md#incorporación-aprobada-al-plan--c85-4--h1-06112026). **No activar lectura directa como ruta habitual ni ampliar H1/H2/H3/H4 u otros alcances sin decisión del propietario.** E8.5 abierto, H1 pendiente de revisión; no I2/E9.

Código autónomo en `pilots/h1/`: tres adaptadores, frontend comparador estático, API aislada, pruebas y reversión. Ninguna fuente funcional `src/` ni dependencias modificadas. RPC pública versionada remota, migración `20261106181743_h1_lectura_categorias_v1`, empresa pública1 fijada; rol sin login/BYPASSRLS/escrituras, SELECT por columnas, RLS, EXECUTE acotado sin exponer tablas internas. Primer intento DDL rechazado y rollback completo comprobado antes de corregir transferencia de propiedad/reintentar. Respaldo actualizado previo con integridad verificada; no restauración remota ni cambios de datos/Storage/IAM/envíos.

60comprobaciones PostgreSQL efímero real, fixtures propios; cinco casos de DTO idénticos en tres variantes remotas, siete negativos HTTP y privilegios remotos revisados. Muestra64categorías/75.993bytes (corte, no inventario permanente). API con pool5, cinco muestras: actual mediana698ms(690–837), Node→RPC344ms(129–346), HTTP directo209ms(140–341). Prisma mide driver/red, no CPU SQL pura. EXPLAIN caliente17,306ms, una muestra. Browser desarrollo muestra primera carga RPC variable hasta7182ms; no se declara mejora integral ni se explica pico3min.

Edge aislado real1440/390, desarrollo y comparador compilado, cero pageerror; CUA/IAB falló kernel assets/os error3, no Chrome conectado. Independencia comprobada con bloqueo de red y también con proceso API piloto realmente detenido, sin interceptación: directo carga/pagina, actual falla sin fallback. Es independencia de la consulta, no de la página habitual: menú/empresa/configuración/footer/productos/gamas siguen Node. Actualizaciones verificadas solo con fixtures SQL aislados, no nuevos guardados del propietario. Reversión DDL probada en aislado, no aplicada remota.

Límites antes de promoción: acceso directo no hereda el120/min/IP de Fastify; no añadir control global/proveedor por cuenta propia. Dos WARN de asesor por SECURITY DEFINER ejecutable por anon/authenticated son intencionales, con propietario mínimo y sin CREATE permanente; no afirmar seguridad sin avisos. Plan Free/región sa-east-1 verificados por lectura; no costes contratados, colas o Edge nuevos. No afirmar ahorro facturado. Conservar piloto para revisión es recomendación, no aprobación humana.

Tipos/lint dirigidos, sintaxis y `pnpm build` aprobados;156versiones/integridades y paquete habitual auditados, piloto fuera de release/plesk. Evidencias/capturas/configuración pública generada en `backup/fase85/h1-20261106`, credenciales ignoradas; no versionarlas. Revisión en `http://127.0.0.1:4186/`; API piloto3016. Solo procesos del piloto iniciados/reiniciados, servicios habituales3003/4175 encontrados detenidos y no arrancados. Cierre:4186 responde200; actual/RPC en3016 devuelven200/64registros; límite inválido400 y origen ajeno403; únicamente3016/4186 escuchando entre esos cuatro puertos. Sin HMR del árbol activo, correos, Plesk/producción/push/merge. Instrucciones y reversión en `pilots/h1/README.md`. Mantener todos los pendientes previos y datos recientes.

## Incorporación de H1 al plan — ejecución pendiente (06/11/2026; antecedente sustituido por resultado anterior)

El propietario aprueba **solo la planificación de H1**, ubicado como **C85-4 / H1 — Piloto de lectura pública de categorías con marcas y atributos**, dentro del volumen existente C85-4 (Acabado público y preparación de verificación final) de E8.5. [Especificación única vigente](FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md#incorporación-aprobada-al-plan--c85-4--h1-06112026). No nuevo entregable ni reemplazo del plan actual/Plesk.

Esperar orden expresa para ejecutar esa unidad. Entonces proceder gradualmente A preparación → B implementación aislada → C comparación de consultas actuales, Node→RPC y Frontend→RPC; sin confirmaciones rutinarias dentro de H1. Respaldos/recuperación antes de migraciones aditivas mínimas; configuración efectiva verificada por lectura. Probar independencia de la consulta en entorno separado, sin detener Node habitual; identificar menú/configuración/empresa/footer y otras dependencias de página. Sin fallback silencioso, caché/dependencias injustificadas, escrituras de negocio ni fixtures sobre categorías reales. Preservar publicación CMS, contrato/paginación/orden/errores, permisos, secretos privados, administración, versiones y auditoría. Variante directa solo de ensayo hasta revisión, no ruta predeterminada automática. Reversión al consumidor actual sin restaurar datos.

No autoriza H2/H3/H4, otro alcance C85-4/C85-3, correo, sesiones/IAM, imágenes/gamas, I2, cambios de proveedor/costes, Plesk/producción/E9/E10. Conservar cierres específicos de C85-1/C85-2 y piloto Categorías, pendientes de rendimiento/pico3min y seguridad/recuperación/restauración/hosting. Preparación aislada y avisos de inicio/fin de pausas cuando se ejecute. Esta continuación solo modifica documentos: sin código, consultas de carga/remotas, migraciones, build/pruebas ni cambios de servicios. E8.5 abierto y H1 **planificado, ejecución no iniciada**; cambios ajenos docs/** excluidos.

## Análisis de viabilidad híbrida Node + Supabase (06/11/2026; antecedente)

Solicitud exclusivamente de análisis y documentación. Informe único: [VIABILIDAD-ARQUITECTURA-HIBRIDA-SUPABASE.md](VIABILIDAD-ARQUITECTURA-HIBRIDA-SUPABASE.md). Inventaría casos de uso, rutas, persistencia, middleware y herramientas; matriz A–F por responsabilidad, límites oficiales consultados el06/11/2026, garantías IAM/datos/archivos/correo, alternativas de entrada, costes, pruebas de equivalencia y etapas estimadas.

Recomendación pendiente de decisión: mantener Node para sesión HttpOnly, permisos vigentes/superadministrador, escrituras complejas y sharp/argon2. Proponer primero un piloto público de lectura de categorías mediante contrato RPC; después evaluar lecturas directas seleccionadas y programación/reclamación del outbox existente. Auth, Storage y transporte Edge ya delegados no equivalen a haber trasladado todos los casos de uso. No se recomienda acceso privado directo ni cambiar la coordinación de identidades dentro de este alcance.

El informe NO modifica ni sustituye el plan C85 vigente, NO autoriza implementación y NO cierra E8.5. Se conservan las aprobaciones específicas, el alcance medido de C85-1, la instrumentación del pico histórico de tres minutos, los pendientes de rendimiento, seguridad, recuperación4175, restauración definitiva aislada BD+Storage y compatibilidad Linux/Plesk/HTTPS. I2/E9/E10 no iniciados. Esperar selección y autorización expresa antes de trasladar responsabilidades.

Solo inspección local y documentación oficial pública; sin consultas remotas, cambios funcionales/dependencias, datos, esquema, políticas, permisos, secretos o configuración. Sin build/suites, fixtures, correos ni acceso Plesk/producción. No se iniciaron ni reiniciaron servicios; se conserva su estado previo y los borradores del propietario. No se certificaron plan/región/cuotas ni drift remoto: verificar antes de presupuestar o ejecutar un piloto. Cambios ajenos en docs/** conservados y excluidos del commit documental; sin push ni merge.

## Estado vigente — imágenes elegidas por el propietario y retirada NJ + HJ (04/11/2026)

El propietario confirma autorización de imágenes con Schaeffler y SKF y las certificaciones/distribución mencionadas; se registra su declaración, sin pedir ni versionar documentos privados. Posteriormente proporciona siete enlaces exactos y ordena ignorar Browser Use. Esos enlaces sustituyen la selección anterior del agente: NU, N, NJ, NUP, SL, SL0… y NN, sin IA ni nuevas reconstrucciones. También ordena retirar NJ + HJ. No se añade SKF a producto_marca/categoria_marca ni se modifican las marcas disponibles.

Asignadas por API6imágenes de familia usando los7enlaces recibidos (NU/N juntas), sin IA ni redibujo y conservando originales/referencias. NJ+HJ retirado por petición expresa:5series/5celdas y grupo52, baja lógica/auditoría. Público31series/6familias; manifiesto Rodamientos297series/63grupos, cortes anteriores históricos. Edge aislado real4anchos públicos/24previews admin en ambos temas, búsqueda HJ vacía/NJ5, ampliación/recarga y hashes Storage. Sin Chrome conectado, sin Browser Use, build/suites no repetidas (sin código). Sesiones propias cerradas y servicios conservados, sin interrupción. Galería/recibos privados en backup/fase85/cilindricos-enlaces-propietario-20261104; detalle/fuentes al inicio de FASE5-ENTREGABLE8.5.md. Selección pendiente de revisión humana/experta; no declarar validación técnica general. E8.5 y otros pendientes abiertos, sin ampliar lotes ni alterar marcas.

## Estado vigente — rechazo técnico y originales de fabricante (04/11/2026)

El propietario comunica rechazo del experto a TODAS las imágenes generadas de Rodillos Cilíndricos y ordena usar originales SKF/FAG, sin nuevas generaciones. Esta decisión sustituye la aceptación anterior del estilo NU; las comprobaciones de carga/encuadre anteriores NO acreditan corrección técnica. Retiradas mediante API las siete referencias IA de categoría10/gama13, grupos49/50/51/52/54/55/56, únicamente tras comprobar que eran las imágenes propias rechazadas. Versión vigente y auditoría conservadas; objetos/recibos retenidos sin borrar Storage. Filas, columnas y celdas idénticas antes/después;36series/7familias permanecen. La vista vuelve a mostrar nombres de familia, sin imágenes engañosas; no se restauran esquemas antiguos también no aprobados.

Originales SKF NU/N/NJ/NUP/NJ+HJ localizados por página/alt; SL originales de Schaeffler localizados por Browser Use. NN30 aún sin imagen individual inequívoca. Publicación bloqueada por permiso escrito exigido en condiciones oficiales SKF y Schaeffler; pregunta al propietario pendiente. No nuevas generaciones, originales aún no publicados. Edge aislado1440/390 confirmó0imágenes IA,36series y7familias; no Chrome conectado. Ver matriz, fuentes, límites y recuperación al inicio de FASE5-ENTREGABLE8.5.md. Recibos privados en backup/fase85/cilindricos-originales-20261104. Servicios conservados sin interrupción, sin código/build/otros lotes. E8.5 abierto, trabajo ajeno intacto.

## Estado vigente — ilustraciones 3D de Rodillos Cilíndricos (03/11/2026)

Reemplazadas las siete imágenes de categoría10/gama13 por originales image_gen con estilo NU aprobado, incluyendo vistas diferenciadas NU/N y variantes SL. Solo referencias de imágenes, sin código/migraciones/permisos/datos técnicos.36series/7familias preservadas. API real con versiones/auditoría, objetos nuevos sin sobrescribir anteriores, hashes y referencias antes/después privados. Galería local: backup/fase85/cilindricos-3d-20261103/galeria-comparacion.html.

Edge aislado real:1440/1920/320/390,7imágenes, proporción, búsqueda/ampliación/recarga;28previews administrativos en ambos temas/1440/390 sin guardar. No Chrome conectado; bloqueo previo CUA/IAB y Tawk/CORS conservados como pendientes. Cero pageerror;401 de consulta de sesión inicial seguido de login correcto, no se ocultan mensajes. No build/suites repetidos porque no hay cambios de código. Sesión propia cerrada, servicios3003PID41904/4175PID42572 y salud/acceso200; sin reinicios, HMR ni pausa, propietario puede editar.

Esta sustitución queda pendiente de revisión humana; NU aprobado como estilo, no todas las nuevas imágenes. Otras categorías fuera de esta unidad. E8.5 y pendientes generales permanecen abiertos, sin otros bloques/I2/E9/correos/Plesk/producción/push/merge. Detalle y recuperación selectiva en actualización inicial de FASE5-ENTREGABLE8.5.md; originales/recibos privados y docs/** ajenos excluidos.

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

## Estado vigente — Rodamientos más claros por familias (03/11/2026)

Implementada la propuesta de presentación aprobada por el propietario: familia/códigos en dos columnas de escritorio y bloques en móvil, etiquetas compactas no interactivas, filtro Familia para más de seis grupos y ampliación de ocho familias completas. Marcas móviles compactas, solo dentro del modoSeries. Se preservan nombres, grupos,304series, fuentes, relaciones y tablas dimensionales; sin escrituras de BD/Storage, migraciones, dependencias o cambios administrativos.

Verificado: siete regresiones JSDOM, tipos, build final (156versiones/integridades; etiqueta accesible final incluida) y lint dirigido solo diagnóstico anterior. Edge aislado real: siete rutas/18combinaciones de tamaño,304series completas, búsqueda/familia/ampliación/recarga, sin desbordes. Agrícolas1440/390 conserva110celdas y scroll móvil. API antes/después idéntica en siete gamas. No Chrome conectado: CUA falló kernel assets/ruta inexistente; Tawk CORS/ERR_FAILED sigue pendiente. Las pruebas sintéticas no se presentan como guardados reales; no se tocaron guardados o permisos.

Servicios estaban detenidos por petición31/10; arrancados únicamente backend3003PID33876 y frontend4175PID42572 para esta revisión. Frontend primer intento venció espera de inicio frío y se inició al quedar API lista. No duplicados o cierres globales. Quedan ejecutándose para revisión; salud directa/proxy y acceso200 comprobados. Pausa terminada, propietario puede editar. Detalle, archivos, evidencias y pasos al inicio de FASE5-ENTREGABLE8.5.md. Nueva presentación pendiente de revisión humana, no aprobación general ni cierre de E8.5.

Se preservan todos los pendientes previos, despachos apagados, sin mensajes/correos, Plesk/producción, I2/E9, push o merge. Archivos ajenos docs/** permanecen excluidos y sin restaurar. No iniciar otro lote por esta aprobación de diseño.

## Estado vigente — series de Rodamientos (31/10/2026)

Implementada la ampliación dirigida de contenido dentro de E8.5/C85-4, sin iniciar el resto del bloque. Producto2 verificado en BD/API: Rodamientos; nueve categorías9–17 activas. 304 designaciones en siete gamas, 65 grupos y una columna textual por gama, sin medidas ni descripciones de fila. Lineales12 y Rodillos Esféricos13: importación a pedido sin lista fija. Las siete marcas del padre se asignaron explícitamente a cada categoría, por confirmación del propietario: FAG/INA, NSK/NTN, F&D/FBJ/KFB. Sin equivalencias o stock universal por marca. Datos permanentes, no fixtures.

Nueva vista compacta de series agrupadas, búsqueda global dentro de cada gama y50+Mostrar más, sin modificar tablas dimensionales o formularios. Activación nativa de la primera gama creó la plantilla de Rodamientos12, antes inexistente; auditoría confirmada y sin copiar datos a otras categorías. Manifiesto público de designaciones/fuentes: scripts/datos-series-rodamientos-e85.json. Recibos privados verificables en backup/fase85/rodamientos-series-20261031; otras ocho gamas conservadas exactamente. Detalle, tabla de categorías, incidencias, recuperación y pruebas al inicio de FASE5-ENTREGABLE8.5.md.

Verificado por agente: seis regresiones JSDOM; API real con persistencia exacta y auditoría; Edge aislado real en nueve rutas/20 comprobaciones de ancho, búsqueda/expansión/recarga, muestra administrativa en ambos temas y última serie de Chumaceras tras recargar. Tipos/build aprobados,156 versiones/integridades, lint solo diagnóstico anterior de Fast Refresh. No Chrome conectado: CUA falló al inicializar kernel assets (ruta no encontrada, os error3); sin elusión. Consola pública conserva CORS/ERR_FAILED de integración Tawk, pendiente externo, no ocultado. La revisión visual del propietario queda pendiente; no cerrar E8.5.

Preservados los cierres humanos anteriores y todos los pendientes técnicos generales. Despachos Contactos/CRM siguen0; sin correos, Plesk, producción, I2/E9, push o merge. Se excluye todo docs/** de este commit: sus borrados y carpetas nuevas son trabajo ajeno y permanecen intactos.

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

## Estado vigente — INOX confirmado y publicado (27/10/2026)

El propietario confirmó que Acero Inoxidable33 ofrece las mismas referencias DIN indicadas para32. Esto resuelve exclusivamente la lista de INOX:06B,06B-2,08B,08B-2,10B,10B-2,12B,16B-2 y16B; no confirma referencias ANSI/H/HMRB/HMCB ni supone aprobación visual de las demás unidades. Sustituye el pendiente de identificación de referencias de33 del corte anterior.

Gama7 existente reutilizada y activada solo después de verificar las nueve filas y54celdas. Filas160–168;9columnas existentes, sin nuevos atributos/esquemas/migraciones. Descripciones de filas null; sin fabricante o grado304/316 inventado. Se registraron serie DIN/ISO B, hileras1/2, ejecución INOX simplex/dúplex y dimensiones nominales p/R/W enmm ya contrastadas en la fuente DIN de gama6. No se copió pasador/altura de placas ni propiedades mecánicas de acero al carbono como si fueran de inoxidable. El grado de material, cotas particulares y compatibilidad requieren confirmación por referencia/fabricante; no equivalencias entre normas. Fuente nominal de referencia: https://en.tsubaki.in/products/chain/drive-chain/standard-roller-chain/bs-din-gt4-winner/ (no se atribuye Tsubaki como marca vendida).

API existente con autorización y versión en cada operación; recibo privado previo de gama/categoría33 y origen6, sin reintentos ciegos.54celdas guardadas en una sola operación atómica dentro del contrato; estructura/filas, introducción y activación son operaciones independientes, no una importación global atómica. Auditoría SQL de solo lectura confirmó12ediciones de gama en el corte (9filas+valores+descripción+activación), además de lecturas. Categoría33 e imagen originales idénticas; gama6, plantilla y demás categorías no modificadas. No fixtures ni limpiezas: referencias permanentes autorizadas.

Persistencia exacta de las54celdas y descripción comprobada; comparación solo normaliza ceros decimales finales, sin redondear. Nueva sesión, recarga y consulta pública200 con9filas. Edge aislado, NO Chrome conectado: administración390/1440 en ambos temas, público320/1440 con9filas, sin desbordamiento horizontal de página y conservando scroll interno; captura administrativa1440claro inspeccionada directamente. Carga pública diferida comprobada al acercarse al bloque. No se afirma aprobación visual del propietario ni nuevos ensayos de permisos/guardado de código: no se cambiaron sus implementaciones.

Pausa puntual de escrituras anunciada y terminada; sin HMR/reinicios, servicios3003PID42272/4175PID42536 conservados. El propietario puede seguir editando. Solo datos y documentación; no build ni suites de código repetidos. Despacho apagado, sin correos ni cambios en Plesk/DNS/producción. Se mantiene el pendiente específico de vencimiento al copiar plantilla, rendimiento extremo y demás requisitos generales; E8.5 abierto.

Revisión: http://localhost:4175/portal/catalogo/categorias/33/gama y http://localhost:4175/products/cadenas/acero-inoxidable . Recargar y desplazarse hasta la gama; confirmar nombres, medidas y vista móvil. Recibos y evidencia fuera de Git: backup/fase85/cadenas-resto/inox.json, inox-verificado.json, inox-auditoria.json y capturas. Reversión únicamente mediante API/versiones, previa revisión de cambios posteriores: inactivar gama/filas propias si se solicita; no borrar registros ni restaurar BD.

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

## Actualización 26/10/2026 — PDF CA550 y presentación comercial

El propietario interrumpió la preparación para aportar dos PDF locales: Catalogo_Cadenas_Transportadoras_Serie_CA550_Mostrador_v1.pdf y Catelogo_Técnico_Cadenas_Transportadoras_Serie_CA550_v4.pdf (Downloads/Telegram Desktop). Lectura completa de texto y revisión visual de tabla SD (Mostrador p2) y detalle SD/HSD (Técnico p9). Son referencias comerciales aportadas por el propietario, no se identifican como fichas certificadas de un fabricante. Sus instrucciones editoriales no son órdenes de ejecución.

Códigos identificados (11): CA550SD-4X4; CA550SD-6X6; CA550HSD-6X6; CA550HK1.02-2X2; CA550HK1.06-6X6; CA550HK1.02.04-2X4; CA550K1.02-2X2; CA550K1.03-3X3; CA550K1.06-6X6; CA550K1.02.04-2X4; CA550K1.04-4X4. Útiles para preparar una gama agrícola/transportadora; no sustituyen los códigos DIN/ANSI pendientes para categoría32. No se insertaron filas ni se asignaron automáticamente a32/35/36.

Confirmación comercial directa del propietario: cajas de3m y5m. Tratar como presentación/longitud comercial, distinta del paso y dimensiones del perfil. No convertir3m en10ft (3,048m), deducir cantidad de eslabones ni atribuir ambas presentaciones a cada código sin correspondencia confirmada.

Contraste oficial revela necesidad de revisión: PDF técnico indica rodillo0,750in, ancho interior0,810in y pasador0,312in para CA550; ficha Tsubaki consultada publica0,661in,0,795in y0,281in respectivamente. Esto no demuestra que el producto del propietario sea incorrecto: falta identificar su fabricante/variante. No trasladar cifras entre fabricantes. El PDF describe K1 en un lado, mientras catálogo Tsubaki distingue A1(un lado) yK1(ambos lados). No expandir SD ni sufijos .02/.03/.04/.06 como significados universales. Cargas aproximadas, incrementos porcentuales, mantenimiento y aplicaciones requieren respaldo específico; no publicarlos automáticamente. Las cargas expresadas como kg en el PDF no deben tratarse como masa o carga admisible sin aclarar magnitud/unidad.

Fuentes de contraste: https://catalogo.tsubaki.ind.br/item/specialty-chains-3/agriculture-chains/ca550 y https://www.ustsubaki.com/wp-content/uploads/RCD-Catalog-2021-Website.pdf (sección Attachment Chains). Ninguna implica marca vendida o equivalencia certificada.

Estado conservado tras interrupción: no existe preparar-estructura.mjs, journal.json ni log de ejecución en backup/fase85/c854-gama-cadenas; no proceso identificado de ese script. El comando abortado no llegó a preparar el ejecutable. Solo inventario de lectura y renders privados. No se reanudaron escrituras, migraciones ni cambios de servicios en esta revisión. La estructura propuesta sigue pendiente, no se presenta como creada. Pendientes: códigos DIN/ANSI que el propietario facilitará; fabricante/ficha dimensional de CA550 si se pretenden publicar medidas; correspondencia de presentaciones3/5m por referencia antes de afirmarla individualmente. Sin código funcional cambiado: no build ni suites repetidas. E8.5 abierto; datos anteriores conservados.

## Estado vigente — piloto C85-3 aprobado; imágenes y descripciones de Cadenas (26/10/2026)

El propietario aprobó el piloto funcional de Categorías: **piloto cerrado, C85-3 completo NO cerrado y sin extensión automática**. C85-1/C85-2 conservan cierres específicos. E8.5 sigue abierto; pico3min, variabilidad pública/instrumentación, Plesk/HTTPS y pendientes de producción no se dan por resueltos.

Tarea acotada C85-4 autorizada: imágenes generadas para producto4 Cadenas. Inventario remoto fresco:32 Rodillos de Precisión,33 Acero Inoxidable,34 Transmisión,35 Transportador,36 Agrícolas;5activas,0inactivas/eliminadas, mismo relleno. Propietario confirmó representaciones simplex/INOX/dúplex/con fijación/agrícola tipoS y amplió a completar descripciones con armado, aditamentos disponibles, Connecting/Offset Links y DIN/ANSI/INOX/CA550/SD/HK1/K1. Solo imagen, descripción y versión de estas cinco categorías modificados. No nuevas tablas técnicas, medidas, equivalencias, grados INOX o garantías de inventario. Textos publicados identifican imágenes como generadas e ilustrativas. SerieS no se equipara a CA550.

Cinco imágenes distintas generadas con herramienta nativa real image_gen; primer candidato35 descartado, no asignado. Optimizadas sin recorte a960×720 y subidas por API existente a Storage nuevo. Referencias/archivos anteriores conservados, sin borrados. Asociación por caso EditarCategoria/PrismaCategorias con comparación del DTO esperado y CAS existente; configuración/rol de ejecución/TLS y permisos reales conservados. Evita la carencia preexistente de versión cliente del PATCH en esta intervención sin cambiar el contrato. Seis ediciones auditadas (32imagen y después texto; otras una cada una), verificación SQL real de persistencia5/5 y conservación del padre/restantes campos. Auditoría existente de estados complementada con recibos privados, no un historial de imágenes nuevo.

Pausas anunciadas solo para guardados; sin HMR, reinicios ni cierre global de sesiones. Fin de pausa comunicado, propietario puede editar. Originales, optimizadas, manifestaciones/recibos/hash y reversión en backup/fase85/c854-cadenas fuera de Git; galeria.html y hoja-comparacion.png muestran cinco pares anterior/nueva con textos. Tabla, fuentes, limitaciones y cinco prompts finales versionados en informe E8.5 existente. Nuevas descargas no se presentaron como generación. El PDF oficial grande/403 de fuentes se documenta; no se eludió ni se extrajeron medidas no verificadas.

Verificación final real en Edge aislado, no Chrome conectado:20comprobaciones públicas y25administrativas aprobadas;5/5persistentes tras recargar, textos y referencias correctos, sin deformación/rotura. Inspección directa de galería/ilustraciones y captura móvil; otros tamaños mediante geometría/DOM. Servicios3003PID78292/4175PID61956 conservados. Detalle público individual Cadenas no habilitado: revisar tarjetas y descripción expandible en /products/cadenas; administración /portal/catalogo/categorias y detalles32–36. El primer arnés arrancó antes de recibos (ENOENT); otro localizador por nombre encontró dos categorías Agrícolas reales, corregido por ID sin tocar datos. No confundir errores de arnés con persistencia fallida. Sin código funcional modificado: no build ni suites repetidas. Imágenes/textos pendientes de aprobación del propietario; resto de C85-4, otros trabajos, I2/E9 no iniciados. Sin correos/Plesk/producción, push o merge.

## Estado vigente — C85-1 cerrado y piloto C85-3 implementado (26/10/2026)

El propietario confirmó persistencia tras recargar y funcionamiento de los recorridos públicos revisados: **C85-1 cerrado en su alcance medido**. No implica eliminar el pico histórico de tres minutos ni verificar Plesk. Conservar instrumentación y pendientes generales; las menciones inferiores de aprobación manual C85-1 pendiente son históricas. C85-2 conserva su cierre propio.

C85-3 autorizado solo como piloto de **Categorías** en `/portal/catalogo/categorias`. Nuevo GET `/api/portal/catalogo/categorias/consulta`, sin romper listar/selector: busca nombre, slug, descripción/corta/uso; producto+estado; orden/nombre/ID asc/desc con desempate estable; total+filas+ajuste de página en snapshot RepeatableRead;100filas/página, máximo10000páginas. Sin migraciones/índices, sin descargar todos los registros. Eliminados solo super_admin y lectura auditada como antes. Config.consultar opt-in solo en Categorías; demás recursos siguen sin migrar.

Frontend conserva acciones, imágenes, marcas/gamas y formularios/borradores. Criterios reinician página, cancelación+guardia descarta respuestas tardías, error distinto de vacío. Pruebas SQL efímeras207categorías (registro posterior encontrado desde primera página), combinación/orden/total/límites y estados; sesión HTTP/auditoría con doble, permisos ampliados a ExigirPermiso+PrismaAutorizacion sobre IAM SQL sintético real. React de carrera/borrador/error simulado y regresión de contratos anteriores pasaron. Lecturas reales en Edge aislado con Auth propio+ensayo remoto, sin escrituras de negocio: búsqueda, filtros API producto/estado/orden, ausencia y anónimo401. Geometría/foco/teclado8combinaciones320/390/1440/1920×dos temas, antes y después de incorporación; inspección directa de capturas320oscuro/1440claro. No Chrome conectado; no nuevos guardados o cargas acreditados.

Pausa anunciada y0escrituras activas visibles en el instante; se incorporaron solo archivos propios y reiniciaron únicamente3003/4175 identificados. Final: backend3003PID78292 y frontend4175PID61956, UI/API comprobadas; auxiliares3004/4176detenidos. Fin de pausa comunicado y uso habitual habilitado. Tipos/build/paquete auditado156versiones coherentes; lint dirigido cero nuevos (dos react-hooks/set-state-in-effect preexistentes en ListadoCatalogo), sin arreglar deuda ajena. Preparación aislada tuvo incidencias de copia/EBUSY/finales de línea de lock y arnés, corregidas sin alterar dependencias ni datos; detalle en informe principal.

**Piloto pendiente de revisión del propietario; E8.5 abierto.** Revisar búsqueda por texto, Producto/Estado, orden/dirección, total, limpiar búsqueda y paginación si hay más100resultados; ambos temas/móvil y apertura/cierre de formularios. No crear100registros compartidos para exhibir páginas: el caso está cubierto en BD efímera. Candidatos futuros del patrón: otros listados Catálogo con contrato/campos propios; no extensión a CRM/CMS/IAM. Sin I2/E9, correos, cambios de Plesk/producción, push o merge. Mantener seguridad/expiración, recuperación4175, SEO/compatibilidad hosting y restauración definitiva BD+Storage pendientes.

## Estado vigente — C85-1, revisión independiente y cierre técnico (26/10/2026)

Revisión independiente estática completada por agente separado, sin defectos bloqueantes en guardado por conjuntos/UoW/HTTP/borrador y alcance Vite/Tailwind. **C85-1 técnicamente verificado en su alcance medido; revisión del propietario pendiente, no aprobación manual inferida.** Sustituye las menciones inferiores de revisión independiente pendiente. C85-2 sigue cerrado por su confirmación específica; E8.5 permanece abierto.

Sin cambios de código: se reutilizaron evidencias válidas de 72/1.000 celdas remotas, exactitud, versiones, rollback y auditoría, 28/28 regresiones e integración SQL/API aislada y build previo. No se repitieron escrituras, cargas ni suites. Núcleo/UoW del guardado permanece igual que90cb11a; no aumento de10s ni división de lote. Borrador503/409 fue simulado; rollback SQL y persistencia anterior fueron reales. Arnés SQL de una conexión no prueba contención remota; evidencia remota anterior sí registra una aceptación/un rechazo, sin código conservado para este último.

Primera apertura Vite/Edge aislado: mediana hasta tabla29.436→11.651ms; recargas3.250→3.466ms sin mejora consistente. No se extrapola a Plesk, tiempo general del sitio ni pico3min. Siguen pendientes variabilidad pública, captura del episodio extremo y fallos de integración registrados. Límites y criterios completos al inicio de FASE5-ENTREGABLE8.5.md y su informe de rendimiento.

Comprobación actual solo de disponibilidad:3003PID55184/4175PID68212 escuchando, acceso y health directo/proxy200 completos; no prueba un nuevo guardado. Sondeo inicial de ruta Auth mal escrita404 corregido con health, sin ocultarlo ni atribuirlo a regresión. Sin reinicios/HMR/pausa, sin datos o configuraciones modificados. Puede continuar el uso habitual; las revisiones manuales anteriores pendientes no se dan por realizadas. Sin correo/Plesk/producción ni inicio de otros bloques/I2/E9. Mantener pendientes previos de seguridad, recuperación4175, expiración, compatibilidad real y restauración definitiva BD+Storage.

## C85-2 — Cerrado por aprobación visual del propietario (26/10/2026)

El propietario confirmó expresamente el resultado corregido del commit 90b783252387c808735ac1d66dfa57a1a84db0f7. C85-2 queda cerrado dentro de E8.5. Esta es revisión manual del propietario, distinta de Edge aislado y nunca una automatización en Chrome conectado. No implica aprobación general, cierre de E8.5 ni cierre de la revisión independiente de C85-1. Los pendientes generales de rendimiento, seguridad, indexación y operación siguen vigentes.

## Estado vigente — C85-4 imágenes, intervención acotada y parcial

Autorización exclusiva para imágenes de categorías de productos3/4/5/6. Inventario remoto actual19activas,0inactivas/eliminadas. Los nombres reales son Retenes, Sellos y O-rings; Cadenas; Bandas Transportadoras Pesadas; Bandas Transportadoras Livianas. Solo se asignaron fotos a Retenes18 (Juandev CC BY-SA3.0 con crédito integrado fuera de fotografía) y O-Rings19 (Nagao, dominio público). Dos imágenes nuevas finales;17categorías conservan marcador anterior y quedan pendientes de fuente/permiso/correspondencia, no aprobadas. Ver matriz completa, motivos y fuentes al inicio de FASE5-ENTREGABLE8.5.md. El usuario flexibilizó representación, no se supuso licencia de terceros; Commons respondió429 en nuevas descargas y no se eludió.

Cargas reales por API/Storage y asociación de categoría, sin tocar productos/gamas/marcas. Tres ediciones auditadas (O-Rings tuvo optimización adicional); referencias/objetos originales e intermedio conservados,0borrados. API actual CAS interno, sin versión de cliente y auditoría solo de estados: limitaciones preexistentes documentadas, no nuevo endurecimiento de código. Pausas/relecturas/comparaciones protegen la intervención, sin prometer garantías nuevas.

Edge aislado real: listado/detalle/preview administrativos, recarga, ambos temas en preview, tarjeta pública a320/390/1440/1920. Detalle público individual no habilitado actualmente para este producto: no se cambió menú/ruta; revisar tarjetas en /products/retenes-sellos-y-o-rings. Chrome conectado no verificado. Galería/hoja privada19categorías en backup/fase85/c854-imagenes, fuera de Git. Sin código, build ni suites repetidas; sin correos/Plesk/producción. Propietario puede retomar edición; servicios3003/4175 conservados. Resto de C85-4, C85-3, I2/E9 no iniciados. E8.5 abierto y revisión independiente C85-1 pendiente. Apartados inferiores son historia si contradicen este estado.

## Estado vigente — C85-2 corregido, pendiente de aprobación visual (25/10 local; 26/10 UTC)

La decisión más reciente sustituye la presentación anterior: título → descripción editorial persistida → marcas explícitas publicables → buscador → contador/ayuda → tabla. Sin resumen automático ni Referencia técnica pública; procedencias y datos técnicos conservados en administración/BD. Sin gama, marcas tras introducción; sin descripción/marcas no hay relleno. Errores siguen explícitos.

Descripciones permanentes de gamas 1/3/4 guardadas por API con versión y auditoría; técnica completa comparada antes/después, sin editar filas ni repetir cargas. Textos finales y evidencia detallada al inicio de FASE5-ENTREGABLE8.5.md. La descripción seguirá siendo editorial, nunca un resumen reescrito automáticamente. categoria_marca/asignaciones/permisos intactos.

Estado final comprobado: 4175 PID68212 y 3003 PID55184; acceso y configuración pública directa/proxy HTTP200. Auxiliar4176 cerrada, sin reiniciar servicios habituales. Fin de pausa comunicado; el propietario puede retomar la edición.

Verificado: Edge aislado real 4175/3003, tres categorías × cuatro tamaños 320/390/1440/1920, búsqueda/limpieza/foco/recarga/tabla y logos; lectura editable real de las tres descripciones desde Editar gama sin nuevos guardados. Casos vacíos/error interceptados y JSDOM son simulados, no persistencia. Nueve regresiones, tipos, lint dirigido cero nuevos y build aprobados; sin evidencia nueva de mejora de rendimiento. Chrome conectado no comprobado. Sondeo aislado previo agotó30s esperando contenedor: no confundir con tiempo SQL/API ni con pico3min. Revisión independiente estática sin hallazgos.

Pausa anunciada para incorporación/HMR, sin reiniciar backend ni modificar sesiones globalmente. No fixtures persistentes nuevos; conservar las tres descripciones reales. Estado de servicios y cierre Git se comunican al finalizar. E8.5/C85-2 abiertos a revisión; C85-3/4, I2 y E9 no iniciados; correo en prueba/despacho apagado, sin correos/Plesk/producción. Restantes pendientes previos vigentes. Las secciones inferiores sobre resumen automático o marcas encima del título son historia sustituida.

## Estado vigente — C85-2 implementado en ensayo, pendiente revisión del propietario (25/10; verificaciones UTC 26/10)

Autorización vigente: texto adjunto del propietario sobre C85-2. C85-1 se conserva (90cb11a/b3296e8) y su revisión manual sigue pendiente. El pico histórico de tres minutos no está explicado ni declarado resuelto. C85-3/4, I2 y E9 siguen sin iniciar. Los apartados inferiores son cortes históricos cuando contradicen este estado.

C85-2 añade categoria_marca explícita, inicialmente vacía, con claves únicas/FK compuestas y pertenencia al producto inmutable. Selección administrativa por acción Marcas en Categorías; permisos existentes revalidados en transacción Serializable, versiones de selección/elegibilidad, auditoría de IDs/estados, búsqueda y recuperación del borrador con rebase de deltas ante cambios concurrentes. Retirar/inactivar/eliminar un producto_marca con selecciones activas exige retirarlas primero de categorías; conflicto, nunca cascada silenciosa. Marcas inactivas/eliminadas se ocultan públicamente sin borrar historial.

Público: cuadrícula de logos+nombres tras introducción y antes de gama, oculta sin marcas publicables. Resumen completo antes del buscador, independiente de filtro/Mostrar más, editorial y ayuda/unidades configuradas. Rol explícito de columna dato/fabricante/perfil; fabricante no aparece en celdas públicas, sí en Referencia técnica por familia/perfil, aun mixto. Configurados por API con versión/auditoría los roles de las columnas verificadas 7/8 y10/11; no inferencia por etiqueta en runtime. Filas/celdas/descripciones/fuentes conservadas; ninguna carga técnica repetida y ninguna asignación comercial real precargada.

Migración 20261025210000_categoria_marca_presentacion_gamas aplicada en local y cc_catalogo del proyecto nuevo, tras respaldos recientes con hash/lectura completa. SQL operativo y ejecutor reproducible separados del historial Prisma antiguo. RLS nueva tabla; runtime SELECT/INSERT/UPDATE sin DELETE; anon/authenticated rechazados realmente42501. Recuperación por reversión de código y configuración auditada, preservando tabla/selecciones; nunca restaurar una BD antigua sobre datos activos. Restauración aislada definitiva BD+Storage sigue pendiente de producción.

Evidencia: 23 controles SQL/Prisma/Fastify efímeros; regresión masiva72/1000 con25consultas, exactitud/versiones/rollback;21regresiones dirigidas y5 pruebas de presentación/PM. React/JSDOM con HTTP simulado: doble clic, borrador409, cancelación, refresco y rebase que conserva cambios de otro operador. Edge aislado con API/BD reales: asignación sintética, recarga/persistencia, rechazo de marca ajena/versiones/retirada padre, ambos temas y cuatro tamaños; tres categorías con tabla completa/resumen estable/procedencia, logos públicos de fixture propia. Chrome conectado no probado. Error500 de consulta interceptado y diferenciado de ausencia; logo roto real conserva nombre. Detalle completo y limitaciones en informe E8.5.

Uso activo protegido: preparación en copia separada, pausa avisada, cero escrituras activas visibles antes de incorporación; no sesiones globales, correos ni cambios de credenciales. Se perdió parte de archivos base/enlace node_modules de la carpeta temporal durante la interrupción: cambios recuperados y preparación trasladada a carpeta estable, sin migración parcial. Hubo un inicio3003 saneado fallido sin causa retenida; diagnóstico con misma configuración válido y siguiente arranque habitual correcto sin cambiar secretos/protecciones. No atribuirlo al pico3min ni afirmar causa de recursos. Limpieza propia completada con3auditorías conservadas y0objetos Storage eliminados; cuatro ediciones semánticas preservan filas/celdas/descripciones. Tipos/build/paquete y lint0nuevos aprobados. Estado final:3003PID55184/4175PID68212, ambas APIs de configuración200, lectura autorizada200/sin sesión401/público200 y UI Escape/foco comprobados. Auxiliares3004/4176cerrados, limpieza completada y fin de pausas comunicado; propietario puede editar. Cierre Git autorizado revisado con exclusiones y escaneo de19valores privados:0coincidencias,0archivos privados versionados; commit comunicado al finalizar. No convierte la entrega en aprobación del propietario.

## Estado vigente — 25/10/2026: C85-1 implementado, pendiente revisión del propietario

Segunda unidad completada, separada del guardado90cb11a: primera carga pública con capturas desde inicio, recursos/módulos/tareas, API/UUID y control Prisma. Causa demostrada de desarrollo: rastreo de Tailwind a raíz y entradas HTML ajenas de Vite. Cambios solo styles.css (fuentes frontend/shared) y vite.config.ts (index.html). Sin nuevas dependencias/caché de datos ni alteración de contenido/publicación/permisos. Tres aperturas frías Vite/contexto: tabla27.414/31.435/29.436ms→11.651/10.758/11.734ms; mediana29.436→11.651ms. Recargas mediana3.250→3.466ms, no mejora; SPAuna muestra sin generalizar. Siete API mismas y92HTTP200correlacionados; error de integración no API persiste, no ocultado. No atribuir pico3min ni sondeo30s histórico sin correlación.

Informe existente RENDIMIENTO-ACANALADAS actualizado con serie completa, modalidad, causas, límites y fuentes; no nuevo informe. Geometría/DOM tres categorías/cuatro tamaños y acceso ambos temas, imagen visual directa público320/accesoclaro390; nunca Chrome conectado. Shared/legal clases probadas con elemento sintético, no validación editorial. V07WhatsApp sigue fuera del alcance. Nueva pausa anunciada,0escrituras activas visibles, dos archivos incorporados y4175real comprobado (tabla3/12/acceso/foco3px). Build/tipos/paquete y lint0nuevos pasaron.3003PID11684y4175PID68212siguen,3004/4176propios cerrados; fin de pausa comunicado, propietario puede trabajar. Sin reiniciar backend en esta segunda unidad.

C85-1 cubre guardado72/límite1000con integridad y mejora medida de primera carga de desarrollo, **pendiente revisión del propietario, no cerrado**. Permanecen otras latencias/recargas, pico extremo sin explicar, integración, Plesk/HTTPS/seguridad/SEO/restauración y puertas de producción previas. C85-2 tiene diseño aprobado pero NO iniciar hasta indicación tras revisión de C85-1; C85-3/4 tampoco automáticos. Mantener correo en prueba/despachos apagados, no I2/E9/push/merge/producción.

## Unidad de guardado masivo incorporada

El propietario aprobó el plan/orden C85-1→2→3→4 y el diseño de C85-2; **solo C85-1 autorizado ahora**. No iniciar C85-2 hasta revisar este resultado y recibir indicación; no I2/E9. Guardado masivo: puerto guardarLote, validación por conjuntos y escrituras parametrizadas en una sola UoW Serializable, mismos locks/versiones/permisos/snapshots/auditoría, timeout10s intacto. Sin nuevas migraciones/grants ni cambios de datos reales.

Reproducción aislada75ms/op:72fallabaP2028 a10.084ms, rollback/versión intactos; candidato72en1.354–1.460ms y1000en1.564–1.656ms,25consultas. Ensayo remoto con fixture propia:72en3.543–4.018ms;1000en4.155–5.458ms, exactitud/rollback y conflicto concurrente. Edge aislado3004/4176 real72guardado/reload; PUT6.071ms, confirmación completa14.882ms (no ocultar lecturas posteriores). HTTP0/1001rechazados; borrador503/409simulado, distinto de SQL real. Sesión propia cerrada204; fixture retirada con dependencias verificadas y19auditorías conservadas. No tocar perfiles técnicos ni archivos del propietario.

Regresiones28/28, integración efímera Fastify+SQL1000/versión409/límites400/ausencia401 (sesión con doble), lint0nuevos, tipos/build/paquete aprobados. Script reproducible sin .env/dumps: node --import tsx scripts/verificar-guardado-masivo-gamas.mjs. Detalle en informe E8.5; copiar valores por otros casos conserva recorrido anterior, no generalizar la optimización.

Pausa anunciada; cero escrituras activas visibles antes de reiniciar solo3003. Primer sondeo llegó antes del arranque (ECONNREFUSED), luego backend/proxy200 y gama pública3filas/12celdas200.4175no se reinició;3004/4176propios detenidos; fin de pausa comunicado y propietario puede editar. Backend3003PID11684 quedó con diagnóstico de desarrollo opt-in. No secretos modificados, despachos apagados. Guardado pendiente revisión humana; primera carga pública todavía abierta y se trabaja a continuación en aislamiento/commit separado. Pico3min no atribuido ni resuelto.

## Corte anterior — diseño documental del plan (superado por autorización anterior)

La referencia única de estados, decisiones y orden futuro es **«Plan consolidado vigente — 25/10/2026»** en [ANALISIS-MEJORAS](FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md#plan-consolidado-vigente--25102026). Sustituye órdenes de lotes antiguos, sin borrar evidencia ni cambiar IDs: `AN-N01–AN-N08` designan el análisis general (IAM/contratos/operación); `PUB-N01–PUB-N04` la ampliación pública (vacíos/grupos/SEO/datos técnicos). Nunca usar N01–N04 sin prefijo/documento. V01/V02/V10 y guardado de grupo tienen confirmaciones específicas; implementados restantes conservan su revisión pendiente. «Se ve genial» solo es impresión visual, no aprobación técnica general.

Cuatro bloques **propuestos, NO autorizados para implementar**: C85-1 fiabilidad de carga/guardado (P2028 y primera carga, mediciones separadas); C85-2 categoría comercial/gama (selección explícita de marcas, sección de logos/nombres e introducción derivada); C85-3 administración (búsqueda global, navegación/tablas/formularios); C85-4 acabado público/SEO restante. Tabla completa con trazabilidad, BD/backend/admin/público, riesgos, aceptación, esfuerzo y exclusiones en el plan único. No crear un quinto informe ni reimplementar lo aprobado.

Diagnóstico de datos por lectura READ ONLY: 25 producto_marca, cero pares duplicados, 64 categorías no eliminadas y ausencia de categoria_marca en el corte. El padre de categoría hoy es readonly/soloCrear; conservarlo. Propuesta de tabla categoria_marca vacía al transicionar, UNIQUE/FK compuestas, versiones y autorización transaccional. No copiar todas las marcas del producto ni derivar disponibilidad comercial de celdas de gama. Retirada de vínculo padre con dependencias se propone como conflicto/retirada explícita auditada, nunca borrado silencioso. No se aplicó esta propuesta.

Trapezoidales tiene introducción editorial con lista/glosario; Sincronas/Acanaladas tienen descripción null. Reutilizar descripción de gama y derivar resumen completo antes de filtros, con ayuda de atributos existentes. Marca técnica conserva procedencia por familia/fila; cuadrícula comercial no implica que todas las marcas fabriquen todos los perfiles. Propuesta conservadora de comprimir repetición solo con rol semántico explícito y atribución inequívoca; datos/columnas administrativos y fuentes permanecen.

Esta continuación solo modifica documentos. Sin cambios funcionales, datos, migraciones, configuración, HMR, pausas, reinicios, correos, build o suites. Portal en uso activo no intervenido. E8.5 abierto, esperar selección/aprobación antes de implementar; no I2/E9/Plesk/producción. Permanecen primera carga pública lenta, P2028 masivo, pico3min sin explicar, SEO inicial/hosting y puertas de seguridad/recuperación/operación anteriores. E9/E10 conservan su nombre y alcance.

## Estado anterior — consolidación y rendimiento de Acanaladas

Consolidación documental guardada en `66ff0ab`; los commits V03/N01/N02/N03/N04 y los perfiles GT original se conservaron, sin repetir cargas. La tabla de estados inferior sigue vigente: todas esas unidades esperan revisión del propietario; no hay aprobación general implícita.

Unidad de rendimiento: resolución directa de categoría canónica con verificación de IDs CMS, conservando alias, publicación, errores, cancelación y caché existente. Comparación Edge aislado/desarrollo hasta tabla completa: tres recargas, mediana 4.378 → 3.662 ms, API 9 → 7; primera carga 9.316 → 12.443 ms (empeoró). No mejora pública general demostrada. Tras reiniciar el habitual hubo una primera apertura de 31.140 ms y otra con servidor preparado de 5.775 ms: no se declara resuelta la primera carga ni el pico histórico. No se modifica I2.

Informe y límites: [Rendimiento Acanaladas](FASE5-ENTREGABLE8.5-RENDIMIENTO-ACANALADAS.md). Captura segura: `node scripts/capturar-carga-gama.mjs` (dos lecturas, sin cookies ni cuerpos guardados); correlación de diagnóstico solo opt-in de desarrollo. Sondeo histórico de 30 s sin ID no acredita 30 s de servidor; log candidato respondió en 2,12 s. Pendiente captura de recursos/tareas desde inicio de un episodio lento; no atribuirlo al histórico de tres minutos.

Build/tipos/paquete y lint dirigido cero nuevos; pruebas dirigidas con dobles/HTTP sintético diferenciadas de lecturas reales y Edge aislado, nunca Chrome conectado. No escrituras de negocio ni datos de prueba que limpiar. Reinicio controlado durante pausa anunciada: solo 3003/4175; 4176 detenido. Backend de desarrollo iniciado con diagnóstico opt-in, configuración privada y despacho sin cambios. Conservar los pendientes de producción y revisión manual.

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

N01 guardado en d937e804470b1862b64393344cf99f6a22414fb8. N02 implementado: encabezado público de grupo solo si grupo real; filas/celdas/orden/filtros/scroll y administración intactos, sin BD.4/4 regresiones dirigidas, Edge aislado real/API a320/390/1440/1920 (24filas/6columnas), lint0nuevos y build/tipos aprobados. Ambos pendientes de revisión humana. Histórico al cerrar N02: N03 era siguiente y N04 investigación; estado actualizado arriba. no otras unidades iniciadas. No atribuir esta comprobación a Chrome conectado ni declarar resuelta latencia pública; diagnóstico a20s todavía cargaba, recorrido posterior sí completó.

El propietario autoriza lotes independientes, en orden: N01 ocultar secciones públicas sin contenido, N02 filas públicas sin encabezado «Sin grupo», N03 metadatos/SEO y N04 contenido técnico. Plan/aceptación/evidencias en FASE5-ENTREGABLE8.5-AMPLIACION-PUBLICA.md. N01 incorporado durante pausa avisada/autorizada, solo presentación pública y regresiones; no API/BD/admin.5/5 pruebas dirigidas, build/tipos aprobados, lint15fuentes0nuevos; lecturas SQL reales muestran0 relaciones de atributos en categorías1/3/4, no pérdida de datos publicados. Distinguir render/API real de interceptaciones y promesas sintéticas; revisión completa de gama ausente/institucional tuvo esperas incompletas y queda pendiente, además de revisión humana. V03 no aprobado aún; V01/V02/V10 conservan su cierre manual.

N04 aclarado por propietario: Acanaladas = Gates Micro‑V J/L y Mitsuba PK; Sincronas = Poly Chain GT Carbon, PowerGrip GT/GT2/HTD, correas de tiempo PowerGrip, poliuretano Synchro Power y GT2 Twin (verificar «Twin Part» frente al nombre oficial). Ambas estaban sin gama/columnas antes de N04; autoriza tomar estructura Trapezoidales como referencia, sin modificar plantilla compartida ni copiar medidas. Descripción vacía en filas nuevas. Ese corte previo requería fuentes oficiales; la carga posterior y sus límites se documentan en el informe de ampliación. No sustituir marca ni rellenar referencias/dimensiones variables.

Servicios habituales3003/4175 se conservan; frontend aislado4176 temporal solo para pruebas. Avisar final de pausa tras disponibilidad final. Datos/borradores en uso activo, permiso continuado de pausas con aviso/protección de escrituras; no restaurar snapshots ni tocar sesiones globales. Correo en prueba/despacho apagado, sin envíos/Plesk/DNS/producción/push/merge. No V04–V09/I2/E9; pendientes anteriores de rendimiento, seguridad, SEO, Plesk y restauración BD+Storage conservados. Excluir docs/GA, docs/masterclass, secretos, backup, release, generados y node_modules.

## Estado histórico — cierre V03 antes de la ampliación

V02 aprobado manualmente por el propietario y cerrado, al igual que V01/V10. No convertir esa aprobación en prueba automatizada ni en Chrome conectado. Se conserva8f715800587046c698eeae109066c63cc7a2f999. V03 es la única implementación nueva autorizada: contención de filtros públicos /products y texto completo del Uso seleccionado. Fuentes: catalogo-publico.css y listado-productos-publico.tsx; handlers, opciones, URL, datos, permisos, guardados, avatares y Gamas intactos. V03 pendiente de revisión del propietario; E8.5 abierto.

Desborde reproducido en Edge headless aislado: página320/434 y390/434; Uso414px por mínimo intrínseco de opción larga. Después320/320 y390/390; escritorio1440/1920 mantiene anchos anteriores. Lecturas públicas reales del ensayo, selección/limpieza/búsqueda/orden/vistas/recarga/Atrás-Adelante y teclado comprobados en muestras. No cambios de BD, objetos ni envíos. Gamas conserva6columnas técnicas y scroll interno832px sobre278/348px móviles, sin overflow de página. Evidencia y límites en sección V03 del informe E8.5, privados bajo backup/fase85/v03. Edge aislado NO es Chrome conectado; revisión manual V03 pendiente.

Se preparó en copia temporal separada sin credenciales; API aislada3004/frontend4176 solo para lecturas y despacho deshabilitado. Al recuperar esta continuación3003/4175 estaban detenidos, no se supuso vigente la pausa anterior. Propietario autorizó nueva pausa e incorporación/arranque. Además otorgó permiso continuado para pausas necesarias: avisar inicio y fin, revisar escrituras y proteger borradores, no interrumpir silenciosamente ni cerrar sesiones globales. Se conserva condición de datos en uso activo, sin restauraciones de snapshots/fixtures. La autorización no amplía lotes ni permite cambios destructivos.

Estado único consolidado en FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md. No iniciar V04–V09, I2 ni E9. Correo en prueba/despacho apagado sin cambios, sin Plesk/DNS/producción/push/merge. Mantener D/E/F, lentitud pública y pico3min sin resolver, SEO/seguridad/expiración aplazada, recuperación4175, Plesk/Linux/HTTPS y restauración aislada definitiva BD+Storage antes de producción. Excluir docs/GA, docs/masterclass, secretos, backup, release/node_modules y artefactos.

Build final V03 aprobado con tipos y locks156 coherentes, sin BD/migraciones/seeds. Pruebas3/3 Gamas y4/4 marco público con compatibilidad privada del arnés MutationObserver (comando original sin ella sigue fallando). Lint dirigido:2diagnósticos anteriores,0nuevos; CSS sin linter. Combinación Marca/Uso/búsqueda/orden/vista persistente y limpieza comprobadas adicionalmente en4175. Consola de esta última prueba: pares de errores de carga/CORS de script externo, observación pendiente sin modificación ni atribución causal a V03; no declarar consola global limpia.

Al cierre3003 PID18072 y4175 PID39896 únicos, health directo/proxy, /products y /portal/acceso200; auxiliares3004/4176 detenidos. Servicios habituales quedan ejecutándose; puede retomar edición. Revisión de V03 por el propietario pendiente. No confundir estos200 ni pruebas públicas con nuevas pruebas de guardado administrativo.

## Estado histórico — cierre técnico V02 antes de su aprobación

Lo siguiente conserva la evidencia de esa fecha. Sus pendientes y autorizaciones han sido sustituidos por el estado vigente anterior; no son instrucciones actuales.

El propietario aprobó expresamente V01 y V10: se cierran ambos lotes dentro de E8.5. Es confirmación manual suya, separada de las pruebas del agente en Edge aislado; no automatización en Chrome conectado. V02 autorizado, preparado en copia aislada e incorporado tras una nueva pausa expresa con formularios guardados. Solo cambia src/frontend/styles.css: hover/foco oscuro, tonos de mensajes, foco CMS claro y bordes de campos normales/inválidos. Sin cambios de lógica, guardados, permisos, datos, avatares o carga de logos; sin reiniciar3003/4175.

Edge headless aislado real sobre4175: matriz de320/390/1440/1920px en ambos temas,96 observaciones de controles; ocho formularios representativos de los cuatro contextos y comprobación final de sus campos. Hover mínimo4,93:1; bordes finales de campo3,28:1 oscuro/4,74:1 claro contra superficie exterior; foco CMS claro7,48:1. Tab, menú, Escape y retorno del foco comprobados en muestras. Son mediciones acotadas, no auditoría completa WCAG ni verificación de todas las pantallas. Estados de éxito/aviso/error y aria-invalid complementados mediante DOM sintético, sin guardados ni fallos remotos provocados. Deshabilitado comprobado visualmente/atributo; no usar el contraste sin componer opacity como contraste renderizado.

No registros, imágenes ni envíos nuevos. Solo lecturas/autenticación ordinaria y cierre de sesiones propias del arnés, sin cierre global. V01/V10 no se reimplementaron ni se repitieron sus cargas/limpieza. Pruebas dirigidas8/8 con tsconfig.app.json; lint de consumidores: un diagnóstico preexistente en NavegacionAgrupada, fuente idéntica a HEAD; CSS sin linter configurado, validado por compilación/render. Evidencias privadas en backup/fase85/v02 y detalle en informe E8.5. V02 queda pendiente de revisión visual del propietario; Chrome conectado sigue bloqueado/no comprobado. E8.5 abierto.

Build final V02 aprobado después del último ajuste: tipos y release/plesk,156 locks coherentes, offline sin BD. Escaneo de19 valores privados sobre staged/909archivos release sin coincidencias ni privados versionados detectados. Servicios originales únicos:3003 PID37232 y4175 PID13416, sin reinicios; health directo/proxy y /portal200. Vite escucha[::1], utilizar localhost:4175, no127.0.0.1. Quedan ejecutándose; puede retomar edición tras esta pausa, con revisión visual V02 pendiente.

No iniciar V03–V09, I2 ni E9. Mantener D/E/F, lentitud pública y pico extremo pendientes; SEO/seguridad/expiración aplazada, recuperación4175, Plesk/Linux/HTTPS y restauración aislada definitiva BD+Storage antes de producción. Correo en prueba y despacho apagado sin cambios. Sin Plesk/DNS/producción/push/merge. Datos y borradores en uso activo: futuras incorporaciones/HMR/reinicios requieren nueva coordinación, no reutilizar esta pausa. docs/GA y docs/masterclass ajenos, secretos, backup, release y node_modules fuera del commit.

## Estado histórico — V01 implementado antes de su aprobación

Se verificó y conservó2bae31458ab74119c7fc6b6927e2480d02927981 (V10), sin trabajo funcional incompleto. V10 permanece pendiente de revisión manual: no se repitieron sus cargas, limpieza o pruebas. V01 autorizado posteriormente y aplicado solo a contención de formulario/selector de logo CRM, sin modificar ModalPortal, MiniaturaImagen ni avatares. Preparación en worktree aislado e incorporación tras pausa expresa con formularios guardados; no reinicios3003/4175.

Causa actual reproducida: grid móvil auto con mínimo intrínseco367px del selector de archivo, mayor que formulario232/302px. Corrección de clases min-w-0/grid-cols-1/max-w-full y acciones flex-wrap; sin cambios de lógica, temas, permisos, datos reales o backend. Edge headless aislado real sobre4175,8combinaciones320/390/1440/1920 y ambos temas sin desborde; Tab, foco, Escape y retorno comprobados. No Chrome conectado ni IAB, siguen pendientes por su limitación técnica. V01 también pendiente de revisión del propietario; E8.5 abierto.

Creación sintética por UI con logo y lectura persistida reales; edición/recarga dirigida con otra empresa sin logo. Primera espera de edición falló por localizador del arnés detrás del detalle: no se aprobó ese tramo ni se atribuyó a la aplicación. Dos empresas sintéticas dadas de baja tras revisar todas sus FK, solo el logo propio retirado sin referencias, auditoría conservada. Sin correos.6/6 pruebas dirigidas de clientes CRM/carga de páginas y lint comparado de2fuentes sin nuevos diagnósticos; build final pnpm build aprobado,156 locks coherentes, public/server separados y sin conexión BD.

Estados/evidencias: sección V01 de FASE5-ENTREGABLE8.5.md; lista única en FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md. Ruta: http://localhost:4175/portal/crm/empresas, Crear registro o Editar desde la fila. Revisar móvil/ambos temas y confirmar antes de cerrar. Logo conserva subida inmediata al seleccionar, no añadir promesa de carga solo al guardar.

Administración sigue en uso activo; datos recientes, versiones, auditoría, sesiones y borradores deben preservarse. Al finalizar V01 termina esta pausa y futuras incorporaciones/HMR/reinicios deben coordinarse nuevamente. No reutilizar una pausa antigua. No restaurar BD ni fixtures para ajustar evidencias.

Estado histórico al cierre de V01: entonces V02–V09 no estaban autorizados; ahora prevalece el estado vigente (V02 cerrado y V03 autorizado). I2/E9 siguen sin iniciar. Conservar rendimiento público y pico extremo pendientes, D/E/F, revisiones anteriores, SEO/seguridad/expiración aplazada, recuperación4175, Plesk/Linux/HTTPS y restauración aislada definitiva BD+Storage antes de producción. Correo en prueba y despacho apagado, sin cambios; no push/merge/Plesk/DNS/producción. docs/GA y docs/masterclass ajenos conservados fuera de Git, igual que secretos/backup/release/node_modules.

## Estado histórico — cierre técnico V10

Esta actualización prevalece sobre instrucciones históricas siguientes. Se recuperó y verificó el commit3c18a928cba24b4b799f702a471aa4776b0c98f5. V10 autorizado independientemente; V01–V09 sin autorización. Propietario pausó expresamente edición con borradores guardados para incorporar y arrancar3003/4175; no asumir esa pausa para futuras unidades.

V10 reutiliza Perfil.avatarUrl/avatar_url, sin migración ni duplicar Auth. Avatares privados en cc-archivos-privados, rutas IAM autorizadas, tamaños/tipo real normalizados y versión/auditoría al asociar. Selección/previsualización/retirada en Usuarios y Mi perfil, componente compartido en listado/detalle/cabecera; actualización sin cerrar sesión ni perder borradores. Creación conjunta cuenta/perfil/foto; resultado ambiguo exige conciliación, no reenvío ciego. Local conserva almacenamiento privado fuera de public/release (IAM_AVATARES_DIR o backup/archivos-locales-iam). No limpieza global de objetos huérfanos.

Pruebas HTTP/BD/Storage reales y Edge headless aislado sobre4175: creación, edición administrativa, sustitución/retirada, persistencia, permisos/versión y cabecera. Mi perfil320/390/1440/1920 en ambos temas sin desborde. No atribuir a Chrome o IAB: herramienta no disponible; extensión Chrome bloqueada. Fallos de red/imagen inducidos y transacción con dobles separados de pruebas reales.12/12 dirigidas, revisión independiente9/9 sin bloqueos nuevos. Tres cuentas sintéticas dadas de baja y seis objetos propios retirados tras verificar referencias; auditoría preservada. Incidente del arnés limitado a sesión sintética saneado y cuenta bloqueada, sin tocar identidades reales.

Evidencias y pasos: sección V10 de FASE5-ENTREGABLE8.5.md. Lista única de estados en FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md; revisión visual enlazada. Pendiente aprobación del propietario de V10 y revisiones anteriores; E8.5 sigue abierto. Conservar datos actuales, roles/superadmin, permisos, versiones, auditoría, borradores y originales. Datos están en uso activo: próximas incorporaciones/HMR/reinicios requieren nueva coordinación. No restaurar snapshots para cuadrar evidencias.

Pendientes conservados: D/E/F, lentitud pública y pico extremo no resueltos, I2 no autorizado, SEO/seguridad/expiración aplazada, recuperación4175, Plesk/Linux/HTTPS y restauración aislada definitiva BD+Storage antes de producción. Correo en prueba/despachos apagados, sin envíos ni cambios de configuración. Sin E9, push, merge, Plesk, DNS o producción. Excluir docs/GA, docs/masterclass, backup, secretos, release y node_modules.

## Estado histórico — revisión visual general anterior a V10

Se conserva509100dfbe2a9a409db7ab3dc524661d1fb75dff (Gamas públicas); revisión del propietario
pendiente, también las revisiones manuales anteriores. Este estado prevalece sobre los títulos
históricos siguientes. NO iniciar E9/I2 ni nuevas implementaciones por interpretar este informe.

Continuación autorizada solo de inspección/documentación: IAB integrado real, distinto de
Chrome del propietario cuya extensión sigue bloqueada. Login ordinario autorizado, lecturas
y apertura/cierre de formularios vacíos sin guardar; no datos nuevos, objetos, contactos,
suscripciones, correos o consumo de enlaces. No revocar sesiones/cambiar roles ni configuración.
Sin fuentes funcionales editadas, reinicios3003/4175, build o suites. Administración en uso activo;
la pausa anterior terminó y cualquier incorporación futura debe coordinar HMR antes de aplicar.

Lista única de estados/propuestas y lotes: sección inicial de
FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md. Cobertura real/código/pendiente y especificaciones:
FASE5-ENTREGABLE8.5-REVISION-VISUAL.md, enlazado desde el análisis. No convertir inventario de
rutas en aprobación de todos sus estados ni capturas en pruebas reales de persistencia.

Recomendación para aprobación: V01, extensión F01/C a formulario CRM Empresas cuyo Guardar se
recorta en móvil (390:335/368px;320:265/368; claro390 también; escritorio718/718). Causa de
sizing intrínseco de grid/selector de logo, sin culpar al producto corregido. Después V02/U06,
hover del control de tema oscuro casi ilegible, y V03/U07, filtro público /products414px que
ensancha página a434px en320/390. Sin implementación autorizada aún. V04–V09 pendientes de
selección: navegación, tablas, errores por pantalla, WhatsApp, enlace footer y ritmo público.

Conservar distinciones: grupo de fila guardado confirmado específicamente por propietario;
C con visual/editor y upload simulado; B con mejora medida solo CMS; I1 aislado, I2 pendiente;
55f correctiva y509100 conservadas sin sustituir revisión humana. Rendimiento público y pico
de3min sin mejora consistente/causa demostrada. D/E/F, SEO/seguridad/expiración aplazada,
recuperación4175, Plesk/Linux/HTTPS y restauración aislada definitiva BD+Storage previos a
producción siguen vigentes. Correo prueba y despachos apagados, sin cambios de configuración.
Sin push/merge/Plesk/DNS/producción. Excluir docs/GA y docs/masterclass y todo privado del commit.

## Estado histórico: E5 CERRADO en ensayo remoto (20 de octubre de 2026)

El propietario confirmó manualmente miniaturas/detalles donde corresponden, edición/preview,
carga/sustitución, persistencia al recargar, público, ambos temas y móvil según la guía.
Evidencia humana, no revisión directa del agente. Ver cierre en FASE5-ENTREGABLE5.md.

Retirada autorizada REAL de SOLO4fixtures (Marca31, Empresa9, Tipo13, Sección32) y3objetos
identificados del manifiesto visual; comprobadas FK y referencias actuales de negocio/perfiles.
Ninguna referencia ajena ni dependencia externa de esas fixtures. Copias de objetos propios
con SHA256 y estados anteriores guardados PRIVADOS bajo backup/fase5/visual; originales,
respaldos y93objetos migrados conservados. Resultado Storage público:93objetos.
Auditoría anterior intacta por conteo/huella;4eventos nuevos de limpieza con actorNULL explícito
(herramienta administrativa autorizada, sin inventar identidad humana). No borrar evidencias.
No exigir5003 como conteo vivo: auditoría y escrituras legítimas posteriores cambian totales.

No repetir preparación visual ni migración. scripts/storage-cerrar-visual.ts conserva plan
privado y solo aplica con --aplicar; ante estado parcial revisar journal/copias, no repetir
ciegamente ni restaurar sobre base activa. No se cambió aplicación ni se repitieron pruebas
aprobadas/build. Las secciones siguientes documentan estados históricos anteriores al cierre.

Mantener pendientes: recuperación4175 completa no repetida, Plesk/HTTPS real, E9integral,
seguridad registrada/expiración remota aplazada y E10respaldo definitivo+restauración aislada
BD Y Storage/reconciliación antes de producción, copia externa protegida pendiente. Sin E6,
push, merge, Plesk ni publicación hasta nueva instrucción.

## Preparación de revisión visual E5 (histórico, completada el20oct2026)

E5 continúa PENDIENTE de confirmación visual del propietario. No se repitieron migración,
pruebas aprobadas ni build. Ver guía detallada en FASE5-ENTREGABLE5.md.
Se prepararon SOLO fixtures: Marca31, Empresa9, TipoSección13 y Sección32, prefijo
[PRUEBA E5 VISUAL 20261020],3PNG sintéticos verificados. Sección oculta y empresa distinta
de la pública1; marca sin asignación. No modificar contenido real ni publicar esas fixtures.
Manifiesto privado backup/fase5/visual/fixtures.json; imágenes A-azul.png/B-verde.png allí.
Conservar hasta completar revisión; limpieza posterior solo recursos propios identificados.
Son4filas/3objetos adicionales al lote5003/93, no error de migración ni datos operativos reales.
No usar comparador congelado para borrar fixtures o escrituras posteriores legítimas.

Los16sin referencia SÍ están entre los93migrados (77+16), con originales/copia conservados.
5003es el conjunto40tablas E4.5, sin historial Prisma ni Auth administrado/Storage/tablas
adicionales de evidencia. E2:4729menos7Prisma=4722; incremento comparable281 explicado
por auditoría/IAM/sesiones/grupos. Reclasificación Gmail78 no se suma otra vez.
Fallo de red INYECTADO solo en Storage;503 y referencia intacta comprobados realmente.
UPDATE SQL inválido sobre fixture rechazado realmente; no caída real de infraestructura.

Rutas: /portal/catalogo/marcas/31 y /portal/crm/empresas/9 para detalles; edición desde filas.
CMS /portal/cms/contenidos-seccion?empresaId=9&tipoSeccionId=13, editar Sección32. CMS listado
sin miniaturas y Ver textual: revisar preview en Editar, no inventar /:id. CRM preview sin canvas;
Catálogo/CMS editor con botón Usar y subir esta imagen, luego Guardar. Pública /, /products,
/products/correas y /about; solo lectura. Móvil390/320 y ambos temas administrativos pendientes.
Solo registrar pasos que el propietario confirme; no cerrar E5 ni avanzar automáticamente.

## Estado al implementar E5 Storage (histórico)

E4.5 cerrado por confirmación del propietario. E5 implementado/migrado en ensayo del proyecto
nuevo únicamente: ver FASE5-ENTREGABLE5.md. 93archivos actuales (86Catálogo/5CMS/2CRM),
123referencias a77objetos;0faltantes,16no referenciados y2coincidencias de hash conservados.
Bucket cc-imagenes-publicas con93objetos verificados por GET+SHA256 y cc-archivos-privados
vacío, ambos8MiB PNG/JPEG/WebP. RLS sin nuevas políticas anon/authenticated: carga solo Node
tras IAM/origen; privado sin acceso del navegador. No SQL DDL nuevo ni cambios Prisma/dependencias.
123URLs actualizadas en transacción;5003filas reconciliadas contra corte E4.5 salvo esasURLs.
Originales y copia binaria/manifiestos PRIVADOS backup/fase5 preservados, fuera de Git/release.
93rutas/hashes coinciden con Git48b4482 del11oct: sin cambios de archivos desde esa referencia
anterior al15oct. Originales públicos ya versionados, conservados sin cambios; nuevas copias
y manifiestos no se agregan a Git ni al paquete.

PuertoImagenes/adaptador Supabase seleccionados SOLO IAM_DATABASE_TARGET=operativo; entorno
local/Auth-local continúa disco. Cargas nuevas normalizadas, límites8MiB/CRM2MiB y24MP, UUID
inmutable, lectura/preview con URLs HTTPS. Sustituir no elimina objetos previos. Guardado fallido
puede dejar objeto sin referencia: reconciliar/reintentar, no borrar automáticamente. Rutas GET
antiguas siguen leyendo Storage en modo operativo. Production/Auth sigue bloqueado.

Pendiente revisión visual MANUAL en4175: miniaturas/edición/recorte/carga/sustitución, páginas
públicas, ambos temas y móvil. No se controló Chrome. NO declarar E5 cerrado visualmente.
Pruebas remotas usan BD/Auth/Storage reales con Fastify.inject; fallo de transferencia es
inyectado y respuesta/referencia reales. Fixtures propias retiradas; cuentas operativas intactas.
Build y lint dirigidos pasaron; evidencias y límites detallados en informe E5.

Sin E6/correos, Plesk/DNS/producción ni proyecto antiguo. Mantener recorrido recuperación4175
no repetido, Plesk/HTTPS real, E9integral, seguridad/expiración aplazadas y E10restauración aislada
del respaldo DEFINITIVO BD+Storage. Dump PostgreSQL no sustituye backup binario. Copia externa
protegida del conjunto pendiente. Las secciones siguientes conservan evidencia histórica.

## Estado vigente: ensayo operativo E4.5

El propietario autorizó E4.5. Ver FASE5-ENTREGABLE4.5.md: proyecto nuevo únicamente, corte
20oct02:13UTC/19oct22:13Bolivia,5003filas/40tablas reconciliadas. cc_stage y Auth administrado
no reemplazados, origen local sin cambios. Esquemas cc_iam/cc_catalogo/cc_cms/cc_crm/cc_comun.
Gmail se conserva OPERATIVA por instrucción explícita posterior;3cuentas,3correspondencias,
121sesiones en archivo histórico sin grant runtime y0sesiones operativas al terminar fixtures.
Migraciones nuevas20261020021558/20261020021947/20261020022529 aplicadas por Supabase,
45FK trasladadas+FKAuth existente=46válidas,30CHECK/111índices válidos,43tablas conRLS.

Cliente Prisma local conservado y cliente operativo propio generado por build; tipos lógicos
compartidos y SQL parametrizado con esquemas de lista fija. Arranque EXPLÍCITO dev:backend:operativo
3003 y dev:frontend:operativo4175; proceso remoto no carga .env local ni secretos JWT/seed.
.env.operativo.local solo runtime, administración/backup separados. Supabase production sigue
rechazado, rol efectivo cc_operativo_runtime/TLS/CA/proyecto validados. Cookies distintas por
entorno porque localhost comparte cookies entre puertos. No plazos cambiados.

REALES BD/Auth/APIinject: login y CRUD representativo4contextos, permisos/superadmin/auditoría,
restauración efímera y sesiones; falloproveedor inyectado con bloqueo real y reintento real.
Dos cuentas históricas acceden con credenciales privadas rotadas, sin cambiarlas; Gmail particular
no probado aquí. 21denegaciones rolesAPI SQL y4rechazos DataAPI HTTP. Todas fixtures retiradas.
675regresiones:673pasaron primer pase;2dobles de auditoría adaptados a Prisma.sql y2/2pasaron.
3tests nuevos de configuración y8hardening pasan; build/paquete finales documentados en informe.
Backups actualizados verificados por índice+lectura completa+SHA256, NO restaurados en este hito.
Comparación15oct identifica cambios de gamas, grupos de filas e IAM, no se reimportó el dump.

E4.5 CERRADO en su alcance de ensayo de desarrollo: propietario confirmó el20oct2026 la
allowlist http://localhost:4175/portal/acceso?recuperacion=1. Evidencia manual del propietario,
no observada por el agente; no se repitió correo/PKCE en4175 ni se verificó expiración exacta.
Plesk intacto y compatibilidad real pendiente; httpdocs actual preservado, releases privados/public
solo PROPUESTA futura. pruebas.correascenter.com fuera del trabajo, existencia no confirmada.
E5Storage/correos no iniciados; imágenes aún locales. No administrar mismas identidades desde
ambos entornos Auth simultáneamente. E9 validación integral/PleskHTTPS, E10 respaldoDEFINITIVO
restauraciónAISLADA/reconciliación. Password-leak protection desactivada, plan/ajuste no verificados;
43INFO RLS sin políticas esperados en staging/evidencia privada. Deuda lint general241/5 intacta.
No push/merge/cambio de rama ni producción. Estado de cierre/commit al final del informe.

# Continuidad — Correas Center — 18/10/2026

Trabajar sobre F:\Data\ReactJS_Dev\correas-center-ddd. Revisar primero estado git y cambios locales; no sobreescribir trabajo del usuario. Ignorar carpeta docs existente como fuente de requisitos (instrucción del usuario). No renombrar prisma7.config.ts; el usuario ya corrigió tsconfig.backend.json para incluirlo.

> Estado más reciente: E3 cerrado por confirmación manual del propietario; E4 completado técnicamente en desarrollo, con límites de producción documentados en FASE5-ENTREGABLE4.md. No iniciar E5 ni producción, push o merge sin orden. DATABASE_URL habitual sigue local. El bloque inicial siguiente es una referencia HISTÓRICA; los apartados finales contienen las actualizaciones vigentes.

Proyecto DDD Node/Fastify/Prisma7 + React/Vite. Contextos IAM, Catálogo, CMS, Comercial/CRM. Fase4 hasta entrega8 validada por el usuario. Fase5 entrega1 diagnóstico y entrega2 ensayo de migración completados. Este parche corrige los comandos de backup; no inicia entrega3 sin orden.

Supabase nuevo: Correas Center, ref waeagbxknzkygvhpijcq, organización rrawzjsdboiqujphvtzn, São Paulo, PostgreSQL17.11. Proyecto antiguo qbanemsoqugelrgrynms no modificar. Conectar plugin Supabase en el nuevo entorno si no está disponible. El usuario autorizó aplicar directamente las migraciones correspondientes al entregable solicitado.

Carga ya aplicada y verificada el 18/10: esquemas privados cc_stage y cc_stage_auth, 40 tablas y 4729 filas, 45 FK validadas; 40 huellas coincidentes local/remoto. 2 usuarios históricos, 113 sesiones históricas y 7 migraciones Prisma conservadas, sin activarlos como autenticación real. auth.users administrado vacío, public sin tablas propias en ese corte. RLS en40 tablas y sin grants para anon/authenticated/service_role. Avisos INFO RLS sin políticas esperados para staging cerrado. Secuencia configuracion_sitio corregida a17/siguiente18. No repetir carga ni ejecutar migrate dev/seed/db push remoto.

Aplicación sigue conectada a PostgreSQL local18.6. Mantener DATABASE_URL local. No tratar el auth.users local como reemplazo del Auth administrado. No validar viejas sesiones como Supabase Auth. No copiar checksums del historial viejo como migraciones operativas nuevas.

Backup: package.json del ZIP original no incluía db:backup. Primer entregable2 requería integrador; usuario solo copió archivos. Este parche incluye package.json completo basado en último proyecto recibido, sin cambiar dependencias, y scripts/backup-db.mjs para local/supabase. Revisar diferencias contra package actual antes de reemplazar. Supabase requiere SUPABASE_BACKUP_DATABASE_URL propia del equipo; no existe una contraseña de BD disponible en este resumen. No solicitar secretos en el chat. Ver LEEME del parche para alcance y pruebas simuladas. Falta ejecutar respaldo real en el PC y probar restauración separada.

Plan restante: entrega3 Auth/IAM y transición operativa con identidades;4 hardening permisos/RLS/API;5 Storage (93 archivos en corte inicial);6 Edge contacto + formulario Inicio;7 aviso a responsable y suscripción;8 sucursales/Nosotros;9 despliegue de ensayo integral;10 corte productivo y reconciliación. Backend Node se mantiene; compatibilidad Plesk pendiente, no asumir capacidad de producción solo por menú npm. Correos por Edge Functions; SMTP secretos en Supabase, nunca en frontend. Credencial SMTP compartida previamente no se reproduce aquí ni debe incluirse en código. Integración SMTP pendiente, revisar restricciones vigentes de puertos antes de implementar.

Cinco mejoras reservadas: destinatarios del proyecto antiguo, formulario Inicio, aviso al asignar lead, sucursales expandibles, Nosotros. No aplicar ciegamente el ZIP reservado que usa SMTP local; adaptar en entregas6–8. Preservar todos los datos del dump local y solicitar un corte actualizado antes del cambio productivo.

Los resultados anteriores pertenecen al corte indicado; verificar estado real antes de nuevas migraciones. La nueva conversación no debe asumir acceso al historial completo ni a los archivos de este entorno remoto: usar este resumen y el proyecto local como contexto.

## Actualización — Entregable 3 autorizado e implementado en desarrollo

El usuario autorizó expresamente iniciar el entregable 3 en esta conversación; la prohibición previa de iniciarlo queda sustituida por esa orden. Se mantiene la prohibición de iniciar el 4 o cambiar producción sin nueva orden.

Consultar `FASE5-ENTREGABLE3.md` para arquitectura, archivos, comandos, evidencia y límites. Se aplicaron migración local `20261019000100_iam_identidades_supabase_desarrollo` y remota `fase5_entrega3_correspondencia_identidades`. Registro privado `cc_iam.identidades`, dos cuentas creadas con la API de Supabase Auth, conservando UUID y contraseñas mediante normalización del orden de parámetros Argon2, sin alterar sal/digest. No se copiaron tablas de staging a un esquema operativo y no se importaron sesiones históricas.

IAM y negocio siguen sobre PostgreSQL local. Auth se selecciona explícitamente con `pnpm dev:backend:auth` (3002) y `pnpm dev:frontend:auth` (4174), con cookies independientes y configuración privada `.env.auth.local` ignorada por Git. Los comandos habituales conservan proveedor local. `DATABASE_URL`, `.env`, `prisma7.config.ts` y la inclusión en tsconfig se conservan. El modo Auth remoto no admite producción todavía.

Pruebas de integración con cuentas efímeras verificaron login, permisos de superadministrador, administración de usuarios, cambio de clave/email, bajas/reactivación, revocación y comprobante de recuperación sin enviar correos. Suite IAM/HTTP/UI: 49 pruebas correctas, con PKCE HTTP y UI jsdom simulados explícitamente. El dump `docs/dump-correas_center-202610151551.sql` fue autorizado como excepción de solo referencia: 40 tablas/4.729 filas coinciden con staging por huella; no se ejecutó ni modificó. La autorización no se extiende al resto de docs.

Pendiente recepción real del correo y recorrido manual completo de recuperación PKCE; el usuario confirmó la URL de retorno de desarrollo en el panel. No se verificó render visual en navegador. Restauración aislada sigue pendiente antes del corte; los respaldos sí se leyeron completos y sus hashes se comprobaron. El respaldo Supabase incluye ahora cc_iam. Conservar estos límites en futuras entregas; no afirmar una prueba de restauración o envío de email que no se hizo.

Revisión de cierre: consultar la sección final de FASE5-ENTREGABLE3.md. Se creó una cuenta temporal super_admin autorizada, con credenciales solo en archivo privado ignorado. La API aceptó un envío real de recuperación, sin acreditar todavía recepción ni recorrido completo. Reutilización de comprobante verificada realmente por API; vencimiento solo simulado. Navegador bloqueado con Debugger unattached incluso tras habilitación confirmada. Entregable 4 no iniciado. Se retiraron del índice .env y cuatro dumps manteniéndolos en disco, y se resolvió index.lock residual mediante comprobación de procesos y apertura exclusiva.

## Pendientes comprobados — 19/10/2026

Recuperación completa y sus rechazos confirmados por el propietario; cuenta temporal retirada. Se rotaron con aprobación explícita las credenciales publicadas: postgres LOCAL, JWT IAM, seed y dos cuentas históricas, sin alterar sus UUID/perfiles/roles. Nuevas claves solo en .env y .env.rotacion.local ignorados; usar estas al acceder, no las iniciales. Conexiones remotas Auth/backup y proyecto antiguo conservados. Se restauraron REALMENTE respaldos actuales de ambas bases en cluster separado bajo backup/restauracion y se detuvo ese cluster. Evidencia, límites y nombres exactos en el último apartado de FASE5-ENTREGABLE3.md. Restauración aislada cumplida para esos cortes; repetir para el corte definitivo. Siguen pendientes revisión visual del agente (Computer Use bloquea al no verificar URL Chrome) y valor exacto de expiración remota Auth (conector no lo expone). No iniciar entregable4 ni producción sin orden.

Revisión visual externa Work aportada por el propietario: login y solicitud de recuperación revisados en escritorio1920×919 y móvil390×844/320×568, con ambos temas y navegación básica correctos según el informe. Capturas no adjuntas aquí; nueva contraseña y sus estados no revisados visualmente en ese informe. Las pruebas funcionales manuales anteriores siguen válidas. Recomendaciones UX registradas como propuestas sin implementar; expiración remota exacta omitida por orden del propietario. Consultar último apartado de FASE5-ENTREGABLE3.md. No iniciar entregable4 sin orden.

Actualización posterior autorizada: mejoras de acceso aplicadas (Mostrar/Ocultar también Nueva contraseña, validación española accesible, contraste por tema, controles44px, recuperación con query y Atrás/Adelante, Retry-After con contador). Inicio muestra nombre y accesos de todos los módulos según capacidades compartidas con navegación, asociados a la identidad actual. Restaurar usuario eliminado es acción explícita solo super_admin activo+iam.usuarios.update, revalidada en transacción; conserva UUID/asignaciones, no reactiva sesiones y audita/sincroniza Auth. HTTP503 advierte posible guardado local, recarga y no anuncia éxito. No requiere nuevas migraciones. Prueba REAL local/Auth de restauración HTTP y auditoría pasó con vínculos activo/inactivo y cuentas efímeras limpiadas; 53 regresiones IAM pasaron. Ver último apartado FASE5-ENTREGABLE3.md para validaciones completas y límites. Revisión visual POSTERIOR de las pantallas modificadas sigue pendiente; la externa anterior no cubre esta versión. No cambiar plazos ni consultar expiración remota exacta por ahora. Mantener entregable4/producción fuera del alcance.

## Estado de cierre posterior a 35ee582 — 19/10/2026

El propietario aprobó visualmente Inicio; no extender esa aprobación al resto de pantallas ni al teclado. Nuevo intento Browser Use: navegador REMOTO no accede al localhost del usuario, devuelve ERR_CONNECTION_REFUSED, ejecución a2292ad4-fc17-4ca1-b8a8-2917b3c5d038 terminada sin formularios ni mutaciones. Health LOCAL en3002/4174 sí200. No publicar ni tunelizar el proyecto para eludir este límite. Entregable3 NO cerrado formalmente: pendientes vista login/solicitud/Nueva contraseña en claro/oscuro y móvil390×844/320×568, Tab/Shift+Tab/foco y diálogo Restaurar (Escape, Cancelar, Cerrar y retorno al invocador). Procedimiento manual SIN enviar correos/cambiar claves/confirmar restauraciones en el último apartado de FASE5-ENTREGABLE3.md; URL con código ficticio solo para ver el formulario, no prueba enlace válido. No hubo errores visuales observados nuevos ni cambios de aplicación en este cierre. Conservar evidencia previa de69 pruebas y build, sin afirmar que se repitieron.

Lint general no aprobado: se documentan reglas previas y comparación reproducible entre679113a (antes de mejoras) y35ee582 (implementación), sin refactorizar otras áreas. Valor exacto de expiración remota sigue aplazado; plazos intactos. Restauración de BD aislada con respaldo DEFINITIVO y reconciliación obligatorias antes de producción, distinta de restaurar usuarios efímeros para probar IAM; ambas evidencias anteriores conservan su alcance. No iniciar entregable4, migración operativa ni producción sin orden. No hacer push.

Inventario ESLint actual obtenido realmente con lintFiles(['.']):1.162 archivos,241 errores y5 advertencias. En los22 archivos de código entre679113a y35ee582, comparación de severidad/regla/primera línea de mensaje (lintText original con mismo filePath frente a lintFiles actual) da CERO diferencias de diagnósticos; solo los2 errores previos de set-state-in-effect de ListadoUsuarios, líneas actuales30/49. Tabla de reglas y procedimiento en FASE5-ENTREGABLE3.md. No hubo nuevas pruebas funcionales ni correcciones de aplicación en este cierre documental. La ausencia de acceso real a las vistas/diálogo mantiene las comprobaciones pendientes, no aprobadas.

## Cierre E3 y autorización posterior E4

El propietario confirmó expresamente el cierre funcional/visual del entregable3, incluido teclado y diálogo Restaurar. Las comprobaciones pendientes anteriores quedan completadas por esa confirmación MANUAL REAL del propietario; no observadas por el agente. E3 CERRADO. Conserva deuda lint previa (241 errores/5 advertencias), expiración remota exacta aplazada y restauración de BD aislada/reconciliación del respaldo definitivo antes de producción, distinta de restaurar usuarios efímeros.

Se autoriza ahora entregable4: hardening backend IAM/Catálogo/CMS/CRM, sesiones/origen/CSRF/validación/logs, grants/RLS/credenciales mínimas de esquemas EXISTENTES y proxy/HTTPS. Registrar en FASE5-ENTREGABLE4.md. Revisar primero estado real y migraciones; aplicación/negocio siguen local, Supabase Auth y cc_stage/cc_stage_auth/cc_iam privados separados. No inventar esquema operativo ni multiempresa, no cargar staging, seed/db push/migrate dev remoto, no cambiar DATABASE_URL habitual a Supabase ni tocar producción/proyecto antiguo. Migraciones no destructivas nuevas autorizadas con respaldo proporcional. No entregable5 ni push/merge/cambio de rama. Mantener feature/fase-5 y prisma7.config.ts.

## Implementación del entregable4

Cierre E3 commit dad3cd5. E4 implementa frontera sesión/origen para /api/portal/, validación sin retirar campos extras, errores/logs saneados, límites generales sin cambiar plazos, trustProxy con CIDR explícitos y HTTPS/cookies/docs de producción. Ver FASE5-ENTREGABLE4.md para matriz y evidencia. Aplicados roles runtime cc_backend_runtime LOCAL y cc_auth_backend remoto, sin super/bypass/createdb/createrole. DATABASE_URL habitual sigue local; administración separada SOLO en .env.migracion.local, backups en .env.backup.local, Authruntime en .env.auth.local; archivos privados ignorados. Nuevo .env.privilegios.local y resguardo privado backup/configuracion impiden reprovisionar ciegamente. prisma7.config.ts mantiene nombre y lee conexión de migración separada; backend no importa esos valores administrativos.

Migración remota fase5_entrega4_privilegios_backend tras backups previos reales: rol NOLOGIN provisionado después, RLS solo para backend en correspondencia, dos funciones booleanas SECURITY DEFINER privadas con search_path vacío y sin EXECUTE/USAGE para roles API. No se tocó Auth administrado, staging ni negocio. public operativo sigue SIN tablas propias: no afirmar RLS operativo probado. 675 tests de contextos +8 HTTP de seguridad pasan;257 operaciones protegidas sin sesión401; pruebas REALES local/Auth de privilegios,12 denegaciones de roles API, regresión Auth y permisos retirados/roles inactivos/usuarios inactivos/identidades pendientes/sesiones vencidas-revocadas, con fixtures propias limpias. Compilación/lint finales se registrarán en el informe.

Avisos:40 INFO RLS sin políticas en staging esperados; WARN protección de contraseñas filtradas desactivada, documentación requiere Pro+, ajuste/plan no expuesto por conector; no facturación ni habilitación afirmadas. Plesk/proxy/TLS real pendiente enE9, ejemplo nginx preparado sin instalar. AntesE5 proponer/confirmar hitoE5.0 transición operativa+reconciliación de negocio como dependencia explícita de Storage/E6–8, no ejecutada ni autorizada automáticamente por E4. Expiración remota exacta aplazada y restauración AISLADA de BD con respaldo DEFINITIVO antesE10 intactas, distinta de restaurar usuarios efímeros. No iniciar E5/producción ni push.

Prueba adicional E4 detectó defecto previo del generador de rotación JWT (Base64 estándar frente a Base64URL exigido). Se corrigió scripts/rotar-credenciales-locales.ts y se normalizó la representación en .env/registro privado, comprobando bytes idénticos: NO nueva rotación, NO contraseñas históricas cambiadas, NO relajación de JoseTokens. El proveedor local real con runtime acotado pasó login/comprobación/cierre/rechazo después de corregirlo; pruebas Auth de cuatro contextos volvieron a pasar con fixtures limpias. Se documentan intentos fallidos y causa, sin esconderlos como aprobados. Negativos de proxy incluyen IPv4 universal mapeada como IPv6;8/8 HTTP finales correctos. Ver cierre técnico y límites operativos en FASE5-ENTREGABLE4.md.

Hallazgo HTTP real E4: Vite servía200 un dump/log en backup (solo se hizo HEAD). Corregido vite.config.ts/fs.deny preservando reglas nativas actuales y cerrando backup/dumps/SQL/logs; verificación real8 variantes403 (mayúsculas/escape/raw/@fs) y3 rutas legítimas200, sin descargar contenidos ni afirmar una investigación retrospectiva. Recarga mantiene4174estricto, no cambió vistas frontend. Servir solo dist en despliegue; no usar Vite ni raíz del repositorio como sitio productivo. Prueba scripts/verificar-hardening-archivos.ts reproducible.

E4 completado técnicamente en desarrollo:675 pruebas de contextos+8 de seguridad, inventario257 sin sesión401, acceso real local/Auth y privilegios/roles API, HEAD privados403; build y db:validate correctos. Comparación ESLint23 archivos contra dad3cd5 sin diferencias de diagnósticos; deuda global241errores/5advertencias no aprobada ni ampliada. Auditoría de17 valores/codificaciones privados contra cambios/bundle sin coincidencias, sin imprimirlos. Corregido entrecomillado del registro de provisión, sin repetir roles/rotación. Servicios Auth3002/frontend4174 permanecen encendidos; stop Ctrl+C, no duplicar. Límites antes de producción intactos: protección de contraseñas filtradas desactivada (plan/ajuste requiere gestión posterior), Plesk/HTTPS real enE9, BD operativa aún inexistente y hitoE5.0 propuesto/pte confirmación, respaldo definitivo/restauración aislada enE10. No E5/producción/push autorizado por este cierre.

## Preparación local de despliegue — 19/10/2026

Unidad local terminada, compatibilidad Plesk NO cerrada. pnpm build ahora valida tipos, genera
Prisma sin leer configuración privada y emite frontend/public y backend+shared/server en
release/plesk. Mantiene prisma7.config.ts y tsconfig.backend.json; emisión separada en
tsconfig.backend.build.json. Entrada app.cjs candidata operativa y compat.cjs diagnóstica,
CLI conexión TLS separada, manifiesto npm runtime+lock derivado de pnpm, inventario y guía
PREPARACION-PLESK.md. Sin ZIP, node_modules, .env, backups, SQL, seeds/migraciones o logs.

27 diferencias iniciales del lock npm:26 versiones nuevas y1dependencia nueva, ninguna por SO;
corregidas sin actualizar versiones del proyecto. scripts/locks-plesk.mjs fija/valida156 versiones
e integridades del grafo pnpm, overrides explícitos y hash;158 entradas npm por anidamiento.
Optional27/platform24 presentes en lock, npm instala binarios por sistema; peers opcionales de
desarrollo se omiten. Node24 objetivo, argon2/sharp se instalan en hosting, nunca copiar Windows.

REALES locales: build correcto/Vite1797, auditoría3/3, instalación limpia npm ci134 paquetes en
Temp fuera del proyecto y resolución propia, nativas reales, health200 de ambos arranques con
configuración sintética y conexiones salientes bloqueadas; npm ls correcto. Rechazo Auth
production conservado. Auditoría783archivos/11valores privados sin coincidencias. Lint dirigido
sin errores; no ampliar aprobación al lint general241errores/5advertencias. Primer verificador
health falló por expectativa ok/status, corregido y repetido con éxito. No pruebas CRUD/remotas.

Destino pruebas.correascenter.com AUTORIZADO pero existencia/creación NO confirmada. No
Chrome/Plesk/Supabase/producción en esta continuación por instrucción del propietario. Guía
manual de comprobación/creación sin coste y aislamiento/restricción en PREPARACION-PLESK.md.
Pendiente comprobar SO, Node, independencia Node/subdominio, modalidad real, SSH/cuotas,
instalar y ejecutar en hosting, HTTPS/certificado, privacidad HTTP y conexión SQL limitada TLS.
Windows no acredita Linux; app.cjs/compat.cjs no aprobados para Passenger. No credenciales
administrativas/migración/respaldo en proceso web ni endpoints para entregar Custom Secrets.

E4.5 propuesto para ensayo operativo remoto sigue SIN autorización de ejecución. E5 Storage
no iniciado. E9 conserva validación integral final de despliegue/HTTPS; E10 exige restauración
AISLADA del respaldo DEFINITIVO y reconciliación antes del corte. Restauraciones de cuentas
efímeras no sustituyen restauración de BD. Expiración remota exacta aplazada; protección de
contraseñas filtradas desactivada, plan/ajuste no verificado, sin facturación ni cambio en este hito.

Cierre técnico E4.5: build final y paquete con2clientes Prisma verificados realmente por
instalación limpia/arranques aislados Windows;156versiones conservadas. Lint dirigido0errores.
Los criterios comprobados de datos/SQL/Prisma/backend pasan; allowlist4175 confirmada por el
propietario el20oct2026: E4.5 cerrado en desarrollo. No afirmar correo/PKCE probado allí;
reservar ese recorrido para validación integral. Mantener pendientes antes de producción
y no iniciar E5 automáticamente.

## E6 — contacto y correo Edge, 20 octubre 2026

Implementado, NO cerrado: ver FASE5-ENTREGABLE6.md para evidencias reales/simuladas y configuración pendiente. Inicio reutiliza contacto; consulta+lead+outbox+idempotencia atómicos, conservando reglas previas. Migración20261020191846 aplicada al proyecto nuevo; función send-contact-email v2 ACTIVE, invocación sin credencial rechazada401. Respaldo previo verificado por lectura/índice/hash, sin restauración aislada.

Despacho DESACTIVADO en .env.contactos.local. Secretos SQL limitados e invocación generados en archivos privados, todavía no instalados en Edge. Ningún correo enviado. Faltan destinatarios originales inequívocos, proveedor/remitente/secretos SMTP465, autorización de buzón y mensaje de prueba y recepción real; revisión visual manual también pendiente. No usar Gmail personal como destino comercial por defecto. No activar ni procesar cola hasta completar configuración y autorización.

Pruebas SQL/Fastify remotas con fixtures limpiadas y rollback real ante fallo inducido; transporte/handler simulados y helper frontend unitario. Tipos Node/Deno y build verificados; sin nuevas versiones de dependencias. E5 permanece cerrado en su ensayo remoto. Mantener pendientes de seguridad, recuperación4175, expiración remota aplazada, Plesk/HTTPS, E9 y restauración definitiva AISLADA PostgreSQL+Storage E10. No E7 ni producción.

### E6 — continuación con destinatarios confirmados, rotación y prueba real

El propietario confirmó los To comerciales ventas@correascenter.com + luis.gallegos@correascenter.com, simultáneos/sin CC/BCC, separados del buzón privado de prueba. Plantilla original recuperada, From explícito Correas Center Web, asunto con nombre y Reply-To validado. Teléfono opcional confirmado y adaptado; coerción de tipos inválidos rechazada antes de AJV. Sin nuevas reglas de asociación de leads.

Credenciales expuestas accidentalmente por el propietario: contraseña de cc_contact_mail y clave Edge renovadas expresamente, consumidores privados coordinados, TLS y privilegios limitados verificados. Verificación inicial interrumpida y completada por comprobación posterior sin volver a rotar; no afirmar prueba de rechazo de contraseña anterior. El propietario confirmó sustitución de Secrets. No tocar SMTP/Auth, cuenta ni permisos. Archivos privados de recuperación bajo backup/fase6, nunca Git ni release.

Función send-contact-email ACTIVE versión13. Cola general permanece0; backend3003 recargado y frontend4175 disponible. Recorrido REAL Inicio en Edge aislado/headless (no Chrome):1POST202 y confirmación visible; capturas escritorio/móvil inspeccionadas. SQL1contacto/1lead/1evento, contenido aprobado. Único envío Gmail REAL aceptado con intentos1; recepción/contenido en buzón PENDIENTES de confirmación del propietario. Reutilización lease409, To inyectado400 y sin autorización401, sin otro envío ni cambio de aceptación. Consulta Prueba E6 conservada para trazabilidad. Plan/IDs/resultados/capturas son privados en backup/fase6.

Ver FASE5-ENTREGABLE6.md para pruebas reales frente a simuladas y límites visuales. Seis pruebas pertinentes nuevas/transporte/API pasaron, más dos previas del helper; build y156versiones conservados. E6 NO cerrado aún por recepción pendiente; E7 no iniciado. Mantener Plesk/HTTPS, seguridad/expiración aplazadas, recuperación4175, E9 y restauración DEFINITIVA AISLADA PostgreSQL+Storage E10.

Validaciones adicionales E6 comprobadas REALMENTE en Edge aislado tanto Inicio como /contact: teléfono opcional y corto rechazado, email inválido, envío vacío/foco, Tab, :focus-visible/estilo visible y ancho390sin desbordamiento. CeroPOST nuevos y cerocorreos adicionales; las peticiones se bloquearon como salvaguarda. Recepción del único correo continúa pendiente de confirmación, sin atribuirla a SMTP250.

### E6 — recepción confirmada y revisión de diseño pendiente

Propietario confirmó recepción REAL de la primera prueba; solicitó plantilla profesional y autorizó un único correo adicional al mismo buzón privado. HTML rojo/negro/blanco, tablas/inline, datos apilados, mensaje separado y pie, manteniendo texto alternativo/escape y reglas. Edge send-contact-email versión16 ACTIVE.

Único adicional aceptado SMTP, total2intentos. Contacto/lead/evento reutilizados (1/1/1); primera entrega y confirmación conservadas en datos.pruebaDiseno.primeraEntrega y evidencia privada. Message-ID de revisión distinto/estable; guardias de una sola ejecución y cola general0. Ninguna migración nueva ni cambios de permisos, Auth, SMTP, destinatarios o producción.

Preview en Edge720/390 y textos largos comprobado, revisión independiente estática y6tests pertinentes/lint/Deno correctos. No reejecutar build sin necesidad: cambios solo Edge/herramienta administrativa, fuera de release. Primera recepción aprobada; visual Gmail de la plantilla NUEVA pendiente de confirmación expresa. E6 sigue abierto hasta esa confirmación; no E7. Mantener todos los pendientes anteriores de producción.

### Estado vigente — E6 cerrado por aprobación del propietario (21 octubre 2026)

El propietario aprobó el diseño mejorado en Gmail («Si me gusta gracias»), tras haber confirmado recepción real de la primera prueba. E6 queda CERRADO en su alcance de ensayo operativo remoto. Esta confirmación resuelve los estados pendientes de recepción/diseño anotados arriba como historial. No inferir comprobación del usuario en móvil u otros clientes.

Sin nuevos envíos, pruebas, build, migraciones ni cambios remotos por este cierre documental. Conservar modo prueba y despacho general0 de la última configuración verificada, destinatarios comerciales separados y consulta/lead/evento de prueba con historial para trazabilidad. No borrar ni reenviar automáticamente. Pendientes antes de producción: recuperación completa4175, seguridad/expiración remota aplazadas, compatibilidad Plesk/Linux/HTTPS, validación integral E9, copia externa protegida y restauración DEFINITIVA AISLADA coordinada PostgreSQL+Storage E10. E7 no iniciado; requiere nueva instrucción del propietario.

## E7 — implementación del ensayo remoto, 21 de octubre de 2026

Autorizado por el propietario tras cerrar E6. Leer FASE5-ENTREGABLE7.md antes de continuar.
Migración REAL20261021050627_fase5_entrega7_crm_correos: cola CRM, intentos y auditoría de
suscripción en cc_crm, RLS/grants limitados. Respaldo remoto previo verificado por índice,
lectura íntegra y hash; no restauración definitiva. Sin cambios de Prisma/Auth/stage/Storage.
Función send-crm-email v1 ACTIVE; transporte/estilo E6 compartidos, SMTP solo en Edge465.

Asignación inicial/cambio encola dentro de transacción con lead/auditoría; sin cambio no avisa,
sin correo válido queda bloqueado. Dirección desde cuenta IAM, permisos y superadmin intactos.
Suscripción: inactivo hasta confirmación24h, baja con token propio del ciclo, versión protegida.
Decisión del propietario: baja requiere confirmación nueva; pausados/eliminados bloqueados.
No activación ni notificación a históricos. Tokens aleatorios, hashes y AES-GCM en cola;
CRM_TOKEN_KEY instalada privadamente en Node y Edge por el propietario. Nunca revelar su valor.

Modo prueba, CONTACT_MAIL_DISPATCH_ENABLED=0 y CRM_MAIL_DISPATCH_ENABLED=0. No habilitar
masivamente para probar. Usuario autorizó exactamente2correos a su buzón privado: lead inicial
+ confirmación de suscripción. Ambos fueron aceptados REALMENTE por Gmail,1intento cadauno,
lease reutilizado409. Recepción y presentación PENDIENTES del propietario; no cerrar E7 hasta
registrar esa respuesta. Sus fixtures identificadas en plan privado se conservan para revisar
los enlaces; limpiar solo esas al terminar y conservar auditoría. No repetir los envíos.

Pruebas SQL/runtime/TLS de reglas, estados, permisos, superadmin y ciclos realizadas; fallos
inyectados/relojes alterados y SMTP/HTTP falsos se distinguen como mixtos. Pruebas de navegador
REAL Edge aislado (no Chrome): solicitud desde Inicio, confirmación explícita, dobleclic1POST,
reutilización/baja, Tab/foco y ambos temas a1440/390/320. Se detectó/corrigió abrir enlace nuevo
en misma pestaña; repetición pasó. Un503 fue interceptado para UI; no fue fallo real del servidor.
No se consumieron enlaces del propietario. Fixtures automáticas retiradas, auditoría conservada.
Tipos y build offline verificados; cierre documenta comprobaciones finales y exclusiones.

Conservar los pendientes de E6: Auth4175 completo no repetido, expiración remota exacta aplazada,
contraseñas filtradas desactivadas/configuración-plan sin resolver, compatibilidad real Plesk,
HTTPS/Linux, E9 integral, E10 respaldo definitivo+restauración AISLADA PostgreSQL/Storage y copia
externa protegida. No E8, proyecto antiguo, Plesk/DNS/producción ni push/merge.

Cierre técnico E7: build final offline aprobado,156versiones/integridades conservadas;
6pruebas E7+6de transporte E6 y1frontend de suscripción aprobadas. Lint nuevo dirigido0;
el test histórico conserva sus4errores no-explicit-any idénticos a HEAD, sin deuda añadida.
Revisión de exclusiones:18valores privados y848archivos del paquete,0coincidencias; ningún
privado versionado.35archivos revisados para commit. Sin index.lock ni intervención de procesos
ajenos. API3003 y frontend4175 permanecen iniciados, flags de despacho0. Pendiente exclusivamente
para la aceptación E7: confirmación de recepción/diseño del propietario y retiro de sus fixtures.

## E7 CERRADO — confirmación del propietario y limpieza, 21 de octubre de 2026

El propietario respondió «Si recibí ambos correos y funciono correctamente» a la revisión
solicitada. Resuelve el pendiente de recepción/revisión global de ambos mensajes del cierre
anterior (commit5adec5a5efba7cc55c1bb426e6df60c4b3591e42). No inferir móvil/otros clientes ni
resultados manuales individuales no detallados. Los pasos individuales ya tienen evidencia
real de navegador/API/SQL en FASE5-ENTREGABLE7.md.

Limpieza REAL específica del plan privado:27relaciones comprobadas,9filas propias retiradas
(2correos,1intento,1suscriptor,1lead,1contacto,1empresa,1perfil y1cuenta), en transacción
Serializable, sin CASCADE ni borrado por patrón. Conservados28eventos de suscripción y toda
auditoría previa; agregadas2constancias técnicas IAM de recepción/entrega sin PII o tokens.
Resultado:2leads/0suscriptores/1evento E6/0eventos E7/0empresas de prueba E7. No cuentas
históricas, Auth administrado, originales, Storage o respaldos modificados. Evidencias privadas
en backup/fase7. Enlaces de las fixtures retiradas quedan invalidados por su retirada.

E7 cerrado dentro del ensayo remoto. Sin nuevos envíos ni repetición de pruebas/build;
no cambió código de producto ni migraciones. Modo prueba y ambas banderas de despacho0.
Conservar todos los pendientes previos de producción (Plesk/Linux/HTTPS, Auth4175 y expiración
remota aplazadas, seguridad registrada, E9, copia externa y restauración AISLADA definitiva
PostgreSQL+Storage E10). No iniciar E8 ni push/merge sin nueva instrucción.

## Plan vigente tras cierre E7 — E8 y nuevo E8.5

El propietario confirmó E7 y autorizó E8 (Sucursales y Nosotros) únicamente en ensayo remoto.
Leer FASE5-ENTREGABLE8.md. Cierre E8 pendiente de su confirmación visual; no anticiparla.
Conservar contenido real, CRM/CMS, permisos, edición administrativa y funcionamiento local.

Ampliación expresamente acordada, todavía NO autorizada para implementar:
E8.5 — Revisiones y modificaciones, después de E8 y antes de E9, sin renumerar lo existente.
Se organizará con las observaciones que entregue el propietario antes de comenzar: orden,
claridad, usabilidad, correcciones funcionales/visuales y navegación en público/administración.
No equivale a rediseño general ni autorización abierta.

Observación01 de E8.5: tabla de gamas sin agrupación clara por grupo. Cuando se autorice:
identificar vista y relación/orden, agrupar globalmente por grupo y ordenar dentro de cadauno,
conservar filtros/acciones/paginación; no limitarse a ordenar la página visible si la agrupación
global queda mal. No modificar asociaciones reales. Otras observaciones pendientes de recibir.
No se investiga ni implementa esta observación durante E8.

Orden restante: E8 → E8.5 → E9 (validación integral y despliegue, incluidos cambios E8.5)
→ E10 (corte productivo). Mantener correo prueba/ambos despachos0; sin envíos, Plesk/DNS,
producción, push o merge. Conservar todos los pendientes de seguridad, Auth4175/expiración,
compatibilidad Plesk/Linux/HTTPS, copia externa y restauración DEFINITIVA AISLADA PG+Storage E10.

### E8 implementado — pendiente de confirmación visual del propietario

Sucursales /branches ahora tiene vista específica (antes destino genérico),4sucursales reales,
detalles independientes nativos, datos disponibles y enlaces/mapas validados. Nosotros /about
conserva registros/pestañas CMS y edición existente, mejora jerarquía, tarjetas e historia,
evita duplicados idénticos y presenta el logo configurado con fondo oscuro. Sin foto inventada:
Registros CMS no tienen imagen institucional asociada. Legal /privacy,/terms preservado.

Pruebas REALES Edge aislado (no Chrome): escritorio1440/móvil390y320 sin overflow; Enter/Espacio,
Tab/foco visible, tabs con flechas/Home/End, logo cargado, enlaces y Contacto. Vacíos/503/logo404
y entradas inválidas se simularon en red; reintento recuperaAPIreal. Cero escrituras aAPIpropia,
no correos ni fixtures persistentes. Los mapas se validaron por iframe/destino; no se garantiza
interacción o todas las teselas externas. Reconciliación SHA256 de datos CRM/CMS sin diferencias.

2tests destinos+2existentes afectados aprobados; lint dirigido0; pnpm build frontend/backend
aprobado offline,156versiones/integridades conservadas. No migraciones/BD/Storage/Auth/permisos
ni dependencias modificados. Mantener prisma7.config.ts y conexiones habituales separadas.
Evidencias privadas en backup/fase8; ver FASE5-ENTREGABLE8.md para lista visual y límites.

Comparación lint HEAD/actual: vista-publica conserva 1error/2advertencias de hooks y el test
existente conserva 1error no-unused-vars; sin diagnósticos nuevos. No declarar lint general
aprobado. Revisión de exclusiones y valores privados conocidos sin coincidencias en índice
ni release; evidencias privadas no versionadas. No equivale a revisión de todo el historial.

E8 NO cerrado todavía: espera confirmación visual del propietario en /branches y /about.
E8.5 únicamente registrado (gamas por grupos y rendimiento prioritario), sin implementar;
no comenzar hasta nueva instrucción. Orden E8 → E8.5 → E9incluyendoE8.5 → E10.
Ambos despachos0, modo prueba, no envíos/Plesk/DNS/producción/push/merge. Pendientes previos
conservados, especialmente compatibilidad Plesk/HTTPS y restauración AISLADA definitiva PG+Storage.

### E8.5 — ampliación de planificación, 22 de octubre de 2026

E8 sigue pendiente de revisión/confirmación visual del propietario. El nuevo mensaje no
aprueba sus vistas ni autoriza iniciar E8.5. Solo documentación; no medir ni optimizar todavía.
Detalle vigente en la sección E8.5 de FASE5-ENTREGABLE8.md.

Prioridad: rendimiento del portal y sitio público. Tiempos observados por el propietario:
20–40 segundos habituales al entrar al portal, peor caso aproximado de 3 minutos; también
lentitud al recuperar registros públicos. NO son mediciones instrumentadas ni demuestran
que Supabase sea la única causa.

Al autorizarse E8.5: línea base reproducible sin secretos/PII, separando autenticación,
sesión/permisos, API, conexión/consultas BD, transferencia y renderizado. Identificar bloqueos,
duplicados, encadenamientos, consultas repetidas, reintentos/timeouts y conexiones; distinguir
primera carga, posteriores e inactividad. Optimizar las causas predominantes según evidencia:
consultas/relaciones/campos/paginación/índices justificados, reutilización de conexiones,
Auth/IAM, paralelismo independiente y caché/invalidación aislada por usuario y sesión.
Datos secundarios no deben bloquear toda la vista; estados claros de carga/error/reintento.
Spinner/skeleton, mayor timeout u ocultar contenido no acreditan solución del rendimiento.

Preservar permisos, superadmin, auditoría, reglas, sesión, TLS y RLS; caché sin exposición
entre usuarios ni acceso con permisos revocados. No cambiar proveedor/plan/arquitectura sin
justificación y autorización. Comparar antes/después con varias mediciones equivalentes de
acceso al portal, listados y principales vistas públicas; registrar causas/cambios/limitaciones,
definir objetivos medibles desde diagnóstico y separar desarrollo de validación Plesk en E9.

Mantener gamas: agrupación global por grupo/orden interno, filtros/acciones/paginación,
sin alterar asociaciones ni limitar el arreglo a la página visible. Otras observaciones
podrán incorporarse antes de iniciar. Orden E8 → E8.5 → E9 → E10 sin renumerar.
Sin build ni pruebas funcionales por esta edición documental; sin cambios de configuración,
correo prueba/despacho apagado conservados, sin Plesk/producción/push/merge.

## E8 cerrado y E8.5 autorizado — 22 de octubre de 2026

El propietario confirmó revisión visual y aprobación de Sucursales/Nosotros en escritorio
y móvil. E8 CERRADO dentro del ensayo remoto. La nueva autorización sustituye la espera
indicada en entradas anteriores: iniciar únicamente rendimiento y agrupación de gamas.
Detalle vigente y evidencias en FASE5-ENTREGABLE8.5.md. E8.5 NO cerrado: espera su revisión.

Línea base real antes del código: tres muestras API/Edge por ruta, SQL contado, conexión,
Auth, transferencia y DOM separados. No atribuir automáticamente demora a Supabase: consulta
de permisos ejecuta en menos de1ms en BD pero los viajes remotos fluctúan mucho. No se
reprodujo el peor caso observado de3min. La mediana inicial del portal normalizada era7,85s;
última serie6,47s (rango3,22–6,84s). No prometer tiempos fijos ni dar por eliminados los picos.

Permisos: una consulta relacional selecciona slug con los mismos estados/vínculos, deduplicada
solo dentro del GET, aislada por DB/actor, borrada/desactivada al terminar/abortar/timeout.
No memo en escrituras ni entre solicitudes. Sesión/perfil/identidad paralelos DESPUÉS de Auth;
no se omiten getUser, session_id remoto, huella, vigencia, revocación o restricciones superadmin.
GET /api/portal/inicio compone casos existentes y conserva5auditorías/contextoHTTP, perfil
mínimo y capacidades, no-store, fallos parciales saneados y actor exclusivo de sesión.
MarcoPortal/PortalBase comparten lectura porusuario; acciones/listados siguen autorizándose
en sus APIs. Entrada2GET en vezde6; inicio agrupado30SQL,1Auth,3muestras200 sin fallos.

28pantallas secundarias lazy: sesión/guardas/inicio/acceso intactos; Suspense/límiteerrores
soloOutlet conserva navegación, recarga real si módulo falla. Recursos iniciales183→32 y
transferencia Vite11,00→5,72MB; no equivalen a producción. Pública: empresa doblelectura→1,
prefetch de Sucursales/Nosotros con caché pública existente, sin tocar TTL/invalidaciones.
No hay mejora consistente demostrada en Sucursales/Inicio; conservar este límite, separar
red/host/Vite y contrastar experiencia del propietario. No declarar resuelta toda lentitud.

Gamas: helper puro ordena todo porgrupo/orden/ID, desconocidos/singrupoalfinal; público antes
filtro/límite50, admin muestra grupos, tbodyindependiente y celdas porID. Datos/asociaciones/
órdenes guardados/acciones/permisos intactos. Pruebas62filas sintéticas y regresión de edición.
Evidencias privadas backup/fase85; no versionar métricas/configuración privada/capturas.

Sin cambios en DB/esquemas/índices/grants/RLS/Auth/Storage, proveedores/planes, SMTP o .env.
Solo auditoría y sesiones normales de las pruebas API; no fixtures operativos creados.
Se conservan modo prueba/despachos0 y todos los pendientes previos (Auth4175/expiración,
seguridad, Plesk/Linux/HTTPS, validaciónE9 y restauración AISLADA definitiva PG+Storage E10).
Propuesta fuera de alcance registrada: búsqueda textual en listados generales de catálogo
actualmente filtra página recibida; no se modificó. No ampliar ni iniciar E9/push/merge.

Comprobación real de gamas en Edge aislado: 17filas, cuatro grupos de administración,
orden del conjunto completo y filtro público correctos; capturas escritorio/móvil revisadas.
Navegación entre listados y logout con rechazo de cookie anterior comprobados; no ediciones
de contenido. La revisión independiente no dejó hallazgos pendientes. Pruebas dirigidas
42/42 y18/18 (con solapamiento), más1/1 equivalencia de14iconos instalados. Las pruebas
con dobles no equivalen a modificar permisos reales; detalle en FASE5-ENTREGABLE8.5.md.

Iconos públicos importados por subruta reducen transferencia Vite unos1,48MB, sin cambiar
dibujos/versiones. Última serie pública sin build concurrente: medianas Sucursales5,03s,
Nosotros5,09s, Inicio3,22s (contenedor). NO acredita mejora consistente de tiempo público;
conservar resultados desfavorables. Interceptación desactiva caché HTTP en el instrumento;
las recargas posteriores no representan una sesión normal con caché HTTP caliente.
La sonda de pool tras12s inactivo no equivale a portal tras inactividad prolongada.

Revisión pendiente del propietario: /portal, listados de catálogo, gama administrativa
/portal/catalogo/categorias/1/gama y pública /products/correas/trapezoidales; Inicio,
/branches y /about. E8.5 permanece abierto para revisar resultados y contrastar la demora.
Los picos extremos y la mejora pública perceptible no están demostrados como resueltos.

Build final aprobado con cambios completos: tipos de ambos componentes, Prisma offline y
release/plesk;156 versiones/integridades idénticas. Lint dirigido y comparación HEAD de
los cuatro archivos con diagnósticos previos sin nuevos errores; no declarar lint general
limpio. Sin migraciones/seed. Backend reiniciado controladamente en3003 y Vite4175 conservado;
frontend200 y API privada sincookie401 comprobados. Ambos quedan disponibles para revisión.
La copia temporal de credenciales de medición fue retirada; originales privados intactos.

## E8.5 abierto: incidencia de guardado corregida — revisión del 22 de octubre

El propietario NO aprobó E8.5: reportó Error interno al asignar grupo a BB. Inspección real:
fila6/gama1, grupo5 de la misma gama; intento no persistido. BB conserva descripción original,
grupo null y fechas intactas. No se editaron sus datos para reproducir el fallo.

Reproducción con fila sintética18, contrato PATCH correcto y opcionales null. Causa reproducida:
P2028 real, transacción vencida (respuesta8,18s con Auth); validación N+1,34consultas y4,48s
en una muestra del caso de uso, contra límite Prisma5s. Ensayo de50ms por consulta fue
INDUCIDO y verificó rollback; no confundirlo con el fallo real. No hay traza de la captura
original para afirmar su código exacto. Quitar N+1 por sí solo no bastó y se documentó ese fallo.

Validación por conjuntos preserva gama/estado/IDs;26consultas en variante comparable. Límite
acotado10s solo en transacciones gamas, Serializable/permisos/bloqueos/versión/auditoría intactos;
sin reintentos automáticos ni aumento general de timeouts. Timeout503 útil y logs saneados.
UI final: grupo5 y cambio a1, guardado200, recarga y agrupación admin/pública correctos.
Solo se eliminó fila sintética18 tras verificar identidad/cero dependencias;17filas restantes,
BB intacta y auditoría conservada. No migraciones/grants ni Storage/correos modificados.

Captura segura opcional: DIAGNOSTICO_RENDIMIENTO=1 en backend de desarrollo añade Server-Timing
y UUID correlacionable; scripts/e85-capturar-demora.js como Snippet de DevTools antes del
recorrido, ccDemora.resultado() mientras espera/al terminar, ccDemora.detener() al concluir.
Solo memoria, rutas clasificadas, sin cuerpos/tokens ni envío externo; no compartir HAR.
Detalle, evidencias reales/inducidas y recorrido en FASE5-ENTREGABLE8.5.md. Mejora pública
consistente y picos de3min SIGUEN ABIERTOS; no atribuirlos automáticamente a Supabase.
E8.5 espera nueva revisión del propietario. Correo prueba/despachos apagados; no E9/producción.

Diagnóstico público acotado: misma API3003, tres vueltas por ruta Vite4175 y compilado local
temporal4176 (solo GET público). Medianas Sucursales3,77→1,96s, Nosotros3,61→2,08s; Inicio
contenedor2,77→3,17s (no mejora). Bytes ~10,16MB→0,50MB en Sucursales. Contrasta modalidades,
NO prueba una nueva optimización ni Plesk; captura con caché HTTP desactivada/externalbloqueado,
retirada acotada de fixture solapada con parte de Vite. Rendimiento público global/picos3min
siguen pendientes; usar captura segura al ocurrir, no repetir cargas sin hipótesis.

Corrección: build final completo aprobado (156locks coherentes), regresión final22/22 y
snippet verificado además en Edge real. Lint dirigido sin nuevos diagnósticos; esquemas-catalogo
conserva1no-useless-escape idéntico aHEAD y errores generales previos no se corrigen aquí.
4176 detenido/comprobado inaccesible;3003 y4175 disponibles (401privada/200frontend).
Documentación contiene pasos concretos para revisar el guardado y capturar la demora.
E8.5 permanece abierto; no afirmar solucionados tiempos públicos o pico3min.

## Confirmación puntual y análisis ampliado E8.5

El propietario confirmó el guardado al asignar grupo a fila. Incidencia confirmada en su
revisión; E8.5 NO aprobado/cerrado. BB sin grupo en entradas anteriores era un snapshot del
diagnóstico; no deshacer cambios posteriores del propietario ni asumir su estado actual.

Nueva autorización: SOLO diagnóstico/propuestas de velocidad, diseño y facilidad de uso
del sitio público y portal. Informe FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md:20propuestas
F/R/U con evidencia/hipótesis, prioridad, esfuerzo, riesgos y criterio de aceptación; bloques
A–H para aprobar. No implementar automáticamente sus recomendaciones.

Reutilizadas mediciones previas; lectura de código e inspección Edge aislado (sin Chrome),
sin guardados/fixtures ni cambios de contenido. Listados claros y formularios oscuros de
IAM/Catálogo/CRM/CMS, público/móvil; sin certificación completa de contraste/teclado.
Datos de sesión/auditoría normales de lectura, no operaciones comerciales. Conteos de solo
lectura dimensionan búsqueda (CMS27contenidos frente a25por página); no nuevo corte global.

Prioridad recomendada: B lecturas repetidas/capacidades de portal, C modal móvil de producto,
D reducción segura de consultas de gamas, manteniendo A captura real del episodio lento.
Después E búsqueda global administrativa y F camino público útil, según prioridad del
propietario; G/H mejoras de comodidad/escala posteriores y condicionadas a evidencia.
Modal móvil observado:350px cliente/417contenido, Guardar fuera; no corregido todavía.
Catálogo/CRM filtran páginas100 y CMS25; IAMUsuarios recibe todo, público filtra antes de
paginar o consulta servidor según ruta: no generalizar la limitación a todos los contextos.
CMS muestra lecturas extra de capacidades; StrictMode puede afectar duplicaciones de dev.

Rendimiento público consistente y pico3min siguen abiertos; falta captura de inactividad
real, no prometer resolución por límite10s ni comparación Vite/compilado. Mantener todos
los pendientes productivos. Solo cambio documental: sin nuevo build/suites/migraciones,
permisos/dependencias ni Plesk/DNS/producción; correo prueba/despachos0 comprobados.
Esperar decisión explícita de bloques. No E9, push o merge.


## E8.5 — ampliación de análisis al proyecto completo, 22/10/2026

El propietario amplió SOLO análisis/documentación, sin aprobar bloques ni implementación.
Informe FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md conserva20IDs F/R/U y añade N01–N08 y
S01–S05, sin duplicar. Incluye mapa, cobertura R/P/pendiente y familias de casos de uso
(289módulos, NO289procesos ni cobertura completa), entradas API/UI, reglas, permisos,
persistencia y efectos. Revisión profunda estática de muestras IAM/gamas/CMS/contacto/
asignación/suscripción/Storage/outbox; resto parcial explícito. No nueva auditoría remota.

Hallazgo N01: sincronizar identidad espera Auth dentro de transacción/bloqueo SQL con
límite120s; riesgo confirmado por código, NO causa demostrada del pico3min. N02: SQL de
usuario puede estar confirmado aunque sync posterior falle; proponer estado pendiente y
recuperación segura. No quitar fail-closed ni coordinación/versiones para optimizar.
N04: ciclo upload→referencia no atómico; residuos posibles al cancelar/fallar, sin autorizar
limpieza real. N03 errores basados en texto; N05 operación futura de colas/ambigüedad;
N06 pruebas por invariante; N07 contrato entre clientes Prisma; N08 runbook histórico.

SEO:6GET locales de HTML inicial (Inicio/productos/Sucursales/Nosotros/acceso/inexistente)
mostraron200/título genérico/lang=en y sin metadata inicial. Código añade parte tras JS,
sin og:image/política SEO por ruta del CMS. Noindex ensayo/portal y canonical/404/sitemap
requieren diseño; no se propone SSR automáticamente. Fuentes oficiales Google/OG enlazadas,
comportamiento específico X/Meta no verificado. No extrapolar Vite a Plesk ni certificar
indexación/preview reales. Revisión visual anterior reutilizada, sin nueva navegación visual.

Prioridad recomendada: C F01 modal móvil Guardar, B capacidades/entrada, A captura existente
en paralelo, I1 diagnóstico dirigido de sync antes de I2. Luego D gamas/E búsqueda/F público;
L1 SEO base/noindex antes exposición, L2 metadata/URLs tras decisión; K retención archivos y
M operación colas requieren decisiones específicas. Esperar selección explícita del propietario.

Guardado de grupo confirmado solo en su alcance; reducción portal medida conservada; mejora
pública consistente y pico3min abiertos. Mantener recuperación4175 no repetida, seguridad y
expiración remota aplazada, Plesk/HTTPS, validación integral y restauración aislada del respaldo
definitivo SQL+archivos antes producción. Pruebas de cuentas efímeras no son esa restauración.
Solo documentos; sin build/suites nuevas, migraciones, cambios de negocio, correo ni activación.
Flags locales apagados y preparación privada de modo prueba comprobadas; no nueva consulta
remota de Secrets. E8.5 abierto; E9/E10 sin iniciar, sin Plesk/DNS/producción, push o merge.


## Estado primera tanda E8.5 — bloque C implementado, 22/10/2026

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


## Primera tanda E8.5 — cierre técnico C/B/I1, pendiente revisión

C commit0681e53: grid/file reducibles corrigen Guardar móvil, foco restaurado en modal compartido;
6combinaciones reales320/390/1440 y temas, editor con subida simulada, CMS adicional. B commit
1d6c236: bootstrap por marco/usuario para CMS/Catálogo/CRM/Roles, sin caché global; background
focus60s coalesce simultáneo y revalida capacidades. Dev3muestras: CMS mediana5,727→3,154s,
peticiones7→2; entrada2,673→3,699s, productos2,532→2,530s, CRM1,832→2,373s: no mejora general.
Conteos incluyen intentos StrictMode. Retorno único711ms sesión/2168ms bootstrap manteniendo
contenido, sin línea base comparable de esa duración.7frontend+7guardas backend aprobadas.

I1 añade medición opt-in DIAGNOSTICO_IDENTIDADES=1 solo development y correlación HTTP cuando
DIAGNOSTICO_RENDIMIENTO=1. Sin IDs de usuario/PII/credenciales/SQL en log. No activo en escrituras
reales ni reinicio de servicios. Login/comprobar solo leen preparada, no sincronizan; sync en
administración/contraseñas/recuperación/mantenimiento. DOBLE pool1 con retardo80ms midió proveedor
96,1ms y transacción150,5ms, lectura concurrente esperando; NO tiempos Supabase ni causa del3min.
6I1 finales+12Auth existentes aprobadas; conserva pendientes/versión al fallar. No I2: propuesta
serializar por identidad fuera de transacción, finalización versionada y ambiguos sin solapamiento;
lease SQL no impide por sí sola una respuesta Auth antigua tardía. Ver informe para fases/límites.

Build final C+B+I1 aprobado, locks156 y release/plesk auditado sin conexión BD/seed/migraciones;
prisma7 y restricciones intactos. Lint B comparado16→13previos, I1sin diagnósticos; no nueva suite
general. Sin datos de negocio/objetos reales nuevos; sesiones pruebas cerradas y auditoría intacta.
Correo prueba/despachos0 locales conservados, no Secrets remotos modificados. Servicios existentes
no detenidos; no nueva instancia. Propietario revisar C/B; A/públicos/pico3min, D/E/F, SEO/operación,
4175recuperación, seguridad/expiración remota, Plesk/HTTPS y restauración aislada definitiva SQL+
Storage siguen pendientes. E8.5 abierto; esperar selección de otros bloques, no E9/push/merge.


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

## Continuación correctiva E8.5 — 23 de octubre de 2026

El propietario pausó su edición y autorizó temporalmente HMR y reinicios controlados de3003/4175
para esta intervención. No trasladar esa excepción a futuras sesiones sin coordinación; siguen
vigentes protección de datos, borradores, versiones, permisos, auditoría y prohibición de
restaurar estados antiguos o usar BB/3VX como fixtures.

- Corregidos código técnico ASCII de grupos (ñ/tildes permitidas en el nombre), patrón HTML
  `/v` con guion escapado y mensaje útil de campo/backend; no renombrar códigos existentes.
- Errores de carga separados de escritura, errores por formulario/confirmación e intento,
  borrador conservado y respuestas tardías aisladas. Mantener bloqueo de conflicto409 y aviso
  de guardado persistido con recarga fallida; nunca repetir esa escritura automáticamente.
- `dark:` vinculado al tema explícito del portal; botones de gamas con texto/fondo y foco,
  variables claras acotadas y ayudas oscuras legibles con paleta existente. Cambio compartido
  de textos secundarios incluye Catálogo/CRM; la comprobación visual de estos cambios NO pasó.
- ENOMEM de `uv_os_get_passwd` no se reprodujo al comprobar userInfo/tsx con el mismo Node.
  No atribuirlo a RAM ni dar su causa por demostrada; no se cambiaron dependencias ni secretos.
  Vite sí cayó por EBUSY al vigilar artefactos documentales ajenos: watch ignora docs/backup/
  release. No consultar ni versionar las nuevas carpetas ajenas docs/GA y docs/masterclass.
-18 pruebas aisladas aprobadas (7 Fastify,7 React formulario/hook,4 página con APIs dobles),
  más pruebas HTTP reales remotas sobre una jerarquía propia identificada en el informe E8.5.
  Creación/edición/asignación/cambio de grupo, nombre Unicode, opcionales y lectura posterior
  comprobados; versión obsoleta409. Esto NO acredita el recorrido desde Chrome.
- Chrome bloqueado técnicamente: timeout/pestaña perdida y creación de ventanas no admitida.
  El propietario abrió4175 y confirma login visible; extensión «ChatGPT hit a snag», pestaña
  NO compartida. No repetir intentos indefinidamente ni eludir el bloqueo. Continuar solo
  tareas independientes; revisión manual de ambos temas,320/390px, teclado/foco, formularios
  y persistencia desde Chrome pendiente según pasos en FASE5-ENTREGABLE8.5.md.
- Fixture sin menú CMS público: respuesta pública404, no aprobada su visualización. No alterar
  contenido/menús reales para convertir un fixture en prueba pública. Sin objetos Storage nuevos.

E8.5 abierto. C mantiene subida HTTP simulada; B mejora acotada CMS, no general; I1 aislado,
I2 no autorizado. Lentitud pública y pico extremo siguen pendientes, con captura A disponible.
No iniciar E9. Mantener correo en prueba y despachos apagados, sin Plesk/DNS/producción/push/merge.
Consultar el cierre operativo de esta unidad en E8.5 para estado final de servicios, limpieza,
build y exclusiones. No interpretar disponibilidad HTTP como aprobación visual administrativa.

Cierre técnico: build final exit0,18 pruebas aisladas aprobadas y HTTP remoto sintético positivo
para creación/edición/asociación/lectura posterior, con409 ante versión obsoleta. Las pruebas
propias producto17/categoría65/gama2/grupos6-7/fila19 se retiraron mediante baja lógica tras
revisar dependencias, conservando auditoría; no hay objetos Storage nuevos. Sesión utilizada
para cierre terminada con204, sin revocación global. Lint dirigido conserva4 diagnósticos
idénticos a HEAD (0 nuevos en la comparación); no afirmar lint general limpio.
API3003 y frontend4175 quedan ejecutándose con200 en salud directa, proxy y HTML del login.
Vite puede escuchar en loopback IPv6: usar localhost:4175 y no diagnosticar caída solo por
127.0.0.1. Comandos: pnpm dev:backend:operativo y luego pnpm dev:frontend:operativo; no duplicar.
Chrome administrativo continúa pendiente: propietario confirma fallo persistente de extensión,
no hubo conexión ni revisión por esa vía. Se entregan pasos manuales; no certificar aún todos
los recorridos, temas, móvil/foco, guardado desde interfaz ni resultado público. E8.5 abierto.

## Unidad visual pública de Gamas — 24 de octubre de 2026

Propietario autorizó pausa nueva con formularios guardados antes de HMR; no asumir continuidad
indefinida de esa pausa para otras tareas. Cambio público exclusivamente: sección de gama de
la categoría usa el contenedor1280 ypadding32/20 de sus vecinas, fuera de grid lateral; tabla
16px y auxiliares14px, grupos/cabeceras diferenciados, nombres largos envueltos, scroll interno
con orientación/foco. Sin ocultar columnas ni cambiar orden/filtros/Mostrar más/valores/unidades.
Sin modificaciones de administración, backend, datos, permisos, esquemas, dependencias o temas
globales. UI Consistency y Better Design disponibles y usados sin instalar kits.

Se logró render real público en IAB (navegador integrado), NO Chrome, cuya conexión no se
repitió. Ruta exacta: http://localhost:4175/products/correas/trapezoidales. Mediciones/capturas
en1440/1920/320/390: mismo ancho/x que vecinas, sin overflow de página,17filas/6columnas,
scroll propio móvil; grupo largo ajustado al área visible. Filtro Cuña4filas/2grupos y limpiar17,
teclado/foco de región comprobados. Matriz DOM vs API público coincidente; solo lecturas reales.
Público con tema claro fijo; no se inventa selector oscuro ni se revalida administración.

5 pruebas dirigidas aprobadas (4del archivo afectado+1agrupación/Mostrar más confixture62filas),
TypeScript ybuild final exit0; lint1diagnósticoidénticoaHEAD,0nuevos en comparación. Fixture
12columnas soloReact/JSDOM; no persistencia ni datos nuevos. Evidencia privada bajo backup.
Ver E8.5 para archivos ytabla de medidas. Propuesta no implementada: botón WhatsApp flotante
puede superponerse en parte inferior móvil, aunque datos pueden leerse con scroll vertical.

E8.5 permanece abierto y espera revisión del propietario. La revisión administrativa manual
anterior55f050e NO queda aprobada por esta unidad. Se mantienen todos los pendientes de
rendimiento/seguridad/SEO/operación/producción; sin I2/E9, Plesk, correos, push o merge.

### Cierre técnico de la incorporación V10

Build final aprobado,31 archivos comparados con lint0 nuevos. Backend3003 reiniciado controladamente después de limpiar pruebas y frontend4175 conservado; salud directa/proxy y rutas principales responden200. Servicios quedan ejecutándose. Finaliza la pausa V10; propietario puede retomar edición. No atribuir a esos healthchecks las pruebas reales de persistencia ya detalladas ni marcar Chrome verificado. Nueva unidad exige coordinación si provoca HMR o reinicios.

### Cierre de la unidad N04 (24/10)

Ensayo remoto: gamas3/4, filas20–43 y44–46,7columnas/84celdas,27descripciones nulas verificadas.16casos Edge aislado/API real; no Chrome conectado ni aprobación humana. Datos permanentes, sin limpieza de originales. Fallos reales503/P2028 con72y4celdas, rollback/versiones comprobados y carga reanudada en lotes3/2; R03/D continúa pendiente, no se atribuye pico3min. Manifiesto técnico sin secretos y evidencias privadas; detalle/fuentes/matriz en FASE5-ENTREGABLE8.5-AMPLIACION-PUBLICA.md. En ese corte PowerGrip GT estaba pendiente de aclaración; resuelto en la actualización posterior, sin cerrar E8.5 ni anticipar revisión humana. Mantener V03 pendiente y los cierres humanos V01/V02/V10.

Disponibilidad final real:3003PID34032 y4175PID39896 escuchando; HTTP200 de autenticación backend, frontend y gama pública por proxy. Sesión propia de verificación cerrada204; sin cierres globales.4176aislado detenido. Fin de pausa avisado al propietario, puede retomar edición; guardado masivo conserva el pendiente R03 descrito y Chrome conectado no se acredita. Servicios habituales quedan ejecutándose.

Disponibilidad al acabar esta incorporación: backend y frontend200; sesión propia cerrada204. Un sondeo público de Acanaladas agotó30s, no se aprueba ese intento ni se declara resuelta latencia. Lectura acotada posterior de Sincronas200/27filas en2717ms; es una muestra de disponibilidad, no una comparación de rendimiento. Sin reinicios ni cambios de puertos; servicios habituales conservados.

### Cierre comprobado de incorporación · 10/11/2026

Pausa anunciada, dependencias instaladas con lock congelado y solo servicios propios reiniciados. Habituales 3003/4175 disponibles: health directo y por proxy200; acceso móvil y navegación administrativa comprobados. Edge aislado con API real: Productos, Empresas y Registros CMS con contenido útil; modal Producto abierto/cancelado/reabierto sin herencia ni escritura; Trapezoidales con tabla cargada tras scroll a1440/390, title final y sin desborde; atrás/adelante aprobado; acceso móvil con formulario visible. La gama usa IntersectionObserver: los dos sondeos sin acercarse al bloque vencieron antes de solicitarla, no son evidencia de una consulta SQL lenta. Otro arnés esperaba un h1 oculto en móvil. Tawk mantiene su error externo CORS conocido, no corregido ni usado como prueba del pico histórico. No se afirma revisión automatizada de Chrome conectado ni aprobación del propietario. Sin nuevos datos sintéticos remotos, imágenes, correos o cambios de negocio. Se solicitó el cierre exclusivamente de la sesión propia de prueba; no se cerraron sesiones globalmente.

Commits de unidades previas: 0c71110 (dependencias/locks/runtime), 5e6e51d (copia atómica fiable). SEO/Apache y documentación se cierran en la unidad siguiente. Quedan pendientes la compatibilidad real de Plesk/Linux/Passenger, HTTPS/proxy y cookies/recuperación, la indexación externa y los demás límites de seguridad ya registrados. La restauración aislada SQL+objetos previa se conserva como evidencia local; la definitiva y su recuperación gestionada no quedan acreditadas por esta unidad. E8.5 continúa pendiente de la revisión manual correspondiente.

Revisión breve del propietario: en http://localhost:4175/products abrir Trapezoidales y desplazarse hasta su tabla; comprobar navegación a Contacto/Sucursales y regreso. En /portal/catalogo/productos abrir/cancelar un formulario sin guardar y continuar navegando. El SEO de HTML inicial se comprueba en el backend compilado servido por Node, no en el index estático de Vite. No subir todavía: revisar primero el procedimiento actualizado y autorizar la prueba de hosting.

## Preparación de subida dentro de httpdocs · 10/11/2026

Commit previo solicitado 1d74932 conserva documentos de docs (50 archivos con reorganizaciones), sin perfiles privados de navegador, cachés, dumps ni secretos. No se enviaron a un remoto. Paquete preparado en release/subida/correas-center-20261110.zip, una carpeta versionada con public/server separados. Destino previsto aplicación /httpdocs/correas-center-20261110 y documento /httpdocs/correas-center-20261110/public, sujeto a Plesk; no extraer backend con /httpdocs aún público. Procedimiento, efectos de interrupción, compat.cjs→app.cjs, configuración privada pendiente y reversión segura en el primer apartado vigente de PREPARACION-PLESK.md. Sin nuevas modificaciones funcionales, reinicios, escrituras remotas o cambios de hosting; no se repiten pruebas aprobadas ni build para empaquetar bytes ya compilados. Node26 Windows aprobado no acredita Linux/Passenger. E8.5/revisiones y pendientes de producción se conservan.

### Estado final de incorporación local · 11/11/2026

Build final del árbol activo aprobado, sin migraciones ni conexión a BD durante compilación. El preflight detectó SHA del lock distinto solo por CRLF/LF del worktree: la huella se normaliza a LF, manteniendo las147versiones/integridades sin cambios. Se incorporaron solo21archivos propios; el documento ajeno en docs se conserva sin añadirlo al commit. Antes de detener el backend habitual se verificaron0transacciones runtime abiertas y el PID/comando del proyecto. El puerto4175 ya estaba detenido.

El comando para volver a arrancar3003 fue rechazado por la revisión automática de herramientas con el único motivo «blocked by policy». No se intentó eludirlo. **Backend3003 queda detenido, igual que frontend4175; no se declara disponible el portal local.** El propietario puede arrancar el backend desde la raíz con node --import tsx scripts/iniciar-backend-operativo.ts y, cuando responda su health, el frontend con node scripts/iniciar-frontend-operativo.mjs. Configuración privada conservada. Esta limitación no cambia la evidencia del compilado aislado que sí arrancó y pasó el login real antes de incorporar. Plesk continúa pendiente de la instalación del nuevo ZIP y de su diagnóstico real; no se accedió al hosting.
