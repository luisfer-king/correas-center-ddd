# Fase 5 — Entregable 3: Auth e IAM

> Estado actual: ENTREGABLE 3 CERRADO por confirmación explícita del propietario, incluidas las comprobaciones funcionales, visuales, de teclado y del diálogo de restauración. Esa evidencia manual fue comunicada por el propietario, no observada directamente por el agente. Se mantienen separados el lint general preexistente, la expiración remota exacta aplazada y la restauración aislada del respaldo definitivo antes de producción. Las secciones siguientes registran cortes históricos; la autorización posterior de iniciar el entregable 4 no implica un cambio de producción.

## Plan de implementación

1. Verificar staging, identidades, migraciones y diferencias contra el dump autorizado.
2. Conservar los UUID históricos; registrar el vínculo con Supabase Auth en un esquema privado. No copiar tablas de staging ni sesiones a un esquema operativo.
3. Mantener PostgreSQL local para IAM y los demás contextos en desarrollo. Seleccionar Auth explícitamente mediante configuración privada. La aplicación en producción no se cambia.
4. Integrar inicio, comprobación y cierre de sesión con cookies HttpOnly, vigencia local máxima de 15 minutos y comprobación de la sesión administrada. Sin refresh automático: se conserva la duración actual.
5. Sincronizar altas, cambios de email/contraseña y bajas lógicas tras las comprobaciones transaccionales existentes. Una marca persistente pendiente impide autenticar una identidad incompleta; nunca otorgar roles desde metadata del proveedor.
6. Recuperación de acceso con PKCE, verificador en cookie HttpOnly y retorno fijo al portal. Mantener cambio de contraseña con comprobación de la actual y revocación de sesiones.
7. Probar regresiones IAM y restricciones de superadministrador, fallos de proveedor, sesiones históricas/revocadas y recuperación. Separar pruebas con dobles de las llamadas reales.

## Checklist de UI: acceso del portal

Cambio acotado a la página existente `acceso-portal.tsx`, referencia de su propio marco. Se aplica finding-patterns/implementing de ui-consistency; se comprueba por un agente distinto. La familia elegida es acceso del portal; contiene una sola página, por lo que sus estilos son referencia, no una convención general contada.

- Conservar main de dos columnas, panel institucional y tarjeta existente; no cambiar navegación pública.
- Conservar los colores y espaciados escritos por la referencia mediante utilidades Tailwind y el tema del portal.
- Conservar títulos, botón de tema y enlace al inicio.
- Añadir recuperación dentro de la tarjeta, accesible desde «Olvidé mi contraseña»; volver a inicio de sesión mediante botón.
- Formulario de solicitud: email con label, type=email, required, maxLength=254 y autoComplete=email.
- Formulario al retornar con `code`: contraseña nueva y confirmación, labels, autoComplete=new-password, mínimo 12 y máximo 256.
- Usar `iamApi` y `ErrorApi`; nunca importar el SDK de Supabase en el navegador ni almacenar tokens/verificadores en localStorage.
- Estado ocupado deshabilita envío, errores con role=alert y confirmaciones con role=status, como la referencia y Mi perfil.
- Limpiar `code` de la URL después de completar o abandonar el flujo; no iniciar sesión automáticamente tras restablecer.
- Mantener el inicio actual y sus restricciones de retorno a `/portal`. La recuperación no redirige por estar autenticado.

## Estado de referencia comprobado

Proyecto nuevo activo: organización y referencia coinciden. Solo existe la migración remota `fase5_entrega2_ensayo_privado`. Staging tiene 39+1 tablas, 45 FK, 2 perfiles/cuentas, 113 sesiones históricas; Auth administrado tiene 0 usuarios y 0 sesiones. No hay conflictos de UUID/email y ambos perfiles tienen email verificado. Hashes Argon2id, sin imprimir sus valores. Los respaldos previos se leyeron completos y se verificaron sus hashes, pero no se ensayó una restauración aislada; queda pendiente antes del corte productivo.

## Implementación y migraciones

- Migración **local** `20261019000100_iam_identidades_supabase_desarrollo`: añade `public.iam_identidades_auth` y su FK hacia la cuenta local, UUID estable, proyecto autorizado, versión, indicador pendiente y necesidad de sincronizar contraseña. Se aplicó con `prisma migrate deploy --config prisma7.config.ts`, después de un respaldo local. No modifica los registros históricos de Prisma ni sus checksums.
- Migración **remota** `fase5_entrega3_correspondencia_identidades`, aplicada con el conector únicamente al proyecto nuevo: crea `cc_iam.identidades` y registra los dos UUID históricos; la FK de `auth_user_id` apunta al Auth administrado. Esquema privado, RLS activado y sin permisos para PUBLIC/anon/authenticated/service_role. SQL reproducible en `scripts/sql/fase5-entrega3-identidades.sql`. No se repite la carga ni se crea un esquema operativo con copias de staging.
- Las dos cuentas históricas se crearon con la API oficial `auth.admin.createUser`, sus UUID originales y hashes existentes. La API exige parámetros Argon2 en orden `m,t,p`, mientras que el productor local los escribe `m,p,t`. Se normaliza únicamente el orden, conservando sal y digest; los hashes de origen quedan intactos. Fuente contrastada: https://github.com/supabase/auth/blob/master/internal/crypto/password.go
- Para cambiar una contraseña existente se usa `admin.updateUserById` con la nueva contraseña solo en memoria, después de autorizar y confirmar la escritura IAM. El endpoint de actualización ignora `password_hash`, aunque la creación permite importarlo. No se guardan contraseñas en texto, ni en la cola pendiente, ni en auditoría.
- Una sincronización fallida mantiene la identidad bloqueada para el portal. `pnpm db:auth:sync` reintenta importaciones y cambios de estado/email; si hay un cambio de contraseña pendiente que no se puede deducir del hash remoto, se debe volver a introducir la nueva contraseña o usar recuperación. La recuperación permite resolver una identidad vinculada pendiente sin conceder una sesión del portal.
- Auth verifica firma/usuario, y una conexión SQL independiente comprueba que `session_id` exista todavía en `auth.sessions`, no esté vencida y corresponda al UUID registrado. IAM además verifica huella del token, sesión local, perfil habilitado, email verificado y sincronización completa. Roles y permisos se consultan en IAM en cada operación; nunca se toman de `user_metadata`.
- Las sesiones nuevas duran como máximo 15 minutos en el portal. No se almacenan refresh tokens ni hay renovación automática, conservando la duración anterior. Las 113 sesiones históricas de staging no se importan al Auth administrado.
- Administración mantiene los controles transaccionales existentes: usuario/rol/permisos activos, estados y bajas lógicas, protección del superadministrador y del último superadministrador, auditoría con IP y agente de usuario. El cambio de contraseña propia compara también la versión del hash dentro de la transacción para rechazar una validación anterior a otro restablecimiento.
- Recuperación usa PKCE, cookie HttpOnly con comprobante firmado, cifrado AES-256-GCM y expiración, origen obligatorio, límites de solicitudes, respuesta uniforme y cookies cifradas del mismo tamaño para cuentas conocidas/desconocidas. El tamaño por sí solo no ocultaba el formato distinto de los comprobantes: la revisión independiente lo detectó y se corrigió cifrando ambos con el mismo formato antes de responder. Al completar se revocan sesiones y se vuelve al acceso, sin iniciar sesión automáticamente.

## Archivos por responsabilidad

- Configuración y comandos: `package.json`, `pnpm-lock.yaml`, `.gitignore`, `scripts/iniciar-backend-auth.ts`, `scripts/iniciar-frontend-auth.mjs`; archivo privado `.env.auth.local` ignorado por Git.
- Persistencia: `prisma/schema.prisma`, nueva migración local y cliente Prisma regenerado en `src/backend/generated/prisma` (incluido `IdentidadAuth`). No se renombró `prisma7.config.ts` ni se cambió `tsconfig.backend.json`.
- Dominio de integración: puerto `application/ports/proveedor-identidades.ts`, extensión de `repositorio-administracion-usuarios.ts` y caso `administrar-usuarios.ts`.
- Adaptadores IAM: `configuracion-auth.ts`, `supabase-identidades.ts`, `normalizar-hash-argon2.ts`, `gestor-identidades-auth.ts`, `sesiones-supabase.ts`; composición y repositorios existentes de administración/Mi perfil adaptados.
- HTTP: `src/backend/app.ts`, `presentation/rutas-recuperacion.ts`, registro de rutas y errores IAM.
- Frontend: `features/iam/api/cliente-iam.ts` y `presentation/acceso-portal.tsx`.
- Operación y evidencia: `scripts/sincronizar-auth.ts`, `scripts/verificar-corte-auth.ts`, `scripts/verificar-auth-real.ts`, prueba nueva `infrastructure/tests/auth-supabase.test.ts` y `scripts/verificar-auth-recuperacion.test.tsx`.
- Respaldo: `scripts/backup-db.mjs` y `scripts/RESPALDOS.md` incluyen ahora `cc_iam`.

## Pruebas y límites

### Comprobaciones ejecutadas realmente

