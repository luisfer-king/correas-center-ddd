# Fase 5 · E8.5 · Rendimiento y agrupación de gamas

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
