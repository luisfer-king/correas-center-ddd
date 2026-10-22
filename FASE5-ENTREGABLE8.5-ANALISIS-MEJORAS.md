# E8.5 · Análisis y propuestas de mejora

22 de octubre de 2026 · Ensayo remoto de desarrollo · Rama `feature/fase-5`.
Base del análisis: `19800b141eea946505b2c5012d9775773602ec4b`.

## Estado y decisión pendiente

El propietario confirmó específicamente que asignar un grupo a una fila de gama ya guarda
correctamente. Esa incidencia funcional queda confirmada; **E8.5 continúa abierto**.
Este documento propone trabajo para decidir, no autoriza ni acredita su implementación.
No se modificaron código funcional, dependencias, esquema, permisos, datos de negocio,
proveedor, arquitectura, Plesk, DNS o producción. No se enviaron correos. Despachos locales
de contacto/CRM comprobados en0; modo prueba conservado sin modificar secretos remotos.

Se mantienen cuatro distinciones:

- Reducción de consultas/peticiones del portal: medida en el trabajo anterior.
- Guardado de grupo: confirmado por el propietario, sin repetir guardados en este análisis.
- Mejora consistente del tiempo público: pendiente.
- Pico observado de aproximadamente3min: no explicado ni demostrado como eliminado.

Vite frente a frontend compilado local compara modalidades; no demuestra una mejora nueva
del código ni compatibilidad con Linux/Plesk. E9 conserva validación integral/compatibilidad
real/HTTPS; E10 conserva corte y restauración AISLADA del respaldo definitivo coordinado
PostgreSQL+Storage. Continúan los pendientes de seguridad, expiración remota y Auth4175.

## Método y alcance de las evidencias

**E1 · Evidencia anterior reutilizada.** FASE5-ENTREGABLE8.5.md: portal normalizado7,85→6,47s
en aquella comparación,6→2GET; consultas de capacidades reducidas y equivalencia de permisos
en3perfiles. Conexión nueva/reutilizada y EXPLAIN de permisos menor de1ms ya documentados.
Login API3,8–5,4s no era el recorrido completo de login en navegador. Sonda de pool tras12s
no equivalía a volver al portal después de inactividad prolongada. No se repitieron esas pruebas.

**E2 · Gamas.** Se reutiliza traza real de26 consultas de una variante de edición, fallo
realP2028, prueba de latencia inducida y comprobación final ya aprobada. No se editó BB,
no se crearon fixtures ni se repitió la corrección.10s sigue siendo un límite, no una medida
de optimización suficiente. Las26 no incluyen todos los viajes Auth ni son un número universal.

**E3 · Código actual.** Revisión de Auth/IAM, pools, composición de inicio, listados de los
cuatro contextos, formularios, publicación, navegación, caché, imágenes e integraciones.
No se consultó docs, el proyecto antiguo ni ZIP. Fuentes concretas al final.

**E4 · Navegador, inspección nueva acotada.** Edge headless aislado, Windows/Node24.19.0,
Vite4175/API3003 y BD operativa de ensayo. Sin controlar Chrome ni usar su perfil.
Capturas1440×1000 y390×844; listados claros y formularios oscuros de IAM, Catálogo, CRM y CMS.
Formularios abiertos y cerrados SIN guardar; escrituras desde navegador bloqueadas. Login/logout
de diagnóstico por API y auditorías normales de lectura permanecen: no son modificaciones de
contenido para probar propuestas. No se probaron todos los estados/perfiles/rutas posibles.

Preguntas de esta inspección: qué recorrido merece prioridad, qué lecturas se repiten, si el
modal móvil recorta controles y cómo se presenta una tabla técnica ancha. Una muestra por
ruta, no benchmark repetido ni nuevo antes/después. Recargas completas, no navegación SPA
caliente. La interceptación desactiva caché HTTP; no comparar estos números como si fueran
la sesión normal del propietario. Los recursos externos se bloquearon inicialmente; en el
complemento solo se permitió además lectura del Storage público del proyecto nuevo.
Imágenes/mapas/chat bloqueados por el instrumento NO son referencias rotas del producto.

**E5 · Conteos de solo lectura.** No eliminados según eliminadoEn=null:15productos,64categorías,
6atributos técnicos,27contenidos de sección,6registros CMS,1empresa,2leads,3perfiles. No son
un nuevo corte/reconciliación global, ni conteos de exclusivamente publicados. Sirven para
dimensionar la búsqueda: hoy CMS contenidos puede exceder su página de25; no afirmar que
todos los listados de catálogo de100 ya exceden su página. No se publican nombres/personas.