- Comparación de solo lectura del único dump autorizado, BD local y staging: las 40 tablas y las 4.729 filas del dump coinciden con staging por huella de contenido. En las tablas originales de la base local la única diferencia es el octavo registro de migración añadido por este entregable. El dump no se ejecutó: sus bloques COPY se interpretaron como referencia y se normalizaron mediante SELECT, sin importar datos.
- Sincronización de 2 cuentas históricas con la API oficial, UUID estables y sin activar sesiones previas. Comprobación remota posterior: 2 cuentas, 2 vínculos históricos completos, 0 vínculos de prueba, 0 sesiones administradas; staging conserva 113 sesiones y 45 FK. `public` remoto sigue sin tablas de la aplicación.
- Prueba real `scripts/verificar-auth-real.ts`, con cuentas efímeras propias: login con contraseña importada, restricciones frente al superadministrador, cambio de contraseña con rechazo de la anterior y revocación de sesiones, alta, cambio de email, inactivación/reactivación, cierre y eliminación lógica. Se limpia solo lo creado por la prueba; no se cambian los dos usuarios históricos. Las secuencias de auditoría pueden avanzar sin reiniciarse durante las pruebas.
- El mismo script verificó la composición real Fastify mediante `inject`: disponibilidad de recuperación, POST login 200 con cookie HttpOnly propia de Auth y cuerpo sin token, GET sesión 200, POST cierre 204 y GET con la cookie anterior 401. Usó la conexión real de Supabase y la base IAM local, con cuentas efímeras.
- Recuperación real a nivel de API: `generateLink(type=recovery)` y `verifyOtp(type=recovery)` emitieron y verificaron un comprobante sin enviar email. Un token Auth sin sesión de portal se rechazó. Esto no prueba la entrega de correo ni un recorrido real por PKCE desde el email.
- Suite final IAM/HTTP/UI: **49 pruebas correctas**, incluyendo reglas existentes y los casos nuevos. La prueba PKCE usa HTTP simulado; las dos pruebas UI usan jsdom y API simulada. No confundirlas con llamadas reales al servicio.
- Tras el ajuste final del cifrado se repitieron las 14 pruebas afectadas (12 de integración con dobles y 2 de UI): todas correctas, incluido formato/tamaño uniforme y rechazo de alteraciones del comprobante.
- TypeScript de backend y frontend, compilación Vite y ESLint de los archivos modificados comprobados. Los primeros intentos de tsx dentro del entorno restringido fallaron antes de cargar pruebas (`uv_os_get_passwd ENOMEM`); las ejecuciones fuera de ese entorno fueron las que validaron los resultados.
- Revisión independiente del código y UI: se corrigieron una carrera en cambio de clave, la sesión visual tras recuperar y el seguimiento de cuentas de prueba si un alta confirma localmente pero falla al sincronizar. No se verificó visualmente el layout en navegador; jsdom no demuestra geometría ni desbordamientos.
- Advisor de seguridad consultado después de la migración: 41 avisos INFO de RLS sin políticas en tablas privadas de staging y correspondencia, acordes con su cierre. También informa 1 WARN porque la protección de contraseñas filtradas de Auth está desactivada: https://supabase.com/docs/guides/auth/password-security#password-strength-and-leaked-password-protection . Se registra para el hardening del entregable 4, sin cambiar ajustes fuera de alcance.
- Respaldo final posterior a limpiar pruebas: `backup/supabase/correas-center-supabase-2026-10-19T03-14-19-596Z-224e6cdc.dump`, 464.533 bytes. SHA-256 contrastado con ambos auxiliares, tamaño contrastado con el manifiesto y lectura completa con pg_restore sin destino. Contenido contado desde SQL en memoria: staging 40 tablas/4.729 filas, `cc_iam.identidades` 2 filas, `auth.users` 2, `auth.sessions` 0. No se ejecutó el SQL ni se restauró una BD.
- El usuario confirmó en el panel la URL de retorno `http://localhost:4174/portal/acceso?recuperacion=1`, conservando Site URL y las URLs anteriores. El agente no pudo comprobarla en el navegador porque falló la conexión de la herramienta al panel.

### Pendientes explícitos

- Ensayo manual de recepción de email y recorrido completo PKCE en el mismo navegador, con un correo autorizado. No se enviaron correos a usuarios históricos. Revisar las restricciones del remitente de Auth para cuentas ajenas al equipo; no se configuró SMTP de negocio ni se avanzó a los entregables 6–7.
- Restauración aislada de los respaldos antes del corte productivo. Leer el índice, descomprimir y comprobar SHA-256 no equivale a restaurar una base.
- Prueba visual en navegador. No se modificó el sitio en producción ni se inició el entregable 4. Los datos de negocio permanecen locales en este ensayo; la copia operativa remota y el corte no se ejecutaron.

## Cómo probar el entorno separado

Se conservan `pnpm dev:backend` y `pnpm dev:frontend` con su comportamiento anterior. `.env.auth.local` permanece en modo `local` por defecto; no tocar `DATABASE_URL`.

En dos terminales:

```powershell
pnpm dev:backend:auth
pnpm dev:frontend:auth
```

Backend de Auth en `127.0.0.1:3002`, frontend en `http://localhost:4174`. El inicio explícito fija el proveedor Supabase solo para ese proceso. Cookies independientes `cc_portal_supabase_dev`, para no sobrescribir las del backend local habitual. Se reutilizan los mismos datos IAM locales en desarrollo; los cambios reales que se hagan desde ese portal sí actualizarán sus cuentas vinculadas en el Supabase nuevo.

Conexiones separadas: `DATABASE_URL` para aplicación local, `SUPABASE_AUTH_DATABASE_URL` para comprobación de sesiones/registro de Auth y `SUPABASE_BACKUP_DATABASE_URL` para respaldo. Las migraciones remotas se aplicaron con el conector. No se propagó ninguna de estas credenciales al frontend. El modo Supabase de este entregable rechaza `NODE_ENV=production`.

## Inventario exacto de archivos del entregable

- `.gitignore`
- `CONTINUIDAD-CODEX.md`
- `FASE5-ENTREGABLE3.md`
- `package.json`
- `pnpm-lock.yaml`
- `prisma/migrations/20261019000100_iam_identidades_supabase_desarrollo/migration.sql`
- `prisma/schema.prisma`
- `scripts/RESPALDOS.md`
- `scripts/backup-db.mjs`
- `scripts/iniciar-backend-auth.ts`
- `scripts/iniciar-frontend-auth.mjs`
- `scripts/sincronizar-auth.ts`
- `scripts/sql/fase5-entrega3-identidades.sql`
- `scripts/verificar-auth-real.ts`
- `scripts/verificar-auth-recuperacion.test.tsx`
- `scripts/verificar-corte-auth.ts`
- `src/backend/app.ts`
- `src/backend/contexts/identity-access-management/application/ports/proveedor-identidades.ts`
- `src/backend/contexts/identity-access-management/application/ports/repositorio-administracion-usuarios.ts`
- `src/backend/contexts/identity-access-management/application/use-cases/usuarios/administrar-usuarios.ts`
- `src/backend/contexts/identity-access-management/infrastructure/componer-iam.ts`
- `src/backend/contexts/identity-access-management/infrastructure/configuracion-auth.ts`
- `src/backend/contexts/identity-access-management/infrastructure/gestor-identidades-auth.ts`
- `src/backend/contexts/identity-access-management/infrastructure/normalizar-hash-argon2.ts`
- `src/backend/contexts/identity-access-management/infrastructure/prisma-administracion-usuarios.ts`
- `src/backend/contexts/identity-access-management/infrastructure/prisma-mi-perfil.ts`
- `src/backend/contexts/identity-access-management/infrastructure/sesiones-supabase.ts`
- `src/backend/contexts/identity-access-management/infrastructure/supabase-identidades.ts`
- `src/backend/contexts/identity-access-management/infrastructure/tests/auth-supabase.test.ts`
- `src/backend/contexts/identity-access-management/presentation/errores-http.ts`
- `src/backend/contexts/identity-access-management/presentation/registrar-rutas-iam.ts`
- `src/backend/contexts/identity-access-management/presentation/rutas-recuperacion.ts`
- `src/backend/generated/prisma/browser.ts`
- `src/backend/generated/prisma/client.ts`
- `src/backend/generated/prisma/commonInputTypes.ts`
- `src/backend/generated/prisma/internal/class.ts`
- `src/backend/generated/prisma/internal/prismaNamespace.ts`
- `src/backend/generated/prisma/internal/prismaNamespaceBrowser.ts`
- `src/backend/generated/prisma/models.ts`
- `src/backend/generated/prisma/models/Empresa.ts`
- `src/backend/generated/prisma/models/IdentidadAuth.ts`
- `src/backend/generated/prisma/models/Sucursal.ts`
- `src/backend/generated/prisma/models/Usuario.ts`
- `src/frontend/features/iam/api/cliente-iam.ts`
- `src/frontend/features/iam/presentation/acceso-portal.tsx`

Archivo privado creado y configurado fuera de Git: `.env.auth.local` (sin reproducir valores).

## Revisión de cierre del entregable 3 — 18/10/2026 (Bolivia)

Esta sección actualiza el corte anterior; los conteos de dos cuentas y el respaldo anterior corresponden al momento previo a crear la cuenta temporal autorizada.

### Separación operativa y recuperación de sincronización

