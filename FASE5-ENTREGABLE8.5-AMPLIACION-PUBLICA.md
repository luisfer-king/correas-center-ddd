# E8.5 — Ampliación pública y datos técnicos

24/10/2026. E8.5 abierto. V03 conserva su implementación y sigue pendiente de aprobación visual. Lotes independientes de V04–V09, I2 y E9; sin cambios de producción ni envíos.

## Orden y aceptación

| Lote | Aceptación | Estado |
|---|---|---|
| N01: secciones públicas vacías | Éxito sin contenido: sin título/aviso/wrapper/espacio. Nulos/blancos/HTML vacío omitidos; cero/falso conservados. Carga/error/reintento y administración intactos | Implementado, revisión humana pendiente |
| N02: filas sin grupo | Datos/orden/filtros/columnas/scroll intactos, sin encabezado «Sin grupo» ni sustituto público; identificación administrativa conservada | Implementado, revisión humana pendiente |
| N03: metadatos/SEO | Idioma, etiquetas únicas/actuales, URLs públicas válidas, ensayo/privado noindex; matriz HTML inicial/DOM y límites | Implementado, revisión humana pendiente |
| N04: contenido técnico | Marca/perfil/clasificación respaldados por fuentes oficiales, unidades/estructura adecuadas, sin duplicados ni descripciones; persistencia/auditoría y datos reales conservados | 30filas/93celdas verificadas, incluido PowerGrip GT original; revisión humana pendiente |

Aclaración del propietario: Acanaladas recibirá Gates Micro‑V J/L y Mitsuba PK. Sincronas: Poly Chain GT Carbon, PowerGrip GT, PowerGrip GT2, PowerGrip HTD, correas de tiempo PowerGrip, poliuretano Synchro Power y PowerGrip GT2 Twin Power (el texto recibido dice «Twin Part»: comprobar denominación oficial). Ambas categorías carecían de gama/columnas antes de la carga. Autoriza usar la estructura de Trapezoidales como referencia, sin copiar sus medidas ni modificar silenciosamente la plantilla compartida. Filas sin descripción; no sustituir Mitsuba por Mitsuboshi.

## N01 — Secciones sin contenido

### Causa y cambios

Partida:8d977f65dd8be051ea2131c356b2c703b17d7dbe, feature/fase-5; solo docs/GA y docs/masterclass ajenos sin seguimiento. Servicios3003/4175 activos. API pública y SQL READ ONLY con TLS verificado al proyecto nuevo: categorías1 Trapezoidales,3 Sincronas y4 Acanaladas tienen0 relaciones de atributos y0 publicables. No hay una asociación publicada perdida por el mapper en esas muestras. El mapper filtra estado/eliminación de relación/atributo/tipo y transforma según tipo; sin modificar consulta/permisos. Categoría3 sin gama en BD, API404 contractual. Estos conteos son un corte, nunca un fixture a restaurar.

HtmlCms reutiliza DOMPurify, comprueba texto saneado visible (nbsp, saltos, blancos y caracteres sin ancho) y no genera div vacío. Helper público omite valores ausentes conservando0/false y contenido CMS real. Categorías sin atributos no muestran Características generales/aviso; descripciones vacías no reservan panel; si toda la columna textual está vacía tampoco reserva track. Producto sin categorías no muestra título/grid/aviso vacío. Resultados vacíos por búsqueda interactiva se conservan.

Inicio: catálogo, marcas, sucursales y CMS sin elementos no dejan sección/CTA huérfanos tras éxito; anclas lazy ocultas sin espacio. Institucional/legales/Soluciones usan contenido realmente mostrado, sin artículos/paneles vacíos ni descripciones de relleno. El contenido legal inicial estático no se promueve como publicación CMS cuando falta el documento. Gama sin datos o sin filas/columnas no deja banda/título; una tabla filtrada a cero conserva controles/estado. N02 se documenta por separado a continuación.

Fuentes bajo features/publico/presentation: html-cms, contenido-publicable, detalle/componentes de catálogo, bloques de Inicio/CMS, marcas, sucursales, institucional, componentes/soluciones y gama pública. Consumidores HtmlCms solo públicos; sin administración/API/BD, permisos, avatares, versiones o guardados modificados. CSS de banda ausente usa :has; no se acredita soporte de navegadores antiguos ni Plesk.

