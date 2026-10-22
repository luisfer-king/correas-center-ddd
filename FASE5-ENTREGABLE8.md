# Fase 5 · E8 · Sucursales y Nosotros

21 de octubre de 2026. Ensayo remoto de desarrollo, proyecto nuevo
waeagbxknzkygvhpijcq. E7 cerrado por el propietario y commit de cierre
915cb6cabc8a95b834ae3452a81f242424637cf0.

## Alcance y estado

Mejorar únicamente las vistas públicas `/branches` y `/about`, conservando datos CRM,
contenido CMS, permisos y edición administrativa. El propietario confirmó el 22 de octubre
de 2026 la revisión visual en escritorio y móvil de Sucursales y Nosotros y aprobó E8.
E8 queda cerrado dentro del ensayo remoto; esta aprobación es humana, no inferida de pruebas.
No correos, Plesk/DNS, producción, proyecto antiguo ni lectura de docs.

## Revisión inicial y decisiones

Git inicial limpio, feature/fase-5. Revisados continuidad, cierres E4.5/E5/E7 y componentes
públicos actuales. Consultadas únicamente proyecciones públicas del ensayo: cuatro sucursales
publicadas y seis registros institucionales. No se modificaron esos datos.

`/branches` aún mostraba un destino genérico; se implementa la vista específica usando
la consulta CRM paginada existente, sin sustituir enlaces de Inicio/footer/contacto.
Detalle expandible por sucursal con datos disponibles, enlaces válidos, mapa saneado y
funcionamiento nativo con teclado. Se conserva el orden que publica CRM.

Nosotros ya consultaba registros CMS, con introducción repetida y una distribución uniforme
para contenidos de naturaleza distinta. Se conserva esa fuente y sus pestañas; se diferencia
estadísticas, filosofía, historia y motivos sin inventar afirmaciones. Duplicación idéntica
de texto se evita solo al presentar, sin borrar ni editar registros.

RegistroCMS/ContenidoRegistro no tienen una imagen institucional vinculada. No se reasignan
las imágenes del carrusel de Inicio ni se añade una foto que pretenda documentar la historia.
Se usa únicamente el logo configurado de empresa cuando está disponible, con proporciones
conservadas y fallo controlado. Su edición sigue en CRM; los textos permanecen editables en CMS.
No nuevas columnas, migraciones ni asociaciones de datos.

## Verificación y revisión del propietario

Implementación y verificaciones terminadas. **E8 queda pendiente exclusivamente de la
confirmación visual del propietario en su alcance de ensayo remoto.** No hay aprobación
del propietario de estas vistas todavía; las pruebas siguientes son evidencia del agente.

### Archivos y comportamiento

- `sucursales-publicas.tsx`, su CSS y `datos-sucursales-publicas.ts`: lista completa desde
  la consulta CRM existente; details/summary independientes, nombre y distintivo Principal,
  dirección, teléfono, correo y horarios disponibles. Enlaces con formato validado, mapa
  externo a partir de coordenadas válidas/dirección y mapa incrustado saneado solo al abrir.
- `contenido-institucional.tsx` y `institucional-nosotros.css`: cabecera CMS y logo existente,
  introducción sin copias idénticas, estadísticas/tarjetas y línea de historia semántica,
  pestañas ordenadas/rotuladas por CMS y paneles asociados, sin modificar contenido.
- `vista-publica.tsx`: despacho específico de /branches y logo configurado para Nosotros.
  /privacy y /terms conservan su rama y contenido legal; el CSS nuevo no las selecciona.
- `e8-verificar-datos.mjs`, `e8-prueba-browser.mjs`, `verificar-sucursales-e8.test.ts`:
  reconciliación de lectura, QA aislada y pruebas de destinos; test E3 existente adaptado
  para importar CSS después del hook y seleccionar el panel activo, ahora entre paneles hidden.

No cambios de backend, modelo Prisma, permisos, Auth, funciones, Storage, migraciones o datos.
No dependencias nuevas. prisma7.config.ts y tsconfig.backend.json conservados. Funcionamiento
local mantiene sus adaptadores y APIs habituales; la vista nueva consume la misma proyección
pública disponible en cada entorno, sin cambiar silenciosamente DATABASE_URL.

### Resultados reales

Microsoft Edge REAL, headless y perfil temporal aislado con Playwright-core ya disponible
en herramientas privadas. No Chrome ni perfil del propietario. Runtime Browser no disponible;
se conserva la restricción previa de no controlar Chrome. Rutas exactas localhost:4175,
con la API de ensayo existente en3003. No se iniciaron instancias duplicadas.

1. `/branches`: cuatro nombres y orden coinciden con CRM. Enter abre y Espacio cierra;
   foco permanece en summary y su contorno visible se comprobó. Dos sucursales pueden
   abrirse independientemente. El iframe solo existe al abrir y desaparece al cerrar.
   Tel/mail/mapa tienen destinos válidos; se siguió el enlace interno a Contacto sin enviar.
2. `/about`: cuatro pestañas y títulos de tarjetas coinciden con CMS; flechas/Home/End cambian
   selección/foco, Tab llega al panel; paneles rotulados y ocultos correctamente. Historia
   usa lista ordenada. Logo real cargado con naturalWidth positivo y alt de empresa.
