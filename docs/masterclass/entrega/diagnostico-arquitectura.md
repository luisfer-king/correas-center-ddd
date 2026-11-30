# Diagnóstico final de arquitectura

Corte técnico original: 2026-10-23T10:39:50.935798-04:00 (America/La_Paz). Rama `feature/fase-5`.
Commit `49d781c1e5755d03e7765b4eaebfc9b8b3da5a7d`. Autor académico: Luis Fernando Camacho Ballivián.

## Actualización final: versiones y anexos para Classroom

Revisión documental: 2026-10-23T14:10:33.756679-04:00. Rama `feature/fase-5`, commit `49d781c1e5755d03e7765b4eaebfc9b8b3da5a7d`, sin cambios en archivos rastreados al inicio. Se conservaron los materiales y toda la entrega previa, incluidos sus archivos sin seguimiento. Antes de editar se respaldaron los 12 entregables existentes y las herramientas documentales modificables en `respaldo-revision-anexos-20261023-141033/`. El corte actual y las huellas de 1.705 archivos externos están en `_tmp/corte-revision-anexos.json`; los cortes anteriores se conservan como históricos.

El autor informa que existe un sitio publicado en Plesk y que sus exportaciones de Analytics son la línea base de demanda. Esa atribución de alojamiento es una declaración del autor, no una inspección técnica del servidor. Los PDF acreditan cifras de tráfico, no la arquitectura instalada en Plesk. La lectura actual de PREPARACION-PLESK.md y de la sección de límites de FASE5-ENTREGABLE4.5.md mantiene referencias al sitio existente y distingue la preparación futura de la nueva aplicación. `src/backend/conexion-operativa.ts` conserva el rechazo de producción; los adaptadores revisados identifican el ensayo operativo. No se encontró evidencia suficiente para afirmar que el código DDD del corte esté desplegado en Plesk. Esto no niega la existencia del sitio publicado ni bloquea la entrega académica.

Se aplican cuatro categorías: A, uso del sitio publicado (Analytics); B, implementación local (código contrastado); C, ensayos históricos documentados (con su alcance); D, propuestas todavía no verificadas. Se preservan las 619 sesiones totales y 618 sumadas por canal, y todos los supuestos/metas del autor. La bibliografía del PDF reemplaza el listado de documentos internos por los Anexos A y B efectivamente creados; la enumeración técnica útil pasa al Anexo A. Los registros originales no se modifican ni quedan certificados por sus síntesis.

Los anexos no incluyen rutas absolutas del equipo, credenciales, datos de clientes ni instrucciones sensibles de operación. Solo el Anexo A usa rutas relativas de código para trazabilidad. Se revisaron otra vez las fuentes de preparación Plesk, ensayo de datos, Storage, identidad/sesiones, persistencia de captación y correo para contrastar sus límites; no se repitieron pruebas ni operaciones de infraestructura.

La comprobación actual de formatos, consistencia y protección se registra en pendientes-cierre.md y `_tmp/verificacion-revision-anexos.json`. Las secciones siguientes conservan el diagnóstico técnico anterior y sus cortes históricos.

## Protección del proyecto y método (preparación anterior)

Se consultó el inventario de chats: ninguna otra tarea del proyecto estaba activa. La presencia de herramientas o procesos de servicio no se tomó como prueba de edición concurrente; no se detuvieron procesos. Al inicio no había cambios rastreados. Había 14 archivos sin seguimiento: cinco materiales académicos, cinco documentos de entrega y cuatro materiales de Analytics. No se modifican ni incorporan los originales al historial.

Se respaldaron las cinco versiones iniciales antes de editarlas en `respaldo-previo-20261023-103950/`. Se guardó corte Git y huellas de 1.705 archivos rastreados/materiales originales fuera de entrega en `_tmp/corte-inicial.json`, excluyendo archivos de secretos. La revisión no lee variables privadas ni realiza conexiones a BD, pruebas funcionales/carga, arranques, envíos, respaldo/restauración, despliegue o cambios Git. Solo se escriben documentos y herramientas aisladas dentro de entrega/.

No se localizó AGENTS.md mediante búsqueda de archivos del repositorio. Se aplicaron las instrucciones expresas de esta tarea y se leyeron README, continuidad e informes de fase. README incluye plantilla y árbol histórico; el código manda sobre afirmaciones de funcionalidad. No se usaron el sistema antiguo, archivos .bak/.antes-* ni compilados como fuente de comportamiento vigente.

## Fuentes académicas y de demanda