**E6 · Precisión visual/DOM.** Modal de producto a390px:350px de ancho cliente y417px de
contenido; Guardar queda fuera del borde visible. Gama:348px de región frente a824px de
contenido, región enfocable tabIndex0. Los23 renglones HTML observados incluyen encabezados
de grupo; no equivalen a23 registros de negocio. Una imagen inicial decodificada mide522×344
y se presenta284×192 con contain; otras seguían cargando al capturar. No concluir pérdida
de imágenes o mala calidad a partir de la captura prematura.

Evidencias privadas excluidas de Git: backup/fase85/analisis-navegador.json,
analisis-complemento.json, analisis-precisiones.json, analisis-conteos.json y capturas asociadas.
Sin cuerpos de usuarios/cookies/tokens en el informe. Los dos selectores iniciales de Inicio
y /products no alcanzaron su objetivo por selección del instrumento; no se usan sus esperas
como latencia del producto. Se corrigió el alcance del selector y se inspeccionaron tarjetas
con títulos reales. En gamas se activó primero el contenedor diferido antes de medir la tabla.

## Cobertura y tiempos: qué permiten concluir

| Recorrido | Inspección/evidencia | Límite |
| --- | --- | --- |
| Acceso/login | Código, evidencias anteriores y login API de diagnóstico para lectura | No nueva medición del flujo completo desde escribir credenciales; no repetir recuperación aprobada |
| Entrada /portal | E1 y una recarga nueva hasta accesos disponibles:7,61s,2GET | No comparar n=1 como regresión/mejora estadística |
| IAM /portal/usuarios | Tabla con3filas;7,52s;4GET; formulario oscuro abierto sin guardar | Roles/auditoría, errores de edición y otros perfiles solo código/evidencias anteriores |
| Catálogo /portal/catalogo/productos | Tabla con15filas;6,31s;5GET; filtro/acciones y modal imagen observado | No cambios ni búsqueda global implementada |
| CRM /portal/crm/empresas | Tabla con1fila;8,42s;4GET; formulario abierto sin guardar | Leads/contactos/suscriptores revisados por patrón compartido/código, sin acciones comerciales |
| CMS /portal/cms/registros-cms | Tabla con6filas;16,07s;5GET completados; formulario abierto sin guardar | Muestra fría, no toda la demora atribuible a API; contenidos/secciones y configuración revisados en código |
| Inicio | Tarjetas con nombres reales y primera imagen decodificada en complemento | Las mediciones históricas del contenedor NO acreditan contenido útil ni todas las secciones lazy |
| /products | Filtros/tarjetas reales y paginación observados;15productos recibidos | Sin nueva serie de tiempo; no confundir tarjetas con toda la descarga de imágenes |
| Categoría/gama trapezoidales | Contenido y tabla activada:7,16s;9GET; vista390px | Render/listado, no repetición de edición; no se midió lectura humana de todas las celdas |
| Sucursales/Nosotros | Contenido útil4,38/4,41s en esta muestra; E8 visual ya aprobado | No repetir aceptación de E8 ni acreditar mejora consistente por n=1 |
| Retorno por inactividad | Código focus/intervalo60s y sonda anterior | Falta captura de un episodio real, especialmente el pico de3min |

En CMS se observaron dos GET de capacidades (1,48/1,91s) además de las capacidades del inicio.
En Catálogo/CRM/IAM cada listado vuelve a pedir capacidades de su contexto. Confirmado en
red y código, pero StrictMode de desarrollo puede volver a ejecutar efectos: no prometer
igual duplicación en producción. Solo la independencia del hook frente al bootstrap está
confirmada estáticamente. No sumar duraciones concurrentes ni atribuir16,07s únicamente a
permisos. Publicación de categoría: empresa/configuración/menús/footer más catálogo de
productos, detalle de producto, categoría y gama; API públicas observadas entre0,34–1,91s.

La revisión de legibilidad/teclado es básica: modal nativo, labels y Escape observados al
cerrar formularios, foco definido en código y región de gama enfocable. No certificación
WCAG, medición completa de contraste, lectores de pantalla ni recorrido exhaustivo de Tab.
Las propuestas de contraste exigen medir pares antes de declarar un incumplimiento.