3. Ambas vistas a1440x1000,390x844 y320x568 sin desbordamiento horizontal; capturas guardadas.
   Inspeccionadas escritorio y móvil. El logo blanco resultó casi invisible sobre blanco:
   fondo cambiado a oscuro, sin editar la imagen; captura móvil posterior inspeccionada
   y regla oscura confirmada también en el CSS compilado.
4. Proyecciones de empresa, cuatro sucursales y seis registros CMS reconciliadas por SHA256
   con el corte público inicial: idénticas. No equivale a respaldo/restauración de BD.
5. Dos pruebas unitarias de destinos y coordenadas límite aprobadas; dos pruebas existentes
   afectadas de Nosotros/teclado y prioridad de documento legal aprobadas, con filtro por
   nombre para no repetir las ajenas. Lint dirigido de componentes/helper/test nuevo:0errores.
6. `pnpm build` aprobado: tipos frontend/backend, generación offline de ambos clientes Prisma,
   frontend/backend compilados y release/plesk verificado.156versiones/integridades idénticas;
   sin conexión real a BD, migración o seed. El aviso de versión nueva de Prisma fue solo
   informativo: no se actualizaron dependencias. Windows no acredita Linux/Plesk.

Se corrigieron dos casos estructurales de presentación: bloques vacíos al deduplicar el
contenido de cabecera y nivel h2 del hijo adicional de cabecera (h3 en introducción bajo h2).
Revisión independiente estática de las dos páginas y correcciones sin hallazgos pendientes.
Calibración previa detectó el título deliberadamente h4 en lugar de h1 en una copia temporal
fuera del proyecto, después retirada. Probó lectura estructural, no render/contraste o teclado.
Lecturas acotadas a las vistas y referencias públicas; coste aproximado conjunto:35archivos
de proyecto y20búsquedas, incluidas las revisiones. No se atribuye auditoría exhaustiva a esto.

### Pruebas simuladas, límites y evidencias

Intercepciones de red SOLO en el navegador probaron respuestas vacías de CRM/CMS, datos
sintéticos sin contacto/mapa válidos,503 seguido de reintento a la API REAL, y logo404 que
retira su contenedor conservando el contenido. No fueron fallos provocados en BD o Storage.
No se crearon fixtures persistentes ni hubo registros/objetos que limpiar.

Cero excepciones de página y cero solicitudes de escritura a la API propia. La guarda de
la primera ejecución contó erróneamente peticiones externas de Google Maps como escrituras
de negocio; se corrigió esa distinción y la ejecución final pasó. Se bloquearon cinco
peticiones de otras integraciones externas durante la prueba. Configuración real de chat
y analytics intacta; su disponibilidad no se acredita en E8. No se proclama consola global
limpia ni se atribuyen sus fallos externos a estas vistas.

Se comprobaron iframe permitido, título y URL de ubicación, no interacción interna con Google
Maps ni garantía de carga de todas sus teselas. No se efectuaron llamadas telefónicas ni
envíos por mailto. Accesibilidad básica DOM/teclado/foco, sin ensayo con lector de pantalla
ni certificación WCAG exhaustiva. La edición administrativa no se repitió ni se alteró
contenido real para probarla; los contratos CMS/CRM permanecen y sus datos se reconciliaron.

Evidencias privadas: backup/fase8/referencias-publicas.json, reconciliacion.json,
pruebas-browser.json y capturas. No versionarlas. Build conserva public/server separados,
sin archivos persistentes o herramientas de prueba; la revisión final de exclusiones se
efectúa antes del commit. Modo correo prueba conservado; ambas banderas privadas0 verificadas,
sin invocación de correo ni cambio de Secrets en E8.

### Lista breve para revisión visual del propietario

1. http://localhost:4175/branches — expandir/contraer Oficina Central, Banzer, Pampa de la Isla
   y Montero; comparar datos y destinos de teléfono/correo/mapa. Abrir dos a la vez.
2. En Sucursales, recorrer con Tab y activar un resumen con Enter/Espacio; comprobar el foco.
3. http://localhost:4175/about — revisar cabecera/logo, introducción y las cuatro pestañas;
   comprobar legibilidad, orden e historia con el contenido real del CMS.
4. Revisar ambas rutas en móvil, con scroll, y volver por navegación/Breadcrumbs o Contacto.
   Confirmar expresamente el resultado o indicar el fallo concreto. No modificar datos para
   conseguir estados vacíos; esos ya se comprobaron mediante respuestas sintéticas.

La confirmación visual de esta lista fue recibida el 22 de octubre de 2026. E8 cerrado.
En el mismo mensaje el propietario autorizó expresamente E8.5; ver FASE5-ENTREGABLE8.5.md.

## Lint y revisión del cierre local

El lint dirigido de los componentes y pruebas nuevos pasó sin diagnósticos. La comparación
del contenido anterior en HEAD con los archivos existentes modificados conservó exactamente
los diagnósticos previos: vista-publica.tsx tiene un error y dos advertencias de hooks;
verificar-fase4-entrega3.test.tsx tiene un error no-unused-vars. No se añadieron diagnósticos
en esos archivos y no se declara aprobado el lint general ni se corrigen asuntos ajenos.

