# Anexo A. Arquitectura y trazabilidad técnica de Correas Center

**Autor:** Luis Fernando Camacho Ballivián.  
**Fecha:** 23 de octubre de 2026, America/La_Paz.  
**Trabajo principal:** [Arquitectura de una plataforma B2B de catálogo industrial y gestión comercial para Correas Center](Trabajo-Masterclass-Correas-Center.pdf).

Este anexo acompaña al informe y al **Anexo B. Entornos, despliegue y alcance de la evidencia**. Explica la implementación revisada sin requerir acceso al repositorio privado. Las rutas relativas sirven para localizar evidencia si posteriormente se dispone del código; no son requisitos para comprender las conclusiones.

## 1. Alcance y versión analizada

Se revisó el código propio de la rama `feature/fase-5`, commit `49d781c1e5755d03e7765b4eaebfc9b8b3da5a7d`. Al iniciar esta revisión no había modificaciones en archivos rastreados. La entrega académica y sus materiales estaban sin seguimiento; no se incorporaron al historial ni se alteró el desarrollo.

El objeto es la **nueva arquitectura desarrollada localmente**, con un ensayo operativo que conecta procesos locales a servicios remotos. No se inspeccionó técnicamente el servidor Plesk ni se identificó el código exacto instalado allí. La existencia del sitio publicado fue informada por el autor. Por tanto, los componentes descritos aquí no se atribuyen automáticamente a esa versión publicada. El Anexo B desarrolla esta distinción.

La revisión fue estática: lectura de código y documentación contrastada. No se iniciaron servidores, ejecutaron pruebas funcionales o de carga, consultaron bases, enviaron correos ni efectuaron despliegues. Los resultados de ensayos previos se identifican como evidencia histórica documentada.

## 2. Componentes y responsabilidades

| Componente | Función y límite |
| --- | --- |
| Frontend React/TypeScript | Presenta el catálogo público, contenido institucional, captación y portal del personal. Consume una API HTTP/JSON; los controles visibles reflejan capacidades, pero no sustituyen autorización en backend. |
| API Node/Fastify | Un proceso de aplicación compone cuatro contextos internos y las rutas de publicación. Coordina validaciones, casos de uso, repositorios y adaptadores. Los módulos no son microservicios. |
| PostgreSQL y Prisma 7/pg | Conservan datos relacionados, sesiones IAM, auditoría y tablas de salida de avisos. Los contextos comparten persistencia; las relaciones y transacciones no se reducen a una base autónoma por módulo. |
| Proveedor de autenticación | En el ensayo remoto se integra Supabase Auth. Existe también proveedor local con Argon2/JWT. La identidad externa no sustituye las decisiones de autorización IAM. |
| Almacenamiento de imágenes | Un puerto permite disco local o Supabase Storage en el modo operativo explícito. La base conserva referencias y el almacenamiento conserva binarios. |
| Procesamiento de avisos | La salida persistida se procesa por un despachador integrado en Node, sujeto a habilitación. Invoca funciones Edge de correo, que consultan estado persistido y usan SMTP/TLS. |
| Integraciones públicas | Google Maps, WhatsApp, Analytics y Tawk.to se incorporan desde el navegador según configuración. No forman parte de los cuatro contextos ni se comprobó su disponibilidad actual. |

La organización de los contextos diferencia dominio, aplicación, infraestructura y presentación. Esta separación permite delimitar reglas y adaptadores dentro del monolito; no demuestra ausencia de acoplamiento ni independencia de despliegue.

## 3. Contextos del negocio y sus relaciones

| Contexto interno | Responsabilidad | Relación con los demás |
| --- | --- | --- |
| IAM | Usuarios de aplicación, perfiles, roles, permisos, sesiones y auditoría. | Aporta autorización y trazabilidad transversal. Ocho usuarios internos no implican ocho administradores: cada persona accede según sus permisos. |
| Catálogo | Productos, categorías, marcas, atributos técnicos, industrias, servicios y gamas. | Aporta la oferta consultada públicamente; CMS puede referir destinos de catálogo y CRM recibe las consultas comerciales. |
| CMS | Configuración del sitio, navegación, menús, secciones, footer, registros y wizard. | Organiza la publicación y combina información institucional con destinos de Catálogo y datos de empresa. |
| Comercial/CRM | Empresa, sucursales, contactos, leads y suscriptores, con flujos de captación y avisos. | Expone datos institucionales a la publicación; relaciona consultas con el seguimiento comercial y utiliza identidad/permisos IAM. |