| Operación | Persistencia y servicio actual |
| --- | --- |
| Catálogo, CMS, CRM y demás negocio | PostgreSQL local mediante DATABASE_URL; no hay copia operativa remota |
| Perfiles, roles, permisos, restricciones del superadministrador y auditoría | PostgreSQL local; la autorización se consulta allí, no desde user_metadata |
| Comandos habituales de desarrollo | Autenticación y sesiones locales |
| Desarrollo explícito con comandos :auth | Credenciales y sesiones administradas por Supabase Auth; sesión del portal y vínculo pendiente/versionado en PostgreSQL local |
| Comprobación y cierre de sesión en modo Auth | Estado local más sesión remota vigente; cierre local primero y revocación remota |
| Altas, cambios de correo/clave y estado | Transacción local seguida de sincronización de identidad remota; UUID conservado |
| Recuperación | Email/PKCE con Supabase, actualización local y auditoría, sincronización remota y revocación de sesiones |
| Staging | cc_stage y cc_stage_auth privados, solo ensayo; sus sesiones históricas no habilitan acceso |

Una escritura local puede quedar confirmada aunque falle la llamada externa: iam_identidades_auth conserva pendiente, version y sincronizarClave. Mientras esté pendiente se bloquea el acceso por el portal Auth. Tras corregir conectividad/configuración, ejecutar `pnpm db:auth:sync`: reintenta vínculos pendientes sin recrear los ya preparados. Se serializa por UUID y se comprueba la versión para no confirmar una edición concurrente. Un cambio de contraseña de una cuenta remota existente exige volver a introducir la contraseña o usar recuperación; no se guarda texto plano ni puede resolverse sustituyendo el hash remoto por SQL. No borrar el indicador pendiente para desbloquear manualmente. Un conflicto de UUID/correo requiere revisar la correspondencia, conservando ambas identidades hasta resolverlo.

### Migraciones que todavía faltan para negocio remoto

Se verificó el historial remoto: únicamente ensayo privado del entregable 2 (`20261018210800`) y correspondencia de identidades del 3 (`20261019014057`). No se aplicó otra migración en esta revisión. public sigue sin tablas de negocio; cc_stage contiene 39 tablas y cc_stage_auth una, cc_iam una. Los 113 registros históricos de sesiones siguen en staging.

Falta definir el esquema operativo definitivo y preparar migraciones versionadas de enums, tablas, índices y restricciones de negocio/IAM. El modelo Prisma actual apunta a public y su Usuario local no puede desplegarse sobre auth.users administrado. Se requiere adaptar esa relación al UUID Auth preservado, transferir selectivamente los datos reconciliados (sin historial Prisma ni sesiones antiguas como operativas), ajustar secuencias y verificar claves foráneas, conteos y huellas. Los cambios locales posteriores al dump —incluidos vínculos, auditoría y la cuenta temporal— necesitan un corte actualizado antes de transferir. Después corresponderán permisos/RLS, conexión de ejecución y ensayo de corte, dentro de sus entregables autorizados. No se ejecutó ninguna de estas tareas ni se inició el entregable 4.

### Evidencia adicional real y simulada

- Se repitió scripts/verificar-auth-real.ts contra PostgreSQL local y el Supabase nuevo: login/cookie/comprobación/cierre, administración, protección de superadministrador, cambio de clave y correo, revocación y bajas pasaron; se limpiaron únicamente sus cuentas efímeras. Se añadió rechazo REAL de un segundo verifyOtp con el mismo comprobante recovery. generateLink no envía email.
- Las 14 pruebas afectadas (12 backend con dobles y 2 UI jsdom) pasaron. Incluyen reutilización PKCE simulada y vencimiento del comprobante con reloj adelantado. No demuestran un enlace de correo vencido realmente.
- Se creó por autorización expresa una cuenta temporal con correo y contraseña tomados exclusivamente de .env.auth-prueba.local, ignorado por Git. Tiene super_admin activo; login y cierre reales correctos. Es una excepción de fixture a la longitud inicial, sin reducir la validación normal ni la de recuperación (12 caracteres). Se conserva para revisión del propietario; no se alteraron las contraseñas históricas. El script genérico es scripts/preparar-cuenta-recuperacion.ts; no contiene sus credenciales.
- La API oficial aceptó una única solicitud REAL de email de recuperación al buzón personal autorizado. Esto prueba aceptación, no recepción. El diagnóstico usa PKCE sin persistir el verificador: ese enlace no sirve para completar el flujo del portal. Para el ensayo integral se debe solicitar otro desde el formulario en el mismo navegador y conservar su cookie.
- La configuración pública Auth confirma email habilitado y autoconfirmación deshabilitada; no expone SMTP. No se verificaron credenciales SMTP ni entrega. Si el correo no llega, revisar Auth Logs y configuración SMTP/remitente y restricciones de destinatarios en el proyecto nuevo antes de repetir.
- Chrome muestra /portal/acceso en localhost:4174, pero la herramienta devuelve `Debugger unattached` incluso después de la confirmación del propietario de habilitar la extensión. No fue posible inspeccionar DOM, interactuar ni verificar visualmente el portal. No se sustituye esta prueba por jsdom.

### Pendientes que impiden aprobar la recuperación integral

Recorrer PKCE desde el formulario y correo en el mismo navegador, cambiar contraseña, rechazar la antigua y volver a probar el enlace usado. También falta comprobar con un enlace realmente vencido por tiempo (la prueba del reloj es simulada). Hasta entonces estos puntos quedan SIN APROBAR. La revisión visual real sigue bloqueada por la conexión del navegador. Mantener además la restauración aislada como requisito antes del corte productivo: no se restauró sobre ninguna base activa.

### Cierre seguro con Git

Se comprobó ausencia de procesos Git, estabilidad del index.lock vacío y apertura exclusiva del archivo antes de eliminar únicamente ese bloqueo residual. No se finalizaron procesos ni se usaron reset/clean. Se detectaron .env y cuatro dumps previamente versionados: se retiraron solo del índice y se conservaron en disco; se sanitizó .env.example y se agregaron exclusiones. El historial anterior aún contiene esos archivos; excluirlos del commit actual no reescribe dicho historial. No se hizo push, merge ni cambio de rama.

Validación de cierre adicional: `pnpm typecheck` y ESLint de los tres archivos de prueba/aprovisionamiento modificados terminaron con código 0. `git diff --cached --check` sin errores; las exclusiones privadas fueron verificadas también sobre el índice, no solo mediante .gitignore.


### Confirmación posterior del propietario

El propietario confirmó que recibió exitosamente el correo de recuperación en el buzón autorizado. La recepción queda acreditada por su confirmación, sin inspección del buzón por el agente. Esta actualización sustituye únicamente el pendiente de recepción indicado en los cortes anteriores. Continúan pendientes el recorrido PKCE desde el portal en el mismo navegador, el cambio de contraseña mediante ese enlace y las comprobaciones de reutilización y vencimiento del enlace de correo. No utilizar el enlace diagnóstico para completar el portal: su verificador PKCE no se conservó. No se inició el entregable 4.

## Diagnóstico de arranque y publicación histórica — 19/10/2026

Commit anterior confirmado: `e7afcf43500f3fff6ec882162060b06bc244a1ba`, «Integra Supabase Auth en desarrollo y documenta validaciones pendientes».

### Puertos y comunicación real

Al comenzar esta revisión no había listeners en 3002 ni 4174, ni procesos de los iniciadores Auth anteriores. Por ello no es posible atribuir retrospectivamente un PID al error recibido. En la sesión anterior el agente sí dejó ambos servicios ejecutándose (backend PID 25004; sesiones propias de herramientas 72440 y 57249), compatibles con el conflicto que reportó el propietario. No seguían activos en esta revisión. No se detuvo ni finalizó ningún proceso.

Se iniciaron una sola vez desde este proyecto:

| Servicio | PID observado | Comando | Escucha |
| --- | --- | --- | --- |
| Backend Auth | 15904 | node --import tsx scripts/iniciar-backend-auth.ts | 127.0.0.1:3002 |
| Frontend Auth | 28324 | node scripts/iniciar-frontend-auth.mjs | localhost:4174 (IPv6 ::1) |

Los dos procesos se iniciaron por el agente en esta revisión, desde la carpeta del proyecto; sus comandos y propietarios TCP se contrastaron mediante CIM y Get-NetTCPConnection. Se conservan ejecutándose al finalizar para el ensayo manual; estos PID son una observación, no identificadores permanentes.

Pruebas HTTP REALES, sin mocks: GET /api/health devolvió 200 y status=ok tanto directamente en 3002 como a través de 4174; GET /api/iam/autenticacion devolvió 200 y recuperacion=true en ambos. La petición por 4174 atravesó el proxy configurado hacia 127.0.0.1:3002. Esto comprueba conectividad y proveedor Auth habilitado, no equivale a una prueba visual ni a recuperar la contraseña. No se enviaron nuevos correos en este diagnóstico.

No fue necesario modificar código: scripts/iniciar-frontend-auth.mjs ya fija port=4174, strictPort=true y proxy /api a 3002. No se permitió cambio automático de puerto. El backend explícito fija proveedor supabase, con valor predeterminado API_PORT=3002 y PORTAL_ORIGIN=http://localhost:4174; no usar variables externas que sobrescriban esos valores en este ensayo.

### Cómo utilizar, iniciar y detener

Usar ahora http://localhost:4174/portal/acceso sin iniciar duplicados. La cuenta temporal permanece disponible. No eliminarla ni sus sesiones hasta terminar y registrar todos los pasos solicitados; después retirar exclusivamente su UUID autorizado y sus sesiones, preservando cuentas históricas y auditoría.

