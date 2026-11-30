# Fase 5 — Entregable 4: permisos, privilegios y proxy

Estado: hardening implementado y verificado en desarrollo; el cierre técnico no habilita producción ni acepta los riesgos de despliegue pendientes. Proyecto remoto exclusivo waeagbxknzkygvhpijcq. No se inició entregable 5.

## Estado real y alcance

El entregable 3 quedó cerrado por confirmación manual explícita del propietario (funcional, visual, teclado y diálogo); commit documental dad3cd5. Se conserva esa evidencia sin afirmar una observación visual del agente.

| Componente | Ubicación y autoridad actual |
| --- | --- |
| Negocio, perfiles, roles, permisos, auditoría y registro de sesiones IAM | PostgreSQL LOCAL; autorizaciones se consultan en cada operación. |
| Autenticación del modo Auth de desarrollo | Supabase Auth administrado; API oficial para cuentas y claves, comprobación de sesión remota más registro IAM local. |
| cc_stage y cc_stage_auth | Ensayo privado congelado: 39+1 tablas; no se volvió a cargar ni activar sesiones históricas. |
| cc_iam.identidades | Correspondencia privada de UUID, no autoridad de roles de negocio. |
| Esquema operativo de negocio remoto | NO EXISTE. public no tiene tablas de negocio de esta aplicación; no se presenta como protegido ni probado por RLS. |

Se revisaron rutas y helpers de autorización de IAM, Catálogo (incluidas gamas), CRM y CMS. La sesión no equivale a un permiso: los casos de uso exigen read/manage o los permisos específicos IAM y los repositorios revalidan escrituras en transacciones Serializable. Los permisos no se extraen de user_metadata, del JWT ni de botones del frontend. No se introdujo un modelo multiempresa: los permisos actuales son globales por recurso; las validaciones entre empresa/contacto, producto/categoría, menú/destino, gama/hijos y asignaciones conservan su alcance relacional existente.

## Hallazgos y correcciones

1. Runtime local y conexión SQL de Auth usaban postgres con privilegios amplios. Se provisionaron cc_backend_runtime LOCAL y cc_auth_backend REMOTO, ambos sin SUPERUSER, BYPASSRLS, CREATEDB ni CREATEROLE. El primero permite las operaciones de negocio existentes, sin DDL ni acceso al historial Prisma, y solo SELECT/INSERT sobre auditoría. No se modifican propietarios ni credenciales históricas.
2. El proveedor requería leer auth.users/auth.sessions directamente. Se sustituyeron esas consultas por dos funciones booleanas privadas: cc_iam.sesion_vigente y cc_iam.hash_coincide. Solo el rol SQL del backend puede ejecutarlas. No devuelven hashes ni tokens. El SDK administrativo de Auth sigue siendo necesario para altas/cambios/bajas y su secret key permanece exclusivamente en backend.
3. La validación habitual de Fastify retiraba propiedades desconocidas. Ahora removeAdditional=false rechaza esos cuerpos en vez de aceptarlos silenciosamente. Las validaciones específicas existentes de CMS/gamas se conservan.
4. La protección HTTP dependía de cada registro de rutas. Se añadió una frontera para todo /api/portal/: sesión antes de validar o ejecutar, rechazo de Origin ajeno y Origin + X-Portal-Request:1 en escrituras. La comprobación de sesión se comparte solo dentro de una petición mediante WeakMap; los permisos se revalidan por operación y no se cachean entre peticiones. No se habilitó CORS; peticiones cross-origin no reciben Access-Control-Allow-Origin.
5. Algunos logs registraban objetos de error completos y el logger de petición incluía querystring. Ahora los fallos internos de los cuatro contextos y lecturas públicas registran categorías fijas, sin mensaje/stack del driver; el serializer de petición conserva método/ruta/IP y omite query, cabeceras y cuerpo. Respuestas internas genéricas. Las herramientas administrativas conservan la causa de E/S al fallar la lectura de archivos, sin imprimir su contenido; esa configuración no se carga en el proceso backend.
6. Se añadió límite general de 300 solicitudes/minuto por IP a las rutas sin regla propia; permanecen las reglas específicas más estrictas de login, recuperación, captación y cargas. Límite en memoria de UNA instancia, no cuota distribuida. Retry-After se conserva. No se alteraron la sesión de 15 minutos ni el comprobante PKCE de una hora.
7. Proxy configurable solo por direcciones/CIDR explícitos en TRUSTED_PROXY_CIDRS; vacío conserva false. Se rechazan true, números de saltos, nombres y redes universales. En producción se exige HTTPS derivado del peer/proxy autorizado; Swagger UI no se registra. Cookies HttpOnly/SameSite=Strict/Path=/, Secure y prefijo __Host bajo HTTPS, sin Domain. Respuestas privadas no-store; nosniff, no-referrer, DENY y HSTS bajo HTTPS de producción.
8. Una prueba real adicional del proveedor local detectó un defecto previo del script de rotación: generaba Base64 estándar, pero JoseTokens exige Base64URL canónico. No era una pérdida de grants. Se corrigió el generador y se normalizó la representación privada de la clave comprobando igualdad exacta de sus bytes mediante timingSafeEqual. Se actualizó su registro privado, sin nueva rotación, sin cambiar contraseñas ni relajar JoseTokens. Los intentos diagnósticos fallidos limpiaron sus fixtures; el recorrido real local posterior (inicio/comprobación/cierre/rechazo) pasó. La validación anterior de rotación había comprobado cambio de clave, no ese recorrido local; esta prueba completa ese límite registrado en E3.
9. HTTP HEAD real al frontend confirmó que el Vite previo negaba .env pero respondía200 al log y dump de backup. Se amplió server.fs.deny conservando TODAS las denegaciones nativas verificadas en Vite8.3 (incluidas .npmrc/.yarnrc.yml y formatos de certificado), más backup, dumps, SQL y logs. Tras recarga automática en el MISMO4174, ocho rutas/variantes privadas responden403, incluidas mayúsculas, escape porcentual, ?raw y @fs; portal, módulo frontend y proxy200. No se descargaron contenidos privados con la herramienta ni se investigaron accesos anteriores: no se infiere una filtración o su ausencia. Producción debe servir solo dist, nunca la raíz del repositorio; esta protección de Vite es de desarrollo.

