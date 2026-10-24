# E8.5 — Ampliación pública y datos técnicos

24/10/2026. E8.5 abierto. V03 conserva su implementación y sigue pendiente de aprobación visual. Lotes independientes de V04–V09, I2 y E9; sin cambios de producción ni envíos.

## Orden y aceptación

| Lote | Aceptación | Estado |
|---|---|---|
| N01: secciones públicas vacías | Éxito sin contenido: sin título/aviso/wrapper/espacio. Nulos/blancos/HTML vacío omitidos; cero/falso conservados. Carga/error/reintento y administración intactos | Implementado, revisión humana pendiente |
| N02: filas sin grupo | Datos/orden/filtros/columnas/scroll intactos, sin encabezado «Sin grupo» ni sustituto público; identificación administrativa conservada | Implementado, revisión humana pendiente |
| N03: metadatos/SEO | Idioma, etiquetas únicas/actuales, URLs públicas válidas, ensayo/privado noindex; matriz HTML inicial/DOM y límites | Autorizado, pendiente |
| N04: contenido técnico | Marca/perfil/clasificación respaldados por fuentes oficiales, unidades/estructura adecuadas, sin duplicados ni descripciones; persistencia/auditoría y datos reales conservados | Investigación, sin escrituras |

Aclaración del propietario: Acanaladas recibirá Gates Micro‑V J/L y Mitsuba PK. Sincronas: Poly Chain GT Carbon, PowerGrip GT, PowerGrip GT2, PowerGrip HTD, correas de tiempo PowerGrip, poliuretano Synchro Power y PowerGrip GT2 Twin Power (el texto recibido dice «Twin Part»: comprobar denominación oficial). Ambas categorías carecen de gama/columnas. Autoriza usar la estructura de Trapezoidales como referencia, sin copiar sus medidas ni modificar silenciosamente la plantilla compartida. Filas sin descripción; no sustituir Mitsuba por Mitsuboshi.

## N01 — Secciones sin contenido

### Causa y cambios

Partida:8d977f65dd8be051ea2131c356b2c703b17d7dbe, feature/fase-5; solo docs/GA y docs/masterclass ajenos sin seguimiento. Servicios3003/4175 activos. API pública y SQL READ ONLY con TLS verificado al proyecto nuevo: categorías1 Trapezoidales,3 Sincronas y4 Acanaladas tienen0 relaciones de atributos y0 publicables. No hay una asociación publicada perdida por el mapper en esas muestras. El mapper filtra estado/eliminación de relación/atributo/tipo y transforma según tipo; sin modificar consulta/permisos. Categoría3 sin gama en BD, API404 contractual. Estos conteos son un corte, nunca un fixture a restaurar.

HtmlCms reutiliza DOMPurify, comprueba texto saneado visible (nbsp, saltos, blancos y caracteres sin ancho) y no genera div vacío. Helper público omite valores ausentes conservando0/false y contenido CMS real. Categorías sin atributos no muestran Características generales/aviso; descripciones vacías no reservan panel; si toda la columna textual está vacía tampoco reserva track. Producto sin categorías no muestra título/grid/aviso vacío. Resultados vacíos por búsqueda interactiva se conservan.

Inicio: catálogo, marcas, sucursales y CMS sin elementos no dejan sección/CTA huérfanos tras éxito; anclas lazy ocultas sin espacio. Institucional/legales/Soluciones usan contenido realmente mostrado, sin artículos/paneles vacíos ni descripciones de relleno. El contenido legal inicial estático no se promueve como publicación CMS cuando falta el documento. Gama sin datos o sin filas/columnas no deja banda/título; una tabla filtrada a cero conserva controles/estado. N02, aún separado, decidirá los encabezados sin grupo.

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

Lint dirigido0nuevos; revisión independiente estática sin bloqueos. pnpm build final aprobado, tipos frontend/backend y paquete offline/156 locks coherentes, sin conexión BD/migración/seed. No datos ni objetos nuevos, no limpieza de información real, no correos. Fuentes: gama-categoria-publica.tsx y regresión en verificar-gamas-presentacion-e85.test.tsx. Revisar /products/correas/trapezoidales y confirmar filas no agrupadas legibles, sin encabezado de ausencia; administración conserva su etiqueta/asignación. N02 pendiente del propietario; E8.5 abierto, N03 siguiente.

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