Cuando los servicios estén detenidos, abrir dos terminales en F:\Data\ReactJS_Dev\correas-center-ddd y ejecutar `pnpm dev:backend:auth` en la primera y `pnpm dev:frontend:auth` en la segunda. Mantener las terminales abiertas. Para detener las instancias propias de esas terminales, usar Ctrl+C en cada una, empezando por frontend, y verificar que se liberan los puertos antes de reiniciar. Las instancias actuales pertenecen a las sesiones de herramientas del agente (1441 backend y 56318 frontend): el propietario puede pedir al agente detener esas dos sesiones de forma controlada. No usar taskkill /F, ni detener todos los node.exe, ni reutilizar estos PID sin verificar nuevamente su comando y propietario. No se añadió ningún servicio automático.

### Estado separado de recuperación

| Comprobación | Evidencia y estado |
| --- | --- |
| Recepción del correo | Confirmada por el propietario para el envío diagnóstico anterior |
| Cambio de contraseña desde enlace solicitado en el portal | PENDIENTE |
| Inicio de sesión con la contraseña nueva de ese recorrido | PENDIENTE |
| Rechazo de la contraseña anterior de ese recorrido | PENDIENTE |
| Rechazo de reutilización del enlace de correo | PENDIENTE; la prueba API con verifyOtp reutilizado pasó, pero no sustituye este recorrido |
| Rechazo de enlace realmente vencido | PENDIENTE; solo existe prueba con reloj simulado |
| Revisión visual real | PENDIENTE; herramienta de navegador no disponible en esta revisión |

Vigencia local comprobada en código: cookie de recuperación maxAge=3600 segundos y comprobante cifrado exp=emisión+3600000 ms (una hora). No confundirla con la vigencia remota del token de email: su configuración actual no está expuesta por las herramientas disponibles; se solicitó al propietario el valor de Email OTP Expiration del proyecto nuevo. No se asume el valor predeterminado del servicio. Para demostrar vencimiento REMOTO hace falta registrar ese valor y la hora de emisión de un enlace nuevo, dejarlo sin usar hasta superarlo y comprobar su rechazo en Supabase; esperar una hora y perder la cookie local solo probaría la caducidad local. No consumir el enlace reservado para vencimiento ni sustituir esa evidencia por reutilización. Para el cambio normal, pedir un enlace nuevo desde el formulario y abrirlo en el mismo navegador/perfil, conservando la cookie. No usar el enlace diagnóstico. Mantener el requisito de restauración aislada antes del corte productivo.

### Exposición en Git y rotación pendiente

Consulta REAL de solo lectura mediante git ls-remote --heads origin: nueve ramas actuales, cuyos SHA coincidieron con las referencias remotas locales. Se comprobó por ascendencia que commits que incorporaron .env y cada uno de los cuatro dumps están en el historial alcanzable de esas ramas actuales. Por tanto su publicación en ese remoto está CONFIRMADA; no depende solo de referencias locales antiguas. No se determinó visibilidad pública del repositorio, accesos efectivos, clones, forks ni copias anteriores. No hubo fetch que altere ramas, push ni reescritura.

Inspección de variables históricas sin mostrar valores: .env publicado contiene DATABASE_URL, IAM_JWT_SECRET_B64 y SEED_ADMIN_PASSWORD, además de SEED_ADMIN_EMAIL (identificador, no secreto). Requieren rotación pendiente: contraseña del usuario PostgreSQL incluida en DATABASE_URL (y cualquier reutilización), secreto de firma JWT IAM con invalidación de sesiones que corresponda, y contraseña del administrador provisionado desde seed cuando siga vigente o se haya reutilizado. Los dumps previamente identificados contienen hashes de contraseñas: renovar las claves de las cuentas afectadas e invalidar sus sesiones, considerando las identidades Auth vinculadas; no alterar cuentas históricas dentro de esta tarea. Los hashes expuestos no se vuelven seguros al retirar los archivos del índice. Revisar también copias descargadas y accesos al repositorio.

No se halló evidencia en las variables históricas revisadas de secret key Supabase o SMTP; no se afirma que una auditoría limitada descarte exposición en cualquier otro archivo/copia. Si una credencial de ese tipo fue incorporada o compartida por otro medio, deberá rotarse en su servicio. No se revelaron valores, no se rotó nada automáticamente y no se reescribió historial. .env y dumps siguen conservados en disco e ignorados, fuera del índice. El proyecto Supabase antiguo no se modificó. Entregable 4 no iniciado.

## Corrección del recorrido de recuperación reportado — 19/10/2026

### Hallazgo y causa del caso reportado

La captura muestra el formulario de contraseña nueva y el aviso de demasiados intentos al guardar. Se revisaron los logs REALES de la instancia backend: después de una solicitud de recuperación 200, el primer guardado y los siguientes fueron 401; tras superar los cinco intentos por minuto, devolvió 429. Los rechazos iniciales tardaron unos milisegundos y no hubo intercambio /token con Supabase asociado al recorrido. La captura mostraba por tanto el efecto de los reintentos, no el fallo inicial.

El propietario aclaró que realizó ambas pruebas cruzando navegador: solicitud en Codex y apertura del enlace en Chrome, y luego solicitud en Chrome y apertura en Codex. Esos navegadores mantienen cookies separadas. El código del enlace no traslada el comprobante PKCE HttpOnly emitido por el portal. La ausencia de ese comprobante explica el rechazo previo a Supabase; no demuestra un defecto de expiración ni justifica prolongar plazos o quitar la verificación. No se inspeccionó el valor de sus cookies. Abrir ambos pasos en Chrome con el mismo perfil y localhost:4174 es el recorrido que falta acreditar.

### Correcciones aplicadas

- Backend: falta de cookie devuelve 401 con error específico `Falta el comprobante del navegador`, sin exponer valores ni contactar con Supabase. Se conserva el rechazo seguro.
- Portal: al pedir recuperación se explica abrir en el mismo navegador/perfil y no trasladar el enlace entre Codex y Chrome. Al guardar se distingue comprobante ausente de enlace utilizado/vencido/no correspondiente; se indica solicitar uno nuevo y se bloquea reenviar el mismo código después de 401, evitando la sucesión de reintentos que ocultó el error inicial con 429. El límite sigue activo; un 429 real conserva la indicación de esperar un minuto.
- Los errores del retorno de Supabase en query o fragmento muestran un aviso comprensible y no permiten guardar. No se muestran error_description ni datos arbitrarios del enlace. Volver al acceso retira los parámetros de recuperación y de error.
- Se conservan formulario, validación de 12 caracteres, confirmación de éxito y retorno al acceso. No se cambiaron URL de retorno, puertos, proxy, SameSite, intercambio PKCE ni plazos: sesión portal 15 minutos, cookie/comprobante recuperación una hora; vigencia remota del email aún no verificada.

Archivos cambiados en esta corrección: rutas-recuperacion.ts, acceso-portal.tsx y sus pruebas auth-supabase.test.ts y scripts/verificar-auth-recuperacion.test.tsx, además de este informe.

### Verificación real, simulación y revisión independiente

- Backend propio reiniciado mediante Ctrl+C en su sesión de herramientas anterior y arranque único en el puerto libre 3002; frontend 4174 conservado, con HMR. Ambos quedan ejecutándose para el ensayo del propietario (nueva sesión backend 33414; frontend 56318). No se finalizaron procesos ajenos ni se cambiaron puertos.
- HTTP REAL a través de localhost:4174: health 200, autenticacion 200 con recuperacion=true y POST completar sin cookie 401 con mensaje específico. Se usó un código diagnóstico inválido, sin enviar email ni cambiar contraseña. Esto reproduce la condición de comprobante ausente, no el recorrido del correo ni un enlace realmente vencido.
- 12 pruebas backend pasaron; incluyen HTTP inject con dobles, cookie HttpOnly, origen y PKCE simulado. 7 pruebas UI jsdom pasaron: éxito/retorno al acceso, ausencia de comprobante, enlace rechazado, 429 y errores de callback query/hash. TypeScript pasó. Estas pruebas no acreditan recepción, cookies de Chrome ni guardar realmente desde el email.
- Revisión de UI por un agente distinto del autor, sin hallazgos materiales; repitió 7 pruebas jsdom. Se calibró el chequeo con una copia temporal de un solo archivo fuera del repositorio y una diferencia intencional de bloqueo tras 401, correctamente detectada; copia retirada. Esta calibración no valida geometría, navegador ni servicios externos.
- Se intentó Computer Use sobre Chrome. El control terminó porque no pudo determinar la URL actual con confianza suficiente para aplicar su política. Se detuvieron las acciones UI; no se evitó esa restricción con otra automatización. No se afirma reproducción visual real por el agente. La captura del propietario sí fue leída como evidencia del error.

### Qué falta para cerrar

**Errores que impiden usar el recorrido:** el cruce Codex/Chrome carece del comprobante y seguirá rechazado por diseño. Se corrigieron la explicación insuficiente y la posibilidad de insistir en el mismo código tras 401. Todavía no puede declararse ausencia de otros fallos hasta ejecutar el recorrido completo en un único navegador. Si ese recorrido falla, registrar paso y mensaje y continuar la corrección; no aprobarlo por el correo recibido ni por los tests.

**Pruebas pendientes:** recepción del correo anterior CONFIRMADA por el propietario; guardar contraseña desde un enlace nuevo solicitado y abierto en el mismo Chrome/perfil, confirmación de éxito, login con la nueva clave, rechazo de la anterior, mensaje al reutilizar ese enlace y rechazo de otro realmente vencido permanecen PENDIENTES de resultado del propietario. Se solicitaron esos resultados sin pedir enlaces ni claves. La revisión visual por el agente sigue PENDIENTE por el bloqueo de la herramienta. Mantener la cuenta temporal y sus sesiones hasta completar y registrar las pruebas, para retirar después exclusivamente esa cuenta autorizada. Restauración aislada sigue siendo requisito antes del corte productivo, no se ejecutó ninguna restauración.

