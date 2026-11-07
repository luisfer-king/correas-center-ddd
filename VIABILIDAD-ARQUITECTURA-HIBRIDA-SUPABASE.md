# Viabilidad de arquitectura híbrida — Correas Center

## Revisión posterior del piloto H1 (06/11/2026)

**Decisión vigente posterior:** propietario mantiene recorrido actual. H1 = piloto evaluado, no promovido y con acceso público deshabilitado por migración nueva `20261107012002_h1_cerrar_acceso_publico`; runtime limitado conservado. [Resultado verificado y límites](FASE5-ENTREGABLE8.5.md#cierre-de-acceso-público-h1--piloto-evaluado-y-no-promovido-06112026). Sin aprobación manual de interfaz ni prueba HTTP JWT authenticated real. Node→RPC candidato aplazado, sin autorización de implementar; H2 aplazado/no autorizado, H3/H4 fuera del alcance. Se conservan análisis y resultados históricos, pero sus referencias a RPC públicamente ejecutable ya no son el estado vigente. No cambio del plan general ni inicio de otros bloques.

**Antecedente previo al cierre:** se conserva el piloto aislado, pendiente de revisión manual y decisión; no se autoriza promoción directa ni H2. [Revisión vigente de permisos, consumo, dependencia de Node y cierre de acceso](FASE5-ENTREGABLE8.5.md#revisión-posterior-de-h1-protección-y-decisión-pendiente-06112026). Recomiendo mantener el recorrido actual por ahora; Node→RPC es el candidato posterior condicionado a cierre del EXECUTE público y criterios de aceptación documentados. La RPC remota sigue ejecutable por anon/authenticated: no confundir ausencia de enlace habitual con inaccesibilidad por internet. No se cambiaron grants ni servicios. Las recomendaciones de etapas inferiores son alternativas, no autorización ni promoción automática.

Fecha de análisis y consulta de fuentes: **6 de noviembre de 2026**. Base de código: `c63477a55c699c1633dfbaa4b53ff908c52b726a`, rama `feature/fase-5`.

**Estado actualizado 06/11/2026: H1 autorizado, implementado y comparado como piloto aislado C85-4 / H1; pendiente de revisión/decisión del propietario.** [Resultados medidos y límites](FASE5-ENTREGABLE8.5.md#resultado-de-c85-4--h1--piloto-aislado-pendiente-de-decisión-06112026) y [plan único](FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md#incorporación-aprobada-al-plan--c85-4--h1-06112026). La variante directa NO es la ruta habitual. H2/H3/H4 y otros alcances siguen sin autorización. Las recomendaciones/estimaciones inferiores son el análisis previo, no resultados de H1 ni una autorización para ampliar. No se modificaron datos de negocio, sesión, escrituras o plan Plesk. Solo DDL/privilegios mínimos del lector y código de ensayo; se preservan los pendientes y no se inicia I2/E9/E10.

## 1. Resumen ejecutivo

La arquitectura híbrida es viable y **ya existe parcialmente**: PostgreSQL operativo, autenticación del proveedor, objetos Storage y transporte de correo están en Supabase. Sin embargo, Node sigue ejecutando las reglas de aplicación, autorizando solicitudes, comprobando las sesiones, transformando imágenes, componiendo lecturas y coordinando transacciones y envíos. Alojamiento de tablas y ejecución del caso de uso son responsabilidades distintas.

Recomiendo conservar Node como backend de administración y frontera de sesión. Las primeras candidatas a delegación adicional son **consultas públicas mediante contratos de lectura acotados** y **programación/reclamación de los outbox existentes**, sin reemplazarlos por una segunda cola. La primera reduce trabajo de consultas y, si el navegador consume el contrato directamente, dependencia de disponibilidad de Node; la segunda puede permitir procesar eventos ya confirmados aunque Node esté detenido. Ambas requieren autorización posterior y pruebas de equivalencia.

No recomiendo trasladar ahora IAM, guardados de gamas, asociaciones, escrituras CMS/CRM ni procesamiento de imágenes a Edge. `sharp` está expresamente excluido por los límites del runtime alojado; `argon2` es nativo y sigue utilizándose incluso en operaciones del modo Auth remoto. Migrar autenticación del navegador no conserva automáticamente la cookie HttpOnly ni la revocación efectiva actual. Tampoco conviene rehacer el guardado masivo ya aprobado solamente para quitar TypeScript del servidor.

**Resultado práctico recomendado:** Node más acotado, con sesiones y escrituras complejas; Supabase como autoridad de almacenamiento y Auth, contratos públicos de lectura y ejecutor de correo programado. Continuar necesitando Node no es un fracaso de la propuesta. No hay evidencia para prometer un hosting menor, más velocidad o ahorro neto antes del piloto.

### Qué mover, mantener o aplazar

| Decisión | Alcance concreto |
|---|---|
| Conservar lo ya delegado | Auth verifica credenciales; Storage guarda y sirve objetos; las dos Edge Functions construyen/envían correos; PostgreSQL aplica FK, checks, unicidad y protección de `categoria_marca` |
| Proponer primero | Piloto de lectura pública de categorías con marcas y atributos, mediante RPC/proyección versionada; después decidir acceso público directo. Programación y reclamación de outbox mediante Cron y ejecutor Edge reutilizando estados actuales |
| Mantener en Node ahora | Entrada del portal, cookies, validación de sesión/IAM y superadministrador; administración de cuentas/roles; CRUD y estados; asociaciones; gamas/plantillas/lotes; captación transaccional; avatares y normalización de imágenes; API estable y errores |
| Posible más adelante | Resto de lecturas públicas; firma de avatares privados; captación pública Edge+RPC; determinadas operaciones SQL intensivas si una medición justifica extraerlas |
| No migrar dentro del alcance actual | Sesión privada directa desde React; sustitución de la coordinación de identidades (I2); reescritura general en SQL/Edge; exports pesados y backups dentro del proceso web |

## 2. Cobertura, método y límites de evidencia

Inventario de archivos de aplicación por contexto: Catálogo169, CRM55, CMS117 e IAM42, incluidos puertos y auxiliares; **no son cantidades de casos de uso**. El anexo enumera los archivos `use-cases`, agrupados por recurso, y distingue auxiliares `datos-*`. Se contrastaron composiciones y registradores de rutas para no confundir clases sueltas con funcionalidades servidas.

| Área | Revisión realizada | Límite |
|---|---|---|
| Entrada y transversales | `app.ts`, `main.ts`, composición pública/inicio, conexión operativa, seguridad HTTP, contexto de auditoría y lecturas por solicitud | Inspección estática; sin nueva medición o prueba de disponibilidad |
| IAM | Inventario completo; lectura de composición, sesiones, proveedor Auth, sincronización, recuperación, autorización transaccional, usuarios, Mi perfil y avatares | No equivalencia ejecutada con otro proveedor/runtime; no nueva auditoría externa |
| Catálogo/gamas | Inventario completo; composiciones, consulta global de categorías, proyecciones públicas, UoW, valores en lote, marcas por categoría y migración de integridad | Variantes CRUD revisadas por patrón y contratos, no ejecución exhaustiva de cada transición |
| CMS | Inventario completo; composición, transacciones, consulta de menús/destinos, vista pública y contratos de publicación | Validación de cada combinación de metadata y contenido parcialmente cubierta por lectura de patrones existentes |
| CRM/correo | Inventario completo; composición, captación, suscripción, asignación, leases, despachadores y handlers Edge | Recepciones anteriores son evidencia heredada; no se enviaron correos ahora |
| Archivos | Normalización sharp, adaptadores locales/Storage, avatares privados, rutas y asociación con versión | No inspección nueva del contenido de buckets/políticas desplegadas |
| Persistencia | Ambos esquemas Prisma, inventario de migraciones y SQL operativo, permisos/RLS, relaciones y trigger C85-2 | Describe lo definido en repositorio, no certifica ausencia de drift remoto |
| Operación | Manifest/locks runtime, build, arranques, scripts de backup/importación/sincronización/diagnóstico, informes E4.5–E8.5 y Plesk | No reproducción de builds, restauraciones, Linux, Passenger o CI remoto |

No se inspeccionaron carpetas `docs/GA/`, `docs/masterclass/` ni otros documentos excluidos. No se leyó el dump histórico como configuración actual. Los conteos de E4.5/E5 son cortes históricos, no un inventario de datos de noviembre. El plan/tamaño/región reales del proyecto, consumo, configuración de Data API, extensiones y versiones desplegadas **no se certificaron en vivo**. No son necesarios para concluir qué no debe trasladarse, pero sí para presupuestar y autorizar un piloto.

### Evidencias determinantes del código actual

1. `src/backend/app.ts` compone los cuatro contextos, impone sesión/Origin en `/api/portal/*`, ejecuta rate limits, sanea logs y programa despacho solo si sus flags están habilitados. La empresa pública se selecciona en servidor.
2. `.../identity-access-management/infrastructure/sesiones-supabase.ts` no se limita a aceptar un JWT: valida perfil, correspondencia, sesión IAM y huella; limita su vigencia a15min o a la expiración del token, la menor. `supabase-identidades.ts` añade `getUser` y consulta `cc_iam.sesion_vigente`. Cierre revoca primero IAM y luego Auth.
3. `.../gestor-identidades-auth.ts` mantiene una transacción hasta120s y bloqueo asesor mientras sincroniza con Auth. Sus invocadores son administración de cuentas, claves, recuperación y mantenimiento. El login comprueba que la identidad esté preparada; no ejecuta esa sincronización normal por sí mismo. I1 no demuestra causa del pico histórico e I2 continúa sin autorización.
4. `.../catalog-management/infrastructure/prisma-valores-gama.ts` ya valida y escribe **1–1000 cambios** mediante conjuntos JSON parametrizados. La UoW conserva Serializable, locks, versión y snapshots/auditoría; límite10s. La evidencia anterior de72celdas remotas fue3.543–4.018ms y de1000celdas4.155–5.458ms: son condiciones medidas, no SLA. El propietario cerró C85-1 dentro de ese alcance.
5. `prisma-marcas-categoria.ts` verifica permisos de categorías y asociaciones, huellas de versión/elegibilidad y bloquea producto/categoría. El SQL C85-2 añade FK compuestas y trigger de retirada del vínculo padre. RLS no sustituye esas reglas.
6. `prisma-categorias.ts` aplica búsqueda, filtros, orden estable, total y ajuste de página en un snapshot RepeatableRead. `prisma-consulta-menus.ts` también resuelve destinos y búsqueda global en SQL. No se debe degradar a filtrado de página ni presentar todos los otros listados como ya equivalentes al piloto aprobado.
7. `prisma-recepcion-contactos-publicos.ts` confirma consulta+lead+idempotencia+outbox juntos; conserva deduplicación de120s y advisory locks. Suscripciones usan intentos, hash de tokens, versiones y cola; históricos no se activan automáticamente.
8. `despachar-contactos.ts`/`despachar-crm.ts` reclaman una unidad con `FOR UPDATE SKIP LOCKED`, lease5min, máximo3intentos, recuperación y ambigüedad. Los handlers Edge no reclaman la cola por sí solos: reciben evento+lease privados y pasan a `enviando`. No hay transacción abierta esperando SMTP.
9. `shared/imagenes/almacen-imagenes.ts`: tipo decodificado real, estático PNG/JPEG/WebP,24MP,8MiB, orientación y metadatos eliminados, salida normalizada. `almacen-avatares.ts`:2MiB y256×256 máximos. Storage es posterior a ese procesamiento.
10. SQL operativo revoca acceso a esquemas/tablas internos a `anon`/`authenticated` y define políticas de rol backend. `USING(true)` para ese rol **no es un modelo de autorización por usuario**: presupone los controles de Node. Las nuevas tablas de cola usan SQL manual y no aparecen todas como modelos Prisma.

## 3. Matriz de decisión por responsabilidad

La matriz se divide en dos tablas unidas por ID para poder leerla sin una tabla de catorce columnas. **Cada fila de la segunda completa la misma fila de la primera.** Variantes equivalentes se enumeran; el anexo conserva los nombres exactos de sus archivos. Una clasificación se refiere a la responsabilidad indicada, no a todo el contexto.

Clases: **A** ya delegado correctamente; **B** recomendable con esfuerzo bajo; **C** técnicamente trasladable con adaptación significativa; **D** mantener Node; **E** decidir después de prueba técnica; **F** herramienta fuera del proceso web. A significa ubicación adecuada según código/evidencia previa, no nueva certificación de producción. P1 candidato prioritario; P2 posterior condicionado; P3 aplazar/mantener. Confianza alta cuando la decisión deriva de código/límite explícito, media cuando falta el piloto.

Abreviaturas de rutas: `IAM`, `CAT`, `CMS`, `CRM` = `src/backend/contexts/{identity-access-management,catalog-management,content-management-system,commercial}`. `UC` = `application/use-cases`; `INF` = `infrastructure`. Los nombres entre llaves enumeran consumidores, no rutas nuevas. G = garantías transversales de sección5, aplicables a todas las filas.

### 3.1 Inventario, ubicación y límite recomendado

| ID/contexto y caso real; archivos principales | Node actual / dependencias y datos | Clase → destino recomendado | Qué seguiría haciendo Node |
|---|---|---|---|
| I01 IAM · verificación de credenciales remotas; INF/supabase-identidades.ts | Llama `signInWithPassword`, valida respuesta; Auth guarda identidad | A → Supabase Auth | Adaptador y entrada del portal; no importar `auth.users` local |
| I02 IAM · iniciar, comprobar y cerrar sesión; UC/sesiones/*, INF/sesiones-supabase.ts, presentation/rutas-sesiones.ts | Cookie, sesión/huella IAM, estado de perfil, Auth getUser y función de vigencia | D → Node+Auth actual | Todo el contrato de sesión y revocación; no token privado en React |
| I03 IAM · sesión local alternativa; INF/{argon2-verificador,jose-tokens}.ts | Argon2, JWT, reloj/UUID y repositorio de sesiones local | D → Node, solo entorno local autorizado | Mantener selección explícita de entorno; no convertir fallback en bypass remoto |
| I04 IAM · solicitar/completar recuperación; presentation/rutas-recuperacion.ts, INF/gestor-identidades-auth.ts | Respuesta uniforme, PKCE cifrado en cookie, nueva clave/hash, revocación, sincronización | D → Node+Auth | Cookie/validación y operación coordinada; Auth envía recuperación |
| I05 IAM · listar/obtener usuarios; UC/usuarios/{listar-usuarios,obtener-usuario}.ts | Perfiles/roles, ocultación superadmin/eliminados, permisos | D → Node | Lectura privada autorizada y proyección |
| I06 IAM · crear/editar/activar/inactivar/eliminar/restaurar usuario; UC/usuarios/administrar-usuarios.ts | Cuenta+perfil+auditoría, versiones, Argon2, estado pendiente y Auth administrativo | D → Node+Auth administrativo | Caso completo; autoridad de permisos y resultado parcial explícito |
| I07 IAM · asignar/retirar rol de usuario; UC/usuarios/*rol* | Relaciones activas, restricciones superadmin y auditoría SQL | D → Node | Comando transaccional, no insert directo desde React |
| I08 IAM · listar/obtener/crear/editar/activar/inactivar/eliminar rol; UC/roles/* | Roles, estados, concurrencia y permisos efectivos | D → Node | Contrato y controles actuales |
| I09 IAM · listar/obtener permisos y asignar/retirar permiso a rol; UC/permisos/*, UC/roles/*permiso* | Permisos/rol_permiso, reglas de rol y auditoría | D → Node | Mutación autorizada, protección de privilegios |
| I10 IAM y contextos · exigir permiso/capacidades e inicio portal; INF/prisma-autorizacion.ts, composition/inicio-portal.ts | Consulta vigente, deduplicación por GET, autorización revalidada en escritura | D → Node | Actor de sesión; no claims obsoletos como única autoridad |
| I11 IAM · obtener/editar Mi perfil y cambiar clave; UC/perfil/mi-perfil.ts, INF/prisma-mi-perfil.ts | Identidad de sesión, versión, Argon2/proveedor y auditoría | D → Node | No aceptar otro usuario en operación propia |
| I12 IAM · sincronizar identidad y mantenimiento; INF/gestor-identidades-auth.ts | Correspondencia UUID, estado pendiente/versiones, Auth admin, lock y espera externa | E → estudio separado de coordinación, no I2 ahora | Flujo actual permanece; un RPC no crea atomicidad con Auth HTTP |
| I13 IAM · listar auditoría/registrar lecturas; UC/auditoria/* | Permisos, filtros, actor e IP/UA; auditoría no reescribible | D → Node+Postgres | Autorizar consulta y generar contexto de confianza |
| C01 CAT · listar/obtener/crear/editar/activar/inactivar/eliminar/reordenar productos; UC/productos/* salvo marcas | Prisma, dominio Producto, empresa y referencias activas | D → Node | Escritura y API privada; PostgreSQL conserva integridad |
| C02 CAT · mismas8operaciones sobre categorías + consultar búsqueda global; UC/categorias/* salvo marcas | Padre, campos, estados y consulta total/página RepeatableRead | D → Node | Piloto C85-3 aprobado permanece; no acceso directo administrativo |
| C03 CAT · mismas8operaciones sobre marcas; UC/marcas/* | Nombres/logos, estados, relaciones | D → Node | Permisos/versiones y uso de imágenes |
| C04 CAT · mismas8operaciones sobre tipos de atributo; UC/tipos-atributo/* | Tipos/códigos y dependencias activas | D → Node | Validación de cambios y relaciones |
| C05 CAT · mismas8operaciones sobre atributos técnicos; UC/atributos-tecnicos/* | Tipo, unidad, valores y consumidores | D → Node | Coherencia dominio/tipo/estado y auditoría |
| C06 CAT · mismas8operaciones sobre industrias; UC/industrias/* | Empresa, estados, destinos públicos | D → Node | Comandos y asociaciones |
| C07 CAT · mismas8operaciones sobre servicios; UC/servicios/* | Empresa, estados, destinos públicos | D → Node | Comandos y asociaciones |
| C08 CAT · listar/obtener/crear/editar/activar/inactivar/eliminar asignación de marca; UC/asignaciones-marca/*; gestionar marcas de producto, UC/productos/gestionar-marcas-producto.ts | producto_marca, dependencias categoria_marca, locks | D → Node; integridad ya SQL | No permitir retirada padre con categorías activas dependientes |
| C09 CAT · mismas7operaciones de asignación de atributo; UC/asignaciones-atributo/* | categoria_atributo, tipo/valor y referencias | D → Node | Reglas de asociación, validación y auditoría |
| C10 CAT · mismas7operaciones de asignación de industria; UC/asignaciones-industria/* | Industria/producto/servicio/empresa | D → Node | Asociación autorizada y estados coherentes |
| C11 CAT · consultar/asignar/desasignar marcas de categoría; UC/categorias/gestionar-marcas-categoria.ts | Selección explícita elegible, dos permisos, versión/elegibilidad | D → Node | Comando; FK/trigger en PostgreSQL no reemplazan política |
| C12 CAT · crear/editar/activar/inactivar/eliminar/obtener gama, obtener por categoría/listar por producto; UC/gamas/* | UoW, padre/categoría, contenido y versión común | D → Node | Dominio y transacción; no rehacer aprobado |
| C13 CAT · crear/editar/activar/inactivar/eliminar/mover/reordenar grupos de columnas; UC/grupos-columnas-gama/* | Estructura de gama, orden y pertenencia | D → Node | Mismo lock, snapshot y auditoría |
| C14 CAT · mismas7operaciones sobre grupos de filas; UC/grupos-filas-gama/* | Familia, imagen de familia y orden | D → Node | Mismo contrato y control de versión |
| C15 CAT · mismas7operaciones sobre columnas; UC/columnas-gama/* | Atributo, unidad, tipo y rol público | D → Node | Impedir celdas incompatibles y pérdida de información |
| C16 CAT · mismas7operaciones sobre filas; UC/filas-gama/* | Código, grupo opcional, estados, orden y valores | D → Node | Reordenación en conjunto ya corregida; bajas históricas |
| C17 CAT · guardar/quitar valores en lote; UC/valores-gama/guardar-valores-gama.ts, INF/prisma-valores-gama.ts | 1–1000celdas, SQL por conjuntos dentro UoW10s/Serializable | D → conservar Node+SQL existente | Validar todo, versionar, bloquear y auditar un solo guardado atómico |
| C18 CAT · copiar gama/de plantilla, consultar/seleccionar/quitar plantilla; UC/plantillas-gama/* | Copia con versión origen/destino, locks y primera plantilla | C → RPC solo si futuro perfil lo justifica; no recomendado ahora | Aplicación/orquestación y permisos; no múltiples copias activas |
| P01 Público CAT · listar categorías con marcas/atributos; UC/publico/leer-categorias.ts, INF/prisma-publico-categorias.ts | Empresa+padre publicables, publicación de detalle, filtros/slug/página y DTO | E → piloto RPC de lectura con superficie API dedicada | Adaptador inicial; luego se puede quitar Node de esta lectura |
| P02 Público CAT · listar productos/marcas/industrias/servicios; UC/publico/leer-{productos,marcas,industrias,servicios}.ts | Proyecciones, publicación y orden antes de página | B → lecturas Data API/RPC después del piloto | Adaptadores de compatibilidad hasta cambio por contrato |
| P03 Público CAT · detalle producto y soluciones industria/servicio; UC/publico/leer-{detalle-producto,soluciones}.ts | Relaciones/campos publicados y accesibilidad CMS | C → RPC por contrato | Conserva ruta hasta equivalencia; no tablas internas al cliente |
| P04 Público CAT · gama publicada; UC/publico/leer-gama-categoria.ts, INF/prisma-publico-gamas.ts | Padres+CMS, grupos/filas/columnas activas, decimal, rol público | C → RPC de lectura completa versionada, posterior | Escrituras siguen Node; UI conserva búsqueda/scroll y fuente editorial |
| M01 CMS · listar/obtener/crear/editar/activar/inactivar/eliminar/reordenar/cambiar claves de tipo; UC/tipos-seccion/* | Tipos de sección y claves admitidas de metadata | D → Node | Reglas estructurales y protección de consumidores |
| M02 CMS · listar/obtener/crear/editar/activar/inactivar/eliminar/reordenar/fijar visibilidad de sección; UC/contenidos-seccion/* | Padre/empresa, publicación, contenido e imagen | D → Node | Validación, versionado y auditoría |
| M03 CMS · mismas8operaciones sobre registros CMS; UC/registros-cms/* | Contenido dinámico y empresa | D → Node | Reglas y edición actuales |
| M04 CMS · mismas8operaciones sobre contenidos de registro; UC/contenidos-registro/* | Relación de registro/sección y contenido | D → Node | Referencias y contenido editable |
| M05 CMS · listar/obtener/consultar/crear/editar/activar/inactivar/eliminar/reordenar/fijar visibilidad menú; UC/menus/*, INF/prisma-consulta-menus.ts | Destinos Catálogo/empresa, orden y búsqueda global | D → Node | Contrato de consulta y edición; mantener corrección de fechas |
| M06 CMS · listar/obtener/crear/editar/activar/inactivar/eliminar/reordenar ítem; UC/items-menu/* | Padre menú, categoría/ruta/estado/orden | D → Node | Reglas de destino y publicación |
| M07 CMS · mismas8operaciones + visibilidad footer; UC/elementos-footer/* | Destinos seguros, grupos y enlaces | D → Node | Validación de destino y edición |
| M08 CMS · listar/obtener/crear/editar/cambiar actividad configuración; UC/configuracion-sitio/* | Configuración pública/privada, claves y URL | D → Node | Allowlist y separación de configuración; no exponer fila completa |
| M09 CMS · mismas8operaciones sobre pasos wizard; UC/pasos-wizard/* | Referencias a fuentes Catálogo y orden | D → Node | Validación de recorrido y referencias |
| M10 CMS · obtener/reemplazar metadata de sección; UC/metadata-seccion/* | JSON validado por tipo, versión y publicación | D → Node | No acceso directo al JSON interno sin contrato |
| P05 Público CMS · configuración/footer/menús/wizard/registros/secciones; UC/publico/leer-*.ts | Filtros de publicación, destinos resueltos y proyección segura | B → RPC/proyecciones de lectura tras piloto | Compatibilidad inicial; guardar CMS sigue Node |
| P06 Público CMS · vista compuesta; UC/publico/obtener-vista-publica.ts, INF/prisma-vista-publica.ts | Empresa, menús/destinos y secciones en RepeatableRead | C → RPC única con snapshot | Adaptador hasta sustituir consumidor; no N peticiones por menú |
| R01 CRM · listar/obtener/crear/editar/activar/inactivar/eliminar empresa; UC/empresas/* | Dominio, empresa, logo, permisos/versión | D → Node | Comandos administrativos |
| R02 CRM · mismas7operaciones sobre sucursal; UC/sucursales/* | Empresa, ubicación/contacto/horario y estado | D → Node | Integridad y edición; no geocodificación inventada |
| R03 CRM · listar/obtener/crear/marcar respondido/archivar/eliminar contacto; UC/contactos/* | Consulta personal, estado, empresa y permisos | D → Node | Datos privados y ciclo de atención |
| R04 CRM · listar/obtener/crear/editar/activar/inactivar/desuscribir/eliminar suscriptor; UC/suscriptores/* | Estados y verificación, históricos y pausa administrativa | D → Node | Mantener reglas distintas de captación pública |
| R05 CRM · listar/obtener/crear/calificar/descartar/eliminar lead; UC/leads/* salvo asignación | Estado, contacto, empresa, reglas y auditoría | D → Node | Transiciones autorizadas y versión |
| R06 CRM · asignar/cambiar responsable y encolar aviso; UC/leads/asignar-responsable-lead.ts, INF/encolar-asignacion.ts | Responsable vigente, email del servidor, dedupe y outbox en transacción | D → Node+Postgres | Guardar asignación aunque después falle correo; no aviso si no cambia |
| R07 CRM público · recibir contacto y crear lead/evento; UC/publico/recibir-contacto.ts, INF/prisma-recepcion-contactos-publicos.ts | Validación/consentimiento/límites, solicitudId/huella y regla120s | C → Edge+RPC completa solo más adelante | Actualmente todo salvo SMTP; no segunda implementación escritora |
| R08 CRM público · solicitar suscripción; UC/publico/recibir-suscripcion.ts, INF/prisma-recepcion-suscripciones-publicas.ts | Tokens/hash+cifrado, cooldown10min, intento24h, outbox/eventos | C → Edge+RPC, posterior | Mantener actual hasta paridad de estados y límites |
| R09 CRM público · confirmar/baja; UC/publico/cambiar-suscripcion.ts, presentation/rutas-enlaces-suscripcion.ts | Token de acción, bloqueo, versión/expiración, invalidación y eventos | C → Edge+RPC | No activar con GET/prefetch; token no es identidad IAM |
| P07 CRM público · leer empresa y sucursales; UC/publico/leer-{empresa,sucursales}.ts | Solo datos publicables, empresa activa y DTO | B → lectura API/RPC tras piloto | Administración y datos personales permanecen privados |
| A01 Archivos · persistencia y entrega pública; shared/imagenes/supabase-imagenes.ts | Envía originales normalizados a bucket público, UUID y hash | A → Storage/CDN | Cargas/validación; las URLs públicas ya no necesitan Node |
| A02 Archivos · carga de Catálogo/CMS/logo CRM/familia; shared/imagenes/registrar-rutas-imagenes.ts y rutas-imagenes-*/rutas-logo-empresa.ts | Sesión/permiso, base64/tipo real/tamaño, sharp y verificación Storage | D → Node+Storage | Normalizar y autorizar, no transferir sharp a Edge |
| A03 IAM · cargar/asociar/sustituir/quitar avatar, incluido alta; UC/perfil/avatares.ts, INF/prisma-avatares.ts | Propio/admin, restricción superadmin, versión revalidada tras upload; objeto privado | D → Node+Storage | Fuente `avatar_url` estable; retirada referencia sin borrado global |
| A04 IAM · consultar avatares en lote; UC/perfil/avatares.ts | Hasta50IDs, una consulta de perfiles, descargas4en paralelo, base64 privado | E → evaluar URLs firmadas desde Node; no cambio ahora | Autorizar cada lote, firma y renovación; Node aún necesario para emitirlas |
| A05 Archivos · bucket privado/políticas; INF/almacen-avatares.ts, informe E5 | Almacén privado Supabase, secret key solo servidor; lectura actual por proxy autorizado | A → Storage; no publicación automática | Autoriza y entrega avatar; URL firmada no sería referencia persistente |
| E01 Correo · plantilla, MIME, destinatarios y envío contacto; supabase/functions/send-contact-email/* | Node solo invoca evento/lease privado | A → Edge actual+SMTP465 | Persistir/reclamar hasta futura etapa; no SMTP Node |
| E02 Correo · avisar asignación/confirmar suscripción; supabase/functions/send-crm-email/* | Node prepara evento; Edge valida/cifra enlaces y envía | A → Edge actual | Igual; enlaces actuales localhost son deuda de activación, no producción lista |
| E03 Correo · programar, reclamar, reintentar y recuperar leases; CRM/INF/despachar-{contactos,crm}.ts, app.ts | Timer15s opt-in o scripts, SKIP LOCKED,3intentos/lease5min, ambiguos | C → Cron+funciones privadas de cola+ejecutor Edge | Produce outbox; se retiraría el timer al habilitar único consumidor nuevo |
| T01 Transversal · FK/check/unique/triggers | PostgreSQL ya restringe tipos/relaciones/retirada marcas; Node añade reglas | A → PostgreSQL | No duplicar integridad como única validación cliente |
| T02 Transversal · HTTP/sesión/CORS-CSRF/límites/errores; app.ts, seguridad-http.ts | Fastify, AJV, Origin+header, cookies,rate-limit y errores saneados | D → Node; equivalentes obligatorios para nuevas entradas | Permanece para todas las rutas privadas y comandos actuales |
| T03 Transversal · caché y concurrencia de lectura; shared/infrastructure/lecturas-por-solicitud.ts, cliente-http.ts | Promesas por GET/actor, no-store; cancelación/estado frontend por solicitud | D → conservar; E para caché pública futura | Sin caché compartida de permisos o datos privados |
| T04 Transversal · conexiones/TLS/configuración; conexion-operativa.ts, prisma-iam-client.ts, configuracion-auth.ts | Pool runtime5+Auth3 por proceso, CA, destinos/roles y bloqueos production | D → Node; E para pool Edge si se amplía | Mantener roles/credenciales separados; no servicio genérico privilegiado |
| T05 Transversal · logs/correlación/auditoría; diagnostico-http.ts, insertar-auditoria.ts | Redacción, requestID, AsyncLocalStorage/IP/UA, escritura auditada | D → Node + futura correlación Edge/SQL | Actor/contexto de confianza; Postgres almacena evidencia |
| T06 Transversal · OpenAPI/health/diagnóstico Plesk; app.ts, compatibilidad-plesk.ts | Docs solo no producción; health no acredita persistencia; comprobador separado | D → Node | Diagnóstico privado y política de exposición; no sustituir app por compat |
| O01 Operación · backups/restauración DB+Storage; scripts/{backup-db,verificar-restauracion-aislada,verificar-imagenes-backup}.mjs | pg_dump/restore con credenciales separadas, hashes/manifiestos privados | F → operador/runner aislado + backups plataforma | Nada dentro del proceso web |
| O02 Operación · migración/provisión/sincronización masiva/cargas de contenido; scripts/operativo-*, storage-*, migrar-*, sincronizar-auth* y scripts/sql | Credenciales de migración/admin y escrituras excepcionales | F → pipeline/operador explícito | No exponer endpoints de importación/restauración |
| O03 Operación · build/locks/paquete y CI; scripts/build-plesk.mjs, deploy/*, prisma7.config.ts | Generar/compilar localmente sin conexión real, auditar paquete/lock | F → build/CI | Runtime recibe solo artefacto y dependencias de ejecución |
| O04 Exportaciones de negocio | No se encontró un caso CSV/XLSX/PDF servido en rutas/composiciones actuales; documentos técnicos son fuentes de contenido | F si herramienta futura; E si se solicita export funcional | No inventar una migración de una exportación inexistente; tarea pesada fuera del request |

### 3.2 Evaluación y equivalencia de las mismas filas

Esfuerzo es **orden de magnitud de una eventual extracción por familia**, no presupuesto acumulable: hay infraestructura compartida y solapamiento. En D se estima la migración descartada, no trabajo autorizado. Los totales válidos están en sección9. Pruebas indicadas son requisitos futuros, **no resultados ejecutados en esta continuación**.

| ID | Código reutilizable / adaptación necesaria | Garantías específicas además de G | Beneficio concreto / riesgo o limitación | Prueba de equivalencia | Esfuerzo, dependencia, prioridad y confianza |
|---|---|---|---|---|---|
| I01 | Puerto ProveedorIdentidades y SDK existentes; no adaptación recomendada | Mismo UUID/proyecto, correo confirmado, no enlace implícito | Criptografía gestionada ya aprovechada; sigue dependencia externa | Login válido/inválido/baneado, proveedor caído | Ya delegado; P1 conservar; alta |
| I02 | SesionesSupabase/seguridad-http; directo exigiría nuevo contrato de credenciales | Huella,15min,estado local+Auth, revocación y sesión aislada | Conservar evita rebaja de seguridad; mover no es ahorro pequeño | Token válido pero sesión local revocada, permiso retirado, cambio cuenta/logout | 5–10j si se replantea sesión; fuera del plan; P3/alta |
| I03 | Dominio sesión y verificador; no portar binario | Auth local explícito y aislamiento de entornos | Mantiene desarrollo habitual; dos modos no deben mezclarse | Credenciales locales no sirven remoto y viceversa | Migrar carece de beneficio; P3/alta |
| I04 | Contratos/PKCE; reescribir cookie/cifrado/estado si Edge | Respuesta uniforme, uso único, expiración, clave y revocación | Auth ya hace transporte; traslado añade coordinación | Código inválido/reutilizado/vencido y recuperación completa, sin correo ahora | 3–6j, decisión IAM y recorrido4175 pendiente; P3/alta |
| I05 | DTO y filtros; SQL/RLS necesitarían permiso vivo y ocultación superadmin | No PII de otro alcance ni eliminados indebidos | Sin carga medida que justifique duplicar políticas | Cada rol/read/denegación y revocación en sesión | 1–3j por familia; depende sesión directa; P3/alta |
| I06 | Validadores/dominio; extraer argon2 y coordinar Auth sería sustancial | Crear cuenta+perfil+auditoría, pendiente si Auth falla, protección superadmin | Reducción de Node baja frente a riesgo de identidad inconsistente | Crear/editar/estados, versiones y fallo parcial Auth, sin identidades reales | 4–8j+I2 separado; P3/alta |
| I07 | Casos/domain; RPC tendría que revalidar actor/roles dentro transacción | No escalada, no tocar superadmin indebidamente | SQL posible; no mejora demostrada | Actor sin permiso, rol inactivo, alta/baja concurrente y auditoría | 2–4j con I09; P3/alta |
| I08 | Entidad Rol y repositorio; extraer reglas/invariantes | Estados, conflicto, referencias y permisos | Mantener una autoridad reduce riesgo; no beneficio medido de portarlo | Todas las transiciones válidas/denegadas y concurrencia | 2–4j compartidas IAM; P3/alta |
| I09 | Entidades/permisos; SQL de autorización reusable como especificación | Asignación no concede privilegios arbitrarios; historial | RLS sola no reproduce política | Asignar/retirar rol-permiso, usuario restringido y efecto inmediato | 2–4j con I07; P3/alta |
| I10 | Consulta permisos y deduplicación por solicitud; no cachear JWT como autoridad | Revalidación de escritura y estado del actor | Ya reduce viajes sin autoridad doble; RPC podría ayudar solo con perfil | Permiso revocado tras capacidades visibles debe negar escritura | 1–3j piloto aislado si medido; P3/alta |
| I11 | Caso y puerto MiPerfil; separar dependencias nativas requeriría cambio | Identidad desde sesión y clave actual comprobada | Mantener evita IDOR y regresiones del perfil aprobado | ActorA no editaB, conflicto y clave inválida | 2–4j; dependencias IAM/argon2; P3/alta |
| I12 | Diagnóstico I1 y puerto proveedor; no reutilizar como job ciego | Orden de bloqueos/versiones, fallo no marca lista la identidad | Potencial menor retención de conexión; requiere diseño I2 independiente | Latencia/fallo simulados y ediciones concurrentes; demostrar compensación | No estimar implementación I2 aquí; estudio1–2j si autorizado; P3/media |
| I13 | Eventos/DTO/filtros; trasladar solo almacenamiento no quita autoría Node | Auditoría inmutable, actor/IP/UA fiables | Persistencia ya remota; lectura directa aumenta superficie privada | Denegaciones, filtros, evento por lectura/escritura y datos saneados | 2–4j si acceso directo; P3/alta |
| C01 | Entidad/validadores/contrato; RPC exigiría traducir y probar reglas | Empresa activa, estado, versión y auditoría | No evidencia de CPU Node problemática; duplicación costosa | CRUD/estados/reordenar, padre inválido, conflicto y rollback | 2–4j familia; P3/alta |
| C02 | Consulta global/DTO y casos; adaptar proyección pública solo P01 | Búsqueda global/total/página mismo snapshot, borradores | No reabrir piloto aprobado; directo privado exige sesión distinta | Búsqueda registro página posterior, filtros/orden/estados/permisos | 2–4j si migración privada; P3/alta |
| C03 | Dominio Marca/imagen; tratamiento nativo permanece | No perder logos, relaciones ni historial | Ahorro pequeño; estado afecta publicación/asignaciones | Cambiar estado con vínculos, guardado concurrente y logo | 2–3j; P3/alta |
| C04 | Dominio TipoAtributo/checks SQL | Código/estado válido y referencias | Trasladable pero no urgente | Cambio tipo con consumidores, desactivación y permisos | 2–3j; P3/alta |
| C05 | Valor técnico/tipo/unidad; checks/FK ya SQL | Números sin pérdida, atributo y unidad coherentes | No eliminar dominio para duplicarlo en triggers | Texto/número/booleano, referencias incompatibles | 2–4j; depende gamas; P3/alta |
| C06 | Contratos/dominio; adaptador remoto futuro | Empresa, estado, orden y destinos | Ningún beneficio concreto medido de extraer CRUD | CRUD, relaciones y publicación independiente | 2–3j; P3/alta |
| C07 | Contratos/dominio; igual patrón C06 | Destinos, empresa y estado | Igual; no confundir servicio comercial con Edge service | CRUD/estados/enlace publicado | 2–3j; P3/alta |
| C08 | PrismaMarcasProducto/Asignaciones y trigger actual | No retirada silenciosa de dependientes | Integridad ya cerca de datos; no hace falta segundo comando | Retirar marca padre con categoría activa falla sin escritura parcial | 3–5j para extracción, C11; P3/alta |
| C09 | ValorAsignacion y validadores reutilizables | Tipo y pertenencia de categoría/atributo | SQL puede centralizar; complejidad no justifica mover hoy | Tipos distintos/referencia inactiva/versión | 2–4j; P3/alta |
| C10 | Reglas asociación por empresa | No asociación cruzada ni baja oculta | Mantener API estable; sin ahorro probado | Industria/servicio de otra empresa denegados | 2–4j; P3/alta |
| C11 | ValidarCambioMarcasCategoria, huellas y SQL existente | Selección explícita, versión elegibilidad y permisos dobles | Migración no mejora UX ni integridad por sí sola | Cambiar producto_marca concurrente, selección obsoleta y audit | 3–5j compartidas C08; P3/alta |
| C12 | Casos/puertos/UoW; traducción de orquestación significativa | Lock padre/gama, snapshots coherentes y fechas | Evita rehacer transacción aprobada | Crear/editar/baja/restauración permitida según dominio y409 | 4–8j conjunto gamas; P3/alta |
| C13 | Entidad grupo y orden; SQL actual | Pertenencia, orden global y versión gama | Riesgo de doble autoridad de orden | Mover/ordenar con conflicto y rollback | 2–4j dentro C12; P3/alta |
| C14 | Igual C13 más imágenes de familia | Preservar referencias/series y filas sin grupo | No beneficio de mover imagen/metadata a SQL | Retirar grupo, filas, imagen y auditoría | 2–4j compartidas; P3/alta |
| C15 | Tipo/valor técnico y validaciones de columna | No mezclar unidades ni columnas de otro padre | Backend evita inconsistencia; triggers solos insuficientes | Cambio de tipo con valores/rol público/versión | 2–4j compartidas; P3/alta |
| C16 | ReordenarFilasEnLote y entidad ya corregidos | Reordenación2fases, sin eliminación física del historial | Mantener corrección P2028; no regresión por traslado | Baja/mover/ordenar con transacción fallida y conflicto | 2–4j compartidas; P3/alta |
| C17 | SQL UPSERT/DELETE por conjuntos sí es reutilizable | Lote atómico1–1000, decimal exacto, bloqueos, auditoría completa | RPC podría quitar viajes restantes; no justifica reabrir guardado sin evidencia |72/1000, inválido/duplicado,409, rollback, exactamente mismo audit | 3–6j si un perfil futuro prueba beneficio; P3/alta |
| C18 | CopiarEstructuraGama/puertos; SQL origen y destino en mismo snapshot | No compartir copia mutable, conflicto de versión origen/plantilla | Menos viajes posible en copia grande; no medido | Copia completa, origen cambia, rollback, UUID/referencias válidas | 3–6j; fuera del piloto; P3/media |
| P01 | DTO público/ConsultaPaginaPublica y reglas de publicación; nueva RPC versionada | Empresa/padre/menú publicables; no metadata privada; orden global | Reduce orquestación/red Node↔BD; directo elimina Node de esta lectura | Comparación exacta DTO, invisibles denegados, padre retirado, total/scroll/UI y Node caído en banco aislado |12–20h piloto+8–16h habilitación, etapa1/2; P1/media |
| P02 | Contratos y consultas existentes; vista invoker/RPC y grants mínimos | Campos públicos/estado/empresa y paginado | Poco código por recurso tras base segura; no incluye toda la puesta en marcha | Igual conjunto/orden/página, búsquedas y datos no publicados |2–4h/recurso tras piloto, dentro etapa2; P2/media |
| P03 | DTO/puertos y validación de destinos CMS | No publicar detalle oculto por menú ni asociación inactiva | Reduce composición Node, riesgo de ampliar publicación por joins | Menú oculto/padre inactivo/slug inexistente, mismas404 |6–12h/familia, compartidas etapa2; P2/media |
| P04 | DTO GamaPublica y SQL de proyección | Tabla completa exacta, grupos opcionales, decimales, no resumen automático retirado | Menos viajes posible; mayor JSON/CPU de Postgres | Tabla sin faltantes, filtro local permitido sobre gama completa, agrupación/roles y error≠vacío |8–16h, datos voluminosos/etapa2; P2/media |
| M01 | Entidad+validadores CMS; puerto reusable | Claves permitidas, dependencias y versiones | Mover añade traducción sin beneficio medido | Cambio claves/tipo con contenido existente y denegación |2–4j; P3/alta |
| M02 | Datos/entidad CMS; SQL de repositorio no puro dominio | Contenido editorial editable/publicable, estado y audit | Escribir directo omitiría validación/publicación | Edición/visibilidad, error no borra borrador y conflicto |2–4j; P3/alta |
| M03 | Contrato RegistroCMS/dominio | Empresa/estado y contenido dinámico | Ahorro no medido | CRUD/estados y referencias |2–3j; P3/alta |
| M04 | Contrato y reglas relacionadas | Registro/sección correctos y versión | Riesgo de contenido huérfano | Baja/edición asociadas y auditoría |2–3j; P3/alta |
| M05 | ConsultaMenus SQL y proyección de destinos | Filtro global por elemento/destino, fechas coherentes, versión | Mantener solución actual; no romper manualización del menú | Búsqueda global/empresa/estado/total, destino no válido |3–5j; P3/alta |
| M06 | DatosMenuItem/ruta-item-menu | Ruta segura, padre y categorías reales | No pasar composición a triggers dispersos | Ítem padre inactivo, fecha/version y enlace permitido |2–4j; P3/alta |
| M07 | Reglas destino/enlace y visibilidad | No href inseguro ni referencia otra empresa | Reutilizar consulta pública sí; escritura permanece | Activar/ocultar, enlace retirado y teclado/cliente |2–3j; P3/alta |
| M08 | Allowlist ConfiguracionSitio y DTO público | No filtrar configuración privada por publicar JSON | Alto riesgo de exponer valores internos si Data API genérica | Claves desconocidas/privadas ausentes de respuesta pública |2–4j; P3/alta |
| M09 | Referencias de wizard/validaciones | Recorrido válido y fuentes activas | No ejecución arbitraria de pasos | Orden/referencia retirada y permisos |2–3j; P3/alta |
| M10 | Schema de metadata y reglas por tipo | JSON admitido y audit saneado | No duplicar validación sin dueño | Clave no admitida y cambios concurrentes |2–3j; P3/alta |
| P05 | DTO y resolver-destinos; proyección API, no SELECT * | Solo publicado; enlaces/URL seguros; configuración restringida | Quita lecturas simples Node, no su escritura | Comparar config/menu/footer y retiro inmediato publicado |2–6h/recurso tras piloto, etapa2; P2/media |
| P06 | VistaPublica/mapper actual | Snapshot consistente, no relaciones a otra empresa | Una RPC evita cascada de HTTP; requiere revisar joins | Igual menú/secciones y destinos bajo cambios concurrentes |8–16h, compartido etapa2; P2/media |
| R01 | Dominio Empresa y repositorio; sharp separado | Logo/versión/relaciones/estados | No ahorro medido; mantener formularioV01 | Guardado/recarga con logo y conflicto |2–4j; P3/alta |
| R02 | Entidad Sucursal/puertos | Padre activo y contactos reales | Lectura pública candidata, escritura no | CRUD/estado y publicación |2–3j; P3/alta |
| R03 | Entidad Contacto, reglas atención | PII privada y transiciones autorizadas | No riesgo justificado por mover CRUD | Respondido/archivo/baja/denegado |2–3j; P3/alta |
| R04 | Entidad Suscriptor/reglas | Pausados/eliminados no reactivados por solicitud pública | Evitar contradicción con doble opt-in | Estado admin contra token vigente y nueva solicitud |2–4j; depende R08/R09; P3/alta |
| R05 | Entidad Lead/puertos | Estado/contacto/empresa coherentes y versiones | Mantener evita duplicar proceso comercial | Calificar/descartar y rollback con permiso revocado |2–4j; P3/alta |
| R06 | EncolarAsignacion, payload y dedupe | Responsable del servidor; notificar solo cambio; guardar aunque SMTP falle | Transporte ya delegado; no ganancia al mover asignación ahora | Inicial/cambio/sin cambio/correo inválido, reintentos ambiguos |3–5j conjunto asignación; P3/alta |
| R07 | Validaciones puras, contrato y SQL transaccional; adaptar rate limit/Origin/errores | Contacto+lead+idempotencia+evento en una operación; no `to` cliente | Directo Edge elimina Node de captación; mucha adaptación de seguridad | Dobleclick/id repetido-distinto, fallo insertqueue rollback,5/10min, contenido correcto |3–5j, etapa3 opcional; P2/media |
| R08 | Tokens WebCrypto/contratos; separar lógica SQL y cifrado | Nueva confirmación tras baja, pausa histórica intacta,24h/cooldown | Puede funcionar sin Node; riesgo de estado/token duplicado | Repetida/expirada/reusada/pausada/eliminada y correo sin duplicados |2–4j compartidas etapa3; P2/media |
| R09 | Acción/token/hash y entidad | POST explícito, token no PII, baja/confirmación distinta | Independencia Node opcional, no abrir escritura genérica | GET no muta; token inválido/reutilizado/vencido y versión admin nueva |1–3j compartidas etapa3; P2/media |
| P07 | DTO y validadores de publicación | No contactos internos ni empresas inactivas | Baja complejidad tras piloto; reduce lecturas Node | Empresa/sucursal retirada desaparece; errores explícitos |2–4h/recurso tras piloto, etapa2; P2/media |
| A01 | SDK/rutas inmutables UUID; ya delegado | No hotlink externo, verificación hash, originales preservados | CDNs/Storage sin Node para descarga; egress sigue facturable | URL pública válida/ausente, ninguna carga anon | Conservar; P1/alta |
| A02 | PuertoImagenes y procesador; no portabilidad binaria automática | Tipo real, tamaño/dimensiones, sin EXIF ni traversal, permiso | CPU Node sí real pero Edge sharp incompatible | Archivo falso/SVG/animado/bomba/tamaño, fallo upload no cambia registro | Mantener; alternativa WASM/proveedor sería otro análisis; P3/alta |
| A03 | Caso/puertosV10/validación; no nueva tabla ni fuente | Foto previa ante error, UUIDestable, sin cambiar roles/claves | Seguridad/normalización justifican Node | Propio/ajeno/superadmin, sustitución/conflicto/error, carga real | Mantener; P3/alta |
| A04 | Consulta batch y componente avatar; cambiar entrega no referencia | TTL acotado/no logs ni persistencia URL, autorización viva al renovar | Menos base64/proxy; URL emitida sigue legible hasta vencer tras revocación | Imagen inaccesible/fallback, cambio cuenta, expiración/revocación y tamaños50 |8–16h, decisión privacidad/medición; P2/media |
| A05 | Bucket existente/cliente servidor | Privacidad por defecto, no permisos browser implícitos | Binarios ya fuera dehosting; secret key exige perímetro de Node | Acceso anon/auth denegado, bucket no público | Conservar; P1/alta |
| E01 | Handler/MIME/SMTP/config actuales | Destinatarios servidor, Reply-To validado, escapeHTML/texto, secretos Edge | CPU/red deSMTP ya fuera Node; aceptación≠recepción | Invocación privada/lease único/resultado ambiguo, prueba real solo autorizada | Ya delegado; P1/alta |
| E02 | Plantillas/cifrado/SMTP compartidos | Tokens no PII, prueba separada de destinatarios reales | Igual; localhost/enlaces y activación siguen pendientes | Contenido y links válidos + confirmación humana de recepción/diseño | Ya delegado; P1/alta |
| E03 | SQL reclamación/recuperación/payloads y handlers; un consumidor | Leases, backoff,3intentos, bloqueo/cancelación, ambiguo no reenvía solo | Procesa outbox confirmado con Node caído; no garantiza entrada formulario sin Node | Dosconsumidores, crash antes/despuésSMTP, leasevence, caída BD, sin correos no autorizados |16–28h etapa2; SMTPpermisos/Cron; P1/media |
| T01 | Migraciones/check/FK/trigger existentes | Integridad mínima para cualquier escritor | Ya centralizada, sin cambio necesario | Invariantes negativas por SQL/API aislados | Conservar; P1/alta |
| T02 | Contratos AJV y errores; Edge/RPC necesitan equivalentes propios | No confiar en Origin como autenticación ni rate-limit in-process como global | Mantener perímetro conocido; nuevo endpoint añade superficie | Métodos/Origin/CSRF/input/401/403/409/429/500 y no PII |4–8h base de cada canal dentro etapas; P1/alta |
| T03 | Reutilizar lecturas por GET y clientes cancelables | No compartir promesa/resultado entre identidad/usuario/escritura | Mantener seguridad; cache pública podría bajar BD si invalidable | Respuesta tardía no reemplaza; logout limpia; actualización visible |4–8h si caché pública se justifica, no baseprivada; P2/media |
| T04 | adaptador-pg/pg/CA/config; Edge debe aislar driver y pool | TLSverify-full, credenciales mínimas, límites reales de conexión | RPCreduce viajes pero sumaCPUDB; no pool por request sin cota | Pool saturado/timeout/certificado inválido y rollback |4–8h base piloto, no subir capacidad sin perfil; P1/alta |
| T05 | ID diagnóstico/redactor/contexto; propagar solo metadatos fiables | Actor no suministrable por cliente, IP confiable, sin tokens/SQLPII | Diagnóstico entre sistemas; coste/retención de logs | Un ID de operación correlaciona API/RPC/outbox sin secreto |4–8h compartidas etapas; P1/alta |
| T06 | Health/compat separados; no portar APIentera aEdge | No anunciar readiness por200health | Operación residual explícita; Plesk todavía debe probarse | Linux/native/TLS/startupreal/API y fallback E9 | Fuera del piloto/E9; P3/alta |
| O01 | Scripts existentes, manifiestos privados y hashes | BD+binarios+referencias+roles/policies recuperables juntos | Elimina riesgo debackup web privilegiado; costos de copia/retención | Restauración aislada completa aúnpendiente, no sobreBDactiva | Operación existente; presupuesto aparteE9; P1/alta |
| O02 | Mapeo/versiones/recibos actuales; pipeline explícito | Sin restaurar datos viejos ni tocar Authadministrado indebidamente | Menos privilegio web; scripts no sonAPI | Dryrun/receipt/destino verificado y prueba aislada | No migrar alweb; P1/alta |
| O03 | build/locks y configs dedicadas; CI no encontrado en.github | Offline/sin secretos, public separado de server, Linuxinstala nativas | Mantener contrato pnpm build; reducción dehosting no automática | Build y cleaninstall cuando haya implementación autorizada |4–8h CIbase si se aprueba; no ejecutadoahora; P2/alta |
| O04 | Ningún contrato export detectado; no reutilizar backups como exportusuario | Límite memoria/CPU, permisos, caducidad delresultado | Evitar agregar cargapesada aEdge de256MB/2sCPU | Si se pide: datasetgrande/permiso y resultado parcial/fallo | Sin estimación hasta alcance real; P3/media |

## 4. Límites de la arquitectura propuesta

### Grado 1 — Node conserva la entrada y la sesión

```mermaid
flowchart LR
    F[Frontend] --> N[Node: sesión, autorización y aplicación]
    N --> DB[Postgres: transacciones e integridad]
    N --> Q[RPC de lectura versionada]
    Q --> DB
    N --> A[Supabase Auth]
    N --> S[Storage: objetos públicos y privados]
    DB --> O[Outbox confirmado]
    C[Cron propuesto] --> E[Ejecutor Edge privado]
    E --> O
    E --> M[SMTP: transporte existente]
```

Es la transición de menor riesgo. Una RPC detrás de Node puede reducir viajes a BD y código de adaptación, pero **la petición sigue necesitando Node disponible**. El navegador conserva cookie HttpOnly same-origin, errores y permisos actuales. No se propone envolver cada SQL en Edge: Node→RPC directa es preferible a Node→Edge→BD si Edge no aporta autenticación adicional, integración externa o aislamiento necesario.

### Grado 2 — Acceso directo limitado a operaciones públicas

```mermaid
flowchart LR
    P[Frontend público] --> R[Data API: solo contratos públicos versionados]
    R --> D[Postgres: proyección de publicación]
    P --> S[Storage público]
    P -. captación opcional posterior .-> E[Edge: validar, limitar y ejecutar un comando RPC]
    E --> D
    U[Portal privado] --> N[Node: cookie HttpOnly y casos administrativos]
    N --> D
    N --> A[Auth]
    N --> V[Storage privado y sharp]
```

El frontend incorporaría un adaptador de lectura pública con publishable key, independiente del cliente privado `solicitarApi` actual, que solo acepta `/api/` y cookies same-origin. **No se comparte la cookie privada ni se entrega el secreto de Node.** Los contratos API no aceptarían empresa arbitraria para leer datos privados, nombres de tabla, filtros SQL libres ni `select=*`. Cada proyección limita campos, padres publicables, estado y alcance; tamaños/paginación validados. La clave pública identifica el proyecto, no concede permisos por sí sola.

La lectura de categorías es el piloto recomendado: recorre datos compuestos, marcas explícitas y publicación sin escribir ni enviar correo. Primero comparación a través de Node; acceso directo solo después de validar privilegios. Para consumir desde navegador sin conceder lectura de tablas internas, una RPC puede necesitar **SECURITY DEFINER de lectura con propietario dedicado sin privilegios amplios, EXECUTE explícito, search_path fijo y proyección cerrada**. Alternativa invoker requiere grants/RLS sobre las relaciones subyacentes y pruebas de cada superficie expuesta. Se prefiere invoker cuando basta; no usar definer/postgres como parche. Decidir el mínimo de permisos durante el diseño del piloto, no convertir todos los esquemas internos en públicos.

### Recorridos por tipo de operación

| Operación | Recorrido recomendado | Autoridad única |
|---|---|---|
| Login/perfil/usuarios/roles y toda escritura administrativa | Frontend→Node→Auth/BD/Storage | Node application para autorización/proceso; BD para integridad/transacción |
| Consulta pública candidata | Frontend→Node→RPC durante transición; luego Frontend→Data API/RPC solo si aprobado | Una proyección de publicación; Node deja de implementar la consulta sustituida |
| Imágenes públicas | Frontend→Storage para GET; upload→Node(sharp)→Storage→asociación versionada en BD | Node valida/asocia; Storage conserva objeto |
| Avatares privados | Frontend→Node→Storage; firma breve solo si se acepta su revocación diferida | Node determina identidad y permiso, Storage controla objeto |
| Contacto/subscripción actual | Frontend→Node→una transacción BD; evento pendiente→Edge | Caso de aplicación, outbox durable, transporte Edge |
| Captación futura opcional | Frontend→Edge→una RPC transaccional; transporte posterior | Edge valida/límites/tokens; RPC único comando; no cuatro llamadas React |
| Trabajo programado propuesto | Cron→reclamación SQL/ejecutor Edge→SMTP | Un consumidor activo, mismos leases y estado terminal |
| Backup/import/export pesado | Operador o runner separado→BD+Storage | Procedimiento operativo; sin credencial administrativa en el proceso web |

## 5. Garantías y ubicación de las reglas

### IAM, sesión y protección de solicitudes

**Situación actual:** identidad criptográfica del proveedor y correspondencia IAM son complementarias. Node combina JWT validado por Auth, sesión remota, sesión IAM con huella/expiración, perfil activo/no eliminado/verificado, identidad lista y permisos efectivos. La cookie tiene HttpOnly, SameSite strict, Secure cuando corresponde y duración de 15 min; no hay flujo browser de refresh equivalente al SDK de Supabase. Claves locales se siguen calculando al administrar/recuperar aunque el login remoto use Auth. No retirar `argon2` del paquete porque ya haya Auth.

El token de la cookie no es automáticamente accesible al SDK del navegador ni enviado como Bearer a Data API. Hacerlo accesible quitaría una garantía solicitada. La cookie actual no puede consumirse directamente en `<ref>.supabase.co`, y pasarla a Edge con un proxy mantendría disponibilidad Node o exigiría otra frontera/cookies/dominio. No recomiendo acceso directo privado ahora. Un eventual diseño necesitaría una única autoridad de sesión y renovación, revocación local y remota equivalente, expiración probada y tratamiento PKCE; sería una decisión separada.

RLS privada futura tendría que consultar permisos/estados vigentes y sesión, no confiar únicamente en `authenticated`, `auth.uid()` o una lista de permisos en JWT. `user_metadata` no es fuente de autorización; `app_metadata` tampoco asegura frescura. Permisos revocados deben impedir la siguiente operación aunque el menú/capacidades aún estén visibles. Superadministrador y sus datos no se vuelven accesibles por una política genérica del mismo usuario. Usuario inactivo/eliminado no obtiene acceso por conservar un JWT firmado. Véanse las advertencias oficiales sobre [RLS y frescura de JWT](https://supabase.com/docs/guides/database/postgres/row-level-security); no sustituyen las reglas IAM del proyecto.

Node conserva Origin+header para mutaciones de cookie y no acepta CORS comodín con credenciales. CORS no autentica clientes no navegador ni reemplaza CSRF. Edge pública necesitaría su propia validación, CORS allowlist para el sitio autorizado, límites persistentes por operación/cliente con IP obtenida de infraestructura fiable y prevención de abuso. Las operaciones administrativas nunca llevan secret/service key al navegador. Para lecturas públicas directas se usa cliente sin credenciales privadas; no se cambia la sesión del portal.

### Datos, versiones y auditoría

| Regla | Responsable recomendado | Coherencia durante transición |
|---|---|---|
| FK, tipos, unicidad, padre de marca y dependencias mínimas | Restricciones PostgreSQL/trigger específico ya existente | No quitar constraints al cambiar adaptador; migraciones aditivas |
| Estados, transiciones, permisos de negocio, superadmin | Caso de aplicación Node actual | No reproducir reglas diferentes en Edge/triggers; al extraer un comando, transferir dueño íntegro y retirar escritor anterior |
| Guardado masivo y copia de gama | Node UoW+una transacción SQL | Mismos locks/orden, Serializable, versión origen/destino y auditoría; nunca lotes parciales React |
| Proyección pública | Contrato de lectura del contexto; futura RPC solo tras paridad | Reutilizar DTO y fixtures aislados; no introducir una segunda definición divergente de publicación |
| Paginación y búsqueda global | Consulta del servidor/RPC con orden estable | `WHERE` y orden antes de offset/limit; count/snapshot coherentes, ajuste de página y tie-breaker por ID |
| Auditoría de negocio | Generada por el caso que confirma la operación y guardada en misma transacción | Actor derivado de sesión; contexto Node/Edge confiable, nunca body actorId libre |
| Token/consentimiento/idempotencia/outbox | Caso de captación y transacción única | Hashes/leases y dedupe continúan; un solo escritor para ese comando |

La capa SQL no debe confiar en un UUID de actor o IP suministrados desde React. Node puede transmitir contexto autenticado a una RPC privada; un cliente directo exige derivar `auth.uid()` validado y comprobar sesión/permisos dentro de la operación. En lecturas anónimas no inventar actor IAM. IP/UA deben provenir de headers confiables sanitizados; los registros existentes usan AsyncLocalStorage y `insertarAuditoria`. Una RPC tendría que recibir ese contexto por un canal de confianza o resolverlo en gateway, sin permitir suplantación. Logs de plataforma no sustituyen auditoría funcional.

Se conservan bajas lógicas/histórico; no copiar fixtures sobre la BD compartida ni poner triggers que activen correos ante cualquier UPDATE. Concurrencia Serializable puede fallar legítimamente: resultado 409/reintento explícito según contrato, borrador intacto; no reintento automático de toda operación externa no idempotente. RPC no permite mantener una transacción entre dos llamadas HTTP; si una escritura requiere atomicidad debe entrar completa en un solo comando.

### Archivos, avatares e integraciones

Los bytes ya están en Storage, pero carga segura y asociación no son una operación ACID con Postgres. Patrón actual de avatar: autorizar+comprobar versión→normalizar/subir/verificar fuera de transacción→revalidar permiso y versión→asociar+auditar. Ante fallo se conserva foto anterior; puede quedar un objeto sin referencia, que no se elimina globalmente. Mantener nombres UUID, `upsert:false`, límites/tipo real/dimensiones y referencias anteriores. No almacenar URLs firmadas temporales en `avatar_url`.

La lectura privada actual entrega base64 autorizado por lote, no URLs firmadas. Firmarlas puede reducir proxy/expansión base64, pero añade ventana de acceso hasta expiración aunque se revoque permiso; para revocación estricta inmediata conviene conservar proxy. Nunca convertir el bucket de avatares en público. No hacer N consultas SQL por avatar ni incluir URLs firmadas en logs/auditoría/caché compartida.

`sharp`/libvips realiza trabajo real que no sustituye una política MIME de bucket ni una transformación de presentación. Trasladarlo exigiría una implementación/proveedor alternativo con pruebas contra formatos falsos, bombas de píxeles, orientación, transparencia y metadatos. No se recomienda en esta propuesta. `argon2` nativo también permanece: ni npm ni Deno garantizan que su binario Node sea utilizable en Supabase Edge; una alternativa WASM no está aprobada ni certificada en CPU/memoria.

El transporte SMTP465 y la composición segura ya están en Edge. Mantener destinatarios y remitente en servidor, HTML escapado, texto plano, Reply-To validado y claves privadas. El outbox no equivale a recepción: `aceptado` por SMTP no demuestra bandeja, y corte de red tras DATA es ambiguo. Conservar `ambiguo` sin reenviar automáticamente; Message-ID estable ayuda a investigar, no garantiza deduplicación del proveedor. Los eventos cancelados/bloqueados requieren su tratamiento actual. Cron/Queues no solucionan ese último tramo.

No hay exportador funcional servido identificado. Si se solicita, una exportación grande debería paginar/streaming o ejecutarse como job de operador con resultado privado acotado; no cargar todo en React ni en una Edge de memoria limitada. El backup y los instrumentos de migración permanecen separados del proceso web.

## 6. Compatibilidad y límites oficiales

Todas las fuentes de esta sección se consultaron el **06/11/2026**. Los números describen oferta pública, no la configuración contratada de Correas Center. No se cambió plan ni facturación. Las conclusiones del proyecto son inferencias a partir de estas fuentes y del código, no resultados de un despliegue experimental.

| Aspecto | Hecho verificado y fuente oficial | Consecuencia para Correas Center |
|---|---|---|
| Runtime | Edge usa Deno/TypeScript; admite módulos npm y APIs Node compatibles. [Runtime](https://supabase.com/docs/guides/functions), [dependencias](https://supabase.com/docs/guides/functions/dependencies) | Reutilizar TS puro/contratos no equivale a arrancar Fastify completo ni cargar addons nativos. No se fija una versión exacta del Deno desplegado sin comprobar runtime |
| CPU/memoria/duración |256 MB, 2 s de CPU por request excluyendo I/O; worker: 150 s Free / 400 s Paid; espera sin respuesta: 150 s. Bundle de 20 MB con CLI local / 5 MB por API/dashboard. `sharp`/libvips multihilo no admitidos; SMTP 25/587 bloqueados. [Límites](https://supabase.com/docs/guides/functions/limits) | Mantener sharp en Node. Esperar120 s a Auth no es un uso conveniente aunque quepa en wallclock. SMTP 465 existente no necesita copiar configuración antigua |
| Background | `waitUntil` sigue limitado por vida/CPU/memoria del worker. [Background tasks](https://supabase.com/docs/guides/functions/background-tasks) | No es cola durable ni reemplaza outbox/reclamación/recuperación |
| Prisma | Guía Supabase usa `PrismaPg`; Prisma documenta Deno Deploy con v7 y adaptador Postgres. [Supabase/Prisma](https://supabase.com/docs/guides/database/prisma), [Prisma/Deno](https://www.prisma.io/docs/orm/v7/prisma-client/deployment/edge/deploy-to-deno-deploy) | Compatibilidad conceptual, **no certificación de Prisma 7.10.0 generado aquí en Supabase Edge**. Requiere piloto de bundle/imports/driver/TLS/transacción. No añadir Accelerate/Prisma Postgres por conveniencia |
| Drivers/pooling | Backend persistente: directo o session pooler 5432. Función efímera: transaction pooler 6543; shared transaction no prepared statements ni estado de sesión entre transacciones. [Conexiones](https://supabase.com/docs/guides/database/connecting-to-postgres) | Actual Node y Edge SMTP validan 5432/CA. Cambiar puerto exige adaptar configuración y probar driver/locks; no cambiarlo como parte de este informe. En Prisma 7 adapter-pg comprobar comportamiento real del driver, no copiar un parámetro de motores anteriores sin prueba |
| Pool total | Cada proceso Node permite 5 conexiones runtime y 3 Auth; Edge de correo actual crea pg.Client y lo cierra por invocación | Máximos locales no son consumo instantáneo ni máximo del proyecto. Réplicas Node+workers Edge+API+Auth comparten capacidad. Limitar concurrencia, cerrar clientes y medir espera/adquisición/SQL por separado |
| Cron | Programa SQL/RPC o HTTP; recomendado no más de 8 jobs concurrentes y 10 min/job. [Cron](https://supabase.com/docs/guides/cron) | Cron despierta consumidor; no confirma por sí mismo SMTP ni sustituye leases. Verificar extensión/historial y disponibilidad reales antes de habilitar |
| Queues | Cola Postgres durable pgmq; entrega exclusiva dentro de ventana de visibilidad. [Queues](https://supabase.com/docs/guides/queues) | No garantiza correo exactamente una vez. Outbox existente ya ofrece cola: no recomendar una segunda por moda. Si se usa pgmq, evento se encola en la misma transacción y se migra un único mecanismo |
| Regiones/coldstarts | Edge se ubica cerca del llamante; puede elegirse región. Trabajo intensivo BD puede convenir junto a BD; arranques fríos posibles. [Regiones](https://supabase.com/docs/guides/functions/regional-invocation), [runtime](https://supabase.com/docs/guides/functions) | No prometer menor latencia. Medir región real de BD/host/Edge y respuesta `x-sb-edge-region`; forzar región reduce failover automático. Ubicación del usuario no implica cercanía a BD |
| Data API | Grants y RLS son capas distintas; funciones pueden tener EXECUTE público por defecto. [Seguridad API](https://supabase.com/docs/guides/api/securing-your-api), [funciones SQL](https://supabase.com/docs/guides/database/functions) | No exponer esquemas operativos enteros. Revocar EXECUTE de PUBLIC y grants directos explícitamente, fijar search_path y revisar propietario. Una view normal no demuestra que respete RLS; considerar security_invoker |
| Auth/sesiones | Auth tiene JWT+refresh; controles avanzados de duración/inactividad/sesión única son Pro+. [Sesiones](https://supabase.com/docs/guides/auth/sessions) | No equivalen automáticamente a los 15 min+huella+revocación IAM. El valor por defecto de Auth no es límite del portal. Permisos en JWT pueden estar desactualizados |
| PKCE/browser | PKCE requiere conservar verifier y canjear code; el modelo SSR estándar necesita acceso browser a sus tokens. [PKCE](https://supabase.com/docs/guides/auth/sessions/pkce-flow), [guía avanzada](https://supabase.com/docs/guides/auth/server-side/advanced-guide) | No reemplazar cookie HttpOnly por SDK estándar suponiendo seguridad equivalente. Recuperación completa en 4175 sigue pendiente |
| Auth/límites | Los endpoints Auth tienen límites específicos; proveedor de email integrado limita a 2/h y no es solución de correo comercial. [Rate limits](https://supabase.com/docs/guides/auth/rate-limits) | El SMTP de E6/E7 es flujo separado; no trasladar correo comercial a Auth ni tocar su configuración en este estudio |
| Storage | Bucket privado requiere autorización o URL firmada temporal; bucket público no autoriza upload. Políticas por acción; upsert necesita permisos extra. Free limita tamaño global a 50 MB. [Buckets](https://supabase.com/docs/guides/storage/buckets/fundamentals), [políticas](https://supabase.com/docs/guides/storage/security/access-control), [límites](https://supabase.com/docs/guides/storage/uploads/file-limits) | Conservar límites propios de 8 MiB / 2 MiB y denegación de carga desde el navegador; no subirlos al máximo de plataforma. SignedURL es capacidad temporal compartible, no garantía de sesión viva |
| Transformación Storage | ImageResizing está disponible en Pro+ para servir variantes. [Transformaciones](https://supabase.com/docs/guides/storage/serving/image-transformations) | No demuestra equivalencia de validación/normalización de ingesta sharp; introduce consumo adicional, no retirar procesador Node |
| Backups | Backups de BD no incluyen binarios de Storage. [Backups](https://supabase.com/docs/guides/platform/backups) | Copia de BD, objetos y manifiesto y restore aislado son obligatorios, también en Pro/PITR |

### Dependencias concretas del paquete

`deploy/runtime/package.json` fija Node `>=24 <25`, Prisma/client/adapter-pg7.10.0, pg8.23.0, supabase-js2.118.0, sharp0.34.5, argon20.45.1, Fastify5.12.5 y jose6.2.12, entre otras dependencias y overrides exactos. Los rangos del package raíz no sustituyen ese manifest/lock. No se actualizaron. Fastify/cookie/rate-limit/Swagger pertenecen a la entradaNode, no se copian en bloque aEdge. dotenv y scripts de arranque no se convierten en secretos Edge automáticamente.

Prisma usa dos clientes generados (local/operativo), adaptadorpg y SQL parametrizado. Los tipos/DTO/entidades sin dependencias de Node pueden reutilizarse; los imports de `argon2` desde casos IAM y los de sharp/AsyncLocalStorage/fs/child_process obligan a separar bordes antes de portar. Node-argon2 es un binding nativo con binarios por plataforma: [repositorio oficial](https://github.com/ranisalt/node-argon2). No hay equivalencia Edge validada. Linux debe instalar nativas para su arquitectura/libc; copiar node_modules deWindows continúa descartado.

El build genera `release/plesk/public` y backend privado. `prisma7.config.ts` permanece. Hoy `configurarAuth` y `conexionOperativa` rechazan production en ensayo; un híbrido no levanta estas restricciones. Configurar arranque real/Passenger/TLS/rutas/api/fallback enPlesk sigue siendo una dependencia antes de publicar. El HTML inicial/SEO no se convierte enSSR por trasladar JSON aEdge.

### Costes: comparación verificable, no presupuesto del proyecto

| Concepto | Free | Pro pertinente |
|---|---|---|
| Base mensual | USD 0 | DesdeUSD 25/mes |
| Base de datos |500 MB; CPU compartida/500 MBRAM |8 GB disco/proyecto; excesoUSD 0,125/GB |
| Auth |50.000 MAU |100.000 MAU; excesoUSD 0,00325/MAU |
| Storage |1 GB |100 GB; excesoUSD 0,0213/GB |
| Egress / cached |5 GB/5 GB |250 GB/250 GB; excesoUSD 0,09/0,03porGB |
| Edge invocaciones |500.000 |2millones; excesoUSD 2/millón |
| Continuidad/backup | Pausa tras 1 semana inactivo | Backups diarios 7d; crédito de compute USD 10cubre un Micro |

Fuentes de precio: [planes](https://supabase.com/pricing), [invocaciones](https://supabase.com/docs/guides/functions/pricing). Micro público:USD 10/mes,1 GBRAM,60 conexiones directas / 200 pooler; crédito no cubre un número ilimitado de proyectos. Otros compute/addons/transformaciones, SMTP, copias, impuestos y hosting Node pueden añadir coste. No se supone plan actual ni consumo disponible.

Presupuestar con: plan + compute adicional + exceso de BD/objetos/egress/invocaciones + SMTP + hosting residual + operación. Un job cada 15 s genera aproximadamente 172.800 despertares en 30 días; cada 60 s: 43.200, **antes de contar envíos y funciones adicionales**. Es una estimación aritmética, no recomendación de activar más frecuencia. Cron SQL consume BD aunque no facture una invocación Edge; invocar Edge vacía también consume cuota. Agrupar lectura de pendientes y no despertar innecesariamente debe medirse frente al retraso aceptable del correo.

Un RPC no añade necesariamente almacenamiento nuevo ni baja el coste de Node: ejecuta más composición/JSON en Postgres y puede competir con guardados. Acceso directo público ahorra el paso por Node pero aumenta exposición/egress/solicitudes hacia Supabase. Storage ya sirve público directo, asíque no atribuirle un ahorro nuevo. Un pool reduce conexiones ocupadas, no el tiempo SQL ni el número deconsultas automáticamente. No recomendar índices, plan mayor ni cambio de proveedor sin perfil y consentimiento.

### Cambios de plataforma relevantes detectados

Se consultó el índice oficial [changelog](https://supabase.com/changelog.md); al rechazar la herramientaweb elcontent-type Markdown se recuperó como texto público sin acceder a configuración privada. Se revisaron dos avisos pertinentes: [CLI 3, 04/11/2026](https://supabase.com/changelog/supabase-cli-v3) cambia destino por defecto y confirmaciones de operaciones remotas; cualquier CI nuevo debe fijar versión/destino y probarlo antes de adoptar comandos. [Cifrados TLS, 12/10/2026](https://supabase.com/changelog/cbc-tls-ciphers-deprecated) anuncia retirada de CBC antiguos desde 10/11/2026 en APIs HTTP, no conexiones Postgres. Verificar clientes/hosting actualizados en E9; nunca desactivar TLS para acomodarlos. No se actualizóCLI, Postgres ni SDK.

## 7. Rendimiento y pruebas que decidirían la conveniencia

No hay mediciones nuevas en este trabajo documental. Se conservan el cierre medido y humano de C85-1 y las mejoras de peticiones y capacidades de CMS. No se extrapolan a todo el portal ni a todas las vistas públicas. Los históricos de 31 segundos, sondeos con límite de 30 segundos y pico observado de tres minutos no se convierten en una causa demostrada. La captura disponible sigue siendo necesaria cuando reaparezca. Comparar Vite con el frontend compilado local distingue condiciones de entorno: no acredita una mejora de código ni compatibilidad con Plesk.

Para el piloto: misma empresa y versión de contenido, cliente, región, red, resoluciones y modalidad del frontend. Comparar Node actual→BD, Node→RPC y navegador→RPC separadamente. No comparar Vite frío con un build caliente. Propongo cinco primeras aperturas controladas y cinco navegaciones posteriores por variante; ampliar solo si la variabilidad impide decidir. Acordar ventana y presupuesto de peticiones antes de ejecutar. Distinguir primera apertura del navegador, worker Edge frío y conexión SQL nueva: recargar no permite controlar por sí solo el arranque en frío de la plataforma.

Medir descarga y ejecución de JavaScript, imágenes, waterfall, contenido útil y tabla completa, TTFB, tiempo Node, adquisición de conexión, SQL y construcción JSON, filas, bytes, errores y caché. Correlacionar con identificadores sintéticos, sin PII ni literales privados de SQL. Publicar muestras, rango y mediana; no presentar un percentil95 fiable a partir de cinco datos. Criterio inicial: igualdad funcional y ausencia de exposición o regresión. Aceptar la extracción solo si demuestra una reducción reproducible del componente que se pretende aliviar, o independencia de Node a coste aceptable. No fijar un porcentaje de mejora antes de la línea base.

No bastan un health200, menos peticiones, una animación de carga o ampliar timeouts. Cualquier futura RPC de escritura debe conservar las pruebas de72 y1000celdas, límites del contrato, conflictos, rollback, precisión decimal y auditoría. Eso no forma parte del piloto público ni reabre automáticamente el trabajo aprobado.

## 8. DDD, despliegue y recuperación

### Capas y contratos

- **Dominio:** conservar entidades, objetos de valor y reglas. No poner llamadas Auth o Storage en entidades ni dispersar procesos en triggers. Algunos casos IAM importan argon2: sus contratos se reutilizan, pero sus implementaciones no son TypeScript portable sin adaptación.
- **Aplicación:** conservar casos de uso y puertos. El piloto sustituiría un adaptador de lectura. Cada RPC representa una operación del contexto, no un repositorio universal. Si posteriormente se extrae un comando, se transfiere la responsabilidad completa y se retira el escritor anterior.
- **Infraestructura:** Prisma y pg siguen en Node. Se añadirían adaptadores RPC para las lecturas elegidas; se mantienen Auth, Storage y el ejecutor Edge privado de correo. No crear una función Edge que importe todo el backend.
- **Presentación:** mantener contratos HTTP, errores y estados. El público puede usar otro adaptador sin cambiar componentes administrativos o tablas técnicas. No enviar errores internos SQL al cliente.
- **Entre contextos:** CMS controla acceso público a detalles de Catálogo; Catálogo depende de empresa CRM; IAM autoriza los contextos y almacena auditoría; CRM obtiene responsables de IAM. Una proyección puede unirlos, sin conceder acceso general a sus esquemas.

### Migraciones y versionado coordinado propuestos

1. Mantener una autoridad DDL por objeto. Conservar prisma7.config.ts, esquemas local/operativo y registro operativo. No importar historial Prisma antiguo como aplicado. Outbox, funciones, políticas y grants requieren migraciones revisadas aunque no todos aparezcan en Prisma. No ejecutar db push o reset en la base compartida.
2. Expandir primero: RPC nueva versionada, permisos mínimos y contrato tipado. El consumidor actual continúa funcionando. Revisar bloqueos DDL y coordinar cualquier ventana antes de aplicar. Mantener v1 mientras se valida v2; evitar sobrecargas ambiguas de funciones.
3. Desplegar un adaptador Node compatible y comparar lecturas a tráfico acotado, sin mutaciones. Activar lectura directa solo tras aprobarla. Si se introduce caché pública, definir versión e invalidación; no cachear HTML o datos privados en CDN.
4. Para outbox, desplegar el ejecutor nuevo apagado y probarlo en aislado. Detener la reclamación antigua, comprobar leases y envíos en curso, y activar un único consumidor mediante autorización expresa. Nunca duplicar envíos para comparar implementaciones.
5. Contraer después: retirar grants y objetos que ya no tengan consumidores tras un periodo compatible. El piloto no requiere borrar columnas ni objetos Storage.

### Desarrollo local y CI/CD

Conservar PostgreSQL local y destino operativo remoto como modos explícitos. Usar datos sintéticos en bases aisladas, nunca registros vivos. Probar contratos, constraints, RPC y RLS con los roles efectivos anon, authenticated y backend, incluidos casos negativos. Deno y CLI local con dobles SMTP no prueban los límites cloud: un piloto remoto autorizado deberá verificar bundle, TLS, región y ejecución, con envío apagado.

No se encontró una carpeta .github con pipeline de CI en el árbol actual; no se afirma nada sobre automatizaciones externas no visibles. Propuesta: versiones fijadas, tipos, lint dirigido, contratos, SQL aislado y build offline con auditoría de paquete. Despliegue coordinado de DDL, Edge y Node mediante aprobaciones y credenciales de CI mínimas, sin secretos en artefactos. release/plesk conserva su separación public/server y queda sin backups ni herramientas administrativas.

### Observabilidad

Conservar el identificador de diagnóstico y la redacción de Node. Propagar un ID opaco a RPC, Edge y outbox; registrar ID de evento, fase, duración, resultado y recuentos. Excluir cuerpos, correos, contraseñas, Authorization, conexiones y URLs firmadas. Traducir conflictos a409 y errores esperados a400/403 según contrato. Guardar métricas separadas de adquisición de conexión, locks y consulta; no atribuir toda la espera a Auth o Supabase. Verificar retención y coste de logs según el plan, sin confundirlos con auditoría de negocio.

### Respaldos y reversión sin pérdida

scripts/backup-db.mjs usa pg_dump custom, checksum, índice y lectura hacia dispositivo nulo. Incluye los esquemas operativos y administrados seleccionados, pero usa --no-owner y --no-acl: **no es una copia de roles y grants**. Complementar con migraciones y políticas versionadas e inventario privado de roles y configuración. Nunca versionar credenciales. Los binarios de Storage necesitan copia independiente, tamaños, hashes, bucket, clave y correspondencia de referencias, con corte coordinado. La restauración integral aislada del respaldo definitivo de BD y Storage sigue pendiente. No restaurar un dump antiguo sobre la base activa para revertir código.

Revertir lecturas devuelve el adaptador a la API anterior y desactiva o revoca el contrato nuevo, sin tocar datos. Revertir programación detiene nuevas reclamaciones, deja finalizar leases conocidos y reconcilia aceptados, ambiguos y reintentables antes de recuperar el consumidor anterior sobre la misma cola. La reversión DDL debe conservar objetos compatibles si retirarlos dañaría eventos nuevos; preferir corrección hacia delante. Un respaldo actual protege frente a desastre, pero no es una reversión automática de una migración parcial. Nunca mantener Node y Edge como dos escritores simultáneos del mismo comando.

### Backend residual y hosting

Permanecerían Fastify y API privada, cookies y CSRF, IAM y sincronización, CRUD de los cuatro contextos, gamas, plantillas, uploads sharp, avatares, producción de outbox y captación actual salvo etapa opcional. Requieren Node 24 compatible, instalación limpia de dependencias nativas para Linux, arquitectura y libc, memoria para sharp/argon2, TLS saliente, pools y configuración privada, y arranque real del hosting. SMTP ya no necesita residir allí; el timer podría retirarse después de trasladar su consumidor.

Administración y Auth continuarían dependiendo de Node. Plesk sigue pendiente: proxy de API, raíz pública separada, HTTPS, modalidad de arranque y permisos del proceso. Reducir controladores no demuestra que baste menos RAM ni que se pueda utilizar un hosting gratuito. E9 conserva la validación integral real; E10 conserva el corte productivo.

## 9. Etapas propuestas, estimación y condiciones de aprobación

Son cuatro bloques de decisión, no nuevos entregables del plan vigente. Solo se integrarían en E8.5 mediante aprobación posterior; E9 conserva la validación real de hosting y E10 el corte. Jornada = 8 horas efectivas. Los rangos incluyen implementación, migraciones aditivas, pruebas y documentación del alcance indicado; excluyen esperas del propietario, contratación, Plesk y resolución de pendientes anteriores.

| Etapa | Candidatas y beneficio | Esfuerzo y dependencias | Aceptación y convivencia | Reversión |
|---|---|---|---|---|
| H1 · piloto de solo lectura | P01: categoría pública con marcas y atributos. Comparar RPC detrás de Node y acceso público directo en aislado |12–20h. Verificar región, plan, permisos, driver y publicación CMS; presupuesto acotado de consultas | Mismo DTO, estados, ausencia y errores; denegación de datos privados; orden y página correctos; medir hasta contenido útil. API actual disponible, sin mutaciones ni fixtures reales | Volver al adaptador anterior y revocar RPC; sin restaurar datos |
| H2 · lecturas seleccionadas y programación | P02/P05/P07 y detalles P03/P04/P06 justificados:24–44h. E03, reclamación y ejecutor:16–28h. Base compartida de observabilidad, configuración y CI:8–12h |48–84h. Después de H1 y selección de recursos. Exige RLS/grants revisados, cuota, Cron, SMTP y enlaces de ensayo correctos | Lecturas seleccionadas funcionan sin Node en aislado; igualdad de contratos y publicación. Un consumidor de cola, leases, fallos y ambigüedad comprobados. Despachos siguen apagados hasta autorización; administración conserva Node | Bandera de lectura y consumidor anterior único tras reconciliar; mismas filas y eventos |
| H3 · captación independiente, opcional | R07–R09: contacto y solicitud/confirmación/baja mediante Edge+RPC. Permite entrada pública aunque Node esté caído |32–56h. Depende de H2, límites durables, tokens, cifrado y transacción completa. No lo recomiendo como requisito inmediato para subir | Doble clic, idempotencia, privacidad, rollback y estados históricos equivalentes. Envíos reales solo autorizados. Cambiar un escritor por vez; ninguna transacción repartida entre llamadas React | Devolver entrada a Node sobre las mismas colas e IDs, sin importar datos ni reenviar aceptados |
| H4 · entrega privada adicional, condicionada | A04: URLs firmadas para avatares si su privacidad y ahorro lo justifican. Otras extracciones necesitan estudios independientes |8–16h solo para A04. IAM directo, I2, sharp y exportaciones pesadas quedan fuera de esta estimación | TTL, revocación, fallback, aislamiento de cuenta y ahorro de bytes medidos. Cookie HttpOnly se conserva | Volver al proxy privado; las referencias permanentes no cambian |

**Primera decisión recomendada: H1,12–20h (1,5–2,5 jornadas).** Si resulta favorable y se aprueba H2 completo:60–104h (7,5–13 jornadas) acumuladas. Con H3 opcional:92–160h (11,5–20 jornadas). Incluyendo A04 de H4:100–176h (12,5–22 jornadas). Ninguna cifra incluye I2 ni una nueva arquitectura de sesión. Si H1 no acredita beneficio aceptable y seguridad, detener la extracción pública y conservar la arquitectura actual; la inversión queda limitada al piloto.

El esfuerzo bajo de una fila B presupone la base segura de H1; no es el coste de abrir Data API desde cero. No se necesita reemplazar outbox por Queues para programar su consumidor. Es posible aprobar solo H1 o priorizar el despacho, sin aceptar todas las etapas. No deben sumarse los rangos por familia de la matriz: contienen trabajo compartido.

## 10. Rutas dependientes de Node y decisiones necesarias

| Grupo real de rutas/consumos | Hoy | Tras recomendación H1/H2 si se aprueba |
|---|---|---|
| `/api/iam/{autenticacion,sesion,sesion/cerrar,recuperacion,recuperacion/completar}` | Node+Auth; modos según configuración | Siguen en Node; sin SDK privado directo |
| `/api/portal/iam/*`, `/api/portal/inicio` | Node+BD/Auth/Storage | Siguen en Node |
| `/api/portal/catalogo/*`, `/api/portal/cms/*`, `/api/portal/crm/*` | Node+BD, incluidas cargas de imágenes, gamas y asociaciones | Siguen en Node; sin CRUD directo |
| `/api/publico/catalogo/{categorias,productos,marcas,industrias,servicios}`, detalles y `categorias/:id/gama` | Node compone consulta | Consumidores seleccionados podrían usar RPC directa; URLs API anteriores seguirían requiriendo Node si se conservan como compatibilidad |
| `/api/publico/cms/*`, `/api/publico/vista`, `/api/publico/commercial/{empresa,sucursales}` | Node | Misma candidatura condicionada a equivalencia y filtros CMS |
| `/api/publico/commercial/{contactos,suscripciones,suscripcion/*}` | Node para entrada/confirmación/baja | Siguen en Node en H2; solo H3 cambiaría esa entrada |
| `functions/v1/send-contact-email`, `functions/v1/send-crm-email` | Edge ya envía, pero Node debe suministrar evento/lease | La programación propuesta permitiría consumir pendientes sin Node; conservar autenticación privada |
| GET Storage público de imágenes | Ya independiente de Node | Sin beneficio nuevo por atribuir; Node carga/asocia |
| Avatares privados y rutas locales `/api/public/*/imagenes` de compatibilidad | Proxy Node cuando ese adaptador/path se utiliza | El proxy actual permanece; una URL firmada válida podría funcionar sin Node hasta su TTL; su renovación, no |
| HTML/JS/CSS compilados | Archivos estáticos, hosting configurable | Pueden servirse sin Node, pero las páginas con API actual no tendrán contenido útil completo si Node cae |

**Decisiones del propietario antes de implementar:**

1. ¿Autorizar únicamente H1 de lectura pública, con criterio de detenernos si no aporta mejora/independencia a coste aceptable? Es mi primera recomendación. No hace falta decidir el traslado de IAM para ese piloto.
2. Para H2, elegir si el objetivo prioritario es independencia de lecturas públicas o del despacho pendiente. Acordar retraso tolerable de cola antes de elegir frecuencia; modo prueba/despacho apagado siguen vigentes. Activación comercial real requiere autorización separada.
3. Antes de presupuesto cerrado: confirmar plan, compute, región del proyecto y consumo real mediante lectura de panel autorizada; si se necesita un entorno adicional con coste, decidirlo antes de crearlo. No se presupone Pro contratado.
4. Si alguna vez se priorizan accesos privados directos: aceptar primero un diseño de sesión que conserve HttpOnly/revocación o explicite un diferencial aceptado. La presente propuesta **no recomienda ni solicita aprobar I2**, ni cambiar la política de login.
5. Solo si se considera A04: decidir si vale una ventana breve de URL firmada posterior a la revocación. Si se exige revocación inmediata, mantener proxy.

No se necesita una decisión nueva sobre roles, marcas, gamas, contenido, destinatarios o comportamiento comercial para el análisis. Los bloqueos reales previos a publicación siguen: seguridad/expiración remota, recorrido completo de recuperación en 4175, restauración aislada del corte definitivo de BD y Storage, compatibilidad Linux/Plesk/HTTPS/arranque, activación de producción controlada y mediciones pendientes. El pico de tres minutos ni se explica ni se da por resuelto; instrumentación preservada. C85 y otras aprobaciones no se convierten en aprobación de esta arquitectura.

## 11. Inventario trazable de casos de uso y fuentes locales

El siguiente anexo se obtiene del árbol actual `src/backend/contexts`, excluyendo tests y clientes generados. Enumera archivos, **no afirma que cada archivo sea una operación HTTP independiente**: `datos-*`, validadores y auxiliares se distinguen; las composiciones y tablas anteriores definen la responsabilidad real. Complementa la matriz, no crea propuestas adicionales.

### catalog-management

- `src/backend/contexts/catalog-management/application/use-cases/asignaciones-atributo/`: `activar-asignacion-atributo`, `crear-asignacion-atributo`, `editar-asignacion-atributo`, `eliminar-asignacion-atributo`, `inactivar-asignacion-atributo`, `listar-asignaciones-atributo`, `obtener-asignacion-atributo`.
- `src/backend/contexts/catalog-management/application/use-cases/asignaciones-industria/`: `activar-asignacion-industria`, `crear-asignacion-industria`, `editar-asignacion-industria`, `eliminar-asignacion-industria`, `inactivar-asignacion-industria`, `listar-asignaciones-industria`, `obtener-asignacion-industria`.
- `src/backend/contexts/catalog-management/application/use-cases/asignaciones-marca/`: `activar-asignacion-marca`, `crear-asignacion-marca`, `editar-asignacion-marca`, `eliminar-asignacion-marca`, `inactivar-asignacion-marca`, `listar-asignaciones-marca`, `obtener-asignacion-marca`.
- `src/backend/contexts/catalog-management/application/use-cases/atributos-tecnicos/`: `activar-atributo-tecnico`, `crear-atributo-tecnico`, `editar-atributo-tecnico`, `eliminar-atributo-tecnico`, `inactivar-atributo-tecnico`, `listar-atributos-tecnicos`, `obtener-atributo-tecnico`, `reordenar-atributo-tecnico`.
- `src/backend/contexts/catalog-management/application/use-cases/auditoria/`: `registrar-lectura-catalogo`, `registrar-lectura-gamas`.
- `src/backend/contexts/catalog-management/application/use-cases/autorizacion/`: `obtener-capacidades-catalogo`.
- `src/backend/contexts/catalog-management/application/use-cases/categorias/`: `activar-categoria`, `consultar-categorias`, `crear-categoria`, `editar-categoria`, `eliminar-categoria`, `gestionar-marcas-categoria`, `inactivar-categoria`, `listar-categorias`, `obtener-categoria`, `reordenar-categoria`.
- `src/backend/contexts/catalog-management/application/use-cases/columnas-gama/`: `activar-columna-gama`, `crear-columna-gama`, `editar-columna-gama`, `eliminar-columna-gama`, `inactivar-columna-gama`, `mover-columna-gama`, `reordenar-columna-gama`.
- `src/backend/contexts/catalog-management/application/use-cases/filas-gama/`: `activar-fila-gama`, `crear-fila-gama`, `editar-fila-gama`, `eliminar-fila-gama`, `inactivar-fila-gama`, `mover-fila-gama`, `reordenar-fila-gama`.
- `src/backend/contexts/catalog-management/application/use-cases/gamas/`: `activar-gama-categoria`, `crear-gama-categoria`, `editar-gama-categoria`, `eliminar-gama-categoria`, `inactivar-gama-categoria`, `listar-gamas-producto`, `obtener-gama-categoria`, `obtener-gama-por-categoria`.
- `src/backend/contexts/catalog-management/application/use-cases/grupos-columnas-gama/`: `activar-grupo-columna-gama`, `crear-grupo-columna-gama`, `editar-grupo-columna-gama`, `eliminar-grupo-columna-gama`, `inactivar-grupo-columna-gama`, `mover-grupo-columna-gama`, `reordenar-grupo-columna-gama`.
- `src/backend/contexts/catalog-management/application/use-cases/grupos-filas-gama/`: `activar-grupo-fila-gama`, `crear-grupo-fila-gama`, `editar-grupo-fila-gama`, `eliminar-grupo-fila-gama`, `inactivar-grupo-fila-gama`, `mover-grupo-fila-gama`, `reordenar-grupo-fila-gama`.
- `src/backend/contexts/catalog-management/application/use-cases/industrias/`: `activar-industria`, `crear-industria`, `editar-industria`, `eliminar-industria`, `inactivar-industria`, `listar-industrias`, `obtener-industria`, `reordenar-industria`.
- `src/backend/contexts/catalog-management/application/use-cases/marcas/`: `activar-marca`, `crear-marca`, `editar-marca`, `eliminar-marca`, `inactivar-marca`, `listar-marcas`, `obtener-marca`, `reordenar-marca`.
- `src/backend/contexts/catalog-management/application/use-cases/plantillas-gama/`: `copiar-gama-categoria`, `copiar-gama-desde-plantilla`, `obtener-plantilla-gama`, `quitar-plantilla-gama`, `seleccionar-plantilla-gama`.
- `src/backend/contexts/catalog-management/application/use-cases/productos/`: `activar-producto`, `crear-producto`, `editar-producto`, `eliminar-producto`, `gestionar-marcas-producto`, `inactivar-producto`, `listar-productos`, `obtener-producto`, `reordenar-producto`.
- `src/backend/contexts/catalog-management/application/use-cases/publico/`: `leer-categorias`, `leer-detalle-producto`, `leer-gama-categoria`, `leer-industrias`, `leer-marcas`, `leer-productos`, `leer-servicios`, `leer-soluciones`.
- `src/backend/contexts/catalog-management/application/use-cases/servicios/`: `activar-servicio`, `crear-servicio`, `editar-servicio`, `eliminar-servicio`, `inactivar-servicio`, `listar-servicios`, `obtener-servicio`, `reordenar-servicio`.
- `src/backend/contexts/catalog-management/application/use-cases/tipos-atributo/`: `activar-tipo-atributo`, `crear-tipo-atributo`, `editar-tipo-atributo`, `eliminar-tipo-atributo`, `inactivar-tipo-atributo`, `listar-tipos-atributo`, `obtener-tipo-atributo`, `reordenar-tipo-atributo`.
- `src/backend/contexts/catalog-management/application/use-cases/valores-gama/`: `guardar-valores-gama`.

### commercial

- `src/backend/contexts/commercial/application/use-cases/autorizacion/`: `obtener-capacidades-crm`.
- `src/backend/contexts/commercial/application/use-cases/contactos/`: `archivar-contacto`, `crear-contacto`, `eliminar-contacto`, `listar-contactos`, `marcar-contacto-respondido`, `obtener-contacto`.
- `src/backend/contexts/commercial/application/use-cases/empresas/`: `activar-empresa`, `crear-empresa`, `editar-empresa`, `eliminar-empresa`, `inactivar-empresa`, `listar-empresas`, `obtener-empresa`.
- `src/backend/contexts/commercial/application/use-cases/leads/`: `asignar-responsable-lead`, `calificar-lead`, `crear-lead`, `descartar-lead`, `eliminar-lead`, `listar-leads`, `obtener-lead`.
- `src/backend/contexts/commercial/application/use-cases/publico/`: `cambiar-suscripcion`, `leer-empresa`, `leer-sucursales`, `recibir-contacto`, `recibir-suscripcion`, `validar-captacion`.
- `src/backend/contexts/commercial/application/use-cases/sucursales/`: `activar-sucursal`, `crear-sucursal`, `editar-sucursal`, `eliminar-sucursal`, `inactivar-sucursal`, `listar-sucursales`, `obtener-sucursal`.
- `src/backend/contexts/commercial/application/use-cases/suscriptores/`: `activar-suscriptor`, `crear-suscriptor`, `desuscribir-suscriptor`, `editar-suscriptor`, `eliminar-suscriptor`, `inactivar-suscriptor`, `listar-suscriptores`, `obtener-suscriptor`.

### content-management-system

- `src/backend/contexts/content-management-system/application/use-cases/autorizacion/`: `obtener-capacidades-cms`.
- `src/backend/contexts/content-management-system/application/use-cases/configuracion-sitio/`: `cambiar-actividad-configuracion-sitio`, `crear-configuracion-sitio`, `datos-configuracion-sitio`, `editar-configuracion-sitio`, `listar-configuracion-sitio`, `obtener-configuracion-sitio`.
- `src/backend/contexts/content-management-system/application/use-cases/contenidos-registro/`: `activar-contenido-registro`, `crear-contenido-registro`, `datos-contenido-registro`, `editar-contenido-registro`, `eliminar-contenido-registro`, `inactivar-contenido-registro`, `listar-contenidos-registro`, `obtener-contenido-registro`, `reordenar-contenido-registro`.
- `src/backend/contexts/content-management-system/application/use-cases/contenidos-seccion/`: `activar-contenido-seccion`, `crear-contenido-seccion`, `datos-contenido-seccion`, `editar-contenido-seccion`, `eliminar-contenido-seccion`, `fijar-visibilidad-contenido-seccion`, `inactivar-contenido-seccion`, `listar-contenidos-seccion`, `obtener-contenido-seccion`, `reordenar-contenido-seccion`.
- `src/backend/contexts/content-management-system/application/use-cases/elementos-footer/`: `activar-footer-elemento`, `crear-footer-elemento`, `datos-footer-elemento`, `editar-footer-elemento`, `eliminar-footer-elemento`, `fijar-visibilidad-footer-elemento`, `inactivar-footer-elemento`, `listar-elementos-footer`, `obtener-footer-elemento`, `reordenar-footer-elemento`.
- `src/backend/contexts/content-management-system/application/use-cases/items-menu/`: `activar-menu-item`, `crear-menu-item`, `datos-menu-item`, `editar-menu-item`, `eliminar-menu-item`, `inactivar-menu-item`, `listar-items-menu`, `obtener-menu-item`, `reordenar-menu-item`.
- `src/backend/contexts/content-management-system/application/use-cases/menus/`: `activar-menu`, `consultar-menus`, `crear-menu`, `datos-menu`, `editar-menu`, `eliminar-menu`, `fijar-visibilidad-menu`, `inactivar-menu`, `listar-menus`, `obtener-menu`, `reordenar-menu`.
- `src/backend/contexts/content-management-system/application/use-cases/metadata-seccion/`: `obtener-metadata-seccion`, `reemplazar-metadata-seccion`.
- `src/backend/contexts/content-management-system/application/use-cases/pasos-wizard/`: `activar-paso-wizard`, `crear-paso-wizard`, `datos-paso-wizard`, `editar-paso-wizard`, `eliminar-paso-wizard`, `inactivar-paso-wizard`, `listar-pasos-wizard`, `obtener-paso-wizard`, `reordenar-paso-wizard`.
- `src/backend/contexts/content-management-system/application/use-cases/publico/`: `leer-configuracion`, `leer-footer`, `leer-menus`, `leer-pasos-wizard`, `leer-registros`, `leer-secciones`, `obtener-vista-publica`.
- `src/backend/contexts/content-management-system/application/use-cases/registros-cms/`: `activar-registro-cms`, `crear-registro-cms`, `datos-registro-cms`, `editar-registro-cms`, `eliminar-registro-cms`, `inactivar-registro-cms`, `listar-registros-cms`, `obtener-registro-cms`, `reordenar-registro-cms`.
- `src/backend/contexts/content-management-system/application/use-cases/tipos-seccion/`: `activar-tipo-seccion`, `cambiar-claves-tipo-seccion`, `crear-tipo-seccion`, `datos-tipo-seccion`, `editar-tipo-seccion`, `eliminar-tipo-seccion`, `inactivar-tipo-seccion`, `listar-tipos-seccion`, `obtener-tipo-seccion`, `reordenar-tipo-seccion`.

### identity-access-management

- `src/backend/contexts/identity-access-management/application/use-cases/auditoria/`: `listar-auditoria`, `registrar-lectura-iam`.
- `src/backend/contexts/identity-access-management/application/use-cases/autorizacion/`: `exigir-permiso`.
- `src/backend/contexts/identity-access-management/application/use-cases/perfil/`: `avatares`, `mi-perfil`.
- `src/backend/contexts/identity-access-management/application/use-cases/permisos/`: `listar-permisos`, `obtener-permiso`.
- `src/backend/contexts/identity-access-management/application/use-cases/roles/`: `activar-rol`, `asignar-permiso-rol`, `crear-rol`, `editar-rol`, `eliminar-rol`, `inactivar-rol`, `listar-roles`, `obtener-capacidades-roles`, `obtener-rol`, `retirar-permiso-rol`.
- `src/backend/contexts/identity-access-management/application/use-cases/sesiones/`: `cerrar-sesion`, `comprobar-sesion`, `iniciar-sesion`.
- `src/backend/contexts/identity-access-management/application/use-cases/usuarios/`: `administrar-usuarios`, `asignar-rol-usuario`, `listar-usuarios`, `obtener-usuario`, `retirar-rol-usuario`.

### Persistencia, herramientas y evidencia complementaria

- Esquemas: `prisma/schema.prisma` y `prisma/schema.operativo.prisma`; generadores offline `deploy/prisma-build.config.ts` / `deploy/prisma-operativo-build.config.ts`; configuración de migración conservada `prisma7.config.ts`.
- Migraciones Prisma encontradas: `20260925043331_inicial_cuatro_contextos`, `20260925054756_estado_asignaciones_iam`, `20261008185139_items_menu_nombre_categoria_orden`, `20261008212000_completar_items_menu`, `20261008212924_completar_items_menu`, `20261009015500_retirar_stats_contenido_registro`, `20261010023000_gamas_categoria_modelo`, `20261019000100_iam_identidades_supabase_desarrollo`, `20261025210000_categoria_marca_presentacion_gamas`, `20261103160000_imagen_grupo_fila`. No se ejecutaron.
- SQL operativo: `scripts/sql/agregar-permisos-industria-asignaciones.sql`, `scripts/sql/agregar-subenlaces-categorias-productos.sql`, `scripts/sql/completar-gamas-3vx-5vx.sql`, `scripts/sql/contenido-institucional-inicial.sql`, `scripts/sql/fase5-entrega3-identidades.sql`, `scripts/sql/fase5-entrega4-local-privilegios.sql`, `scripts/sql/fase5-entrega4-privilegios.sql`, `scripts/sql/fase5-entrega45-estructura.sql`, `scripts/sql/fase5-entrega45-evidencia-clasificacion.sql`, `scripts/sql/fase5-entrega45-relaciones-privilegios.sql`, `scripts/sql/fase5-entrega6-contacto-outbox.sql`, `scripts/sql/fase5-entrega7-crm-correos.sql`, `scripts/sql/fase85-c852-categoria-marca.sql`, `scripts/sql/fase85-imagen-grupo-fila.sql`, `scripts/sql/gama-correas-trapezoidales.sql`, `scripts/sql/permisos-gamas-api.sql`, `scripts/sql/reparar-secuencia-configuracion-sitio.sql`. Los SQL de contenido son herramientas operativas, no migraciones a repetir.
- Composición: `src/backend/composition/{componer-publicacion,inicio-portal}.ts`; compositores de los cuatro contextos, gamas y publicación CMS. Entrada `src/backend/app.ts`, arranque `main.ts`, diagnóstico `diagnostico-http.ts`, configuración `conexion-operativa.ts` / `seguridad-despliegue.ts`.
- Herramientas fuera del web: `scripts/backup-db.mjs`, `scripts/operativo-{entorno,inventario,corte,mapeo,preparar,provisionar,reclasificar,transferir,verificar}.ts`, `scripts/storage-{inventario,migrar,verificar,probar,cerrar-visual}.ts`, `scripts/sincronizar-auth*.ts`, `scripts/contacto-{despachar,provisionar,rotar-credenciales}.ts`, `scripts/crm-despachar.ts`, `scripts/migrar-{marcas-categoria,imagen-grupo-fila}.ts`; pruebas y scripts de integración histórica no son procesos web activos.
- Evidencia documental reutilizada: `FASE5-ENTREGABLE4.5.md`, `FASE5-ENTREGABLE5.md`, `FASE5-ENTREGABLE6.md`, `FASE5-ENTREGABLE7.md`, `FASE5-ENTREGABLE8.5.md`, `FASE5-ENTREGABLE8.5-ANALISIS-MEJORAS.md`, `PREPARACION-PLESK.md`, `scripts/RESPALDOS.md`, `CONTINUIDAD-CODEX.md`. Sus estados históricos se interpretan con las actualizaciones más recientes y las aprobaciones específicas del propietario.
- Pruebas existentes a reutilizar si se autoriza implementar: `scripts/verificar-guardado-masivo-gamas.mjs`, `verificar-consulta-categorias.mjs`, `verificar-marcas-categoria.mjs`, `verificar-avatares-v10.test.ts`, `verificar-hardening-http.test.ts`, `verificar-correo-contacto.test.ts`, `verificar-correo-crm.test.ts`, pruebas de aplicación/repositorios por contexto y capturas de demora. Su existencia no demuestra cobertura del nuevo destino: hacen falta pruebas de contrato/roles/RLS/runtime y comparación real antes de habilitarlo.
