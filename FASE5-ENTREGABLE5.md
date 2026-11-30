# Fase 5 — Entregable 5: archivos e imágenes en Supabase Storage

Fecha: 20 de octubre de 2026, America/La_Paz. Solo ensayo operativo del proyecto
`waeagbxknzkygvhpijcq`. Sin Plesk, proyecto antiguo, producción ni E6.

Estado vigente: E5 CERRADO en su alcance de ensayo remoto. El propietario confirmó la revisión
visual manual el20oct2026; cierre y retirada de fixtures documentados al final. Las secciones
de preparación conservan la evidencia y los pendientes que existían antes de esa confirmación.

## Inventario y corte

Inventario nuevo de archivos reales y registros remotos, no supuesto a partir del número93.
93 archivos:86Catálogo,5CMS,2CRM. 123 referencias en7columnas de7tablas apuntan a77objetos
distintos;0faltantes,16sin referencia,2coincidencias de hash. Todos se conservan: no se fusionan
duplicados por contenido ni se eliminan archivos sin referencia. Los93 tenían rutas públicas
en la implementación previa; no se migraron documentos privados como imágenes públicas.

Columnas: cc_catalogo.categorias.imagen, industrias.imagen, marcas.logo, productos.imagen,
servicios.imagen; cc_cms.contenido_seccion.imagen; cc_crm.empresas.logo.
Se recorrieron todas las tablas de los3contextos para detectar rutas locales y de Storage;
la verificación posterior revisó también todas las columnas imagen/logo no vacías:0medios
adicionales o referencias locales residuales. No se cambiaron vínculos externos arbitrarios.

Ninguna fecha mtime es posterior al corte E4.5 (19oct22:13 Bolivia). Además se compararon
los93archivos contra Git48b4482ad43e0a823eb9549580fcd242151968c0 (11oct13:21 Bolivia):
93rutas y93hashes SHA256 coincidentes, sin archivos añadidos o retirados desde esa referencia
anterior al15oct. Evidencia privada comparacion-historica.json. Los registros se compararon
contra el corte completo E4.5, admitiendo exclusivamente las123sustituciones de URL.

