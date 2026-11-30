UNIOR · DIRECCIÓN DE POSTGRADO · GESTIÓN 2026
MASTERCLASS DE CIERRE



# Arquitectura de una plataforma B2B de catálogo industrial y gestión comercial para Correas Center


Arquitectura implementada y despliegue propuesto


**Autor**
Luis Fernando Camacho Ballivián


**Programa**
Diplomado en Desarrollo de Aplicaciones Full Stack


**Docente**
David Morales Vega


**Modalidad** Individual
**Fecha de generación** 23/10/2026 · America/La_Paz


Caso propio: Correas Center
Corte de código: feature/fase-5 · 49d781c1e575

## 1. Caso y demanda histórica


Correas Center requiere una plataforma B2B para presentar su oferta industrial y organizar la atención comercial. El sitio público permite consultar productos, categorías, marcas, gamas técnicas, industrias, servicios y sucursales, además de enviar consultas y suscripciones. El portal reúne mantenimiento del catálogo, contenido institucional y seguimiento de contactos y leads.


El portal será utilizado por **8 personas del departamento industrial**, según sus permisos. Esto no implica ocho administradores. Los actores son visitantes y clientes potenciales, personal de catálogo y contenido, responsables comerciales y administradores de identidad. El alcance analizado no incluye checkout, cobro bancario ni reserva de inventario.



### Línea base: sitio anterior


**La demanda prevista de la nueva plataforma se estima a partir del tráfico histórico del sitio de Correas Center.** Los informes de Analytics corresponden al sitio anterior, del **1 de agosto al 23 de octubre de 2026**; no miden la nueva implementación [2–4].


| Indicador histórico | Valor y significado |
| --- | --- |
| Usuarios | 470 activos; 464 nuevos; 60 recurrentes. Nuevos y recurrentes no se suman como usuarios únicos. |
| Sesiones e interacción | 619 sesiones; 284 con interacción; 45,88 % de interacción. |
| Tiempo de interacción | 48 s por usuario activo y 36 s por sesión. No son tiempos de respuesta del sistema. |
| Vistas y eventos | 1.132 vistas: suma de dos filas visibles (907 + 225). 2.991 eventos; 4,83 por sesión; 0 eventos clave registrados. |


| Canal | Sesiones | Participación |
| --- | --- | --- |
| Direct | 295 | 47,66 % |
| Organic Search | 293 | 47,33 % |
| Referral | 16 | 2,58 % |
| Organic Social | 7 | 1,13 % |
| AI Assistant | 6 | 0,97 % |
| Unassigned | 1 | 0,16 % |


Las filas de canales suman 618 frente al total de 619 del informe; se conserva la discrepancia sin reasignarla. Son aproximadamente 7,4 sesiones diarias sobre 84 fechas; el último día puede estar incompleto. Sesiones, vistas, eventos y consultas comerciales son magnitudes diferentes. Cero eventos clave no prueba ausencia de contactos o ventas; no se calcula una tasa de retención ni se deducen horas pico de gráficos diarios.

## 2. Escenario previsto y objetivos


Los siguientes valores son **supuestos autorizados de planificación para los primeros 12 meses**; no son mediciones de la nueva plataforma ni restricciones de la aplicación.


| Dimensión | Escenario estimado |
| --- | --- |
| Demanda pública | 20–50 sesiones diarias habituales; 100 en un día ocasional de campaña. |
| Concurrencia para validar | 8 usuarios internos y 10 visitantes públicos simultáneos. |
| Actividad de referencia | Lunes a viernes, 08:00–12:00 y 14:00–18:00, America/La_Paz. No es un pico demostrado por Analytics. |
| Consultas comerciales web | 1–5 por día laboral: aproximadamente 22–110 al mes tomando 22 días laborales. No todas generan un lead nuevo. |
| Crecimiento | Hasta 20 % anual de productos y hasta 30 % anual de almacenamiento de imágenes. Medir inventario y espacio actuales antes de contratar o ampliar capacidad. |



### Objetivos de diseño pendientes de comprobar