La revisión del índice y del paquete generado no detectó valores privados conocidos ni
archivos privados versionados: se comprobaron 18 valores privados contra los cambios
preparados y 852 archivos de release. Backup, evidencias privadas, node_modules y release
permanecen excluidos del commit. Esta comprobación no equivale a auditar todo el historial Git.

## Plan registrado para E8.5

La planificación siguiente se redactó antes de su autorización. El propietario autorizó
iniciar E8.5 el 22 de octubre de 2026 después de cerrar E8; estado actual en
FASE5-ENTREGABLE8.5.md y CONTINUIDAD-CODEX.md. Las esperas históricas de esta sección no
sustituyen esa instrucción posterior.

Orden acordado, sin renumerar entregables existentes:

1. E8: Sucursales y Nosotros; cerrado con confirmación visual del propietario.
2. E8.5: Revisiones y modificaciones.
3. E9: Validación integral y despliegue, incluyendo cambios aprobados de E8.5.
4. E10: Corte productivo.

E8.5 se organizará con las observaciones que proporcione el propietario antes de iniciarlo.
Busca mayor orden, claridad y comodidad en sitio público/administración, con correcciones
funcionales, visuales y de navegación que se acuerden. No es autorización abierta de rediseño.
Se espera instrucción expresa para comenzar; no se implementa durante E8.

Observación01 pendiente: la tabla de gamas no agrupa los elementos según su grupo y se ve
desordenada. Al iniciar E8.5, identificar la vista concreta y relación/orden actuales; definir
agrupación por grupo y orden coherente dentro de cada grupo; preservar filtros, acciones y
paginación. Verificar agrupación global, evitando ordenar solo los registros de la página
visible si deja el resultado general incorrecto. No alterar asociaciones reales para
resolver presentación. Aún no se investigó ni modificó esa vista en E8.

### Observación02 — prioridad de rendimiento (registrada el 22 de octubre de 2026)

El propietario observa entradas al portal de 20–40 segundos habitualmente y un peor caso
aproximado de 3 minutos, además de lentitud al recuperar registros públicos. Son observaciones
del usuario, no mediciones instrumentadas. No atribuir la causa únicamente a Supabase.
Esta prioridad se incorpora a E8.5; no se inicia diagnóstico ni implementación ahora.

Cuando se autorice E8.5:

1. Establecer una línea base reproducible, sin secretos ni datos personales en las evidencias.
   Medir separadamente autenticación, sesión/permisos, llamadas API, conexión y consultas de BD,
   transferencia de datos y renderizado. Identificar peticiones que bloquean el portal o el
   contenido público; revisar duplicaciones, cadenas innecesarias, consultas repetidas,
   reintentos, timeouts y conexiones. Distinguir primera carga, posteriores e inactividad.
2. Priorizar causas que expliquen la mayor demora. Revisar consultas, relaciones, selección
   de campos, paginación e índices solo cuando lo justifiquen las mediciones; reutilización
   de conexiones y comprobaciones Auth/IAM; evitar llamadas duplicadas y paralelizar las
   independientes. Revisar caché e invalidaciones, aislando datos privados por usuario/sesión.
   Impedir que datos secundarios bloqueen toda la página, con carga, error y reintento claros.
   Un spinner/skeleton, mayor timeout u ocultar contenido no resuelven por sí solos la demora.
3. Preservar permisos, restricciones del superadministrador, auditoría y reglas de negocio.
   No omitir validaciones de sesión ni desactivar TLS, RLS u otras protecciones. La caché no
   debe conservar acceso con permisos revocados ni mostrar datos de otro usuario. Cambios de
   proveedor, plan o arquitectura requieren justificación y autorización previa del propietario.
4. Comparar antes/después en condiciones equivalentes con varias mediciones: acceso al portal,
   navegación entre listados y principales vistas públicas. Documentar tiempos, causas,
   cambios y limitaciones; definir objetivos medibles desde el diagnóstico, sin prometer un
   tiempo fijo sin evidencia. Separar resultados de desarrollo de verificaciones Plesk en E9.

La observación01 de gamas permanece íntegra. Otras observaciones quedan abiertas para
incorporación y priorización antes del inicio, sin autorizar un rediseño general.
E8 continúa pendiente de confirmación visual; este registro no implica aprobación de sus vistas.

## Límites y pendientes conservados

Modo correo prueba y despacho general apagado. No activar envíos ni repetir pruebas E6/E7.
Se conservan recuperación completa4175 y expiración remota exacta aplazadas, protección de
contraseñas filtradas/seguridad registrada, compatibilidad real Plesk/Linux/HTTPS y copia
externa protegida. E9 validación integral incluirá E8.5. E10 mantiene respaldo definitivo
y restauración AISLADA coordinada PostgreSQL+Storage antes del corte, distinta de fixtures
y pruebas con cuentas efímeras. E8 no acredita preparación productiva ni inicia E8.5.