## Propuestas para decidir

Tipos: **F** defecto/limitación funcional; **R** rendimiento; **U** visual/comodidad.
Alta=abordar primero por impacto observado; Media=después del camino crítico; Baja=aplazable.
Esfuerzo relativo al proyecto, no estimación de días. Causa confirmada se refiere a la
evidencia descrita, no a que explique toda la lentitud. Beneficios deliberadamente sin porcentajes.

### Funcionamiento y rendimiento

| ID/tipo | Página/recorrido | Problema y evidencia | Causa confirmada o hipótesis | Propuesta | Beneficio esperado | Prioridad / impacto | Esfuerzo | Riesgos/dependencias | Criterio verificable |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| F01 | Editar producto con imagen, móvil | E6:350px cliente/417px contenido; Guardar recortado | Desborde confirmado; contribución de min-content/grid/CampoImagen por aislar | Acotar ancho de campos/imagen/ayudas y permitir ajuste del pie, con controles accesibles | Poder editar/cancelar cómodamente sin desplazamiento lateral inesperado | Alta / alto móvil | Bajo–medio | No cambiar editor ni carga aprobados; comprobar otros formularios que reutilizan CampoImagen | A320/390px, Guardar/Cancelar y campos dentro del modal; scroll vertical válido, teclado sin trampas |
| F02 | Búsqueda/estado en listados de Catálogo, CRM y CMS | E3/E5: filtran filas ya paginadas,100/100/25; CMS27contenidos | Alcance local confirmado y rotulado; limitación, no pérdida de datos ni fallo del filtro público | Buscar/filtrar en servidor antes de paginar; conservar permisos y filtros de asociación; indicar alcance durante transición | Encontrar un registro sin conocer su página | Alta / alto administración | Alto | Contratos de API/repositorio, orden estable, resultados vacíos, caracteres/acentos, filtros permitidos; no descargar todo | Buscar un registro de página2 desde página1 lo encuentra; filtros+orden+paginación global coherentes con fixtures aislados |
| R01 | Portal lento/retorno tras inactividad | E1: pico3min sin captura; E3: Auth/red/pool separados | Causa del pico NO confirmada | Usar captura existente en episodio real y correlacionar UUID/API; medir solo la etapa que domine | Dirigir la corrección a la causa real | Alta / alto diagnóstico | Bajo para captura; corrección por definir | Participación del propietario; no HAR bruto ni cuerpos; no bucles de carga sin hipótesis | Episodio con hora, recorrido, pendientes, duración cliente/app; distinguir red/proxy, Auth, espera pool/SQL o navegador |
| R02 | Capacidades de IAM/CRM/Catálogo/CMS | E4: nuevas lecturas del contexto pese al bootstrap; CMS dos GET en muestra | Hook separado confirmado; doble efecto dev es hipótesis parcial | Reutilizar lectura de capacidades por usuario/solicitud concurrente; revisar CMS primero; invalidar explícitamente al cambiar sesión/permisos | Menos viajes remotos y espera de entrada/listados | Alta / alto | Medio | No usar permisos del cliente para autorizar; no caché privada compartida, persistente ni TTL que oculte revocación | Mismo recorrido con menos GET/validaciones duplicadas; revocación/usuarios concurrentes/logout siguen rechazando API; comparar dev/compilado por separado |
| R03 | Edición de filas/columnas de gamas | E2/E3:26consultas aun con validación por conjuntos; guardar lista y vuelve a leer la fila | Duplicación de lecturas confirmada; coste final depende red | Reutilizar snapshot transaccional inicial para búsqueda/identidad de la fila, con copia defensiva y actualización/invalidez local controlada | Menos viajes dentro del bloqueo, más margen de guardado | Alta / alto fiabilidad | Medio | No reutilizar entre requests; mantener comprobación de código inmutable, estados, versiones, snapshots antes/después y auditoría | Variante equivalente realiza menos de26consultas; conflictos, rollback, referencias y auditoría equivalentes bajo latencia/concurrencia controladas |
| R04 | Categorías públicas y gamas | E4:9GET; E3: resolver menú busca producto en listado completo y encadena detalles | Cadena confirmada; magnitud de ahorro por medir | Resolver ruta/IDs con datos ya disponibles o composición autorizada de lectura, sin volver a descargar todo; paralelizar solo dependencias independientes | Contenido útil antes y menos consultas accesorias | Alta / alto público | Medio–alto | Preservar cargarSubmenu, detalleDisponible, empresa/estado/publicación y DDD; no bypass de visibilidad | Mismas rutas permitidas/denegadas y contenidos, menos peticiones encadenadas; medir hasta tabla/detalle útil |
| R05 | Marco público de Inicio/Sucursales/Nosotros | E3: Promise.all de empresa/config/menús/footer (y secciones en Inicio) bloquea salida común | Barrera y fallo conjunto confirmados; ahorro perceptible pendiente | Separar datos esenciales de footer/secundarios; evaluar composición de GET existentes para reducir validaciones/viajes | Un fallo secundario no oculta toda la página | Alta / alto público | Medio | Identidad y configuración siguen dinámicas; no contenido comercial inventado; mantener enlaces/aviso de actualización y formulario sin perder borrador | Footer lento/fallido no bloquea contenido esencial, muestra estado recuperable y se completa; antes/después equivalente con APIs reales y fallos aislados |
| R06 | CMS: primera lista y apertura de editores | E4:16,07s muestra fría; E3: ListadoCms importa muchos formularios especializados | Importaciones confirmadas; cuánto explican16s NO medido | Medir coste de módulos; diferir editores especializados solo si explica espera | Menos código para listar; coste de edición explícito | Media / medio–alto | Medio | Mantener foco, límites de errores, borradores y reintento de módulo; no desactivar StrictMode | Editor no requerido fuera de carga inicial, lista útil más rápida en series equivalentes y apertura posterior sin perder foco/datos |
| R07 | Login y comprobaciones al volver a la ventana | E3: POST login→GET sesión; focus e intervalo60s sin exclusión concurrente | Encadenamiento confirmado; solapamiento eventual es hipótesis | Medir login completo; unir únicamente verificaciones simultáneas por sesión, conservando nueva comprobación al volver y validación servidor por acción | Menos trabajo repetido sin debilitar sesión | Media / alto si se confirma solapamiento | Medio | No quitar getUser/session_id, TLS ni validaciones de revocación; POST no devuelve token al JS | Login completo y retorno medidos por etapa; focus+intervalo no disparan verificaciones concurrentes redundantes y revocación funciona |
| R08 | Caché pública e invalidaciones tras cambios administrativos | E3: TTL15s, sin refresco automático del componente montado; CMS emite aviso, rutas genéricas Catálogo/CRM no lo hacen | Asimetría confirmada en código, no fallo de guardado aprobado | Consolidar señal de actualización tras mutaciones exitosas; invalidación por recurso; evaluar TTL solo con requisito de frescura | Contenido actualizado predecible y menos recargas completas | Media / alto coherencia | Medio | No recargar Contacto con borrador; sin contenido privado en storage; revisar efectos entre pestañas | Cambio sintético autorizado avisa/refresca públicas pertinentes sin borrar formularios; rollback no invalida como éxito; sesión privada aislada |
| R09 | Matriz administrativa de gamas grande | E3: búsqueda lineal de valor para cada celda y al cambiarla | Complejidad confirmada; cuello de CPU actual NO demostrado | Perfil de render y mapa fila/columna si domina; mantener claves por ID | Escalabilidad de edición sin cambiar asociaciones | Baja / condicional | Bajo–medio | No optimizar por intuición ni sustituir paginación global por orden de página | Perfil antes/después en gama sintética grande; mismos cero/false/precisión, celdas alineadas y borradores preservados |
| R10 | Catálogo público, respuesta/paginación e imágenes | E3: lista carga todas las páginas y pagina12 en cliente; hoy15productos/~15KB en muestra; imágenes sin srcset | Patrón confirmado, exceso actual NO demostrado | Medir tamaño/decodificación primero; proyectar campos y paginar en servidor/variantes de imagen solo si crece o pesa | Evitar descargar datos/imagen innecesarios cuando haya evidencia | Baja / condicional | Medio–alto | Mantener filtros globales y CMS/Storage; no asumir resize de pago disponible ni cambiar plan; no borrar originales | Menos bytes y espera útil con misma calidad/filtros/orden; cambios medidos, sin nuevas referencias rotas |