| Objetivo | Método futuro de validación |
| --- | --- |
| Catálogo: API p95 ≤ 1 s. | Versión compilada, entorno de pruebas representativo, datos sintéticos y concurrencia definida. |
| Administración: p95 ≤ 2 s para consultas y guardados habituales. | Mismo método; excluir cargas de archivos, exportaciones y procesamiento externo. |
| Inicio y detalle de producto: LCP ≤ 3 s. | Cinco ejecuciones por página, perfil móvil y conexión constantes; registrar herramienta, configuración y mediana. Objetivo inicial de laboratorio. |
| Captación: éxito después de persistir. | Pruebas controladas posteriores de éxito y fallo; no anunciar éxito ante persistencia fallida. |
| Correo: 95 % aceptado por SMTP en menos de 5 min. | Solo con despacho habilitado y proveedor disponible; no equivale a recepción en buzón. |
| Atención: primera respuesta en un día hábil. | Meta operativa del departamento industrial; seguimiento de fecha de recepción y primera respuesta. |
| Recuperación: pérdida máxima propuesta de 24 h y recuperación en un día hábil. | Respaldos coordinados de PostgreSQL y archivos, más ensayo de restauración. No se declara cumplimiento actual. |


Después de iniciar operación se propone medir mensualmente el crecimiento de auditoría y sesiones, sin establecer borrado automático. El dimensionamiento y costo del hosting se verificarán antes del despliegue; no se fijan presupuesto monetario ni porcentaje de disponibilidad sin evidencia. Ninguna prueba de carga, envío o restauración se ejecuta para este trabajo.

## 3. Arquitectura implementada


Una SPA React/TypeScript consume una API Node/Fastify: **un proceso con cuatro módulos internos**. IAM controla accesos y auditoría; Catálogo mantiene la oferta técnica; CMS organiza contenido; CRM gestiona empresa, sucursales, contactos, leads y suscriptores [5].


La publicación combina sus consultas mediante llamadas TypeScript. Prisma 7/pg accede a PostgreSQL compartido; los esquemas cc_iam, cc_catalogo, cc_cms, cc_crm y cc_comun no son bases independientes. DDD no exige microservicios.


![arquitectura](arquitectura.png)
Topología respaldada por código y ensayos documentados, sin certificar disponibilidad actual. El despachador está dentro de la API. Edge agrupa send-contact-email y send-crm-email. Puertos y modos alternativos se detallan en el diagnóstico.

## 4. Despliegue propuesto


Se propone Plesk con frontend estático y una API Node privada bajo el mismo origen HTTPS. El servidor web deriva /api al backend. **Es una propuesta pendiente de validación**, no un despliegue acreditado [5–6].


![despliegue-propuesto](despliegue-propuesto.png)
HTTP /api transporta JSON y cookie. La API usa PostgreSQL/TLS y HTTPS para identidad, archivos y despacho; Edge consulta la cola por SQL/TLS y envía SMTP/TLS 465. Antes de desplegar se verificarán Linux, Node/Passenger, raíces, proxy, TLS y costo del hosting.

## 5. Cinco decisiones justificadas



### D1. Monolito modular


**Problema:** separar reglas de identidad, catálogo, contenido y CRM manteniendo operaciones relacionadas. **Elección:** un proceso Fastify con cuatro contextos internos. **Alternativa descartada:** microservicios y bases por contexto. **Justificación:** los ocho usuarios internos y el escenario previsto no demuestran necesidad de escalado independiente; se evita añadir fallos de red y coordinación distribuida. **Costo:** despliegue conjunto, base compartida y disciplina para limitar acoplamiento.



### D2. SPA y API HTTP/JSON


**Problema:** atender público y administración con una interfaz coherente y acceso controlado. **Elección:** React con fetch /api y cookie de mismo origen; permisos en backend. **Alternativa descartada:** GraphQL/gRPC incorporados solo por aparecer en clase. **Justificación:** los endpoints actuales cubren los clientes y no hay contratos poliglotas internos que lo exijan. **Costo:** cuidar cantidad de consultas, carga inicial, proxy e indexación pública; la SPA no garantiza SEO.



