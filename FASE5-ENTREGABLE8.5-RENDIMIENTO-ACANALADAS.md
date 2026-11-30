# E8.5 — Diagnóstico dirigido de Acanaladas

## C85-1 — Primera carga pública: captura completa y alcance de compilación, 25/10/2026

Esta actualización prevalece sobre el corte anterior, que conserva su evidencia y límites. Guardado masivo es la otra unidad de C85-1, en commit90cb11a e informe principal; no se mezclan sus mediciones ni causas. C85-2 sigue sin autorización de implementación.

### Causa demostrada en desarrollo

Captura desde antes de navegar en Edge headless aislado, no Chrome conectado: recursos/solicitudes sin query strings ni cuerpos, módulos, tareas largas, métricas CDP, HTML/h1 y última celda visible. Cada repetición inicia proceso Vite propio4176 y caché optimizada nueva, contexto de navegador nuevo, viewport1440×1000; luego recarga el mismo contexto. Backend3003 y ensayo remoto compartidos, sin reiniciar ni cerrar conexiones del propietario para simular frío. BD/red/uso activo pueden variar: «frío» aquí se refiere a Vite/contexto, no a un servidor Supabase certificado frío.

Tres primeras aperturas anteriores llegaron a contenido útil en27–31s. La primera API ni siquiera empezaba hasta22.526/27.285/24.471ms. Módulos principales esperaban hasta18–20s en sus solicitudes. No eran18–20s de ejecución JavaScript: tareas largas observadas480/3.754/1.015ms (no sumar a otras duraciones superpuestas). El mayor coste medido estaba antes del backend.

`styles.css` usaba detección automática de Tailwind desde la raíz. En la primera repetición: generación16.716,71ms, búsqueda de candidatos8.658,90ms y registro de dependencias6.538,70ms; petición de ese módulo CSS17.076ms. Un sondeo exploratorio previo llegó al límite cliente60s y registró generación35.440,10ms, búsqueda28.485,10ms y registro5.449,72ms. Ese sondeo no guardó recursos completos, por lo que se conserva aparte y no se mezcla con la serie completa posterior. Es límite cliente, no duración de API ni reproducción del antiguo pico3min.

Vite infería entradas de **todos** los HTML: el log enumera siete, incluidas copias de trabajo/artefactos y documentos ajenos. La detección de Tailwind también podía incorporar texto ajeno al frontend. Los documentos se observaron solo como entradas automáticas del compilador, nunca como requisitos ni contenido a implementar. No se editaron esas carpetas.

Corrección acotada, sin dependencias/arquitectura nuevas:

- `vite.config.ts`: `optimizeDeps.entries: ['index.html']`. Se mantiene descubrimiento de dependencias y garantías normales del optimizador; no se desactiva holdUntilCrawlEnd ni se ignoran errores. Su alcance es desarrollo, no demostrar rendimiento del hosting compilado.
- `src/frontend/styles.css`: import con `source(none)`, fuentes explícitas frontend (`./`) y compartidas (`../shared`). Esta última conserva las clases de contenido legal inicial. Sin fuentes backend, documentos, scripts o respaldos por accidente. No se cambian colores, layout, componentes, reglas CMS ni clases existentes.

En candidato, el optimizador encontró una entrada; primera generación CSS1.831,73ms (búsqueda602,36ms y dependencias244,76ms). El rastreo de dependencias de esa muestra tardó4.031,59ms frente a4.475,99ms anterior. No se atribuye toda la diferencia a entradas ni se asigna un ahorro independiente exacto a cada cambio: ambos límites se comprobaron juntos y el mayor coste aislado observado fue el escaneo CSS. CSS servido41.661→37.134bytes en primera carga; no se afirma que unos pocos KB expliquen los segundos ahorrados.

### Comparación hasta contenido y tabla completos