### Evidencia y límites

-5/5 regresiones nuevas React/JSDOM: HTML vacío/seguro, nulo/blanco frente a cero/falso, categoría vacía/con datos, promesa pendiente/resuelta vacía/rechazada. Son datos y fallos sintéticos, no BD real. El primer intento aislado requirió React global en el arnés por JSX fuera del árbol; corregido sin cambiar runtime.
- Edge headless aislado4176, proxy a API real3003: matriz320/390/1440/1920 con15 casos terminados de categoría real, vacío/contenido interceptado y503 interceptado. Último1920/error agotó espera; diagnóstico posterior confirma una503 interceptada, alerta y Reintentar. No se aprueba el intento agotado. Sin overflow en casos terminados. Chrome conectado no utilizado/acreditado.
- La respuesta interceptada es simulada, aunque el navegador renderiza realmente. Lecturas sin interceptar y cotejo SQL son reales. Ningún registro/archivo creado, ni correo, contacto, suscripción o enlace de recuperación consumido.
- Comprobación completa en navegador de gama ausente e institucional/legal con respuestas sintéticas tuvo esperas incompletas: no aprobada; queda revisión dirigida/manual pendiente. Cobertura del componente compartido no sustituye todos esos recorridos. Scripts externos de carga/CORS anteriores siguen separados del resultado funcional.
- Revisión independiente detectó títulos duplicados que mantenían secciones vacías, artículos legales vacíos y wrappers de Soluciones/Cabecera: corregidos y reexaminados sin hallazgos abiertos de esa revisión estática. Calibración de copia de un único archivo detectó una condición de HTML original plantada y retirada; no certifica render.
- Lint dirigido15fuentes comparado con HEAD:0nuevos tras corregir reasignaciones de props/atributos; deuda anterior preservada. CSS sin linter. pnpm build aprobado: tipos frontend/backend, Prisma offline, release/plesk y156 versiones/integridades coherentes; sin BD/migraciones/seeds. Tiempos de plugins no acreditan mejora de rendimiento ni Linux/Plesk.

Evidencias/arneses privados: backup/fase85/ampliacion. Prueba de BD, manifiestos, capturas y configuración privada fuera de Git. Incorporación durante pausa avisada/autorizada, sin reiniciar3003/4175 ni modificar sesiones. Mantener protección de datos/borradores y avisos para pausas futuras; autorización continuada no significa interrupción silenciosa.

### Revisión del propietario

/products/correas/trapezoidales, /products/correas/sincronas y /products/correas/acanaladas: no Características generales sin atributos publicados; descripción/imágenes reales conservadas y contenido configurado visible. Móvil/escritorio. Inicio/Nosotros/Sucursales: bloques con datos siguen visibles y vacíos sin bandas. No editar registros reales para forzar variantes. N01 espera aprobación humana; pendientes de rendimiento, seguridad, indexación, Plesk y recuperación/respaldos antes de producción permanecen.

## N02 — Filas públicas sin encabezado de grupo ausente

Una condición de TablaGamaPublica ahora genera scope=rowgroup únicamente para un grupo existente. Se conserva tbody sin encabezado para las filas no agrupadas: no «Sin grupo» ni sustituto, sin borrar/ocultar sus filas o celdas. Sin cambios de agrupador, orden, búsqueda, límite, columnas, unidades, relaciones, BD o administración. No se editan BB/3VX ni otros registros reales.

4/4 pruebas dirigidas aprobadas (regresión nueva con fila sintética sin grupo, orden global, Mostrar más/filtro y tabla administrativa). Datos simulados/JSDOM, sin mutación del fixture; no se confunden con BD real. Edge aislado4176/API real:320/390/1440/1920, sin encabezado público Sin grupo;24filas y6columnas técnicas conservadas. Tabla832px dentro de278/348px móviles, scroll ArrowRight y página sin overflow; escritorio1214px. Sin Chrome conectado. Una lectura diagnóstica anterior aún estaba cargando a20segundos: no fallo de datos demostrado ni mejora de rendimiento atribuida; se conserva el pendiente de latencia pública/extrema.