**Mejoras opcionales:** reducción a 15 minutos del comprobante de recuperación aplazada por instrucción expresa; los plazos actuales se mantienen. Una cuenta regresiva de rate limit puede esperar. Ninguna mejora sustituye las pruebas anteriores. Las rotaciones de credenciales publicadas registradas en la sección anterior continúan pendientes, sin acciones destructivas ni reescritura de historial en este cierre. No se inició entregable 4 ni se modificó producción.

ESLint de los cuatro archivos de código/pruebas modificados terminó con código 0; `git diff --check` sin errores. La revisión de secretos del diff no encontró coincidencias con valores privados configurados; no hay .env privados ni dumps ni respaldos en el índice, ni index.lock. Solo se preparan los cinco archivos de esta corrección.

## Resultado del ensayo manual confirmado por el propietario — 19/10/2026

El propietario confirmó que el recorrido en Chrome con el mismo perfil funcionó: restableció la contraseña, vio «Contraseña actualizada» y pudo acceder con la nueva contraseña. Se registran como pruebas MANUALES REALES informadas por el propietario, no como observación directa ni automatización del agente. Esta confirmación sustituye los pendientes anteriores únicamente para solicitud/apertura del enlace en el mismo navegador, guardado, confirmación y login con clave nueva.

| Paso | Estado actualizado |
| --- | --- |
| Recepción del correo | Confirmada previamente por el propietario |
| Restablecimiento desde el enlace en el mismo Chrome/perfil | Confirmado por el propietario |
| Mensaje «Contraseña actualizada» | Confirmado por el propietario |
| Acceso con contraseña nueva | Confirmado por el propietario |
| Rechazo de contraseña anterior | PENDIENTE de confirmación explícita |
| Rechazo del enlace de correo reutilizado | PENDIENTE de confirmación explícita; no sustituir por la prueba API anterior |
| Rechazo de enlace realmente vencido | PENDIENTE; expiración remota aún no verificada |
| Revisión visual por el agente | PENDIENTE por bloqueo de la herramienta |

No queda un fallo funcional reportado en el recorrido válido confirmado; las verificaciones negativas anteriores siguen pendientes y el entregable 3 no se declara cerrado. La cuenta temporal se conserva para completarlas. No se cambiaron plazos, credenciales, datos ni servicios en esta actualización. Continúan pendientes la restauración aislada antes del corte y las rotaciones de credenciales expuestas ya registradas. No se inició entregable 4.

## Cierre de pruebas manuales y retirada de cuenta temporal — 19/10/2026

El propietario confirmó explícitamente que se rechaza la contraseña anterior, el enlace reutilizado y el enlace vencido. Se suman a sus confirmaciones previas de recepción, restablecimiento, mensaje de éxito y acceso con la nueva clave. Los seis pasos del recorrido de recuperación quedan registrados como pruebas MANUALES REALES comunicadas por el propietario, no como pruebas observadas directamente por el agente. No queda un error funcional reportado de ese recorrido.

El rechazo del enlace que el propietario dejó vencer queda confirmado a nivel de experiencia de usuario. No se obtuvo el ajuste remoto de Email OTP Expiration ni la evidencia de qué capa rechazó el intento (comprobante local o token remoto); no se afirma haber medido la vigencia remota ni haber observado un otp_expired específico en ese intento. Los plazos actuales permanecen intactos.

Con las pruebas de recuperación confirmadas se ejecutó la retirada previamente autorizada mediante scripts/retirar-cuenta-recuperacion.ts. Se verificó coincidencia del UUID y correo del archivo privado, vínculo de origen desarrollo, metadatos de identidad y ausencia de ese UUID en usuarios históricos de staging. Se bloqueó la identidad remota, se comprobó otro superadministrador activo, se eliminó lógicamente el perfil local, se inactivó su asignación de rol y se retiraron solo sus sesiones locales. Se conservan el usuario/perfil como rastro y todos los eventos de auditoría; se añadió un evento de retirada con actor de sistema, sin atribuirlo a un usuario histórico. Se retiraron el vínculo de prueba y la cuenta Auth mediante API oficial, junto con sus sesiones remotas, y el vínculo local de sincronización. No se cambió ninguna contraseña histórica.

Verificación REAL posterior: perfil temporal eliminado, cero sesiones locales de esa cuenta, cero cuentas/sesiones/vínculos remotos con su UUID, dos vínculos históricos completos conservados. El script tiene las credenciales fuera del código y falla cerrado si la identidad no coincide; no se debe volver a aprovisionar la cuenta con el script anterior. Los archivos privados permanecen ignorados por Git.

Pendientes generales: revisión visual directa por el agente bloqueada por la herramienta; configuración exacta de expiración remota no verificada; restauración aislada obligatoria antes del corte productivo; rotaciones de credenciales expuestas ya identificadas. La reducción opcional a 15 minutos sigue aplazada. No se declara realizada una revisión visual ni una restauración. No se inició entregable 4, no se modificó producción, no se aplicaron nuevas migraciones.

Validación de esta actualización: TypeScript y ESLint correctos; diff sin errores de espacios. La retirada real se ejecutó una sola vez; no se repite contra una cuenta ya retirada. El script conservado para revisión comprueba la protección del último superadministrador dentro de la transacción local antes de bloquear remotamente, para que un rechazo de esa protección no cambie el estado remoto. Se comprobó ausencia de secretos configurados en los cambios y ausencia de archivos privados/respaldos en el índice.

## Avance de pendientes: restauración real y rotaciones — 19/10/2026

### Restauración aislada comprobada

Se creó scripts/verificar-restauracion-aislada.mjs. Usa initdb/pg_ctl/pg_restore 18.6, un cluster NUEVO en backup/restauracion con credencial aleatoria propia, escucha exclusiva en 127.0.0.1 y puerto libre asignado; dos bases nuevas cc_local_restore y cc_supabase_restore. No usa DATABASE_URL como destino, no importa sobre el servidor activo y no modifica los archivos originales. Los parámetros de host/puerto/usuario son explícitos y se eliminan parámetros libpq heredados que podrían redirigir la conexión.

La primera inicialización encontró un bloqueo de pipes de pg_ctl en Windows; se detuvo únicamente esa instancia con pg_ctl -m fast. El siguiente intento restauró local correctamente pero encontró el CREATE SCHEMA public duplicado en el respaldo Supabase. Se resolvió mediante lista TOC privada, omitiendo SOLO la creación del public vacío ya existente; no se borró ni reinició ningún esquema. Todos los demás objetos y datos del archivo se restauraron con --exit-on-error y --single-transaction. El ensayo offline preparó roles NOLOGIN de compatibilidad y uuid-ossp/pgcrypto en extensions dentro de ese cluster nuevo. No replica el servicio administrado Supabase Auth ni sus ajustes, ni prueba un restore directo sobre otro proyecto Supabase.

Ensayo anterior a rotación: local 41 bloques COPY/4.767 filas/46 FK validadas; Supabase 74 bloques COPY/4.893 filas/75 FK validadas. Se comprobó SHA-256 contra ambos auxiliares y tamaño contra manifiesto. Evidencia privada bajo backup/restauracion/ensayo-PAl2xj; instancia detenida.

Tras la rotación se generaron y restauraron nuevamente los respaldos actuales:

| Origen | Archivo | Bytes | Bloques COPY | Filas restauradas | FK validadas |
| --- | --- | ---: | ---: | ---: | ---: |
| Local | backup/local/correas-center-local-2026-10-19T13-11-12-213Z-1013a65d.dump | 235738 | 41 | 4775 | 46 |
| Supabase | backup/supabase/correas-center-supabase-2026-10-19T13-11-21-583Z-e55bdca9.dump | 464839 | 74 | 4893 | 75 |

Resultados REALES: cada tabla con COPY coincide en conteo con su bloque original; ninguna FK quedó sin validar; pg_restore terminó sin errores. Los conteos son de los esquemas seleccionados en cada respaldo, no de todo el proveedor, y los bloques COPY no deben confundirse con un inventario de toda clase de objeto. SHA-256 y tamaños volvieron a coincidir con sus auxiliares. Evidencia privada detallada: backup/restauracion/ensayo-WNxj4g/resultado.json. El cluster de ese ensayo está detenido. No se conectó una aplicación a esas copias y no se activaron sesiones históricas. Los logs y datos restaurados permanecen ignorados por Git; no se imprimieron contenidos de filas.

Queda cumplido el ensayo de restauración aislada para ESTOS respaldos. Antes del corte productivo debe repetirse con el respaldo definitivo, su configuración de destino y el procedimiento de reconciliación; este éxito offline no autoriza ni ejecuta el corte. Los dumps no contienen roles globales ni binarios de Storage.

### Rotaciones autorizadas y ejecutadas

Diagnóstico previo de solo lectura: el servidor local contenía otra base además de Correas Center y DATABASE_URL usaba el superusuario postgres. El propietario confirmó que esa credencial solo se utiliza en este proyecto. Se comprobó que el secreto JWT actual estaba en el historial publicado y que la clave inicial del administrador seguía vigente. El plan de scripts/rotar-credenciales-locales.ts --plan identificó exactamente DOS cuentas históricas activas con claves afectadas.