Manifiestos PRIVADOS ignorados: backup/fase5/inventario.json, manifiesto.json, referencias.json,
resultado-migracion.json y verificacion.json. Incluyen IDs, rutas absolutas, tamaño, hash,
origen/destino y correspondencia de referencias: no versionarlos. Copia binaria verificada
en backup/fase5/archivos. Los originales storage/* o directorios configurados no se eliminaron.

## Recursos y permisos

Creación mediante API oficial Storage (no INSERT directo en storage.objects):

| Bucket | Lectura | Ruta |
|---|---|---|
|cc-imagenes-publicas|GET público por URL; listado/carga/sustitución/borrado restringidos|catalogo/recurso/UUID.ext, cms/contenidos-seccion/UUID.ext, crm/logos/UUID.ext|
|cc-archivos-privados|Sin acceso del navegador; solo servidor autorizado|Reservado; sin archivos reales clasificados como privados en este inventario|

Ambos limitan8MiB y MIME image/png,image/jpeg,image/webp. El privado no constituye una nueva
funcionalidad de documentos: ampliar tipos o conceder acceso exige el caso de uso y autorización
correspondiente. No se entregan URLs firmadas ni secretos al cliente.

storage.objects mantiene RLS; no había políticas y no se añadieron políticas anon/authenticated.
Denegación por defecto para las operaciones de esos roles. Un bucket público permite descarga
pública, no autoriza cargas. El backend usa la secret key existente exclusivamente en servidor;
esa clave privilegiada omite RLS y por eso cada carga pasa primero por sesión, Origin/CSRF y
permisos IAM del recurso. Un usuario Supabase autenticado no adquiere permisos directos de
Storage por tener rol superadmin en IAM. Las credenciales SQL runtime no son credenciales Storage.

No DDL propio necesario ni nueva migración SQL/Prisma aplicada. Buckets/configuración viven
en Storage; scripts verifican configuración existente y fallan ante diferencias en vez de
cambiarlas silenciosamente. Esquemas operativos, staging y Auth administrado no reemplazados.

## Transferencia y adaptación

scripts/storage-inventario.ts captura archivos, referencias y configuración inicial.
scripts/storage-migrar.ts usa ese inventario privado, decodifica formatos estáticos con sharp,
limita píxeles/tamaño, rechaza enlaces simbólicos y nombres ajenos. Copia los93objetos sin
alterar sus bytes. upsert:false; si existe, verifica hash y nunca lo sobrescribe. Guarda progreso
por objeto. La reanudación verifica los objetos existentes y referencias ya actualizadas;
cualquier conflicto de origen, objeto o registro detiene el proceso sin eliminar recursos.
No regenerar el inventario inicial encima del manifiesto de un lote parcialmente aplicado.

Cada transferencia fue comprobada con GET público y hash antes de modificar datos. Solo después
se actualizaron las123URLs en una transacción con bloqueo y comparación del valor anterior.
No se sobrescriben ediciones concurrentes. Si falla, ROLLBACK de referencias; quedan archivos
verificados para reanudar, originales y manifiesto conservados. Los timestamps históricos de
los registros se conservaron en esta transformación técnica.

Puerto compartido PuertoImagenes y adaptador SupabaseImagenes seleccionados en composición;
sin dependencia de Storage en entidades/reglas de negocio. Catálogo/CMS usan registrar-rutas;
CRM conserva su endpoint y comportamiento local. Solo IAM_DATABASE_TARGET=operativo usa Storage.
Local y Auth-local siguen en disco; DATABASE_URL habitual no se cambia. No fallback silencioso
a archivos locales en el entorno operativo. Rutas antiguas GET se leen desde Storage para
compatibilidad; cargas nuevas devuelven URL pública HTTPS del objeto verificado.

Nueva carga: normalizarImagen decodifica PNG/JPG/WebP estático,24MP,4096px, PNG sin metadatos,
8MiB; CRM además2MiB. UUID nuevo por carga y lista fija de contexto/recurso: no nombre/ruta del
usuario. Sustitución crea otro objeto; nunca borra el anterior porque puede estar compartido.
Error de Storage devuelve503 comprensible sin cambiar el registro; entradas inválidas400.
Si se transfirió pero falla la actualización del formulario, el objeto queda sin referencia;
reintentar guardado con la URL recibida. Si no se recibió URL, reconciliar objetos antes de
limpieza manual; no existe borrado automático de huérfanos ni compensación destructiva.

Frontend ya admite HTTPS, previsualización y edición mediante fetch de Blob con CORS. No se
cambió UI: la respuesta del endpoint mantiene {url}. HTTP con Origin verifica CORS; esto no
equivale a inspección visual del canvas. pnpm build mantiene release/plesk/public y server,
sin copiar storage/, backup/, manifiestos, claves ni contenido persistente. Sin nuevas
dependencias ni cambios de versiones/locks. prisma7.config.ts permanece intacto.

Arranque: pnpm dev:backend:operativo y pnpm dev:frontend:operativo (3003/4175). Configuración
privada .env.operativo.local existente; no necesita secretos de migración o respaldo para web.
Entorno habitual: comandos anteriores locales; no habilitar Storage globalmente por variable
VITE_* ni incluir SUPABASE_SECRET_KEY en frontend. Producción/Auth continúa bloqueado.

## Evidencias y límites

Transferencia REAL:93GET públicos con coincidencia de bytes/SHA256,123URLs actualizadas.
Reconciliación REAL:40tablas/5003filas contra E4.5 con únicamente URLs transformadas;93originales
y93copias privadas coinciden por hash;0referencias rotas, bucket público exactamente93objetos,
privado vacío y sin fixtures residuales en esa verificación.
4tests locales anteriores de imágenes pasan;2nuevos tests de configuración/traversal pasan.
Typecheck inicial pasó. Build final y pruebas remotas: resultado final anotado abajo.

Pruebas HTTP del backend usan Fastify.inject con BD, IAM y Storage reales; no son navegador.
La simulación de error de red se declara MIXTA, no caída real de Supabase. Primer intento
de fixture falló por campos obligatorios ausentes; se corrigió el script, no el modelo.
Los intentos iniciales de inyección de fallo afectaban Auth y daban401; no acreditan el manejo
de503 de Storage. Se corrigió el alcance de la simulación. Cada intento retiró sus propios
archivos/cuenta/registros; no eliminó originales, objetos migrados ni cuentas operativas.

### Revisión visual pendiente: pasos manuales

No se controló Chrome, conservando la restricción previa. En el mismo perfil, abrir4175:
1. Iniciar sesión con un usuario autorizado. Revisar miniaturas de Catálogo, CMS y empresa.
2. Crear registros sintéticos en los3contextos y seleccionar PNG/JPG/WebP. Verificar preview,
   editor de imagen actual, recorte/transparencia y guardado. Recargar y volver a editar.
3. Sustituir imagen; confirmar nuevo contenido y que otra referencia anterior sigue visible.
4. Revisar portada, catálogo e institucional público: imágenes sin roturas ni errores CORS.
5. Con usuario sin gestión, verificar controles/permisos sin intentar modificar datos reales.
6. Probar en ambos temas y móvil; informar el paso y mensaje si algo falla. No compartir tokens.
Retirar únicamente registros/imágenes sintéticos identificados; no borrar archivos migrados.
Hasta esa confirmación, E5 no queda cerrado visualmente.

## Respaldo, recuperación y reversión

Respaldo PostgreSQL previo REAL: backup/supabase/
correas-center-supabase-2026-10-20T14-22-19-361Z-35faa2d0.dump, índice, lectura completa a dispositivo nulo y SHA registrados.
No restaurado sobre ninguna base. El dump PostgreSQL NO contiene los binarios Storage.

Conservar un conjunto consistente privado: dump PostgreSQL, manifiesto Storage con SHA256,
configuración de buckets/políticas, referencias antes/después y TODOS los objetos del corte.
Las copias locales actuales cubren este lote93; para respaldos posteriores listar/descargar
también las nuevas cargas antes de declarar el conjunto completo. Verificar cada descarga.
Mantener una segunda copia protegida fuera del hosting y del equipo; no se creó esa copia aquí.
Congelar escrituras durante un corte definitivo o reconciliar cambios incrementales explícitos.

Recuperar en destino aislado: restaurar PostgreSQL del mismo corte; crear buckets con idénticas
restricciones usando API, subir binarios desde copia sin upsert, verificar hashes y permisos;
si cambia proyecto/base URL, reconciliar referencias mediante manifiesto y transacción antes
de habilitar lecturas/escrituras. Restaurar solo storage.objects por SQL no recupera archivos.
No se ensayó recuperación binaria completa ni restauración aislada de este respaldo en E5.

Reversión de referencias: usar backup/fase5/referencias.json, comparar valor vigente con nuevo
y restaurar anterior en transacción solo si no hubo cambios posteriores. Ante diferencias,
detener y reconciliar; nunca restaurar dump encima de base activa. Revertir referencias al
backend operativo de esta versión sigue funcionando porque las rutas antiguas leen Storage;
retornar realmente a disco exige seleccionar entorno local/código correspondiente y archivos
completos, sin deshacer otras escrituras de negocio. No borrar buckets/objetos para revertir.

Pendientes conservados: recorrido recuperación4175 no repetido (allowlist confirmada), Plesk/
HTTPS real, E9validación integral, protección de contraseñas filtradas desactivada con plan/
configuración no comprobados, expiración remota exacta aplazada y E10restauración AISLADA del
respaldo DEFINITIVO con reconciliación BD+Storage antes de producción. Pruebas con cuentas
efímeras o borrado de objetos sintéticos no sustituyen esas restauraciones. E6no iniciado.

## Resultado técnico final

Prueba remota final scripts/storage-probar.ts PASÓ: cargas de los3contextos201, acceso sin
sesión401/sin permiso403, referencia persistida y leída en cada contexto, sustitución conserva
objeto anterior, SVG400/recurso ajeno404/traversal rechazado. GET reales verifican imagen y
CORS. Escrituras/consultas de referencias sintéticas usan Prisma contra el rol runtime;
no se afirma recorrido visual ni formulario completo por navegador.
Fallo de transferencia INYECTADO solo en Storage devuelve503 con referencia intacta; SQL
real con nombre NULL rechazado por restricción conserva referencia válida y objeto pendiente.
Anon y usuario Auth real no pueden leer privado ni cargar directamente a ningún bucket;
URL pública de objeto privado denegada. Cuenta, sesiones, registros y objetos propios retirados.
Reconciliación final posterior:5003filas/40tablas,93objetos/123referencias,0roturas/fixtures,
0otros medios; originales/copias íntegros. Evidencia privada en backup/fase45/storage-pruebas.json
(creada con helper existente) y backup/fase5/verificacion.json. Las pruebas no borraron datos reales.

pnpm typecheck pasó. pnpm build pasó:2clientes Prisma,1797módulos Vite,156versiones/integridades
conservadas y auditoría del paquete correcta, sin conectar BD. Primer build falló por error
Windows UNKNOWN al abrir client.ts recién generado; reintento limpio pasó sin modificar
versiones ni omitir validaciones. No fue fallo de compatibilidad demostrado con Plesk.
6tests locales de imágenes/configuración pasaron. Lint dirigido de todos los archivos de
código afectados:0errores. Lint general no repetido ni aprobado (deuda previa241errores/5avisos).
No se repitió instalación limpia del paquete: no cambiaron sus dependencias/arranques, ya
verificados en E4.5; nuevo build/auditoría sí ejecutados. Windows no acredita Linux/Plesk.

Respaldo PostgreSQL posterior REAL:
backup/supabase/correas-center-supabase-2026-10-20T14-43-35-899Z-6bf6f88c.dump,
con índice, lectura completa a dispositivo nulo y SHA256; sin restauración aislada.
Advisor conserva43INFO de staging/evidencias con RLS sin políticas y1WARN de protección de
contraseñas filtradas; no se abrieron grants para silenciarlos ni cambió facturación.
Contexto: https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy
https://supabase.com/docs/guides/auth/password-security

Archivos modificados: rutas-logo-empresa.ts y registrar-rutas-imagenes.ts; nuevos puerto-imagenes,
componer-almacen, supabase-imagenes y tests/storage.test.ts; scripts/storage-inventario,
storage-migrar, storage-probar y storage-verificar; informe E5, CONTINUIDAD-CODEX y
PREPARACION-PLESK. Sin cambios de schema Prisma/config/locks. Los manifiestos y93binarios
no se agregan a Git ni al paquete. Los93originales públicos ya estaban versionados y se
conservan intactos; no se borran ni se altera su seguimiento en este entregable.

Criterios técnicos cumplidos; E5 PENDIENTE de confirmación visual manual del recorrido descrito.
Eso incluye preview/edición del canvas y presentación en navegador real, no acreditadas por
HTTP200. No iniciar E6 automáticamente. Mantener pendientes anteriores antes de producción.

Comprobación TCP real adicional: /api/health200 y GET de ruta antigua de imagen200 con hash
correcto tanto en127.0.0.1:3003 como por proxy localhost:4175. Se reinició controladamente solo
el backend propio anterior con Ctrl+C, conservando frontend4175; ambos quedan ejecutándose
para revisión manual. Detener con Ctrl+C en sus terminales. No se reinició entorno local/Auth4174.
Reconciliación contra E4.5 sirve al cierre del lote; escrituras futuras legítimas requieren nueva
línea base, no deben eliminarse para hacer pasar ese comparador. El inventario ahora rechaza
sobrescribir un lote con manifiesto existente. Scripts administrativos no se incluyen en release.

Reanudación REAL adicional ejecutada sobre el mismo lote completo:93objetos existentes
verificados de nuevo por hash, mismas123referencias procesadas, sin upsert ni duplicación.
El resumen original contaba referencias procesadas bajo la etiqueta actualizadas; se corrigió
el contador para distinguir cambios efectivos de referencias ya aplicadas. La reanudación
comprobó la rama de objetos existentes; la primera ejecución comprobó la rama de carga nueva.

## Aclaraciones y guía manual preparada (20 de octubre de 2026)

### Qué incluyen los conteos

Los16archivos sin referencia SÍ están dentro de los93objetos migrados al bucket público y
verificados por hash. No quedaron únicamente en origen. 77referenciados+16sin referencia=93;
se conservan también sus originales/copias. Las2coincidencias de hash no se deduplicaron:
las rutas distintas permanecen como objetos distintos. No hay93+16objetos en ese lote.

Los5003registros son la suma de40tablas del corte E4.5, no un conteo de toda la base remota
ni de usuarios/archivos. Incluyen IAM4523 (con121sesiones históricas), Catálogo286, CMS187,
CRM7. Sesiones históricas archivadas no válidas, y correspondencias IAM reutilizadas sin
crear identidades duplicadas. Auth administrado y Storage no forman parte de esa suma.
Tampoco las tablas adicionales de evidencia/clasificación, lotes o sesiones vivas.

| Referencia | Filas | Interpretación |
|---|---:|---|
|Ensayo E2 del15oct, staging|4729|Incluye7filas del historial Prisma antiguo|
|E2 comparable sin historial Prisma|4722|Base para comparar datos de aplicación|
|Corte E4.5 del19oct22:13 Bolivia|5003|Excluye8filas Prisma del origen actual|
|Reconciliación E5 antes de fixtures visuales|5003|Mismo conjunto E4.5; solo123URLs transformadas|

El incremento comparable es281, no un error por comparar los totales brutos. E4.5 documentó:
+261auditorías,+1cuenta,+1perfil,+8sesiones históricas,+2roles de usuario,+5grupos de filas y
+3estados de correspondencia IAM=281. La reincorporación de78filas/estados de Gmail operativa
recuperó parte del MISMO corte; no agregó78filas por encima de5003. Cambios de contenido de
filas_gama/gamas_categoria no alteraron sus conteos. Ninguna carga histórica se repitió en E5.

### Prueba real frente a simulación

Reales: transferencia/GET/hash de93archivos,123referencias en transacción, reconciliación de
40tablas, permisos contra BD/Auth/Storage reales y peticiones HTTP mediante Fastify.inject,
GET públicos/CORS, sustitución inmutable y denegación de lectura privada/carga directa. El
transporte inject no es un recorrido en navegador. No se aprobaron miniaturas/canvas/móvil.

Simulado: se reemplazó fetch temporalmente SOLO para peticiones /storage/v1/, provocando
un error controlado de transferencia. Auth siguió real; el backend respondió503 y la consulta
real de BD confirmó la referencia anterior intacta. No se cortó la red de Supabase ni se
probó una caída real de su infraestructura. Separadamente se ejecutó un UPDATE SQL inválido
(nombreNULL) sobre una marca sintética: la restricción real rechazó la escritura y conservó
su referencia. Eso prueba el rechazo SQL, no una transacción distribuida BD+Storage ni una
caída real de BD. El objeto ya transferido se conservó hasta limpieza de la fixture.

### Registros preparados exclusivamente para esta revisión

Nueva preparación solicitada por el propietario, sin repetir migración ni pruebas aprobadas.
Se ejecutó scripts/storage-preparar-visual.ts con rol runtime:4filas sintéticas nuevas y3objetos
PNG normalizados/verificados (uno por contexto), diferentes del lote original93. No se creó
ningún usuario ni se cambió un registro real. Manifiesto PRIVADO backup/fase5/visual/fixtures.json
con IDs y objetos propios. La preparación rechaza repetición si existe ese manifiesto.

| Contexto | Registro | Ruta de revisión |
|---|---|---|
|Catálogo|Marca31: [PRUEBA E5 VISUAL 20261020] Marca|/portal/catalogo/marcas y /portal/catalogo/marcas/31|
|CRM|Empresa9: [PRUEBA E5 VISUAL 20261020] Empresa|/portal/crm/empresas y /portal/crm/empresas/9|
|CMS|Sección32: [PRUEBA E5 VISUAL 20261020] Sección|/portal/cms/contenidos-seccion?empresaId=9&tipoSeccionId=13|
|Soporte CMS|Tipo13: [PRUEBA E5 VISUAL 20261020] Tipo de sección|/portal/cms/tipos-seccion|

Todas las rutas usan http://localhost:4175. Marca sin asignación a productos; empresa distinta
de PUBLIC_EMPRESA_ID=1; sección mostrar=false y empresa9. No publicar esta sección ni asociar
la marca a productos reales. El tipo nuevo no tiene secciones visibles de la empresa pública.
Los conteos5003/93 son evidencia histórica del lote anterior, no deben exigirse después de
preparar fixtures: este paso añade4filas y3objetos identificados (5007/96 si no hay otras
escrituras legítimas). No ejecutar el comparador congelado y borrar datos para hacerlo pasar.
Las cargas manuales posteriores añadirán más objetos; se reconciliarán aparte del lote93.
No retirar estas fixtures hasta recibir los resultados visuales y registrar qué se comprobó.

### Recorrido por interfaz

Entrar /portal/acceso con cuenta que gestione esos recursos. Catálogo/CRM: localizar el nombre
exacto (buscar en la página, no búsqueda global), comprobar miniatura, abrir detalle por enlace,
cerrar el detalle y usar Editar en la fila para comprobar preview. CMS: listado de Secciones
NO tiene miniaturas y Ver muestra datos/URL como texto, no una imagen. Para verla usar Editar
con el filtro anterior; no existe ruta de detalle CMS /contenidos-seccion/32 en esta UI.

Archivos sintéticos locales, fuera del build/Git:
- backup/fase5/visual/A-azul.png: rectángulo azul con E5A.
- backup/fase5/visual/B-verde.png: rectángulo verde con E5B.
Las3fixtures empiezan con A. Solo usarlas para cambiar imágenes; no editar contenido real.

Catálogo y CMS: Editar imagen actual debe abrir canvas sin error CORS; probar recorte y
cancelar o seleccionar A/B. Al seleccionar archivo comprobar canvas ANTES de subir. Pulsar
Usar y subir esta imagen y comprobar preview ANTES de Guardar el formulario. Guardar, cerrar,
recargar navegador y volver a listado/detalle/edición: debe persistir la imagen seleccionada.
Repetir con B para comprobar sustitución y persistencia. No confundir subida con guardado.

CRM: seleccionar A/B sube inmediatamente (Subiendo imagen…) y muestra preview; no tiene el
botón Usar y subir esta imagen ni editor de recorte. Esperar que termine, comprobar preview
ANTES de Guardar; Guardar, recargar y revisar listado/detalle. Sustituir por B y repetir.
No reportar como comprobado el editor de canvas en CRM porque esa función no existe allí.

Solo lectura de imágenes reales migradas: Producto1 Correas (/portal/catalogo/productos/1),
Categoría1 Trapezoidales (/portal/catalogo/categorias/1), Empresa1 Correas Center (enlace
/portal/crm/empresas/1) y Sección1 Soluciones Industriales Confiables en
/portal/cms/contenidos-seccion?empresaId=1&tipoSeccionId=1. En registros reales cerrar con
Cancelar; no subir ni Guardar. Nombres y rutas seleccionados por lectura actual de registros.

Presentación pública, sin autenticación necesaria: / (logo/portada), /products (tarjetas),
/products/correas (Correas, tarjetas de categorías/Trapezoidales y marcas) y /about (institucional).
Usar esos datos existentes solo para mirar; lasfixtures ocultas no deben aparecer ahí. En móvil
390px y320px comprobar proporciones, ausencia de roturas/desbordamiento y accesibilidad del
selector/canvas/Guardar; en administración repetir ambos temas. No se simula un navegador
real al leer los componentes: TODA esta revisión sigue pendiente de confirmación humana.

Al comunicar resultados, separar: miniaturas Catálogo/CRM; detalle y edición; canvas/preview
Catálogo/CMS y preview CRM; carga/Guardado/recarga; sustitución/recarga; público/móvil/temas.
Registrar solo pasos confirmados. Si hay fallo, anotar ruta, registro, paso y mensaje, sin claves.
No cerrar E5 hasta revisar ese recorrido; no autoriza E6, Plesk ni producción.

## Cierre E5 confirmado por el propietario (20 de octubre de 2026)

El propietario confirmó expresamente que completó satisfactoriamente: miniaturas y detalles
donde corresponden, edición/previsualización, carga y sustitución, persistencia tras recargar,
presentación pública, ambos temas administrativos y las vistas móviles indicadas en la guía.
Evidencia: confirmación manual REAL del propietario en esta conversación; no observación directa
del agente, captura ni ejecución automatizada del navegador. No se añaden aprobaciones específicas
de cada formato de archivo, transparencia o cada control de edición que no haya confirmado.
Esta confirmación completa el pendiente visual anterior: E5 CERRADO en ensayo remoto.

### Retirada real de fixtures

Autorización expresa del propietario para retirar únicamente los recursos de estas pruebas.
Se leyó el manifiesto privado de preparación y el estado actual; se comprobó identidad por
IDs/prefijo, todas las FK entrantes y sus registros dependientes. Las únicas relaciones eran
entre las propias fixtures. Se revisaron referencias desde todas las tablas Catálogo/CMS/CRM
y perfiles IAM, incluidas columnas JSON/texto; ningún registro ajeno usaba los objetos retirados.
Auditoría y archivos de evidencia son históricos, no consumidores de imágenes publicadas.

Plan ejecutado primero sin modificaciones, después aplicado con comprobación repetida bajo
bloqueos breves de escritura en las tablas de negocio del ensayo (timeout5s). Se retiraron:
- cc_catalogo.marcas31.
- cc_crm.empresas9.
- cc_cms.tipo_seccion13.
- cc_cms.contenido_seccion32, antes de sus padres.
- Los3PNG identificados en el manifiesto visual original, mediante API Storage, nunca SQL
  directo sobre storage.objects. Los93objetos migrados estaban explícitamente excluidos.
No se identificaron otros objetos de sustitución que requirieran retirar en el estado observado;
no se presupone que cada paso manual deba producir un objeto adicional conservado.

Antes de retirar los3objetos se guardó copia privada con SHA256 en
backup/fase5/visual/retirados. Plan con datos anteriores, manifiesto original, inspección y
resultado permanecen privados bajo backup/fase5/visual. No se borraron originales locales,
copias del lote93, respaldos PostgreSQL, cuentas operativas ni otros registros.

Auditoría anterior conservada íntegra: comparación de conteo+huella del prefijo de IDs previo
antes/después. Se añadieron4eventos de Eliminación (4378–4381), con datos anteriores y motivo
e5.limpieza_visual. Actor NULL porque fue herramienta administrativa autorizada; no se atribuyó
una sesión humana ficticia. Ningún evento anterior se borró o modificó. Las nuevas entradas
de auditoría permanecen aunque las fixtures ya no existan: no forzar el conteo histórico5003.

Resultado real:4registros/3objetos retirados;93objetos originales presentes y93objetos totales
en el bucket público tras limpiar. La conservación se comprobó por exclusión de sus claves
más existencia final, sin repetir la transferencia ni el hash completo del lote aprobado.
Comprobación posterior específica de retirada registrada aparte; no se repitieron migración,
pruebas funcionales aprobadas ni build. No hubo cambios del código de la aplicación.
Nuevo script administrativo scripts/storage-cerrar-visual.ts: sin --aplicar genera plan;
--aplicar retira solo recursos demostrados. Un objeto con otra referencia se conserva;
una sustitución sin procedencia demostrable detiene el proceso para revisión.

BD y Storage no comparten una transacción distribuida. Si la tarea se interrumpe, revisar
plan/resultado/estado actual antes de repetir; las copias privadas permiten recuperar SOLO
los objetos de prueba si se retiraron antes de un fallo del commit SQL. No restaurar respaldos
sobre bases activas ni borrar objetos ajenos para obtener un conteo esperado. Esta ejecución
terminó correctamente; no fue necesario recuperar ni repetir la retirada.

### Pendientes que no bloquean el cierre del ensayo

Se conservan recuperación completa4175 no repetida (configuración confirmada), Plesk/HTTPS
real, validación integral E9, seguridad ya registrada y expiración remota exacta aplazada.
E10 mantiene respaldo DEFINITIVO y restauración AISLADA/reconciliación de PostgreSQL+Storage
antes de producción, además de copia externa protegida pendiente. Retirar fixtures o guardar
sus copias no constituye esa restauración. Sin E6, correo comercial, push, Plesk ni corte productivo.

Comprobación final específica de cierre:0registros residuales de los4IDs y4eventos de limpieza
presentes, con auditoría previa intacta. Lint del nuevo helper:0errores. Su guardia impide
repetir la retirada una vez existe resultado-limpieza.json. No se ejecutó de nuevo para probar
esa guardia ni se repitieron pruebas de aplicación aprobadas.