Consigna: Masterclass-Trabajo.pdf, página 1, leída completa. Confirma UNIOR, Dirección de Postgrado, Diplomado en Desarrollo de Aplicaciones Full Stack, gestión 2026 y docente David Morales Vega. Exige caso/uso, diagrama, tres a cinco decisiones y evolución por señales. Se utiliza únicamente esa denominación institucional, sin expandir siglas ni añadir logotipos.

Se consultaron los materiales locales Masterclass-Guia-del-producto.pdf, masterclass.pdf y masterclass.html. El conector GitHub permitió consultar README de rama v2 en DavidMoralesVega/tienda-microservicios-unior: blob SHA c998226bf4cea6f9a70c5fbc767d5ba3edfb321a. Referencia: https://github.com/DavidMoralesVega/tienda-microservicios-unior/blob/v2/README.md . No se ejecutó ni copió su arquitectura: se toma el criterio de justificar protocolos y piezas por problemas concretos. El acceso web de la revisión previa había fallado; en esta revisión quedó resuelto por el conector y no limita la entrega.

### Contraste de Analytics (versión publicada, anterior a la evolución analizada)

Los tres PDF reales en docs/GA tienen una página y período 1 de agosto–23 de octubre de 2026. Se contrastaron sus textos y se renderizan sus páginas para inspección. No se accedió a la cuenta. Resumen_Tiempor_Real.txt es un enlace de tiempo real, no una exportación histórica; no se usó como medición.

| Archivo original | Datos comprobados |
| --- | --- |
| Informe_panorámico.pdf | 470 usuarios activos, 464 nuevos, 48 s de interacción media por usuario activo; dos filas de vistas: 907 + 225 = 1.132. Es suma de filas mostradas, no una generalización a páginas no visibles. |
| Adquisición_de_tráfico_Grupo_de_canales_principal_de_la_sesión_(Grupo_de_canales_predeterminado).pdf | Total: 619 sesiones, 284 con interacción, 45,88 %, 36 s por sesión, 4,83 eventos por sesión, 2.991 eventos, 0 eventos clave. |
| Mismo informe, canales | Direct 295/47,66 %; Organic Search 293/47,33 %; Referral 16/2,58 %; Organic Social 7/1,13 %; AI Assistant 6/0,97 %; Unassigned 1/0,16 %. |
| Resumen_de_la_retención.pdf | 464 nuevos y 60 recurrentes. No se suman como usuarios únicos; no se deriva una tasa de retención. |

Las filas de canal suman 618, un valor menos que el total 619; los porcentajes mostrados suman 99,83 %. Se conserva la discrepancia de la fuente, sin atribuirla a redondeo ni inventar un canal. 619 / 84 fechas inclusivas = 7,369, aproximadamente 7,4 sesiones al día; el 23 de octubre puede estar incompleto.

“La demanda prevista de la nueva plataforma se estima a partir del tráfico histórico del sitio de Correas Center”. No se atribuyen esas mediciones a la nueva implementación. No se equiparan interacción y latencia; sesiones, vistas, eventos y consultas son distintas. Cero eventos clave no prueba ausencia de contactos o ventas. Los gráficos diarios no demuestran horas pico.

### Confirmaciones, estimaciones y metas

Confirmado por el autor: 8 personas del departamento industrial usan el portal según permisos, sin asumir rol administrador. Estimaciones autorizadas a 12 meses: 20–50 sesiones públicas/día; 100 en campaña; validación con 8 internos y 10 visitantes simultáneos; actividad lunes–viernes 08:00–12:00 y 14:00–18:00; 1–5 consultas por día laboral, 22–110/mes con 22 días, no necesariamente leads nuevos. Crecimiento de planificación: productos hasta 20 % anual, imágenes hasta 30 %; no son límites de aplicación. Inventario/espacio actuales no se inventan ni se cuentan por BD.

Metas pendientes de validar: API catálogo p95 ≤1 s; administración p95 ≤2 s con exclusiones; LCP ≤3 s; confirmación de captación tras persistencia; 95 % de avisos aceptados SMTP <5 min en condiciones habilitadas; primera respuesta en un día hábil; pérdida máxima propuesta 24 h y recuperación en un día hábil. Métodos y exclusiones figuran completos en el trabajo. No son resultados obtenidos. Medición mensual futura de auditoría/sesiones sin borrado automático. Hosting y costo se dimensionarán antes de desplegar, sin presupuesto ni disponibilidad inventados.

## Arquitectura encontrada

Una SPA React/TypeScript y una API Node/Fastify organizada como **monolito modular**, con dominio, aplicación, infraestructura y presentación por contexto. Los módulos se llaman dentro del proceso; no constituyen microservicios. Prisma 7/pg accede a una base PostgreSQL compartida. Hay relaciones y transacciones entre datos de varios contextos; los esquemas no implican autonomía de bases.