La revisión automática rechazó inicialmente la aplicación por no considerar suficientemente explícita la autorización de cambios disruptivos sobre postgres, JWT y cuentas históricas. No se ejecutó ese intento ni se eludió el bloqueo. Se pidió aprobación del alcance concreto y el propietario respondió «Autorizar la rotación completa». Solo después se ejecutó --aplicar.

Se renovaron: contraseña del rol postgres LOCAL, secreto IAM_JWT_SECRET_B64, SEED_ADMIN_PASSWORD y las contraseñas de las dos cuentas históricas afectadas, conservando UUID, perfiles, roles, permisos y datos de negocio. Se usaron los casos IAM existentes para auditar y sincronizar las claves local/Auth. Se revocaron sus sesiones locales y se hizo signOut global de Supabase. No se cambió la contraseña de BD de Supabase ni su secret key: no se encontraron publicadas en la revisión de .env histórico y sus conexiones siguen separadas. No se ejecutó seed.

Valores nuevos únicamente en .env y .env.rotacion.local, ambos ignorados. El segundo contiene ROTACION_JSON con estado, cuentas y contraseñas nuevas para consulta LOCAL del propietario; no pegarlas en el chat. El primer intento de leer ese JSON mediante parseEnv descubrió un problema de entrecomillado; se corrigió exclusivamente su formato sin repetir rotaciones y se comprobó después la lectura correcta y el acceso con ambas claves.

Verificación REAL: PostgreSQL acepta la contraseña nueva y rechaza la anterior; las dos cuentas acceden a Supabase con sus claves nuevas, sus hashes locales cambiaron y las sesiones de comprobación se revocaron globalmente; la contraseña inicial publicada del administrador se rechaza específicamente con invalid_credentials. El JWT configurado es distinto del publicado. No se conservó un token JWT local anterior para una prueba HTTP de revocación: el secreto nuevo requiere iniciar ese backend con su configuración nueva. En esta revisión no había backend local 3001 escuchando.

Se detuvo mediante Ctrl+C y reinició solo la instancia Auth propia para recargar la nueva conexión local; frontend conserva 4174. Health y autenticacion a través del proxy devuelven 200, con recuperación habilitada. Ambos servicios quedan ejecutándose (backend sesión 23927; frontend 56318). Para acceder ahora deben utilizarse las claves NUEVAS del archivo privado. La cuenta Gmail temporal continúa retirada. El historial remoto no se reescribió, ni se eliminaron sus copias publicadas: sigue conteniendo secretos antiguos ahora rotados y datos de los dumps. No se alteró el proyecto Supabase antiguo.

### Límites pendientes y validación

- Revisión visual directa por el agente: volvió a intentarse Computer Use en Chrome, y la herramienta detuvo el control porque no pudo determinar la URL con confianza suficiente para aplicar su política. No se intentó otra automatización para evitar esa barrera; sigue PENDIENTE. Para un nuevo intento debe estar visible en Chrome el portal localhost:4174; no se afirma que eso por sí solo garantice que la herramienta funcione.
- Expiración remota exacta: get_project confirma proyecto nuevo ACTIVE_HEALTHY/17.11, pero no expone configuración Auth. El conector disponible no ofrece lectura de config/auth; no se obtuvieron tokens adicionales ni se inspeccionaron almacenes de credenciales para eludir ese límite. El valor sigue NO VERIFICADO. La prueba manual de enlace vencido del propietario se conserva como evidencia de rechazo, sin atribuir la capa que lo rechazó.
- La restauración aislada y las rotaciones de credenciales identificadas dejan de figurar como pendientes para el corte de hoy; repetir restauración/reconciliación del respaldo definitivo antes de producción. No se modificaron plazos ni se inició entregable 4.
- ESLint de ambos scripts y TypeScript terminaron correctamente; --plan fue ejecutado realmente sin mutaciones y el script de restauración completo se ejecutó contra copias nuevas. No se añadieron pruebas simuladas que sustituyan los resultados reales anteriores.

Comprobación final adicional REAL: cero sesiones Auth de las dos cuentas rotadas, dos vínculos históricos conservados y rechazo de conexión en los cuatro puertos de clusters de ensayo (todos detenidos, incluidos los intentos fallidos). La herramienta de rotación rechaza repetir automáticamente si ya existe su registro privado. No se reescribió historial ni se hizo push.


## Nuevo intento visual con Chrome en el portal — 19/10/2026

El propietario confirmó tener abierto http://localhost:4174/ en Chrome y pidió omitir por ahora el valor exacto de expiración remota. Se respetó esa exclusión: no se consultó ni cambió dicho ajuste.

Computer Use localizó una ventana Chrome titulada «Correas Center - Google Chrome». Al solicitar el estado con captura y accesibilidad, la herramienta detuvo el control porque no pudo determinar la URL actual con confianza suficiente para aplicar su política. No entregó captura ni árbol accesible y no se realizaron interacciones posteriores. Tener activa la ventana correcta no resolvió esa limitación. No se intentó eludir el bloqueo mediante otra automatización.

La revisión visual DIRECTA continúa BLOQUEADA y no se declara aprobada. Las pruebas manuales del propietario y jsdom anteriores conservan su evidencia independiente; no sustituyen esta revisión. Restauraciones aisladas, rotaciones y retirada de cuenta temporal ya quedaron ejecutadas/verificadas; no se repitieron. El ensayo con el respaldo definitivo continúa como requisito del corte futuro, fuera del alcance actual. No se modificó código, datos, credenciales, plazos ni producción; no se inició entregable4.

## Diagnóstico de la pestaña adjuntada por extensión — 19/10/2026

El propietario adjuntó explícitamente la pestaña Chrome de /portal/acceso mediante la extensión. La mención llegó con identificadores de navegador y pestaña, pero esta sesión no expone la herramienta de control del navegador ni un agente Browser inicializado. No se obtuvo imagen ni DOM y no se declara realizada la revisión.

Se ejecutaron los diagnósticos oficiales de solo lectura del plugin Browser: check-extension-installed.js --browser chrome --json confirmó extensión instalada/habilitada en el perfil seleccionado; check-native-host-manifest.js --browser chrome --json confirmó que el manifiesto existe, pero informó incorrecta la instalación porque falta HKCU\\Software\\Google\\Chrome\\NativeMessagingHosts\\com.openai.codexextension. Esto identifica un problema concreto de integración, aunque no demuestra que sea el único impedimento de la sesión.

La documentación instalada docs/chrome-troubleshooting.md indica «Do not install or repair the native host yourself» y pide reinstalar el plugin Browser desde la interfaz de la aplicación cuando el manifiesto/registro es inválido. No se modificó el registro de Windows, no se reinstaló nada automáticamente ni se usó otro mecanismo de automatización. Se requiere que el propietario repare/reinstale la integración Browser/Chrome desde la app y reinicie la conexión antes de repetir la mención de la pestaña. Si sigue sin haber conexión en esta conversación, probarla en un chat nuevo con CONTINUIDAD-CODEX.md como contexto. La expiración remota continúa omitida temporalmente. No hay nuevos cambios en la aplicación ni en las bases; entregable4 no iniciado.


## Informe visual externo aportado por el propietario — 19/10/2026

Fuente: informe pegado por el propietario, obtenido de la integración Work del navegador. No es una sesión observada por este agente. Se registra como evidencia externa de revisión real en http://localhost:4174/portal/acceso, escritorio 1920×919 y móvil 390×844 y 320×568. El informe menciona capturas, pero sus archivos no se adjuntaron a esta conversación; no se declara haberlas inspeccionado aquí.

Resultados informados: distribución y jerarquía coherentes; campos de unos 50px y botón principal de 48px; ambos temas funcionan; login/recuperar acceso y retorno conservan tema; no hay desbordamiento horizontal a 390px; a 320×568 existe scroll vertical utilizable. Validación nativa bloquea envío vacío/correo inválido, con foco al correo; Tab correo→contraseña muestra foco visible. No se hizo medición formal de contraste ni recorrido exhaustivo de teclado o Atrás/Adelante.

Hallazgos de prioridad media propuestos: control Mostrar/Ocultar contraseña accesible, validaciones propias en español asociadas al campo (se observó aviso nativo en inglés), ampliar superficies de controles secundarios de unos20px a unos44px, y evaluar estado/ruta identificable para recuperación. Hallazgos de prioridad baja: composición más compacta en escritorio, confirmar la identidad del panel institucional negro en tema claro y ajustar márgenes en pantallas bajas. Son propuestas, no requisitos aprobados ni fallos funcionales automáticamente bloqueantes; no se implementaron por recibir este informe. La cuestión de idioma y tamaño táctil debe revisarse si se exige un estándar concreto, sin afirmar conformidad de accesibilidad.

El informe NO envió solicitudes, NO introdujo contraseñas y NO inspeccionó confirmación de envío, email, enlace válido/vencido/usado, vista Nueva contraseña ni éxito final. Estos límites no invalidan las pruebas manuales previas del propietario: aquellas acreditan funcionalidad completa, mientras este informe acredita presentación/navegación solo de login y solicitud. La revisión visual externa de esas dos vistas deja de estar pendiente; la presentación de Nueva contraseña y sus estados sigue sin evidencia visual específica posterior a la corrección. El control directo de este agente continúa bloqueado por la integración Chrome. No se califica el flujo como fallido por esos límites ni se da por revisada una pantalla no observada.

No se modificaron aplicación, bases ni credenciales; la expiración remota exacta permanece omitida por instrucción. Restauraciones, rotaciones y retirada de cuenta temporal conservan sus verificaciones reales anteriores. Entregable4 y producción no iniciados.