### D3. PostgreSQL compartido y Prisma


**Problema:** conservar relaciones y consistencia entre empresa, oferta, contactos, leads, permisos y auditoría. **Elección:** PostgreSQL relacional, Prisma/pg, transacciones y SQL parametrizado específico. **Alternativa descartada:** base documental o una base por módulo por defecto. **Justificación:** las relaciones y confirmaciones atómicas son parte del caso. **Costo:** dependencia común y migraciones coordinadas; los mapas local/operativo y las tablas auxiliares SQL deben mantenerse coherentes.



### D4. Autenticación mediante proveedor y autorización IAM


**Problema:** integrar identidad administrada sin perder permisos y estados del negocio. **Elección:** adaptador Supabase Auth en ensayo, con sesión/perfil y autorización IAM; proveedor local conservado. **Alternativa descartada:** autorizar por autenticación externa solamente o por controles visibles. **Justificación:** una identidad válida no implica permiso para modificar datos. **Costo:** red, correspondencia y sincronización de identidades; recuperación y expiración se verifican por entorno, sin ampliar permisos para facilitar tareas.



### D5. Notificaciones persistidas y procesamiento asíncrono


**Problema:** evitar que SMTP lento o fallido pierda o bloquee la consulta comercial. **Elección:** contacto, lead y aviso se confirman juntos; despachador con lease y estados, Edge Functions y SMTP. La cola ya está implementada. **Alternativa descartada:** enviar SMTP dentro de la petición o añadir un broker sin necesidad medida. **Justificación:** la salida persistida desacopla recepción y envío. **Costo:** consistencia eventual, reintentos y resultados ambiguos; no garantiza exactamente una vez ni recepción en buzón.


Respaldo de decisiones: composición de API, repositorios, controles IAM y despachadores del commit analizado [5]. Los patrones del docente se usan como referencia conceptual, sin copiar su topología ni sus cifras [7–8].

## 6. Evolución futura por señales concretas


Todas las piezas siguientes son **propuestas**. Primero se medirá el entorno representativo; estos criterios no autorizan implementación ni presuponen que exista hoy un problema que las requiera.


| Pieza | Señal para evaluarla | Condición y costo |
| --- | --- | --- |
| Caché pública | p95 del catálogo supera 1 s en tres mediciones representativas. | Después de optimizar consultas e índices. Diseñar invalidación y evitar datos privados obsoletos. |
| Despachador independiente | Avisos listos para enviar esperan más de 15 min en tres días de una semana. | Proveedor disponible y despacho habilitado; excluir bloqueos de configuración y estados ambiguos. Añade operación de otro proceso. |
| Correlación de logs | En tres incidentes, el diagnóstico supera 30 min por falta de información. | Correlacionar API/BD/Edge sin datos sensibles. Considerar acceso y retención de logs. |
| Optimización de imágenes | LCP supera 3 s en mediciones repetidas y las imágenes son la causa principal. | Optimizar tamaños y evaluar entrega existente antes de añadir CDN; medir nuevamente. |
| Extracción a microservicios | Necesidades independientes de recursos o despliegue, con beneficio documentado frente al costo operativo. | El volumen previsto no obliga a extraer. Definir contratos, propiedad de datos y tratamiento de fallos parciales. |



### Secuencia de validación posterior


Para API se usará una versión compilada en pruebas representativas con datos sintéticos y 8 usuarios internos más 10 visitantes simultáneos. Se registrarán distribución de latencias, condiciones y errores; no se extrapolarán resultados de Vite. Para LCP se conservarán cinco ejecuciones por página y su mediana bajo perfil móvil y conexión constantes.


La captación se probará con persistencia exitosa y fallida. El correo se evaluará solo en una actividad posteriormente autorizada y con proveedor disponible, distinguiendo aceptación SMTP de recepción. La primera respuesta en un día hábil depende del proceso comercial, no solo del software.