Lint dirigido0nuevos; revisión independiente estática sin bloqueos. pnpm build final aprobado, tipos frontend/backend y paquete offline/156 locks coherentes, sin conexión BD/migración/seed. No datos ni objetos nuevos, no limpieza de información real, no correos. Fuentes: gama-categoria-publica.tsx y regresión en verificar-gamas-presentacion-e85.test.tsx. Revisar /products/correas/trapezoidales y confirmar filas no agrupadas legibles, sin encabezado de ausencia; administración conserva su etiqueta/asignación. N02 pendiente del propietario; E8.5 abierto. En ese corte N03 era el siguiente lote; su implementación posterior se documenta abajo.

## N03 — Metadatos, configuración pública y protección del ensayo

Implementado: un único controlador de etiquetas en Rutas; elimina duplicadas y datos de la ruta anterior al navegar, incluye idioma es-BO, canonical absoluto, OG/Twitter y rechaza URLs locales, credenciales y Storage firmado. Portal/recuperación/suscripción, incluso con mayúsculas, no publican canonical ni datos sociales. Recursos inexistentes y búsqueda no generan canonical. Sin SSR ni cambios de hosting, datos, permisos o esquema.

CMS conserva su editor de configuración y la API pública usa allowlist: seo_url_sitio, seo_titulo, seo_descripcion, seo_imagen, seo_paginas. Esta última admite JSON por ruta con titulo/descripcion/imagen; valores inválidos o campos desconocidos se omiten, no se publica JSON arbitrario. No se crearon registros de configuración. El dominio futuro explícitamente solicitado, https://correascenter.com, se usa como base si falta configuración; su disponibilidad y rutas reales en Plesk siguen pendientes. No se usan localhost ni URLs temporales como referencia SEO.