## Mejoras autorizadas de acceso y administración — 19/10/2026

El propietario autorizó aplicar las propuestas del informe visual y añadió restaurar usuarios eliminados, mostrar nombre y accesos según permisos en Inicio y mejorar contraste/visibilidad de claves también en Nueva contraseña. Esta sección sustituye la condición anterior de propuestas sin implementar; no amplía el alcance al entregable 4.

### Comportamiento implementado

- Acceso, solicitud y Nueva contraseña: validaciones propias en español, asociación de errores a campos y foco al primero; controles Mostrar/Ocultar independientes con nombre accesible y estado; contraseñas ocultas inicialmente y limpiadas al abandonar/completar el flujo.
- Recuperación identificable mediante `?recuperacion=solicitar`, compatible con Atrás/Adelante; el retorno PKCE conserva `?recuperacion=1&code=...`. Acciones para solicitar otro enlace, mensajes de comprobante ausente/enlace rechazado y bloqueo de reenvío del código rechazado durante ese montaje. Se conserva el requisito de mismo navegador y perfil y la confirmación neutral del envío.
- HTTP 429: el cliente interpreta Retry-After en segundos o fecha HTTP y muestra una cuenta regresiva antes de habilitar otro intento; usa 60 segundos solo si el servidor no informa el plazo. No modifica los límites del servidor, duración de sesión ni vigencia de recuperación. Un nuevo rechazo del servidor vuelve a bloquear el envío.
- Acceso: colores explícitos por tema, enlaces/foco más contrastados, superficies secundarias de al menos 44px por CSS y márgenes más compactos en escritorio y móvil. Se conserva el panel institucional negro en ambos temas como identidad visual. Esto requiere todavía comprobar dimensiones y composición renderizadas.
- Inicio administrativo: saludo con nombre de Mi perfil; error/reintento si falla su lectura, sin sustituirlo por UUID. Los accesos rápidos de IAM, CRM, Catálogo, CMS y Mi cuenta usan los mismos grupos filtrados por capacidades efectivas de la navegación. Perfil y capacidades quedan asociados al usuario autenticado; se descartan resultados de una identidad anterior y se mantienen cerrados los módulos cuya consulta falla.
- Usuarios: Restaurar aparece solo para perfiles eliminados y con capacidad `restaurarUsuario`. Confirmación mediante el diálogo nativo compartido; explica que requiere nuevo login y que las sesiones no se recuperan. Se corrigieron el mensaje de baja irreversible y el contraste del éxito en oscuro. El cierre del diálogo tiene superficie mínima de 44px y foco visible.
- Servidor: `PATCH /api/portal/iam/usuarios/:id/restaurar` exige rol activo `super_admin` y permiso `iam.usuarios.update`, nuevamente dentro de transacción Serializable. Solo permite eliminado→activo por esta acción explícita; Activar conserva inactivo→activo. Mantiene UUID y vínculos de roles sin reactivar asignaciones inactivas; limpia eliminadoEn, revoca sesiones locales que todavía figuren activas y registra `iam.usuarios.restore`. Conserva las protecciones existentes de superadministrador y concurrencia.
- La restauración usa la cola y sincronización Auth existentes. Si falla el proveedor después del guardado local, queda identidad pendiente y se bloquea su acceso. HTTP 503 informa que el cambio puede haberse guardado, recarga el listado y no muestra éxito falso. El operador debe completar el procedimiento de sincronización ya documentado; no repetir ciegamente Restaurar sobre un perfil ya activo.

### Datos, migraciones y entorno

No se requirió ni aplicó una migración nueva: la mejora usa estados, capacidades, auditoría y correspondencia ya existentes. IAM, perfiles, roles, permisos, sesiones y datos de negocio siguen en PostgreSQL local; Supabase Auth sigue siendo el proveedor explícito del entorno Auth de desarrollo. No se modificó staging ni se preparó el esquema operativo remoto. La migración/reconciliación de negocio descrita anteriormente sigue pendiente; no se ejecutaron migrate dev, db push, seed ni cargas remotas. No se cambiaron credenciales ni plazos: sesión del portal de 15 minutos y comprobante de recuperación de una hora. La expiración remota exacta continúa omitida por instrucción.

La prueba real crea únicamente sus propias cuentas aleatorias, las elimina al terminar y no recupera la cuenta Gmail temporal retirada ni altera cuentas históricas. Se reinició mediante Ctrl+C únicamente el backend Auth propio para cargar el código; frontend existente conserva 4174 estricto y recibe HMR. Ambos servicios se conservan iniciados para revisión local. Uso: http://localhost:4174/portal/acceso; inicio manual en terminales separadas con `pnpm dev:backend:auth` y `pnpm dev:frontend:auth`, detener cada uno con Ctrl+C en su terminal. No iniciar duplicados mientras ocupen 3002/4174.

### Evidencia y límites de esta revisión

- REAL contra PostgreSQL local y Supabase Auth del proyecto nuevo: script verificar-auth-real.ts completado. Incluye login/cookie/logout HTTP, protección de superadministrador, cambio de contraseña/email, baja y activación, comprobante de recuperación por API sin email y rechazo de reutilización; además restauración vía HTTP, capacidad serializada, auditoría, mismo UUID, conservación exacta de dos asignaciones (una activa y otra inactiva), sesiones anteriores rechazadas y nuevo login válido. Limpieza de cuentas efímeras completada. No equivale a recorrer el portal en navegador ni a probar email/PKCE de extremo a extremo otra vez.
- AUTOMATIZADAS con dobles: suite IAM completa, 53/53 aprobadas; incluye autorización y revocación concurrente, transición, auditoría, sincronización fallida y rechazo de sesiones históricas. Pruebas jsdom/HTTP del acceso, inicio y restauración separadas de las conexiones reales.
- REVISIÓN INDEPENDIENTE de código: acceso, Inicio, listado, modal, contratos y servidor; hallazgo de contraste del mensaje de éxito corregido y vuelto a revisar, sin hallazgos accionables pendientes. La revisión no renderizó ni controló un navegador.
- CONTRASTE CALCULADO desde la paleta, sin muestrear píxeles: texto/enlaces principales mínimo 5,62:1, bordes mínimo 4,74:1; se calcularon fondos claros/oscuros e institucional. No acredita por sí solo todos los estados renderizados ni conformidad integral de accesibilidad.
- PENDIENTE: revisión visual posterior a estas mejoras de login, solicitud, Nueva contraseña, Inicio y diálogo, ambos temas y tamaños móviles; teclado, foco real del diálogo, posibles solapamientos y scroll. La integración del navegador sigue bloqueada según el diagnóstico previo. El informe externo anterior y las confirmaciones manuales de recuperación conservan su alcance y fecha; no se presentan como evidencia de esta versión.
- ANTES DEL CORTE: repetir restauración aislada con el respaldo definitivo y reconciliación final; conservar la revisión de exposición histórica documentada. No hay cambio de producción ni entregable 4 iniciado.

Validación final de la interfaz con respuestas simuladas: 16/16 pruebas aprobadas (7 recuperación, 1 Inicio, 3 restauración y 5 cliente HTTP), además de las 53 IAM. Cubren Mostrar/Ocultar, validación y foco, navegación Atrás/Adelante, limpieza de contraseñas, código nuevo frente a código rechazado, contador de 75 segundos con reloj adelantado para simular su vencimiento y nuevo rechazo 429, capacidades compartidas/cambio de identidad y guardado parcial con 503. No se esperaron 75 segundos reales ni se probó un vencimiento remoto nuevo. Algunos intentos iniciales no llegaron a ejecutar pruebas por ENOMEM al cargar tsx en el aislamiento de herramientas; la repetición final fuera de ese aislamiento terminó correctamente.

Se ejecutó pnpm lint global y falló. Se corrigieron los errores introducidos por este cambio y se compararon mediante ESLint los 22 archivos de código modificados/nuevos contra su contenido en HEAD: quedan dos errores previos de set-state-in-effect en ListadoUsuarios, los mismos dos presentes antes; cero errores nuevos en ese conjunto. Los demás fallos generales corresponden a código fuera del cambio. No se declara aprobado el lint global ni se amplía esta entrega para refactorizar esas áreas.

Comprobación HTTP REAL posterior al reinicio: /api/health y /api/iam/autenticacion devuelven 200 en 3002 y a través de 4174; recuperación habilitada en ambas rutas de Auth. Backend Auth propio reiniciado en sesión de herramienta 10317; frontend existente sigue en 4174. Sin instancias duplicadas ni cambio automático de puerto.

pnpm build final terminó con código 0: TypeScript frontend/backend y compilación Vite correctos (1.797 módulos). No se publicó dist ni se cambió producción. Antes del cierre Git se confirmó rama feature/fase-5, ausencia de index.lock y de procesos git.exe; no fue necesario borrar ningún bloqueo. Los archivos privados y backups siguen ignorados y sin seguimiento; una comparación en memoria de 12 valores de credenciales configuradas contra los cambios no encontró coincidencias. No se mostraron sus valores. El historial previamente publicado conserva el tratamiento documentado: no se reescribió ni se hizo push.

## Comprobaciones restantes y estado de cierre — 19/10/2026

El propietario aprobó visualmente la mejora de Inicio después del commit 35ee582. Esa confirmación se registra como observación del propietario de esa pantalla, sin extenderla a las demás vistas, temas, resoluciones ni teclado.