| Recorrido / muestra | Antes h1 (ms) | Antes tabla (ms) | Candidato h1 (ms) | Candidato tabla (ms) |
|---|---:|---:|---:|---:|
| Primera apertura1 |26.388|27.414|10.455|11.651|
| Primera apertura2 |31.123|31.435|10.313|10.758|
| Primera apertura3 |28.497|29.436|11.334|11.734|
| **Mediana primeras** |**28.497**|**29.436**|**10.455**|**11.651**|
| Recarga1 |3.073|3.463|2.391|3.577|
| Recarga2 |2.769|3.250|2.575|2.979|
| Recarga3 |2.971|3.235|2.513|3.466|
| **Mediana recargas** |**2.971**|**3.250**|**2.513**|**3.466**|
| Navegación SPA Correas→Sincronas, una muestra |1.921|4.503|2.012|3.884|

La navegación SPA incluye volver a producto Correas por enlace y abrir Sincronas por su tarjeta; no es una recarga disfrazada. Una muestra no demuestra mejora general de navegación. Las recargas **no mejoraron consistentemente**: mediana de tabla216ms peor; se conserva el resultado. Tres primeras aperturas sí mejoraron todas bajo estas condiciones, sin prometer un tiempo fijo en otros equipos ni Plesk. No se compara Vite con compilado como si fuera mejora del código.

Las cargas de categoría mantuvieron7API; navegación SPA4. Se conservó la tabla completa, filas3de Acanaladas y27de Sincronas en ese corte.92respuestas HTTP correlacionadas por UUID con logs de backend, todas200, duración de aplicación115–2.318ms. La primera API pasó a6.769/6.826/7.571ms en las primeras aperturas. Esas duraciones son del backend completo, no tiempo de SQL puro.

Control acotado separado con Prisma/rol de ejecución/TLS y el mismo caso de lectura de gama:1.625/592/574ms, nueve consultas cada uno (empresa1/gama7/disponibilidad CMS1), tres filas/doce celdas. Primer desglose413/1.087/126ms y posteriores≈111–121/348–356/114–116ms. Duraciones del driver incluyen red y conexiones; varias consultas se solapan. Pool4conexiones y0esperando al terminar es solo foto final. No se hizo EXPLAIN de todas las API ni se pretende correlacionar cada una de esas consultas del cliente de control con cada UUID HTTP. Los HTTP acotados y la espera anterior a la primera API permiten descartar que una API de30s explique estas muestras; no justifican índices ni cambios de plan/pool.

Persisten12fallos de un recurso de integración no API, uno en cada apertura/recarga de ambas series, ninguno en las API de contenido; no se ocultó ni deshabilitó la integración para obtener el resultado. Su revisión anterior de carga/CORS permanece pendiente, sin atribuirle esta demora o consumir acciones comerciales. Tiempos de red y tareas del navegador, incluidos estos fallos, quedaron en evidencia privada sin cuerpos/cookies ni URLs con query.

### Regresión de presentación y límites

En el candidato aplicado en memoria, Acanaladas/Sincronas/Trapezoidales completaron tabla y comprobaciones a320/390/1440/1920, sin overflow horizontal de página; columnas y scroll de tabla se conservan. Acceso en ambos temas y cuatro anchos: campos visibles, color/fondo distintos, foco mínimo2px y sin overflow. Capturas generadas públicas320/1440 y acceso390claro/oscuro; inspección visual directa limitada a público320 y acceso claro390, resto por geometría/DOM. WhatsApp sigue superponiéndose cerca del buscador móvil (V07/C85-4): no se corrige silenciosamente ni se afirma revisión completa de todas las celdas por una captura.

El arnés primero buscó una clase concreta en texto legal publicado que no estaba presente y agotó60s; no era prueba de regresión de CSS. Tras revisar código se comprobó la clase compartida con un elemento sintético de navegador y la variable de paleta, sin rellenar/modificar CMS ni afirmar revisión legal completa. Los controles del acceso se ejercitaron sin login ni envío. No sustituyen las pruebas administrativas reales del guardado registradas en su unidad. No hay cambios de caché de datos, permisos, publicación, versiones ni reglas: TTL/invalidación pública anteriores conservan sus límites.