| Contexto | Responsabilidad y evidencia |
| --- | --- |
| IAM | Perfiles, usuarios, roles, permisos, sesiones y auditoría. `src/backend/contexts/identity-access-management/infrastructure/componer-iam.ts` |
| Catálogo | Productos, categorías, marcas, atributos, industrias, servicios y gamas. `src/backend/contexts/catalog-management/infrastructure/componer-catalogo.ts` y `componer-gamas.ts` en esa carpeta |
| CMS | Configuración, menús, footer, secciones, registros y wizard. `src/backend/contexts/content-management-system/infrastructure/componer-cms.ts` |
| Comercial/CRM | Empresa, sucursales, contactos, leads y suscriptores. `src/backend/contexts/commercial/infrastructure/componer-crm.ts` |

`src/backend/app.ts` compone los cuatro contextos y registra rutas. `src/backend/composition/componer-publicacion.ts` combina empresa/sucursales de CRM, oferta de Catálogo y presentación CMS. IAM aporta autorización y auditoría transversal. El modelo Empresa relaciona registros de varios contextos.

## Evidencia técnica y estado

| Afirmación respaldada por código | Archivos |
| --- | --- |
| SPA pública y portal, React Router, HTTP/JSON de mismo origen | `src/frontend/main.tsx`, `src/frontend/app/rutas.tsx`, `src/frontend/shared/api/cliente-http.ts`, `package.json` |
| API única Fastify; proxy local y arranque loopback | `src/backend/app.ts`, `src/backend/main.ts`, `vite.config.ts` |
| Persistencia local auth/public y operativa cc_iam/cc_catalogo/cc_cms/cc_crm/cc_comun | `prisma/schema.prisma`, `prisma/schema.operativo.prisma`, `src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.ts` |
| PostgreSQL remoto con CA/TLS y rol runtime limitado | `src/backend/conexion-operativa.ts`, `src/backend/app.ts` |
| Imágenes por puerto con disco local o Storage operativo | `src/backend/shared/imagenes/componer-almacen.ts`, `almacen-imagenes.ts`, `supabase-imagenes.ts` en esa carpeta |
| Cola de salida persistida, despacho Node y Edge SMTP | `src/backend/contexts/commercial/infrastructure/prisma-recepcion-contactos-publicos.ts`, `despachar-contactos.ts`, `despachar-crm.ts` en esa carpeta; `supabase/functions/send-contact-email/handler.ts`, `supabase/functions/send-crm-email/handler.ts` |
| Empaquetado y arranque candidatos para Plesk, no prueba de despliegue | `scripts/build-plesk.mjs`, `deploy/plesk/app.cjs`, `deploy/plesk/compat.cjs`, `deploy/nginx-api.conf.example`, `PREPARACION-PLESK.md` |

### Autenticación, autorización y auditoría

El proveedor local combina Argon2, JWT/jose y huellas SHA-256 de sesión. El remoto utiliza SupabaseIdentidades y SesionesSupabase, y comprueba además perfil activo, correspondencia de identidad y sesión IAM. Auth no sustituye permisos de negocio. Evidencia: `componer-iam.ts`, `supabase-identidades.ts`, `sesiones-supabase.ts`, `prisma-autorizacion.ts` y `exigir-permiso-en-transaccion.ts`, dentro de infraestructura IAM.

`src/backend/contexts/identity-access-management/presentation/seguridad-http.ts` configura HttpOnly, SameSite strict, Secure según HTTPS y cookie de 15 minutos; exige Origin y X-Portal-Request en escrituras protegidas. No prueba el plazo exacto remoto del proveedor. app.ts aporta sesión del portal, límites, cabeceras y redacción de logs. Los permisos se controlan en backend, con revalidación transaccional en escrituras; la interfaz no es la barrera de seguridad.

`insertar-auditoria.ts` en infraestructura IAM guarda actor, acción, entidad, cambios y contexto HTTP mediante la transacción recibida. Hay registros de lectura; no se certifica cobertura exhaustiva de cada operación. El historial no constituye Event Sourcing ni los logs técnicos equivalen a observabilidad distribuida completa. `src/backend/shared/infrastructure/lecturas-por-solicitud.ts` limita memoización a una solicitud; no sustituye autenticación ni comparte autorización indefinidamente.

### Archivos y notificaciones

Las imágenes se validan y normalizan con sharp, límites de tamaño/píxeles y UUID. BD guarda referencias; disco o Storage guarda binarios. No hay transacción atómica PostgreSQL/Storage: un guardado fallido puede dejar un objeto sin referencia; sustituir no elimina necesariamente el anterior. E5 documenta un bucket privado reservado, lo que no demuestra un gestor general de documentos privados terminado.