Se intentó una revisión con la herramienta Browser Use disponible en esta sesión. Su navegador es remoto: al abrir http://localhost:4174/portal/acceso mostró «This site can't be reached», «localhost refused to connect» y ERR_CONNECTION_REFUSED; no apareció Correas Center. Ejecución a2292ad4-fc17-4ca1-b8a8-2917b3c5d038, terminada, sin enviar formularios y con la pestaña devuelta a about:blank. No se publicó ni tunelizó el proyecto. Esto es evidencia real del límite de acceso de ESA herramienta, no un fallo demostrado de la aplicación. Desde el equipo local, los GET /api/health de 3002 y 4174 devolvieron 200 en esta misma revisión. No se detuvieron ni duplicaron servicios.

| Comprobación de la versión actual | Estado y evidencia |
| --- | --- |
| Inicio administrativo | Apariencia aprobada por el propietario; no constituye revisión exhaustiva de teclado ni de todos los tamaños. |
| Inicio de sesión, solicitud y Nueva contraseña, ambos temas y móvil | PENDIENTE: el navegador remoto no llegó a la aplicación. |
| Foco visible, Tab y Shift+Tab de esas tres vistas | PENDIENTE en navegador real; pruebas jsdom anteriores no sustituyen el resultado. |
| Escape y retorno de foco del diálogo Restaurar | PENDIENTE en navegador real; abrir/cerrar no implica restaurar una cuenta. |

Se releyeron ModalPortal y la confirmación de Restaurar: el código usa dialog/showModal, Cancelar con autoFocus, manejo de cancel/Escape y cierre. Esa inspección propia no acredita el foco efectivo, su confinamiento ni su retorno tras desmontar el diálogo. No se encontró una incidencia visual observada que justifique cambiar el código a ciegas. En este cierre se modifican únicamente este informe y CONTINUIDAD-CODEX.md. No se repitieron login/cambio de contraseña/recuperación/administración de cuentas ni las pruebas de integración ya confirmadas.

### Comprobación manual concreta sin repetir operaciones funcionales

1. En Chrome local, usar una ventana sin sesión para abrir http://localhost:4174/portal/acceso. Conservar la ventana autenticada del superadministrador para el paso del diálogo. Mantener zoom 100%; anotar versión de Chrome, tema y tamaño al recoger evidencia.
2. En Inicio de sesión, probar tema claro y oscuro. Recorrer con Tab y Shift+Tab: tema, correo, contraseña, Mostrar/Ocultar, botón principal y enlaces. El foco debe ser visible sin quedar tapado; Mostrar/Ocultar se activa con Espacio o Enter y conserva el foco y el texto ficticio. No enviar el login. Comprobar que el texto y los controles se distingan en ambos temas.
3. Abrir «Olvidé mi contraseña». Repetir ambos temas y recorrido por teclado sin pulsar Enviar enlace. Probar Atrás/Adelante y Volver a iniciar sesión: la vista debe corresponder a la URL y conservar el tema. Escape no tiene por qué cerrar estas páginas: no son diálogos.
4. Para inspeccionar Nueva contraseña SIN solicitar correo ni usar un enlace real, abrir http://localhost:4174/portal/acceso?recuperacion=1&code=revision-visual-sin-validez. Este código ficticio solo presenta el formulario; NO acredita un enlace válido. Revisar ambos temas, etiquetas, ayuda y Mostrar/Ocultar de los dos campos con texto ficticio. NO pulsar Guardar nueva contraseña. Al volver al login y navegar atrás, las claves deben estar vacías y ocultas.
5. Con el modo de dispositivos de Chrome (F12 y Ctrl+Shift+M), repetir las tres vistas a 390×844 y 320×568, en ambos temas. Volver a enfocar la página antes de recorrer Tab. No debe haber desbordamiento horizontal, texto solapado ni controles inaccesibles; el scroll vertical es aceptable. Verificar especialmente que Mostrar/Ocultar no cubra el texto y que los avisos puedan leerse. Capturar cada combinación o registrar explícitamente cuáles no se comprobaron.
6. En la ventana autenticada del superadministrador, abrir Usuarios y localizar una cuenta ya eliminada, usando el filtro si hace falta. NO eliminar una cuenta para preparar esta revisión y NO restaurar la cuenta Gmail retirada. Si no hay una fila apta, registrar el diálogo como pendiente de una cuenta de ensayo controlada.
7. Enfocar «Restaurar» de una fila con Tab y abrir con Enter. Debe verse la confirmación, con foco inicial en Cancelar. Con Tab y Shift+Tab, el foco debe circular por los controles del diálogo, sin alcanzar la página de fondo y siempre visible. Pulsar Escape: debe cerrar y devolver el foco al MISMO botón Restaurar. Reabrir y repetir cierre con Cancelar y con Cerrar ventana. NO pulsar Confirmar. Registrar cada modalidad de cierre por separado; no aprobar el retorno del foco solo porque la ventana desaparezca.
8. Restaurar el tamaño y tema originales. Registrar resultados y, si hay un fallo, indicar vista, tema, tamaño, tecla/control y comportamiento observado; evitar capturar contraseñas, códigos de recuperación, tokens o datos personales innecesarios. Estos pasos son instrucciones pendientes, no resultados aprobados.

### Inventario reproducible del lint previo

En este cierre se ejecutó la API local de ESLint con la configuración vigente (`new ESLint().lintFiles(['.'])`, mismo alcance que `pnpm lint`): 1.162 archivos analizados, 241 errores y 5 advertencias. El comando global continúa fallando; no se presenta como validación aprobada. Inventario por regla, sumando errores y advertencias:

| Regla | Diagnósticos |
| --- | ---: |
| @typescript-eslint/no-unused-vars | 66 |
| @typescript-eslint/no-explicit-any | 46 |
| react-hooks/set-state-in-effect | 45 |
| @typescript-eslint/no-empty-object-type | 34 |
| react-refresh/only-export-components | 21 |
| no-control-regex | 11 |
| react-hooks/rules-of-hooks | 6 |
| react-hooks/exhaustive-deps (advertencias) | 5 |
| no-useless-escape | 4 |
| react-hooks/refs | 2 |
| preserve-caught-error | 2 |
| react-hooks/globals, prefer-const, prefer-rest-params, @typescript-eslint/no-unused-expressions | 1 cada una |

La comprobación de no regresión se ancla a commits concretos, no al HEAD móvil: `git diff --name-only 679113a 35ee582` identifica los 22 archivos de código de las mejoras. Para cada uno se obtuvo el original con `git show 679113a:ruta`, se pasó a `ESLint.lintText(original, { filePath: ruta })` para aplicar la misma configuración y se contrastó con `lintFiles([ruta])` de la versión actual. Un archivo nuevo se compara con cero diagnósticos previos. Se compararon severidad, regla y primera línea del mensaje, ignorando solo la posición de línea, que cambia al añadir código. En ambos cortes los únicos errores de ese conjunto son los dos set-state-in-effect de ListadoUsuarios (actualmente líneas 30 y 49, en la carga de lista y detalle); el resto de esos archivos no tiene diagnósticos. No se modificó eslint.config.js, no se desactivaron reglas para ocultarlos y no se corrigieron áreas ajenas. Este cierre solo añade documentación, sin cambios de código sobre 35ee582.

### Estado final de los pendientes

- El entregable 3 NO queda cerrado formalmente: impiden el cierre la revisión visual de las tres vistas de acceso en ambos temas/móvil y el teclado/retorno de foco del diálogo de Restaurar en navegador real. No se ha demostrado un fallo funcional nuevo ni se requiere repetir el recorrido de recuperación ya confirmado.
- El valor exacto de expiración remota continúa aplazado expresamente; no se consultó ni cambió. Se mantienen los plazos actuales.
- La restauración aislada de una BASE DE DATOS ya fue ejecutada para los respaldos anteriores en un cluster separado y detenido. Debe repetirse con el RESPALDO DEFINITIVO y reconciliación antes de producción. No es la misma prueba que restaurar un USUARIO eliminado con cuentas efímeras: esta última acredita reglas IAM, auditoría y sincronización Auth y no recupera un dump ni prueba recuperación ante desastre. No se repitió ninguna de ellas en este cierre.
- Continúan fuera de alcance el traslado de datos de negocio al esquema operativo remoto, entregable 4 y producción. No se hizo push.

## Cierre confirmado por el propietario

El propietario confirmó expresamente: «Confirmo el cierre funcional y visual del entregable 3, incluidas las comprobaciones manuales de teclado y del diálogo de restauración». Su confirmación posterior a 76c91de completa las verificaciones manuales que constaban pendientes: las vistas de acceso en ambos temas/móvil y el teclado/foco/cierre del diálogo según el procedimiento documentado. Se registra como prueba MANUAL REAL comunicada por el propietario; no como nueva observación del navegador del agente ni como repetición de pruebas automatizadas.

El entregable 3 queda CERRADO. No se identifica un bloqueo funcional conocido de esta entrega. Lint general preexistente permanece como deuda separada; valor exacto de expiración remota sigue aplazado; restauración aislada y reconciliación con el respaldo definitivo siguen como requisito antes de producción, distintas de las pruebas con usuarios efímeros ya realizadas. No se cambian plazos, credenciales ni datos para registrar este cierre.

El mismo adjunto autoriza iniciar después el entregable 4 (hardening permisos/RLS/grants/endpoints/proxy), en desarrollo y sin cambio de producción. Su implementación y evidencias se registrarán en FASE5-ENTREGABLE4.md. No se autoriza entregable 5, push ni traslado silencioso de negocio al esquema operativo remoto.