La meta de recuperación de 24 horas de pérdida máxima y un día hábil de recuperación exige respaldo coordinado y restauración ensayada. El inventario y espacio ocupados se medirán antes de contratar capacidad; auditoría y sesiones se observarán mensualmente. No se fija eliminación automática.


La evolución se decide por evidencia: primero medir y localizar la causa; después comparar el beneficio de una pieza con su costo de operación.

## 7. Alcance de la evidencia y referencias



### Integraciones y alcance de la evidencia


Supabase Auth aporta identidad; IAM conserva permisos, perfil y sesión. Existe proveedor local Argon2/JWT. La API usa cookie HttpOnly, SameSite y Secure según HTTPS, comprueba origen y revalida permisos en escrituras. La auditoría registra cambios en flujos instrumentados, sin afirmar cobertura exhaustiva ni Event Sourcing.


Las imágenes se validan y normalizan con sharp; BD guarda referencias y disco o Storage guarda binarios. No hay atomicidad BD/Storage: se requiere reconciliación y respaldo coordinado. Un bucket privado no acredita un gestor general de documentos terminado. Los avisos usan Node/Edge/SMTP. Maps, WhatsApp, Analytics y Tawk.to dependen de configuración del navegador; se omitieron del gráfico principal.


Organic Search aporta 47,33 % de sesiones: se comprobará la indexación; una SPA no garantiza SEO ni se propone migrarla aquí. El corte es feature/fase-5, commit 49d781c1e5755d03e7765b4eaebfc9b8b3da5a7d. Código implementado no equivale a ejecución satisfactoria. Ensayos históricos no certifican producción; las restricciones de desarrollo se conservan.



### Referencias



- **David Morales Vega.** Masterclass de cierre · Trabajo: La arquitectura de su proyecto. Diplomado en Desarrollo de Aplicaciones Full Stack, Dirección de Postgrado, UNIOR, gestión 2026. Archivo: Masterclass-Trabajo.pdf, sección 02.


- **Google Analytics, sitio anterior de Correas Center.** Informe panorámico. Período 01/08–23/10/2026, página 1. Archivo: Informe_panorámico.pdf, docs/GA.


- **Google Analytics, sitio anterior de Correas Center.** Adquisición de tráfico: Grupo de canales principal de la sesión (Grupo de canales predeterminado). Mismo período, página 1. Total de sesiones, interacción, eventos y tabla de canales; docs/GA.


- **Google Analytics, sitio anterior de Correas Center.** Resumen de la retención. Mismo período, página 1. Archivo: Resumen_de_la_retención.pdf, docs/GA. El TXT de tiempo real es un enlace, no una exportación histórica; no se usó como serie de datos.


- **Correas Center, código fuente propio.** Corte indicado: src/backend/app.ts; composition/componer-publicacion.ts; infraestructura IAM y Comercial; src/frontend/shared/api/cliente-http.ts; prisma/schema.prisma y schema.operativo.prisma; shared/imagenes; supabase/functions. Rutas de backend relativas a src/backend salvo indicación expresa.


- **Correas Center, documentación técnica.** PREPARACION-PLESK.md, CONTINUIDAD-CODEX.md e informes FASE5-ENTREGABLE3 a FASE5-ENTREGABLE8.5. Evidencia histórica y límites de despliegue; no certificación productiva.


- **David Morales Vega.** Masterclass de cierre · Guía del producto: Una tienda en línea, de punta a punta. Gestión 2026. Materiales Masterclass-Guia-del-producto.pdf, masterclass.pdf y masterclass.html.


- **David Morales Vega.** Repositorio público tienda-microservicios-unior, README de rama v2, consulta 23/10/2026. [github.com/DavidMoralesVega/tienda-microservicios-unior/blob/v2/README.md](https://github.com/DavidMoralesVega/tienda-microservicios-unior/blob/v2/README.md). Referencia conceptual de protocolos y separación de servicios.



Los supuestos, objetivos y criterios de evolución provienen de las definiciones del autor para este trabajo. No se presentan como métricas obtenidas del repositorio del docente ni como resultados de la nueva plataforma.