### Presentación y facilidad de uso

| ID/tipo | Página/recorrido | Problema y evidencia | Causa confirmada o hipótesis | Propuesta | Beneficio esperado | Prioridad / impacto | Esfuerzo | Riesgos/dependencias | Criterio verificable |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| U01 | Navegación del portal en móvil | E4: menú vertical ocupa gran parte de la primera pantalla antes del título/filtros | Distribución observada; no fallo de permisos | Encabezado compacto con disclosure de navegación y sección actual, conservando enlaces/atajos por rol | Llegar antes al trabajo y orientarse mejor | Media / alto móvil | Medio | Tab/Escape/foco, orientación por ruta; no rediseño total ni esconder funciones autorizadas | Título/acción principal accesibles con menos scroll; menú completo por rol, teclado y390/320px |
| U02 | Tablas de los cuatro contextos | E4/E3: muchas acciones por fila, CMS hasta seis; tablas anchas dentro de scroll | Densidad confirmada, no acciones incorrectas | Priorizar Detalle/Editar; agrupar acciones poco frecuentes y peligrosas con confirmación existente; región horizontal etiquetada | Menos ruido y menos pulsaciones accidentales | Media / alto | Medio | Menú de acciones accesible y visible por permisos; conservar paginación/filtros | Todas las acciones alcanzables con teclado/tacto; baja no confundible con edición; sin desborde de página |
| U03 | Gama pública/administrativa en móvil | E6:348px disponibles/824px tabla, grupo y unidades ya están | Necesidad de desplazamiento confirmada, no pérdida de celdas | Indicación visible de desplazamiento, valorar primera columna fija y cabeceras legibles sin tapar datos | Comparar variantes manteniendo su identidad | Media / alto técnico | Medio | scope/rowgroup y orden global intactos; no convertir por defecto toda la tabla en tarjetas ni ocultar columnas | A390/320px identificar fila/unidad/grupo al desplazar; foco visible, ninguna celda tapada ni valor bajo columna errónea |
| U04 | Listados y formularios: etiquetas/identificadores | E3/E4: Empresa id, IDs en referencias CMS y términos técnicos; selectores con búsqueda de cargados | Código confirmado; comprensión del usuario por contrastar | Nombres descriptivos junto a ID secundario, ayudas concretas y ubicación clara de campos | Reducir búsqueda mental y errores al asociar | Media / medio | Medio | Resolver nombres con lecturas autorizadas reutilizadas, no N+1; no modificar asociaciones ni inventar etiquetas comerciales | Se identifica destino sin memorizar ID; sin consultas por cada fila y sin opciones ajenas a permisos |
| U05 | Formularios y estados de error | E3: alertas de formulario, labels nativos; ayudas/errores no siempre ligados al campo | Asociación desigual en código; no nuevo fallo funcional probado | Errores junto al campo con aria-describedby, resumen/foco al error; mensajes de conflicto/timeout que conservan borrador | Corregir entrada sin perder trabajo | Media / alto | Medio | Mantener validación servidor y detalles técnicos privados; no reenviar automáticamente escrituras | Error identificable por texto/teclado, borrador intacto, reintento explícito; no mensajes técnicos ni cambios duplicados |
| U06 | Botones, foco y temas del portal | E4: IAM acciones pequeñas y variantes CMS/Catálogo; temas oscuros legibles en muestras | Variación visual confirmada; contraste completo NO medido | Revisar pares/estados y objetivos táctiles, consolidar tokens de variantes realmente equivalentes | Coherencia y facilidad de pulsación sin cambiar identidad | Media / medio–alto | Bajo–medio | Nombres distintos por dominio pueden ser correctos; no uniformar todo a ciegas; medir antes de afirmar incumplimiento | Pares y foco documentados en ambos temas; controles útiles en móvil/teclado; revisar hover/error/disabled y no solo estado normal |
| U07 | Catálogo público: cabecera/filtros/tarjetas | E4: buena jerarquía e identidad; cabecera y filtros dejan primer resultado bastante abajo | Distribución observada, no defecto de contenido | Valorar cabecera más compacta en catálogo/móvil y filtros secundarios expandibles; conservar URL de filtros | Ver productos antes sin perder capacidad de búsqueda | Baja / medio | Bajo–medio | No alterar hero de Inicio ni contenido CMS por defecto; conservar Atrás/Adelante y filtros activos visibles | Primer resultado útil con menos scroll; mismos filtros y enlaces, sin ocultar criterios aplicados |
| U08 | Imágenes y previsualización | E4/E6: proporciones distintas; contain ya evita recorte; algunas capturas preceden descarga | Carga incompleta observada; NO se demuestra archivo roto | Mantener contain donde corresponde; explicitar carga/fallo y tamaño reservado; unificar fallback solo donde falta | Menos saltos y falsas impresiones de imagen ausente | Baja / medio | Bajo–medio | No modificar originales; preservar edición/previsualización E5 aprobadas; coordinar conR10 | Imagen decodificada se ve íntegra; fallo sintético da texto útil; misma caja antes/después sin desplazar controles |