En operativo, contacto, lead y aviso pendiente se guardan juntos. El despachador reclama con lease y SKIP LOCKED y llama Edge por HTTPS con credencial privada. Edge consulta estado en PostgreSQL y usa SMTP/TLS 465. Hay reintentos y estado ambiguo para evitar reenvío ciego. Aceptación SMTP no acredita recepción en buzón. app.ts habilita procesamiento periódico solo mediante flags; no se activaron. E6/E7 describen ensayos previos y despacho general apagado: es evidencia histórica, no verificación remota actual.

`src/frontend/features/publico/presentation/integraciones-publicas.tsx` carga Analytics y Tawk.to condicionalmente. `src/shared/mapa-sucursal.ts` valida Google Maps. Las vistas públicas incluyen mapas y enlace WhatsApp: comunicaciones del navegador con terceros, no servicios internos ni disponibilidad certificada.

### Modos y despliegue

Los modos y puertos se resumen en la tabla siguiente. Frontend y API del ensayo operativo se ejecutan localmente; los servicios indicados son remotos. Evidencias: vite.config.ts, main.ts y lanzadores `scripts/iniciar-frontend*.mjs` y `scripts/iniciar-backend*.ts`. Son configuraciones leídas, no procesos comprobados hoy.

schema.prisma incluye un modelo local auth.users que no representa el Auth administrado. schema.operativo.prisma mapea los esquemas privados de negocio. conexion-operativa.ts exige destino permitido, TLS con CA y rechaza producción; app.ts verifica rol runtime. SQL/migraciones describen restricciones y grants, sin acreditar su estado remoto actual.

CONTINUIDAD y los informes E3-E7 describen pruebas históricas y confirmaciones humanas de BD/Auth/Storage/Edge. No se repitieron aquí ni acreditan producción. Para la nueva arquitectura, Plesk/Linux, Node/Passenger, raíces, proxy y HTTPS siguen sujetos a validación. Tener release/plesk o /api/health no acredita publicación ni salud de todas las dependencias.


## Tabla de modos (configuración, no prueba de ejecución)

| Modo | Frontend / API | Negocio y archivos | Identidad |
| --- | --- | --- | --- |
| Local | 4173 / 3001 | PostgreSQL y disco locales, auth/public | Argon2/JWT local |
| Híbrido Auth | 4174 / 3002 | PostgreSQL y disco locales | Supabase Auth remoto |
| Ensayo operativo | 4175 / 3003 | PostgreSQL esquemas cc_* y Storage remotos; Node/Vite locales | Supabase Auth remoto |
| Nueva arquitectura en Plesk (propuesta) | HTTPS público; puerto interno según hosting por validar | Servicios externos propuestos | Proveedor remoto propuesto |

## Estado técnico y única discrepancia administrativa

El historial del corte llega a 49d781c del 22/10/2026, “Documenta proteccion del portal en uso activo y borradores”; los commits previos registran instrumentación y capacidades. E8.5, con actualizaciones del 22 de octubre, conserva trabajo técnico de rendimiento y revisión del propietario pendiente; E9 no se inicia. E8 incluye textos antiguos de pendiente y otros posteriores de cierre; E8.5 registra cierre de E8, mientras la solicitud anterior lo situaba en curso. Esta contradicción administrativa se registra aquí una sola vez, sin resolverla ni bloquear el trabajo académico. Ningún estado de seguimiento se cambia.

## Limitaciones técnicas y observaciones pendientes

No se acreditan hoy disponibilidad remota, permisos efectivos de BD, flags ni ejecución de Edge por existir configuración. Los informes son evidencia histórica; no se repiten pruebas ni se convierten aprobaciones humanas en observación directa. Persisten validación productiva Plesk/Linux/Node/TLS, verificación integral, recuperación aplazada y restauración del corte definitivo coordinado BD/archivos. La indexación debe comprobarse por el peso del tráfico orgánico; la SPA no la garantiza. Posibles objetos sin referencia y estados ambiguos de correo requieren operación/reconciliación, no correcciones en esta tarea.

## Verificación de la entrega

El HTML es autónomo: estilos internos y diagramas SVG incorporados, sin scripts ni recursos remotos necesarios. El PDF se imprime desde ese HTML; las fuentes Mermaid y PNG/SVG se conservan. La evidencia de revisión de páginas y comparación Git final se registra en pendientes-cierre.md y `_tmp/verificacion-final.json`. Las herramientas de documentación están aisladas en _tmp; no se ejecutan scripts de la aplicación.