Incorporación final durante nueva pausa anunciada, comprobación puntual0escrituras activas y cierre de la instancia propia4176. Solo se copiaron los dos archivos comprobados; Vite recargó su configuración, sin reiniciar backend3003. Build/tipos/paquete aprobados; compilación frontend4,43s frente a21,99s del build previo, observación auxiliar no prueba de velocidad de producción. Lint dirigido vite.config0nuevos, sin dependencias o locks modificados. No se repiten las28regresiones de backend del commit90cb11a porque no cambió ese código.

En4175real con los archivos incorporados, Edge aislado volvió a comprobar tabla completa de Acanaladas3filas/12celdas y acceso visible390px/foco3px, sin autenticación/guardados nuevos.3003PID11684y4175PID68212quedan escuchando;3004/4176propios detenidos. Fin de pausa comunicado, propietario puede retomar edición. Despachos apagados/modo prueba sin cambios; no correos, migraciones, datos o producción.

**Aceptación C85-1:** guardado72/1000con persistencia, atomicidad/versiones/auditoría comprobadas; causa concreta de primera carga de desarrollo corregida y tres muestras comparables favorables hasta tabla, sin ocultar regresión leve/variabilidad de recargas. Implementado y verificado en ese alcance; **pendiente revisión del propietario, no cerrado ni autorización de C85-2**. Permanecen el episodio histórico3min, sondeo30s sin correlación definitiva, costes restantes de módulos/red/API, error de integración no API y validación real del hosting. No se presenta11,65s como objetivo universal satisfecho ni como fin de toda la optimización pública.

### Próxima captura y revisión manual

Revisar `/products/correas/acanaladas`, primera apertura y recarga por separado; esperar título y tabla completa. Volver a Correas y abrir Sincronas, contrastar contenido y scroll. La primera apertura con dependencias ya preparadas no equivale al frío de este ensayo. No borrar cachés del servidor compartido ni reiniciarlo repetidamente para «probar velocidad».

Si vuelve a aparecer una demora extrema: registrar hora/contexto; iniciar Red/Performance de Chrome **antes** de la navegación, conservar fases/documento/módulos/API y el UUID/Server-Timing de solicitudes lentas. No compartir HAR bruto, cookies, cabeceras de sesión o query strings; la captura HTTP `node scripts/capturar-carga-gama.mjs` sigue disponible y no mide renderizado. La evidencia privada de esta unidad está en backup/fase85/c851, separada de los cortes anteriores. No se reintenta la extensión bloqueada ni se presenta Edge como Chrome conectado.