## Precisiones importantes para implementar después

### Búsquedas: dónde ocurre y dónde no

`ListadoCatalogo` aplica texto y estado a `filas` recibidas,100por página: Productos, Categorías,
Marcas, Tipos/Atributos, Industrias, Servicios y asignaciones que reutilizan este componente.
Los filtros de relación config.filtro sí se envían al servidor: no confundirlos con texto/estado.
`SelectorCatalogo` filtra opciones ya cargadas y ofrece cargar más, rotulándolo explícitamente.
`ListadoRecursoCrm` también filtra la página100; `ListadoCms` texto sobre25, mientras estado,
eliminados y filtros de consulta se envían a API. Su rótulo «Buscar en esta página» es honesto,
pero un cero puede interpretarse como inexistencia global. No hay pérdida de datos.

IAM Usuarios recibe todos los perfiles y filtra en cliente; hoy3, por tanto no atribuirle
la misma omisión por página. Su escalabilidad futura es otra propuesta, sin urgencia demostrada.
Público /products recibe todo y filtra ANTES de paginar12; /search sí tiene búsquedas servidor
de12 y Mostrar más; gama ordena/filtra el conjunto ANTES del límite50. No trasladar F02 a
estos recorridos como si ya estuvieran rotos. No proponemos alterar datos para ordenar resultados.