La composición pública reúne consultas de CRM, Catálogo y CMS. La entidad empresa relaciona datos de distintos contextos; no se trata de cuatro sistemas con bases independientes. Las comunicaciones internas son llamadas TypeScript en el mismo proceso, sin gRPC ni un bus entre módulos.

## 4. Comunicaciones y persistencia

En el ensayo operativo de referencia, el navegador solicita la interfaz a un frontend local y consume `/api` mediante el proxy de desarrollo. La comunicación de aplicación utiliza HTTP, JSON y cookie de sesión. El backend accede a PostgreSQL mediante Prisma y el adaptador pg; en el destino remoto se exige conexión TLS y un rol de ejecución limitado. Las integraciones de identidad, imágenes y funciones Edge utilizan HTTPS.

Existen dos mapas físicos de persistencia: el local utiliza los esquemas `auth` y `public`; el operativo utiliza `cc_iam`, `cc_catalogo`, `cc_cms`, `cc_crm` y `cc_comun`. El modelo local de usuario no debe confundirse con la tabla de identidad administrada por el proveedor remoto. Algunas tablas auxiliares de correo están descritas mediante SQL además del esquema Prisma; este último no agota por sí solo el inventario de persistencia.

Las relaciones y transacciones permiten confirmar conjuntamente cambios relacionados. Esa atomicidad no se extiende a Storage ni a SMTP. La preparación de empaquetado para Plesk acredita una configuración candidata, no ejecución satisfactoria ni despliegue del código revisado.

## 5. Capacidades transversales contrastadas

### Autenticación y autorización

El modo local utiliza verificación Argon2, tokens JWT y huellas de sesión persistidas. En el modo remoto, el adaptador de identidad verifica el proveedor y la aplicación comprueba además perfil, correspondencia de identidad y vigencia de sesión IAM. La cookie del portal tiene protecciones HttpOnly y SameSite, con Secure según HTTPS; el plazo de cookie no prueba por sí solo la expiración exacta configurada en el proveedor.

El backend verifica sesión, origen y permisos; las escrituras relevantes revalidan autorización dentro de sus transacciones. El frontend ayuda a mostrar capacidades, pero no es la barrera de seguridad. La memoización de lecturas de permisos se limita al ámbito de una solicitud; no equivale a almacenar indefinidamente autorizaciones ni reemplaza la comprobación de identidad.

### Auditoría

Los flujos instrumentados registran actor, acción, entidad y cambios, con contexto de la solicitud. El mecanismo de inserción admite la misma transacción que el cambio auditado. Se encontraron también registros de lectura. No se certifica cobertura exhaustiva de todas las operaciones, ni se afirma Event Sourcing: el estado del negocio permanece en tablas, no se reconstruye de manera general a partir del historial.

### Imágenes y archivos

El backend valida formato y límites, normaliza las imágenes con sharp y utiliza identificadores de objeto. La selección del adaptador distingue disco local y Storage operativo. Una carga seguida de un guardado fallido puede dejar un objeto sin referencia; sustituir una imagen no implica eliminar inmediatamente la anterior. Se requiere reconciliación y respaldo coordinado de referencias y binarios. La existencia documentada de almacenamiento privado no acredita un gestor general de documentos privados terminado.

### Notificaciones persistidas

En el modo operativo, la recepción de una consulta confirma contacto, lead y aviso pendiente en una transacción. El correo no se envía dentro de esa transacción. Un despachador reclama trabajo mediante un arrendamiento temporal de procesamiento —lease— y estados persistidos, e invoca las funciones `send-contact-email` y `send-crm-email` mediante HTTPS privado.

Las funciones Edge consultan la cola por PostgreSQL/TLS y envían por SMTP/TLS. Se distinguen avisos pendientes, reintentos, resultados aceptados y estados ambiguos; un resultado incierto no debe provocar reenvío ciego. La salida persistida **ya está implementada**. Separar en el futuro el despachador como otro proceso es una propuesta distinta. No se garantiza entrega exactamente una vez, recepción en buzón ni lectura por la persona destinataria.

