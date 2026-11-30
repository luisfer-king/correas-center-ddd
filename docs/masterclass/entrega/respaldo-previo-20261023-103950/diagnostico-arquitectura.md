# Diagnóstico de arquitectura

Revisión: 23/10/2026, America/La_Paz. Rama `feature/fase-5`.
Commit `49d781c1e5755d03e7765b4eaebfc9b8b3da5a7d`.

## Alcance y fuentes

Revisión estática documental y de código; sin arrancar aplicaciones, ejecutar pruebas, consultar bases remotas, migrar, enviar correos o desplegar. No certifica disponibilidad ni aceptación funcional. No modifica E8, E8.5 ni fase 5. No se usaron el sistema antiguo, respaldos, archivos `.bak`, `.antes-*` o compilados para inferir comportamiento vigente. No se leyeron archivos de secretos.

El estado Git inicial mostró solamente cinco archivos sin seguimiento: los materiales originales de docs/masterclass. No había modificaciones rastreadas. Se preservaron originales, rama e historial. Los resultados se limitan a entrega/.

No se localizó AGENTS.md mediante búsqueda de archivos del repositorio. Se revisaron README y CONTINUIDAD-CODEX.md. El README conserva una plantilla y un árbol histórico; no es evidencia suficiente del estado actual. La indicación histórica de ignorar docs queda acotada por la instrucción actual de consultar estos materiales.

Se leyó completa la consigna Masterclass-Trabajo.pdf mediante extracción de texto; se inspeccionó texto de los tres PDF y del HTML de apoyo. No se revisaron visualmente todas las diapositivas, por lo que sus gráficos pueden contener detalles adicionales. La consigna exige caso y uso, diagrama, tres a cinco decisiones y evolución con señales; permite expresamente un monolito justificado. Indica domingo 25 de octubre, 23:59, en material de gestión 2026; confirmar zona y formato de Classroom.

Ambos enlaces de repos.txt se intentaron abrir con la herramienta web y devolvieron `Cache miss`. No se verificó código remoto del docente. Se usa su guía local como referencia conceptual, sin trasladar tecnologías o métricas de la tienda al proyecto.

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

Local: Vite 4173 y API 3001, PostgreSQL y disco locales. Híbrido Auth: frontend 4174/API 3002, negocio local y Auth remoto. Ensayo operativo: frontend 4175/API 3003 locales, PostgreSQL/Auth/Storage remotos. Evidencias: vite.config.ts, main.ts y lanzadores `scripts/iniciar-frontend*.mjs` y `scripts/iniciar-backend*.ts`. Son configuraciones leídas, no procesos comprobados hoy.

schema.prisma incluye un modelo local auth.users que no representa el Auth administrado. schema.operativo.prisma mapea los esquemas privados de negocio. conexion-operativa.ts exige destino permitido, TLS con CA y rechaza producción; app.ts verifica rol runtime. SQL/migraciones describen restricciones y grants, sin acreditar su estado remoto actual.

CONTINUIDAD y los informes E3-E7 describen pruebas históricas y confirmaciones humanas de BD/Auth/Storage/Edge. No se repitieron aquí ni acreditan producción. Plesk/Linux, Node/Passenger, raíces, proxy y HTTPS siguen sujetos a validación. Tener release/plesk o /api/health no acredita publicación ni salud de todas las dependencias.

## Dudas y pendientes

La solicitud sitúa E8 en curso. E8 conserva textos de pendiente visual y referencias posteriores de cierre; E8.5 registra cierre de E8 e inicio autorizado de E8.5. Se conserva esa discrepancia sin adjudicar un estado administrativo nuevo. Este diagnóstico describe el commit, incluidas optimizaciones ya presentes, sin avanzar ni cerrar hitos.

Faltan usuarios, carga, picos, crecimiento, objetivos y presupuesto; estado remoto actual de servicios/flags; validación integral tras fase 5; compatibilidad del hosting; restauración coordinada del corte definitivo BD/binarios y copia externa protegida; retención y privacidad. No se extrapolan cifras históricas a capacidad productiva.