### Las26 consultas de gamas

En la traza reutilizada se distinguen permiso, cabecera, bloqueos de producto/gama, snapshot
inicial de seis lecturas, listado/relectura de fila, escrituras de fila/cabecera, snapshot
final, referencias activas, plantilla, conjuntos de grupos y auditoría. R03 recomienda empezar
por listado/relectura redundantes, no por retirar los snapshots o la auditoría. El candidato
debe usar una instantánea defensiva SOLO de esa transacción y descartar cualquier reutilización
entre solicitudes. Después medir; no prometer un número final sin implementar y probar.

Consolidar los dos snapshots completos en SQL propio podría reducir más viajes pero eleva
riesgo en decimales, serialización, triggers y mantenimiento: **aplazado**, no primera opción
ni permiso para crear funciones/migraciones.10s permanece acotado; no aumentar otra vez para
declarar rendimiento resuelto. Concurrencia, versiones obsoletas y rollback son aceptación
obligatoria. Si domina espera de locks/red/Auth en vez de esas lecturas, corregir esa etapa.

### Caché, conexiones e integraciones

No proponer caché global de sesión/permisos ni omitir getUser/session_id/revalidación de
escrituras. UI puede reutilizar datos por usuario para dibujar; la API sigue autorizando cada
acción. Revocación, superadmin y usuarios concurrentes son pruebas obligatorias para R02/R07.
Pool runtime max5 y pool Auth max3,15s adquisición y10s idle: revisar esperas reales antes
de cambiar tamaños/idle. No aumentar recursos por intuición ni proponer índices: EXPLAIN
previo de permisos menor de1ms no los justifica. No cambiar proveedor/plan/arquitectura.

Marcos públicos comparten promesas15s, retiran fallos y preservan abortos por consumidor;
no sustituir por un cache nuevo sin medir. TTL no refresca por sí solo un componente montado.
Aviso de actualización conserva formularios del visitante: mantenerlo al consolidar invalidación.

Maps de sucursal se difiere hasta expansión; Inicio puede iniciar mapa de sucursal, analytics
y chat se cargan por configuración. Se revisó código; terceros no se ejecutaron como prueba
de rendimiento ni se accionaron tel/mailto/WhatsApp/chat. No atribuirles tiempos de capturas
que los bloquearon. Medirlos solo si una captura real muestra coste y sin mensajes comerciales.

## Bloques pequeños recomendados para aprobación