## Matriz de acceso esperado

| Operación/recurso | Requisito del servidor | Sin requisito |
| --- | --- | --- |
| Cualquier operación /api/portal/ | Sesión válida, perfil activo/verificado, identidad sincronizada cuando usa Auth | 401, antes del caso de uso. |
| Escrituras del portal | Además Origin exacto y X-Portal-Request:1 | 403. |
| IAM roles/permisos/usuarios/auditoría | iam.roles.*, iam.permisos.*, iam.usuarios.* o iam.auditoria.read según la acción | 403; recursos protegidos no disponibles pueden responder 404. |
| Ver eliminados, acceder a super_admin; restaurar usuarios | Reglas super_admin vigentes, más permiso de recurso; Restaurar exige iam.usuarios.update y estado eliminado | No concede acceso por URL/ID; conserva ocultación y protección. |
| Baja de usuarios/roles | Rol administrativo admitido y permiso delete, sin auto-baja ni retirar último superadmin; reglas de sistema intactas | 403/409 según regla. |
| Perfil propio/cambio de clave | Identidad autenticada; comprobación de contraseña actual y versión para cambiarla | No acepta actor arbitrario del cuerpo. |
| CRM | crm.{empresas,sucursales,contactos,suscriptores,leads}.read/manage | 403; empresa y relaciones activas/coherentes para escritura. |
| Catálogo | catalog.{recurso_normalizado}.read/manage; gamas/plantillas conservan permisos de sus casos | 403; valida recurso padre, estado, versión y referencias del mismo alcance. |
| CMS | Permiso granular o agrupado compatible cms.*.read/manage según permisos-cms.ts | 403; valida empresa/sección/destino y visibilidad de eliminados. |
| Consultas públicas | Solo proyección publicada/activa y empresa pública configurada | No habilita tablas privadas ni administración. |
| anon/authenticated/service_role SQL | Sin USAGE de cc_stage, cc_stage_auth y cc_iam; sin EXECUTE de sus funciones | 42501 incluso para service_role con BYPASSRLS. |
| cc_auth_backend SQL | Correspondencia SELECT/INSERT/UPDATE y EXECUTE de dos comprobaciones booleanas | Auth crudo, staging y DELETE de correspondencia denegados. |

## Migraciones y configuración aplicada

Previamente se generaron respaldos reales con lectura completa y SHA-256, sin restaurar sobre ninguna base activa:

- Local: backup/local/correas-center-local-2026-10-19T19-40-33-489Z-96016bc5.dump.
- Supabase: backup/supabase/correas-center-supabase-2026-10-19T19-40-46-371Z-1a3b142d.dump.