| Ruta/tipo | Fuente y corrección | Evidencia/límite |
|---|---|---|
| Inicio | Título/descripcion CMS global; marca CRM | Código; no se inventó texto comercial |
| /products y detalle de producto/categoría | H1, párrafo de cabecera e imagen reales; override CMS por ruta | Edge aislado/API real: productos, Correas, Trapezoidales y retorno SPA |
| /services | Cabecera real/configuración por ruta | Edge aislado/API real |
| /branches y /about | Cabecera CMS/CRM/configuración por ruta | Edge aislado/API real |
| Marcas, industrias, legales | Mismo controlador y contenido dinámico, sin etiquetas heredadas | Inspección de consumidores; no certificación visual individual |
| /search e inexistentes | Sin canonical de recurso inexistente | Regresión JSDOM; 404 de datos no equivale a HTTP404 de SPA |
| /portal/* y /suscripcion/* | Título neutro y noindex,nofollow, sin datos personales/códigos | Edge acceso y regresión incluyendo mayúsculas/recuperación |

HTML inicial: lang es-BO y noindex,nofollow; no trae metadatos dinámicos por recurso. Después de JavaScript, público mantiene noindex,follow y privadas noindex,nofollow. robots.txt permite rastreo, no autoriza indexación ni sirve de control de acceso. El empaquetador admite únicamente public/robots.txt además de extensiones previas: no habilita archivos .txt privados en general.

Pruebas: 3/3 regresiones JSDOM (URL/allowlist/navegación, errores404 y privado mayúsculas); 4/4 auditoría de paquete (incluye excepción exacta robots). Edge headless aislado4176 completó9 casos con API real y cabeceras DOM únicas, sin crear datos. No Chrome conectado ni prueba de rastreador/previsualizador. Revisión independiente estática encontró dos casos corregidos y cubiertos (404 en h2 y mayúsculas). Lint dirigido9fuentes0nuevos. Primer build detectó extensión ESM faltante y después rechazo de robots por allowlist: corregidos sin ampliar extensión .txt globalmente; build final aprobado (tipos frontend/backend, Prisma offline, paquete y156 locks coherentes). Backend reiniciado de forma controlada durante pausa, sin modificar sesiones ni configuración privada.

Limitaciones antes de producción: HTML inicial noindex impide considerar habilitada la indexación; en E9 definir explícitamente política inicial/headers y probar HTTP404, canonical, sitemap y URLs/imágenes del hosting. No se acredita preview social ni mejora de posicionamiento mediante DOM. Si hacen falta etiquetas iniciales por recurso, presentar opción de generación estática/prerender selectivo frente a SSR y su compatibilidad Plesk antes de implementarla. No activar indexación del ensayo.

Fuentes oficiales: [Google JavaScript SEO](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics), [canonical](https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls), [Open Graph](https://ogp.me/). Google distingue render JavaScript de HTML inicial y puede omitir render con noindex inicial; canonical debe ser coherente y absoluto. No se afirma el comportamiento de Twitter/X a partir de un navegador local.

N03 pendiente de revisión del propietario. E8.5 sigue abierto.

## N04 — Fuentes y plan de contenido técnico

Aclaración del propietario: Acanaladas (categoría4, correas/acanaladas) contiene Gates Micro‑V J/L y Mitsuba PK; Sincronas (categoría3, correas/sincronas) contiene las familias síncronas solicitadas. Ambas sin gama propia antes de la intervención (API administrativa404), producto padre1. Se toma el modelo de tablas de Trapezoidales, no sus valores ni sus columnas de ángulo/longitudes, y no se selecciona/reemplaza la plantilla compartida. No se implementa una nueva funcionalidad de herencia: se conserva la copia/plantilla existente para selección posterior del propietario.

Estructuras independientes: marca (texto), perfil (texto) y paso (número,mm) en ambas; altura de sección (número,mm) adicional en Acanaladas. Sin dimensiones dependientes de referencias, largos de inventario, dientes, canales, equivalencias, precios ni afirmaciones de disponibilidad. Los anchos dependen de cada referencia; no se inventan. Descripción y enlaceDetalle de cada fila nulos. Los nombres comerciales verificados se conservan; «Synchcro Power» corresponde a Synchro‑Power y el nombre oficial de la doble cara es PowerGrip GT2 Twin Power, no «Twin Part».

| Familia/perfil incorporable | Datos respaldados | Fuente oficial |
|---|---|---|
| Gates Micro‑V J(PJ), L(PL) | Paso2,34/4,70mm; altura3,50/6,40mm | [Gates Micro‑V, PDFp2](https://www.gates.com/content/dam/documents-library/sell-sheet/gates-emea-micro-v-sell-sheet-en.pdf) |
| Mitsuba PK convencional | Paso3,56mm; altura4,1mm; no PK+ ni Timing Belt PK Plus | [Mitsuba Automotive Belts, sección MULTI RIBBED](https://www.mitsubabelts.com/wp-content/uploads/2024/03/Automotive-Belts.pdf) |
| Poly Chain GT Carbon | 8MGT/14MGT, paso8/14mm | [Gates manual17595, pp2–3 y tabla p113](https://www.gates.com/content/dam/documents-library/catalogs/poly-chain-gt-carbon-drive-design-manual-en.pdf) |
| PowerGrip GT2 | Perfiles8MGT/14MGT, paso8/14mm | [Gates GT2](https://www.gates.com/us/en/power-transmission/synchronous-belts/rubber-synchronous-belts.p.9231-000000-000000.html) |
| PowerGrip HTD | 3M/5M/8M/14M/20M, paso3/5/8/14/20mm | [Catálogo oficial2024, sección HTDpp196ss](https://assets.gates.com/content/dam/gates/home/knowledge-center/resource-library/catalogs/industrial-power-transmission-catalogue-en.pdf) |
| Correas de tiempo PowerGrip | MXL/XL/L/H/XH/XXH; paso2,032/5,08/9,525/12,7/22,225/31,75mm | [Gates catálogo, sección PowerGrip Timing](https://www.gates.com/content/dam/gates/home/knowledge-center/resource-library/catalogs/power-transmission-catalog.pdf) |
| Poliuretano Synchro‑Power | T2.5/T5/T10/AT5/AT10/DT5/DT10; paso2,5/5/10/5/10/5/10mm | [Gates Australia, Pitches](https://www.gatesaustralia.com.au/products/industrial-belts-sprockets-and-equipment/tpu/synchro-power-endless-belts) |
| GT2 Twin Power | 8MGT/14MGT, paso8/14mm | [Gates, sección GT2 Twin Power](https://www.gates.com/us/en/innovations-and-solutions/industrial-and-off-highway-solutions/industrial-synchronous-belts.html), [catálogo p14](https://www.gates.com/content/dam/documents-library/catalogs/power-transmission-catalog.pdf) |

El paso de Timing en mm se calcula exactamente desde las pulgadas del fabricante multiplicando25,4; no se usan redondeos9,53 como valor exacto de L. Los perfiles seleccionados no representan un catálogo exhaustivo de todas las variantes regionales/históricas de cada familia. No se copian dimensiones de poleas, placas de sujeción, SKU ni mínimos de pedido.

Límites de fuentes: se consultó texto oficial HTML/PDF y tablas indexadas del propio fabricante. Algunas descargas directas de PDF dieron403/404/timeout; no se certifica la revisión visual íntegra de esos catálogos ni existencias actuales. La clasificación sí distingue acanaladas/síncronas y Mitsuba/Mitsuboshi. En ese corte «PowerGrip GT» sin generación estaba pendiente de aclaración; la confirmación posterior e incorporación están documentadas abajo. No se reemplazó por GT2/GT3/GT4.

Plan de recuperación: instantánea privada de lectura previa y diario de cada respuesta API en backup/fase85/ampliacion. No hay migración de esquema, SQL directo de escritura ni restauración. Operaciones con origen/autorización, versión vigente, transacción y auditoría existentes. Sin reintentos automáticos de POST: ante resultado ambiguo detener y consultar IDs/códigos antes de repetir. Cualquier corrección posterior debe comparar la versión actual y editar solo datos propios autorizados, nunca restaurar la BD ni sobreescribir trabajo del propietario.

### Incidente real durante carga N04

PUT de72celdas en gama nueva devolvió503; log privado saneado: P2028/transaccionVencida. Nueva consulta200 comprobó24filas,0valores y misma versión anterior: rollback real, no datos parciales ni duplicación. No se tocaron límites/validaciones/locks. Se retomó con24lotes de3celdas para Sincronas. Un intento posterior de4celdas en Acanaladas también devolvió503/P2028; lectura posterior200 comprobó0valores y versión intacta (antes hubo401 de la sesión propia vencida, renovada sin cierre global). Acanaladas se completó en6lotes de2celdas. Cada petición conserva su transacción, validaciones, locks y auditoría; ni fila acanalada ni carga completa se anuncian como una sola transacción. No se establece un umbral universal de tamaño seguro. Es evidencia adicional de R03/D, no correlación con el pico3min ni resolución del rendimiento. No se implementó optimización de persistencia ni I2.

### Resultado real de N04

Carga24/10/2026,21:39:32–21:59:28UTC, sobre datos actuales del ensayo; no el corte histórico15oct. Nueva gama3/categoría3:24filas,3columnas,72celdas. Nueva gama4/categoría4:3filas,4columnas,12celdas. Tipo de atributo2 y atributos7Marca,8Perfil,9Paso,10Altura de sección; no migración de esquema, permisos o identidades. Grupos de filas10–15 y16–17; columnas7–9 y10–13. Los códigos de nuevas filas son locales a sus gamas; no se renombró ningún existente.

| Categoría | ID fila | Código | Valores (marca;perfil;paso mm;altura mm si corresponde) |
|---|---|---|---|
| 3 | 20 | poly-chain-gt-carbon-8mgt | Gates; 8MGT; 8 |
| 3 | 21 | poly-chain-gt-carbon-14mgt | Gates; 14MGT; 14 |
| 3 | 22 | powergrip-gt2-8mgt | Gates; 8MGT; 8 |
| 3 | 23 | powergrip-gt2-14mgt | Gates; 14MGT; 14 |
| 3 | 24 | powergrip-htd-3m | Gates; 3M; 3 |
| 3 | 25 | powergrip-htd-5m | Gates; 5M; 5 |
| 3 | 26 | powergrip-htd-8m | Gates; 8M; 8 |
| 3 | 27 | powergrip-htd-14m | Gates; 14M; 14 |
| 3 | 28 | powergrip-htd-20m | Gates; 20M; 20 |
| 3 | 29 | powergrip-tiempo-mxl | Gates; MXL; 2.032 |
| 3 | 30 | powergrip-tiempo-xl | Gates; XL; 5.08 |
| 3 | 31 | powergrip-tiempo-l | Gates; L; 9.525 |
| 3 | 32 | powergrip-tiempo-h | Gates; H; 12.7 |
| 3 | 33 | powergrip-tiempo-xh | Gates; XH; 22.225 |
| 3 | 34 | powergrip-tiempo-xxh | Gates; XXH; 31.75 |
| 3 | 35 | synchro-power-t2-5 | Gates; T2.5; 2.5 |
| 3 | 36 | synchro-power-t5 | Gates; T5; 5 |
| 3 | 37 | synchro-power-t10 | Gates; T10; 10 |
| 3 | 38 | synchro-power-at5 | Gates; AT5; 5 |
| 3 | 39 | synchro-power-at10 | Gates; AT10; 10 |
| 3 | 40 | synchro-power-dt5 | Gates; DT5; 5 |
| 3 | 41 | synchro-power-dt10 | Gates; DT10; 10 |
| 3 | 42 | powergrip-gt2-twin-power-8mgt | Gates; 8MGT; 8 |
| 3 | 43 | powergrip-gt2-twin-power-14mgt | Gates; 14MGT; 14 |
| 4 | 44 | gates-micro-v-j | Gates; J (PJ); 2.34; 3.5 |
| 4 | 45 | gates-micro-v-l | Gates; L (PL); 4.7; 6.4 |
| 4 | 46 | mitsuba-pk | Mitsuba; PK; 3.56; 4.1 |

Verificación real independiente tras carga: nuevas lecturas API administrativa y pública cotejan84celdas,27filas,7columnas, valores/tipos/unidades, nombres/grupos y descripciones nulas. Lectura SQL READ ONLY con TLS al proyecto nuevo confirma24+3filas sin descripciones y auditoría: gama3 una Creación y57Ediciones; gama4 una Creación y15Ediciones. Conteos de Lectura son adicionales y cambian al revisar, no un fixture. Hash de la gama1 y referencia de plantilla cotejados antes/después sin cambios; no se restauraron datos. El diario quedó completo y los errores no se reintentaron antes de consultar persistencia/versiones.

Edge headless aislado sobre4175/API real:16casos terminados. Público en320/390/1440/1920 para ambas categorías:24/3filas, columnas conservadas, sin overflow horizontal de página; tabla con scroll interno y filtros Synchro/PK utilizables. Administración en390/1440 y ambos temas, lectura de tablas/input con datos y sin alertas; cambio de tema por control real. Capturas públicas móvil390/desktop1440 y administrativas revisadas; la captura administrativa móvil muestra principalmente cabecera/entrada de tabla, no certifica legibilidad de todas las celdas ni guardado desde formulario. No son pruebas en Chrome conectado ni aprobación del propietario. Sin guardar variantes, envíos o suscripciones desde navegador.

Las creaciones/valores se guardaron realmente mediante API y se comprobaron después con lecturas nuevas, no mocks ni simulación de persistencia. Casos sintéticos N01 y regresiones JSDOM N02/N03 siguen separados. Sin usuarios/archivos/registros sintéticos nuevos para retirar; estas27filas son contenido autorizado permanente y se conservan, igual que originales/respaldos. Solo la sesión propia de comprobación se retira al acabar, nunca sesiones globales.

N04 solo añade el manifiesto técnico público scripts/datos-tecnicos-gamas-e85.json y documentación: no ejecuta una carga al hacer build. El importador/diario/instantáneas/cookies quedan privados en backup/fase85/ampliacion; no son un seed ni una herramienta a subir a Plesk. El build final de N03 ya valida todo el código final, tipos, Prisma offline y release/plesk; no se repite por JSON/documentos. Lint dirigido9fuentes0nuevos y3archivos de pruebas/auditoría sin diagnósticos. Revisión independiente reexaminó las2correcciones SEO sin bloqueos estáticos; no acredita navegador.

Pendiente histórico de ese corte (resuelto en la actualización siguiente): PowerGrip GT sin generación, aclaración solicitada antes de insertar. Fuente adicional encontrada: [Gates PTIR, p5](https://www.gates.com/content/dam/documents-library/catalogs/ptir-catalogue-belt.pdf) distingue perfiles2GT/3GT/5GT y líneasGT2/GT3; no equivale a que el propietario quiera sustituir una línea. No se insertó esa familia ni se sustituyó por GT3/GT4.

Revisión del propietario: /products/correas/sincronas y /products/correas/acanaladas (recargar si conserva caché anterior), contrastar paso/marca/perfil, filtros y scroll; /portal/catalogo/categorias/3/gama y /portal/catalogo/categorias/4/gama, revisar Estructura/Tabla técnica y descripciones vacías, sin guardar72celdas de una vez hasta resolver R03/D. No hace falta modificar contenido real para aprobar presentación. N01/N02/N03/N04 implementado parcial esperan revisión; V03 también sigue pendiente. Latencia pública/pico3min, seguridad/expiración aplazada/recuperación4175, Plesk/Linux/HTTPS y restauración aislada definitiva BD+Storage permanecen antes de producción. No I2/E9.

Disponibilidad final real:3003PID34032 y4175PID39896 escuchando; HTTP200 de autenticación backend, frontend y gama pública por proxy. Sesión propia de verificación cerrada204; sin cierres globales.4176aislado detenido. Fin de pausa avisado al propietario, puede retomar edición; guardado masivo conserva el pendiente R03 descrito y Chrome conectado no se acredita. Servicios habituales quedan ejecutándose.

## N04 — Incorporación de PowerGrip GT original, confirmada por el propietario

24/10/2026 (America/La_Paz). El propietario confirmó «GT original; conservar ese nombre». Se incorporó el grupo PowerGrip GT (id18) y filas47 powergrip-gt-2gt,48 powergrip-gt-3gt,49 powergrip-gt-5gt, con marca Gates, perfiles2GT/3GT/5GT y pasos2/3/5mm. Fuente: [Gates Industrial Power Transmission PTIR, p5](https://www.gates.com/content/dam/documents-library/catalogs/ptir-catalogue-belt.pdf), tabla PowerGrip GT/GT2. No se transfieren alturas de GT3 ni se cambia la generación. Cobertura de estos tres perfiles, sin afirmar catálogo exhaustivo de variantes regionales. No se añadieron alturas ni longitudes; columnas actuales7–9 reutilizadas. Nombre de familia conservado y descripciones/enlaces nulos.

Estado final: Sincronas gama3 tiene27filas/81celdas; Acanaladas gama4 mantiene3filas/12celdas; total30filas/93celdas. Grupo añadido al final, sin reordenar o editar familias anteriores. Manifiesto scripts/datos-tecnicos-gamas-e85.json actualizado; no código funcional, migración ni configuración de envíos. Datos nuevos permanentes, no fixtures a retirar.

Persistencia real: API con autorización y versiones vigentes; instantánea/diario privados independientes. Se comprobó que cada fila, columna, grupo y celda anterior permanece igual tras las escrituras. Un401 interrumpió la primera ejecución después del grupo y primera fila; no se afirma que fuera expiración ni se cambió Auth. Se renovó solo la sesión de comprobación y se retomó desde IDs confirmados, sin repetir creaciones. No errores de transacción en esta incorporación ni aumento de timeout. Valores en lotes de2/1; cada petición transaccional, no una transacción para toda la familia.

Verificación: nuevas lecturas administrativa y pública cotejan las9celdas/3descripciones nulas. SQL READ ONLY/TLS confirma27filas sin descripción en gama3 y3en gama4; auditoría de gama3 pasó de57a67Ediciones (grupo+3filas+6lotes de valores). No se modificó el resto del contenido, esquema, asociaciones o permisos. Edge headless aislado real4175: filtro de2GT y render a320/1440sin overflow de página; captura320 revisada, tabla conserva scroll horizontal. No Chrome conectado, simulación HTTP ni aprobación del propietario. No se repite build/suites: solo manifiesto de datos y documentación, con código compilado anterior intacto.

Se resuelve la aclaración técnica pendiente de GT original. N04 espera revisión del propietario en /products/correas/sincronas y /portal/catalogo/categorias/3/gama; comprobar grupo PowerGrip GT y perfiles2GT/3GT/5GT. Permanecen R03/guardado masivo, latencia pública/pico3min y los demás pendientes de producción; E8.5 abierto, sin I2/E9. No correos, reinicios/HMR, cierre global de sesiones, Plesk, DNS o producción.

Disponibilidad al acabar esta incorporación: backend y frontend200; sesión propia cerrada204. Un sondeo público de Acanaladas agotó30s, no se aprueba ese intento ni se declara resuelta latencia. Lectura acotada posterior de Sincronas200/27filas en2717ms; es una muestra de disponibilidad, no una comparación de rendimiento. Sin reinicios ni cambios de puertos; servicios habituales conservados.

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