| Bloque | Alcance propuesto | Orden y condición de salida |
| --- | --- | --- |
| A · Capturar el episodio lento | R01 con instrumentación YA existente; objetivo/selector útil por ruta, separación login/entrada/inactividad | Empezar en paralelo a la decisión; no nuevo bucle de pruebas ni nueva plataforma. Si no ocurre, registrar ausencia de captura, no cerrar el pico |
| B · Lecturas repetidas del portal | R02, empezando por CMS; comparar frío/caliente y efectos StrictMode/compilado | Primera optimización recomendada: evidencia de duplicación y beneficio transversal; no incluir rediseño ni caché de autorización |
| C · Modal móvil | F01 únicamente; CampoImagen y pie dentro de ancho disponible | Corrección pequeña prioritaria de uso real; sin reabrir migración E5 ni cambiar imágenes |
| D · Transacción de gamas | R03, un cambio de reutilización acotada y su regresión | Después de aislar conteo actual; aceptación de atomicidad/auditoría/permisos/concurrencia y comparación equivalente |
| E · Búsqueda global administrativa | F02; definir primero contrato texto/estado/relación y paginación, luego un listado piloto CMS contenidos | Revisión del contrato antes de extender al resto; conservar búsqueda local hasta completar transición explícita |
| F · Camino público útil | R04/R05, una ruta piloto categoría/gama y después marco | Línea base hasta dato real/imagen relevante; cambios separados para atribuir resultado; no compararlo con cambio de Vite a compilado |
| G · Comodidad y accesibilidad | U01–U06 por pantalla, especialmente tabla móvil; R08 invalidación como unidad separada | Cada propuesta con aprobación visual y prueba de teclado/estado; no rediseño total |
| H · Escala/ajustes opcionales | R06/R09/R10/U07/U08 según perfil y tamaños | Aplazables si no explican espera o incomodidad prioritaria; no añadir dependencias ni modificar Storage/plan por defecto |

Recomiendo aprobar primero **B y C como unidades separadas**, mantener A activo con captura
del propietario y abordar D a continuación. E y F requieren contratos/medición por ruta;
su orden relativo puede elegirse según prioridad de administración o sitio público. Las
mejoras cosméticas/escala no deben desplazar el diagnóstico de demoras extremas.

Antes/después futuro: varias muestras en misma modalidad, red/servicios/caché y versión de
datos, sin build concurrente; separar primera carga, navegación SPA posterior y retorno
tras inactividad REAL. Medir contenido útil y errores, no solo contenedor/spinner. Objetivos
de tiempo se fijan con esa línea base; conteos menores y consistencia/ausencia de pérdidas
son criterios inmediatos, no promesas porcentuales. Todo queda dentro de E8.5 tras aprobación;
E9 sigue siendo validación integral y despliegue; E10 el corte.

## Fuentes del código y cierre documental

Fuentes principales (nombres de archivo, rutas relativas al proyecto):

- Auth/IAM: `sesion-portal.tsx`, `supabase-identidades.ts`, `sesiones-supabase.ts`,
  `prisma-iam-client.ts`, `conexion-operativa.ts`, `composition/inicio-portal.ts`.
- Listados: `listado-catalogo.tsx`, `selector-catalogo.tsx`, `listado-recurso-crm.tsx`,
  `listado-cms.tsx`, `portal-cms.tsx`, `capacidades-cms.tsx`, `listado-usuarios.tsx`.
- Gamas: `prisma-unidad-trabajo-gamas.ts`, `prisma-filas-gama.ts`, `operaciones-gamas.ts`,
  `editar-fila-gama.ts`, `tabla-valores-gama.tsx`, `gama-categoria-publica.tsx`, `gama-publica.css`.
- Público: `cliente-marco-publico.ts`, `cache-publica.ts`, `cliente-catalogo-publico.ts`,
  `catalogo-publico.tsx`, `listado-productos-publico.tsx`, `busqueda-publica.tsx`,
  `use-recurso-publico.ts`, `actualizacion-publica.ts`, `aviso-actualizacion-publica.tsx`,
  `navigation.tsx`, `hero-publico.tsx`, `integraciones-publicas.tsx` y componentes E8.
- Compartidos: `modal-portal.tsx`, `campo-imagen.tsx`, `miniatura-imagen.tsx`,
  `navegacion-agrupada.tsx`, `styles.css`, `cms.css`; `frontend/main.tsx` confirma StrictMode.

Esta continuación solo cambia documentos versionados. Sin build, suite funcional, migraciones,
guardados ni envíos nuevos. Las inspecciones de lectura y sus límites se registran arriba;
no sustituyen la aprobación visual del propietario. E8.5 queda abierto para decidir bloques.