Migración REMOTA aplicada una vez: 20261019194337 fase5_entrega4_privilegios_backend, reproducida en scripts/sql/fase5-entrega4-privilegios.sql. Añade rol inicialmente NOLOGIN, grants y política solo para ese backend en correspondencia, dos funciones y revocaciones de EXECUTE/USAGE para roles API; search_path vacío y referencias calificadas. No cambia el esquema auth administrado ni datos de staging. SECURITY DEFINER se usa únicamente para encapsular la lectura de Auth con RLS sin otorgar lectura directa al runtime; es una interfaz interna de servidor, no una política por auth.uid ni una RPC pública. Las funciones y la política no se añadieron para silenciar avisos.

Provisión LOCAL de rol/grants: scripts/sql/fase5-entrega4-local-privilegios.sql, ejecutada transaccionalmente por scripts/configurar-privilegios-desarrollo.ts. No agrega migraciones Prisma ni tablas. Script --plan comprobado antes de --aplicar; impide repetir la aplicación si existe .env.privilegios.local. Mantiene copia privada de configuración anterior y registro privado antes de provisionar, para recuperar un fallo parcial; no repetir a ciegas ni volver a usar credenciales privilegiadas como runtime.

| Archivo privado ignorado | Función |
| --- | --- |
| .env | DATABASE_URL sigue LOCAL, ahora cc_backend_runtime; configuración habitual local. |
| .env.auth.local | URL SQL acotada cc_auth_backend, secret key y CA; solo modo Auth explícito de desarrollo. |
| .env.migracion.local | MIGRATION_DATABASE_URL local y SUPABASE_AUTH_ADMIN_DATABASE_URL; solo Prisma CLI y herramientas administrativas/fixtures. El backend no lo importa. |
| .env.backup.local | LOCAL_BACKUP_DATABASE_URL y SUPABASE_BACKUP_DATABASE_URL administrativas, separadas de ejecución. |
| .env.privilegios.local y backup/configuracion | Registro de provisión y resguardo de configuración, nunca Git ni artefactos públicos. |

prisma7.config.ts conserva su nombre y usa la conexión de migración explícita o privada, con fallback de compatibilidad. tsconfig.backend.json no se alteró. Migración y respaldo conservan privilegios administrativos por su función; el proceso de aplicación usa las conexiones acotadas. En un despliegue deben inyectarse solo secretos runtime y excluir los archivos administrativos; la separación de configuración no equivale a aislamiento del sistema operativo bajo una misma cuenta de desarrollo. Tablas futuras no heredan grants runtime: revisar permisos tras migraciones. El script de integración usa administración solo para montar/limpiar sus fixtures, y el proveedor y HTTP usan runtime.

## Pruebas reales y simuladas

| Evidencia | Naturaleza y resultado |
| --- | --- |
| 675 pruebas de los cuatro contextos | AUTOMATIZADAS con fixtures/dobles, todas aprobadas: autorización, estados, versiones, revocación dentro de transacción, superadmin/último superadmin, relaciones ajenas y respuestas legítimas. No equivalen a probar negocio remoto. |
| verificar-hardening-http.test.ts | 8 pruebas aprobadas: HTTP inyectado para sesión/origen, JSON extra, acceso válido, cuota/Retry-After, IP falsificada, HTTPS y cookies, docs en producción simulada y logs sin error sensible; además proceso Node real con URL de BD ficticia inválida que termina sin imprimir su credencial. Un primer intento falló por origen HTTP en la configuración de prueba HTTPS; corregido el uso de config.origen en el servidor de pruebas y repetido con éxito. No prueba un terminador TLS real ni Plesk. |
| verificar-hardening-inventario.ts | Composición REAL de rutas con HTTP inyectado: 257 operaciones (IAM26/CRM32/Catálogo122/CMS77), todas 401 sin sesión antes de datos; no prueba una política por rol en cada combinación de endpoint. |
| verificar-hardening-bd.ts | REAL PostgreSQL local/remoto: roles sin privilegios administrativos; acceso directo de runtime a Auth/staging y DELETE de correspondencia denegado; funciones privadas válidas con resultado falso para IDs ficticios; 12 peticiones como roles API denegadas con 42501 después de SET ROLE exitoso. No se leyeron filas privadas como roles API. |
| verificar-hardening-archivos.ts | REAL HTTP HEAD contra el Vite en4174: ocho rutas privadas/variantes403 y tres rutas legítimas200. Solo metadatos HTTP, sin leer el contenido del dump/configuración/log. |
| verificar-auth-real.ts | REAL Auth/IAM con runtime limitado: login/logout/cookie, restricciones superadmin, sincronización de clave/email/estados, recuperación por API sin correo, restauración de usuario/auditoría/roles y sesiones revocadas; limpieza propia completa. |
| verificar-hardening-acceso-real.ts | REAL proveedor local habitual con runtime acotado: login, comprobación y revocación aprobados después de corregir el formato JWT. Después, lectura HTTP Auth de cuatro contextos: 403 sin permiso, 200 con permisos asignados, permiso retirado 403 sin renovar cookie mientras otro recurso conserva200, rol inactivo403; usuario inactivo, identidad pendiente, sesión local vencida y revocada401 en los cuatro. Una cuenta y un rol efímeros por ejecución, eliminados al finalizar; sin cuentas históricas modificadas. |

