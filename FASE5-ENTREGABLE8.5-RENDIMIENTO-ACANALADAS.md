# E8.5 — Diagnóstico dirigido de Acanaladas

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