## 6. Trazabilidad de las cinco decisiones

Las rutas siguientes corresponden exclusivamente al código propio del corte indicado. La columna de evidencia explica qué respalda cada archivo, sin convertir su existencia en prueba de ejecución.

| Decisión del informe | Elección y límite | Evidencia técnica útil |
| --- | --- | --- |
| **D1. Monolito modular** | Una API compone cuatro contextos; acepta despliegue y persistencia compartidos a cambio de menor operación distribuida. | `src/backend/app.ts` registra y compone los contextos. `src/backend/composition/componer-publicacion.ts` combina consultas públicas de los módulos. |
| **D2. SPA y API HTTP/JSON** | React consume rutas de mismo origen, con cookie y controles backend; se deben validar carga inicial, número de consultas e indexación. | `src/frontend/app/rutas.tsx` organiza vistas. `src/frontend/shared/api/cliente-http.ts` usa fetch/JSON y cookie. `src/backend/contexts/identity-access-management/presentation/seguridad-http.ts` define controles HTTP de sesión y origen. |
| **D3. PostgreSQL compartido y Prisma** | Relaciones y transacciones en una base compartida; los mapas físicos por entorno y las tablas auxiliares requieren coherencia. | `prisma/schema.prisma` y `prisma/schema.operativo.prisma` describen los mapas. `src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.ts` selecciona el cliente. `src/backend/conexion-operativa.ts` restringe el destino remoto y exige TLS. |
| **D4. Autenticación mediante proveedor y autorización IAM** | Un proveedor identifica; IAM conserva permisos y estados de negocio. Acepta dependencia de red y sincronización de identidades. | `src/backend/contexts/identity-access-management/infrastructure/componer-iam.ts`, `sesiones-supabase.ts`, `prisma-autorizacion.ts` y `exigir-permiso-en-transaccion.ts` en esa misma carpeta: composición, comprobación de sesión, permisos y revalidación de escrituras. |
| **D5. Notificaciones persistidas y procesamiento asíncrono** | La cola transaccional desacopla recepción y SMTP; exige operación de reintentos y ambiguos. | `src/backend/contexts/commercial/infrastructure/prisma-recepcion-contactos-publicos.ts` confirma datos y aviso juntos. `despachar-contactos.ts` y `despachar-crm.ts` en la misma carpeta reclaman y despachan. `supabase/functions/send-contact-email/handler.ts` y `supabase/functions/send-crm-email/handler.ts` controlan el envío externo. |

Para auditoría, la inserción transaccional se localiza en `src/backend/contexts/identity-access-management/infrastructure/insertar-auditoria.ts`. Para imágenes, la selección y los adaptadores se encuentran en `src/backend/shared/imagenes/componer-almacen.ts`, `almacen-imagenes.ts` y `supabase-imagenes.ts`. Estos mecanismos de almacenamiento se explican en arquitectura y no forman parte de D5.

## 7. Fuentes y limitaciones

La fuente primaria es el **código propio del commit analizado**. Se contrastó con documentación técnica sobre integración de identidad, transición al ensayo operativo, almacenamiento, correo, revisiones del portal y preparación del alojamiento. Los títulos descriptivos identifican materias revisadas; este anexo es una síntesis académica, no una reproducción ni certificación de los registros históricos originales.

Las fuentes académicas del informe principal —consigna, guía del producto y material de la Masterclass de David Morales Vega— orientan el criterio de justificar cada pieza por el problema que resuelve. El ejemplo del docente no acredita componentes, tráfico ni rendimiento de Correas Center.

La revisión no determina la arquitectura exacta del sitio publicado ni la disponibilidad actual de servicios remotos, permisos efectivos, habilitación del correo o compatibilidad productiva del hosting. Tampoco ejecutó las validaciones de latencia, LCP, captación o recuperación propuestas. Los datos de Analytics no resuelven estas limitaciones: son evidencia de uso del sitio publicado, no pruebas de capacidad de este backend. Los ensayos y pendientes se sintetizan en el Anexo B.