No se volvieron a enviar correos ni a probar el vencimiento remoto exacto. No se restauró una BD como parte de estas pruebas de cuentas. La restauración aislada de los respaldos anteriores conserva su evidencia E3; debe repetirse con el definitivo antes de producción.

## Avisos de seguridad y despliegue

Asesores remotos después de aplicar la migración: 40 INFO rls_enabled_no_policy de staging, esperados por acceso privado cerrado; cc_iam tiene política específica del backend y ninguna abierta a roles API. Se conservaron RLS/grants y se verificó acceso efectivo, sin políticas permisivas para eliminar avisos. Un WARN auth_leaked_password_protection sigue DESACTIVADO. La documentación oficial indica disponibilidad en Pro o superior; el conector no expone el ajuste/plan de facturación para comprobar habilitación. No se contrató ni cambió plan/facturación ni se declara protegida esa condición. El propietario debe verificar un plan compatible y habilitarla en Authentication si corresponde antes de producción, o aceptar expresamente ese riesgo; no se enviaron claves a servicios externos para simular esa protección.

Referencias consultadas: [protección de contraseñas](https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection), [aviso INFO de RLS](https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy), [trustProxy de Fastify](https://fastify.dev/docs/latest/Reference/Server/#trustproxy), [seguridad de funciones PostgreSQL](https://www.postgresql.org/docs/current/sql-createfunction.html). El changelog Supabase consultado advierte retiro de cifrados TLS1.2 antiguos de HTTP a partir de noviembre: Node24/TLS moderno y verify-full se mantienen; no se deshabilitó TLS ni se cambiaron dependencias por ese aviso. No se verificaron todos los clientes futuros.

deploy/nginx-api.conf.example prepara un location HTTPS sin instalarlo: backend loopback, X-Forwarded-For sobrescrito con remote_addr y protocolo del terminador, sin cabeceras reenviadas arbitrarias. Activar TRUSTED_PROXY_CIDRS solo con las IP reales del proxy; no confiar en CDN/hops sin configuración explícita. Se mantienen frontend4174 estricto y backend Auth3002. Producción Auth sigue bloqueada intencionalmente en configurarAuth: este entregable no habilita el corte. Plesk, certificados, cadena proxy, firewall y cuotas distribuidas NO verificados en servidor real; validar en ensayo de despliegue antes de producción.

## Dependencias con entregable asignado

1. Antes de iniciar E5: proponer/confirmar el subhito **E5.0 transición operativa y reconciliación de negocio** como prerrequisito de Storage e integraciones6–8 que necesiten tablas remotas. Alcance: esquema operativo, migraciones explícitas, diferencias posteriores al dump, carga/reconciliación conservando UUID y pruebas de grants/RLS por ese modelo. Su asignación al plan no autoriza ejecutarlo en E4; debe incluirse expresamente en la siguiente solicitud. No queda escondido como RLS ya resuelto.
2. E5.1 Storage y E6–8 integraciones: dependen de las tablas/identidades necesarias de E5.0; no se iniciaron.
3. E9 ensayo de despliegue integral: verificación real Plesk/proxy/HTTPS/cookies, protección de contraseñas filtradas o aceptación explícita de limitación y límites distribuidos si hay varias instancias.
4. E10 corte: respaldo DEFINITIVO, restauración aislada y reconciliación final obligatorias. No es restaurar un usuario de prueba; ningún ensayo anterior sustituye ese corte.

La expiración remota exacta sigue aplazada por orden del propietario; no se reabrió ni cambió. La deuda general de lint sigue separada. No se hizo push/merge ni cambio de rama.

## Archivos y criterio de cierre

Cambios por responsabilidad: app.ts/main.ts/seguridad-despliegue.ts; seguridad-http.ts y manejadores de errores IAM/CRM/Catálogo/CMS y lecturas públicas; proveedor supabase-identidades.ts; prisma7.config.ts, vite.config.ts y .env.example; scripts SQL/provisión/configuración administrativa y verificaciones HTTP/BD/inventario/acceso/archivos; ajuste de verificar-auth-real.ts para separar fixtures y del generador JWT de rotar-credenciales-locales.ts; ejemplo deploy/nginx-api.conf.example; este informe y CONTINUIDAD-CODEX.md. No se modificaron vistas/componentes frontend, prisma/schema.prisma, tsconfig.backend.json, staging ni archivos de docs.

Criterios de desarrollo cumplidos: sesión/origen comunes, permisos de casos y guardas transaccionales conservados, denegación y accesos válidos comprobados, runtime sin administración, roles API sin acceso privado, interfaces booleanas privadas verificadas, controles de no exposición de claves en frontend/logs/respuestas, protección HTTP de archivos privados y configuración proxy explícita. Los límites operativos anteriores no se presentan como pruebas aprobadas ni como aceptación de riesgo del propietario.

La auditoría detectó un entrecomillado incompatible con parseEnv en el JSON de provisión inicial: se corrigieron el productor y únicamente el formato del registro privado, se comprobó su lectura y no se repitió la provisión ni cambiaron sus valores. Una coincidencia del escáner con IAM_JWT_ISSUER se clasificó como identificador público; secretos, passwords y tokens se contrastaron por separado sin imprimirlos.

## Cierre técnico en desarrollo

- pnpm build final: código0, TypeScript frontend/backend y Vite correctos, 1.797 módulos. pnpm db:validate: esquema válido con prisma7.config.ts; sin migraciones/seed/push adicionales. Un intento inicial de compilación detectó Dict<string> frente a Record<string,string> en la configuración; se corrigió el tipo y la repetición pasó.
- ESLint comparó los 23 archivos de código modificados/nuevos con dad3cd5, usando lintText del original con el mismo filePath y lintFiles actual. CERO diferencias en severidad/regla/primera línea de mensaje; archivos nuevos frente a cero diagnósticos. Los últimos ajustes se verificaron también individualmente. No se cambiaron reglas ni se ocultaron errores; el lint general conserva su deuda previa de241 errores/5 advertencias y NO se declara aprobado. Se corrigieron los dos diagnósticos introducidos al manejar lectura de configuración, preservando causa de E/S.
- 675 pruebas de contextos y8 específicas de seguridad correctas, más las verificaciones reales diferenciadas en la tabla. No se sustituyen pruebas reales por mocks ni se afirma cobertura exhaustiva de cada permiso/endpoint/ID o navegador. Scripts de fixtures locales exigen misma BD/puerto local que el runtime; los SDK/conexiones remotos se restringen al proyecto nuevo.
- Auditoría en memoria de17 valores/codificaciones de credenciales configuradas: sin coincidencias en cambios ni bundle frontend. Se excluyen issuer/audience como identificadores públicos. Archivos de configuración privados, registros, logs y respaldos permanecen ignorados y fuera del seguimiento; no se imprime su contenido.
- Backend propio detenido con Ctrl+C y reiniciado con credenciales runtime en3002; frontend existente permanece4174 estricto y recargó la configuración de Vite. Ambos se mantienen iniciados; no se mataron procesos ajenos. Detener con Ctrl+C en sus terminales; no lanzar duplicados. GET/HEAD health y portal/proxy verificados sin cambios de datos de negocio.

El entregable4 queda completado técnicamente para el entorno actual de desarrollo y esquemas existentes, con los límites explícitos de contraseñas filtradas/plan y despliegue real. No acredita protección del esquema operativo remoto inexistente ni autorización de corte. Mantener pendientes asignados: E5.0 propuesto y pendiente de confirmar para preparar/reconciliar destino sin cambiar DATABASE_URL habitual; E9 Plesk/HTTPS y decisión sobre protección de contraseñas; E10 respaldo definitivo y restauración aislada/reconciliación. Valor exacto de expiración remota aplazado. No se inició E5 ni se publicó nada.