Fuentes consultadas25/10: [detección de clases Tailwind4.3](https://tailwindcss.com/docs/detecting-classes-in-source-files), [entradas de optimización Vite](https://vite.dev/config/dep-optimization-options#optimizedeps-entries). E9 conserva pruebas reales de Linux/Plesk/HTTPS/HTML inicial, seguridad y restauración definitiva BD+Storage; no se inicia E9 ni C85-2.

---

## Corte histórico: diagnóstico anterior a C85-1

Trabajo del 24–25 de octubre de 2026. Ensayo remoto; E8.5 abierto y revisión del propietario pendiente. No se modificaron datos, perfiles técnicos, permisos, esquemas, conexiones, proveedor ni configuración de producción. No hubo envíos de correo.

## Sondeo anterior: qué se puede reconstruir

El sondeo privado `backup/fase85/ampliacion/disponibilidad-final.mjs` hacía lecturas secuenciales de configuración Auth, HTML del frontend y finalmente `GET /api/publico/catalogo/categorias/4/gama` por el proxy 4175. Cada `fetch` tenía un límite **del cliente** de 30 segundos. El resultado anterior mostró respuestas satisfactorias hasta el HTML y un `TimeoutError` en el último paso. El sondeo no consumía el cuerpo ni conservaba tiempos individuales o identificador correlacionado: no permite localizar conexión, espera de cabeceras o un retraso local previo.

En los logs conservados aparece un candidato temporal: `req-9x`, misma ruta, inicio **2026-10-25 03:16:45.648 UTC**, fin 03:16:47.764 UTC; **24 de octubre 23:16:45.648–23:16:47.764 en Bolivia**, HTTP 200, **2.115,54 ms de servidor**. Sin identificador del sondeo no puede afirmarse que sea exactamente la misma petición. Una respuesta posterior de esa ruta tardó 599,47 ms. No hay evidencia de que el servidor de ese episodio tardara 30 segundos; tampoco correlación con el pico histórico de tres minutos.

## Mediciones acotadas, solo lecturas

Evidencias privadas: `backup/fase85/acanaladas/`. No se versionan cuerpos, manifiestos de datos ni logs privados.

| Capa y condiciones | Resultado observado | Alcance |
| --- | --- | --- |
| HTTP Node, cuerpo completo, tres pares directo 3003/proxy 4175 | Directo: 2.165 / 578 / 581 ms; proxy: 634 / 635 / 630 ms. Seis HTTP 200 completos, 1.660 bytes cada uno | Primera lectura tras inactividad, no frío certificado del servidor compartido; no se reproduce el límite de 30 s |
| Caso de uso real `LeerGamaCategoria`, Prisma operativo, tres lecturas | 2.076 / 604 / 595 ms; tres filas y doce celdas | Nueve consultas por lectura: empresa 1, gama 7, acceso CMS 1. No se modifica ese contrato |
| Desglose del caso de uso | Primera: empresa 737, gama 1.214, acceso 124 ms; siguientes: empresa 112–114, gama 367–372, acceso 115–118 ms | Duraciones observadas desde cliente/driver, incluyen red y posibles esperas; consultas concurrentes no se deben sumar como CPU SQL |
| Conexión TLS nueva y viajes mínimos | Conexión 1.015 ms; tres `SELECT 1`: 114 / 111 / 116 ms | Coste de establecimiento y latencia de ida y vuelta observables, no prueba de saturación |
| `EXPLAIN ANALYZE` de selección raíz publicable de gama, transacción de solo lectura | Planificación 0,529 ms; ejecución 0,177 ms | Solo esa selección, no las nueve consultas. No justifica añadir índices, aumentar recursos ni cambiar plan |
| Pool durante lectura real | Cuatro conexiones y cero esperando al terminar | Foto al final; no demuestra ausencia de espera durante toda la operación |

La cadena de carga del navegador sí presentaba un coste confirmado y evitable: para una categoría canónica se descargaba el catálogo de productos y luego el detalle de producto para resolver identificadores ya presentes en la ruta y en el menú CMS. Solo después se consultaban categoría y gama. El endpoint público de categorías ya aplica empresa, publicación de producto/categoría y disponibilidad de detalle CMS.

## Corrección acotada

`resolverDetalleCatalogo` consulta directamente la categoría de una ruta canónica `/products/<producto>/<categoria>`. Si existe entrada CMS comprueba la correspondencia de ambos identificadores. Un resultado discordante o vacío conserva la resolución anterior por identificadores; los alias CMS, incluidos los codificados y de varios segmentos, siguen funcionando. Las rutas de producto mantienen su recorrido anterior. Errores y cancelación se propagan; no se convierten en ausencia de contenido ni se presenta una tabla parcial como terminada.

No cambia el markup, la tabla, filtros, columnas, encabezados, imágenes ni reglas administrativas. No se incorpora caché nueva: permanece la caché pública de 15 segundos y su invalidación existente. No se añaden datos de sesión a esa caché ni se toca la caché privada. Una recarga crea de nuevo la caché en memoria de esta página; una navegación inmediata puede conservar la ventana pública preexistente. No se promete invalidación instantánea entre pestañas de editores y visitantes.

## Comparación equivalente en navegador

**Edge headless aislado**, no Chrome conectado del propietario. Mismo backend remoto, puerto 4176, configuración Vite y viewport 1440 × 1000, copias anterior y candidata; contexto nuevo seguido de tres recargas en el mismo contexto. Medición hasta última celda técnica visible después de desplazar la tabla a la vista, no solo hasta el contenedor o título. Tres filas presentes. No se tocaron registros.

| Condición | Antes: tabla útil (ms) | Después: tabla útil (ms) |
| --- | --- | --- |
| Primera carga/contexto nuevo | 9.316 | 12.443 |
| Recarga 1 | 4.378 | 3.703 |
| Recarga 2 | 4.802 | 3.662 |
| Recarga 3 | 4.104 | 3.141 |
| Mediana de las tres recargas | **4.378** | **3.662** |
| Peticiones API por carga | 9 | 7 |
| Fallos en estas cuatro cargas | 0 | 0 |

La primera carga del candidato **empeoró**: se observaron esperas mayores también en las consultas de configuración y footer ajenas a esta corrección. No se demuestra mejora consistente de primera carga ni se atribuye toda su variabilidad a una causa única. La diferencia favorable de 716 ms en la mediana posterior es una muestra pequeña bajo red y servidor compartidos; no demuestra una mejora general del sitio. Ambas series son desarrollo Vite, no comparación Vite/compilado ni compatibilidad con Plesk.

Una serie exploratoria anterior en 4175 dio 8.881 / 5.124 / 5.712 ms y permitió identificar la cadena; no se mezcla con la serie equivalente para calcular el resultado.

## Captura del próximo episodio

`node scripts/capturar-carga-gama.mjs` realiza **dos GET sin cookies**, directo 3003 y proxy 4175, guarda únicamente tiempos, bytes, estado y fase en `backup/fase85/acanaladas/captura-*.json`. Consume el cuerpo completo. Un HTTP 200 parcial no se considera carga completada. El límite de 30 segundos sigue siendo del cliente; no modifica ningún timeout del servicio.

El diagnóstico HTTP existente, opt-in `NODE_ENV=development` y `DIAGNOSTICO_RENDIMIENTO=1`, acepta un UUID v4 de correlación, registra inicio y fin por patrón de ruta y devuelve `X-Diagnostico-Id`/`Server-Timing`. Otros valores se sustituyen por un UUID nuevo; no se copian cuerpos, query strings ni cabeceras privadas. Permanece desactivado en producción y no cambia autorización. El UUID no es una credencial.

Si reaparece una demora en `/products/correas/acanaladas`, anotar hora local y si era primera carga, navegación o retorno tras inactividad; conservar la captura del comando y, desde Red del navegador, solo ruta, duración, estado y UUID de las API lentas. No compartir HAR sin sanear, cookies, enlaces de recuperación ni tokens. El comando no mide renderizado y puede ejecutarse después de que termine un episodio: no basta por sí solo para explicar una demora del navegador. El inicio correlacionado permitirá distinguir espera anterior al backend de ejecución y descarga; las mediciones SQL de esta tanda no sustituyen esa correlación futura.

## Verificación y límites

- Diez pruebas del resolver con dobles: ruta canónica, identificadores discordantes, alias, menú bloqueado, padre, error de API, cancelación y disponibilidad conservada.
- Dos pruebas del caso de uso de categorías con dobles: empresa no publicada, contexto de empresa y autorización de detalle CMS.
- Tres pruebas del capturador con servidor HTTP sintético: respuesta completa, límite antes de cabeceras y descarga incompleta.
- Prueba de correlación UUID/desactivación en producción y dos regresiones previas de diagnóstico/errores. Estas pruebas no son guardados ni recepción de correo reales.
- Revisión independiente estática del candidato; calibración del verificador sobre copia de prueba. Ninguna equivale a revisión visual del propietario.
- Resultado final de build, lint, servicios y comprobación del árbol activo se registra en el cierre de esta unidad.

### Resultado final del árbol activo — 25/10/2026

`pnpm build` pasó: tipos de frontend/backend, generación offline y paquete `release/plesk` auditado; 156 versiones/integridades de locks coherentes. Lint comparado con HEAD: seis archivos TS/TSX, cero hallazgos nuevos; el componente público pasó de tres hallazgos a uno preexistente. Los dos scripts MJS nuevos pasan además ESLint con globals Node. No se corrigió deuda ajena.

Se incorporaron los cambios durante una pausa anunciada. Antes del reinicio se consultó el número de escrituras activas visibles: cero en ese instante, sin extraer consultas. Se detuvieron por Ctrl-C únicamente los servicios identificados 3003/4175 y la instancia aislada propia 4176. El frontend intentó arrancar antes de terminar el backend y agotó su espera preexistente de 45 segundos; se inició de nuevo cuando 3003 ya escuchaba, sin modificar el timeout. Diagnóstico de rendimiento habilitado solo en el proceso de desarrollo iniciado, sin modificar los archivos privados.

El capturador real obtuvo HTTP 200 y cuerpos completos de 1.660 bytes: directo 2.652 ms y proxy 994 ms, ambos UUID correlacionados con inicio/fin del backend (2.635 y 968 ms respectivamente). Un intento inmediato anterior al arranque devolvió dos `ECONNREFUSED`; se registra como fallo de disponibilidad durante la pausa, no como éxito ni medida de Acanaladas. Las pruebas de límite/descarga incompleta siguen siendo sintéticas, no fallos remotos inducidos.

En Edge aislado sobre el **4175 habitual**, Acanaladas mostró tres filas/doce celdas; Sincronas 27/81; Trapezoidales 17/102 en el corte actual, sin intentar igualar los conteos históricos. El detalle raíz `/products/correas` también mostró título. Ninguna API devolvió error en esas tres páginas. Se verificó lectura pública, no guardado administrativo: este cambio no modifica formularios ni persistencia.

**Advertencia de primera carga:** la primera apertura de Acanaladas tras reiniciar tardó **31.140 ms** hasta la tabla. Sincronas y Trapezoidales posteriores tardaron 3.333 y 3.156 ms. En esa apertura las siete duraciones del backend fueron 860/1.009/1.262/1.838/243/767/689 ms; no aparece una API de 30 segundos. No se capturaron los recursos de esa primera navegación, por lo que no se adjudica el resto a Vite, CPU, red o renderizado sin evidencia. La optimización inicial de dependencias de Vite figura en el log de arranque, pero no prueba por sí sola la causa.

Para la hipótesis concreta de espera anterior a las API se hizo una sola apertura adicional, contexto nuevo y servidor ya preparado: **5.775 ms** hasta la tabla; primera API a 1.238 ms, marco máximo 2.081 ms, categoría 822 ms, gama 601 ms. Entre recursos observados, módulos de desarrollo `lucide-react` y `react-dom` transfirieron aproximadamente 3,74/3,13 MB; analítica y Storage también participaron, sin demostrar que fueran el bloqueo. Esta muestra no explica retrospectivamente los 31 segundos ni se mezcla con la comparación anterior/después. Queda pendiente capturar recursos y tareas del navegador desde el principio de otra primera carga lenta; no se declara solucionada.

Resultado final: **18/18 pruebas dirigidas aprobadas**. Configuración Auth por backend y proxy, y HTML de acceso al portal: HTTP 200 con cuerpo completo. Despachos CONTACT/CRM comprobados apagados en su configuración privada; no se cambió el modo prueba ni se enviaron mensajes. La pausa terminó con aviso al propietario, que puede retomar la edición. Servicios 3003/4175 mantenidos en ejecución; instancia aislada 4176 detenida.

Revisión manual sugerida: abrir `/products/correas/acanaladas`, esperar la tabla completa, cambiar a Sincronas y Trapezoidales, regresar y comparar primera carga y posteriores. Si vuelve a demorarse, usar la captura anterior y anotar hora/contexto. Chrome conectado continúa siendo una comprobación distinta no realizada.

Pendientes: revisión manual del propietario; primera carga pública y variabilidad no resueltas de manera consistente; episodio de 30 segundos sin correlación definitiva; pico histórico de tres minutos sin explicar. Sin autorización de I2 o E9. Se conservan pendientes anteriores de seguridad, expiración remota, recuperación 4175, Plesk/HTTPS y restauración aislada del respaldo definitivo antes de producción.
