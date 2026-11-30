# Respaldos — Fase 5, entregable 2

**Estado actual: respaldo local y remoto ejecutados y verificados el 18/10/2026.** Los apartados de intentos previos conservan el historial; sus pendientes de conexión quedaron resueltos con Session pooler. No se probó una restauración en una base de datos.

Ejecutar desde la carpeta del proyecto:

```powershell
pnpm db:backup
pnpm db:backup:local
pnpm db:backup:supabase
```

Los dos primeros comandos son equivalentes. Guardan en `backup/local`; el tercero guarda en `backup/supabase`. La ubicación es fija dentro del proyecto y no depende de `BACKUP_DIR`. Los nombres incluyen fecha UTC e identificador aleatorio. Los respaldos existentes se conservan. `/backup` está excluido de Git.

## Configuración local privada

Configurar la conexión remota en `.env.backup.local`, archivo privado ignorado por Git mediante `*.local`, o en las variables del proceso, sin compartir los valores en el chat. El `.env` actual está versionado: no añadir allí la contraseña remota. Las variables del proceso tienen prioridad sobre el archivo privado y este sobre `.env`. El archivo privado solo admite `SUPABASE_BACKUP_DATABASE_URL` y `PGSSLROOTCERT`; nunca sustituye `DATABASE_URL`, que debe seguir apuntando a PostgreSQL local.

- Local: `LOCAL_BACKUP_DATABASE_URL`, o como alternativa `BACKUP_DATABASE_URL`, o finalmente `DATABASE_URL`. Se admiten localhost, 127.0.0.1 y ::1.
- Supabase: `SUPABASE_BACKUP_DATABASE_URL`, independiente de la conexión local. Obtenerla en **Connect** del proyecto nuevo **Correas Center**, referencia `waeagbxknzkygvhpijcq`, organización `rrawzjsdboiqujphvtzn`. Usar conexión directa, o Session pooler si se necesita IPv4; puerto 5432. Copiar el host real del panel. No usar Transaction pooler ni el proyecto antiguo.
- Sustituir la contraseña de BD únicamente en el equipo y codificar los caracteres reservados de usuario/contraseña como componentes URL. Una API key no es una contraseña de PostgreSQL.
- La URL de Supabase debe incluir `sslmode=verify-full`. Descargar el certificado CA desde la configuración SSL del proyecto y guardarlo en `backup/supabase/ca.crt`, ruta ya preparada en `.env.backup.local`. También se admite añadir `sslrootcert=C%3A%2Fruta%2Fcertificado.crt` a la URL, con la ruta real codificada, o definir `PGSSLROOTCERT` en el entorno del proceso. La opción de la URL tiene prioridad. No desactivar la validación TLS.
- `PG_DUMP_PATH` y `PG_RESTORE_PATH`: rutas completas de los ejecutables si no están en PATH. En este equipo se comprobaron `C:/Program Files/PostgreSQL/18/bin/pg_dump.exe` y `C:/Program Files/PostgreSQL/18/bin/pg_restore.exe`, versión 18.6. Las dos rutas ya estaban configuradas localmente. No fue necesario instalar nada.

Referencia oficial para obtener la conexión: https://supabase.com/docs/guides/database/connecting-to-postgres

## Alcance y comprobación

Cada ejecución genera `.dump` en formato custom, `.dump.sha256` y `.dump.json`. Antes de publicar el nombre final, el script comprueba tamaño no vacío, índice con `pg_restore --list` y lectura completa del contenido hacia el dispositivo nulo. No pasa una base de destino a `pg_restore` ni ejecuta SQL de restauración. El hash permite detectar cambios posteriores; no demuestra por sí solo que una restauración sea viable.

El respaldo local incluye todos los esquemas accesibles. El de Supabase selecciona `public`, `cc_stage`, `cc_stage_auth`, `cc_iam` (registro de identidades del entregable 3), `auth` y `storage`. Es un respaldo lógico de los esquemas seleccionados, no una copia completa del servicio Supabase: no incluye roles globales ni los archivos binarios de Storage. No asumir que pueda restaurarse sin adaptación en otro proyecto administrado. Una restauración efectiva queda fuera de esta comprobación y requiere una base separada y autorización expresa.

## Comprobaciones realizadas el 18/10/2026

- Estado inicial de Git limpio. `package.json` ya contenía los tres comandos; no se reemplazó.
- Node 24.19.0, pnpm 11.24.0; pg_dump, pg_restore y psql 18.6 comprobados.
- `node --check scripts/backup-db.mjs` y `git diff --check`: correctos.
- **Reales:** `pnpm db:backup` y `pnpm db:backup:local` generaron respectivamente:
  - `backup/local/correas-center-local-2026-10-18T22-32-14-426Z-5747ece0.dump`
  - `backup/local/correas-center-local-2026-10-18T22-32-37-370Z-9fcf0066.dump`
- Ambos archivos: 231.912 bytes, 40 entradas TABLE y 40 TABLE DATA. Lectura completa con pg_restore sin destino y SHA-256 comparado con ambos archivos auxiliares; tamaño comparado con el manifiesto.
- **Real:** consulta local en transacción READ ONLY: PostgreSQL 18.6, 40 tablas, 4.729 filas en total. No se consultaron ni imprimieron contenidos de filas.
- **Real, bloqueada por configuración:** `pnpm db:backup:supabase` terminó con código 1 porque falta `SUPABASE_BACKUP_DATABASE_URL`. No se creó respaldo remoto ni se verificó el estado actual de Supabase.
- **Simuladas:** cinco comprobaciones con argumentos/URLs ficticios verificaron el rechazo de argumento inválido, destino remoto en modo local, proyecto antiguo, Transaction pooler y TLS insuficiente. Se verificó que la contraseña ficticia no apareciera en los errores. Estas comprobaciones no prueban conectividad remota.

Pendiente: configurar la conexión privada de Supabase y ejecutar su comando. No se restauró ninguna base, no se repitió la carga de staging, no se aplicaron migraciones y no se inició el entregable 3. `prisma7.config.ts`, `tsconfig.backend.json` y `.env` se conservaron.

### Preparación posterior de la configuración privada

- Consulta real con el conector Supabase: el proyecto nuevo coincide en referencia y organización, está `ACTIVE_HEALTHY` y ejecuta PostgreSQL 17.11. No se consultó ni modificó el proyecto antiguo.
- Se creó `.env.backup.local` con la conexión vacía y la ruta prevista para el certificado, y se comprobó que Git lo ignora junto con `backup/supabase/ca.crt`. No se descargó ni validó todavía un certificado real.
- Se comprobó que faltan la URL remota y la contraseña de BD en las variables revisadas. El conector permite consultar el proyecto, pero no proporciona su contraseña para pg_dump.
- Tres pruebas simuladas, en una carpeta temporal con datos ficticios: prioridad del archivo privado sobre `.env`, prioridad del entorno sobre el archivo privado y rechazo de sustituir `DATABASE_URL` desde el archivo privado.
- Nueva ejecución real de `pnpm db:backup:local`: `backup/local/correas-center-local-2026-10-18T22-57-53-806Z-74b0c098.dump`, con las comprobaciones integradas del script. El certificado configurado para Supabase no se aplica al respaldo local.
- Nueva ejecución real de `pnpm db:backup:supabase`: se detuvo antes de conectar por falta de URL. El respaldo remoto sigue pendiente de completar la URL y guardar el certificado localmente. No hubo restauraciones ni cambios de datos.

### Intento con la configuración aportada

- La URL privada ya está completada y el certificado configurado existe en formato PEM. Se añadió `sslmode=verify-full` a la URL privada porque faltaba. No se imprimieron credenciales ni se modificó `.env`.
- El respaldo remoto falló tanto en el entorno restringido como con permiso de red. Un diagnóstico con psql clasificó el fallo como resolución del host, antes de autenticar. No se confirmó todavía la validez de la contraseña ni la cadena TLS.
- La comprobación DNS fuera del entorno restringido encontró únicamente dirección AAAA para el endpoint directo, sin dirección A. La revisión de interfaces no encontró una dirección IPv6 distinta de loopback o enlace local. Se requiere configurar la URL Session pooler del panel Connect, con el host real del proyecto, puerto 5432 y `sslmode=verify-full`, conservando la ruta del certificado.
- No se obtuvo todavía un respaldo remoto válido; no se ejecutó ninguna restauración ni se modificaron datos.

### Cierre de la verificación remota

- El usuario configuró Session pooler del proyecto nuevo en el archivo privado. Se confirmó el puerto 5432 y el usuario asociado a la referencia correcta; se añadió `sslmode=verify-full`, ausente en la nueva URL, conservando el certificado local.
- **Ejecución real correcta:** `pnpm db:backup:supabase`, con acceso de red autorizado y validación TLS del servidor, generó `backup/supabase/correas-center-supabase-2026-10-18T23-36-33-785Z-f4163c12.dump` (461.373 bytes), más `.dump.sha256` y `.dump.json`.
- **Verificación real independiente:** SHA-256 contrastado con ambos auxiliares; tamaño contrastado con el manifiesto; índice legible con pg_restore; 40 tablas y 40 secciones de datos en `cc_stage` y `cc_stage_auth`.
- **Verificación real del contenido del archivo:** pg_restore produjo el SQL en memoria, sin conectarse a una base ni ejecutarlo. Se contaron 40 bloques COPY de staging y 4.729 filas. La comprobación se adaptó a los finales de línea CRLF de Windows; no se imprimieron datos de filas.
- La lectura completa a dispositivo nulo también pasó dentro del comando de respaldo. No se ejecutó una restauración efectiva ni se verificó equivalencia actual tabla por tabla contra la base local.
- Pendientes de configuración del respaldo resueltos. Se preservaron `DATABASE_URL`, `.env`, `prisma7.config.ts` y los cambios locales de Git. No se repitió la carga de ensayo, no se modificó el proyecto antiguo ni se inició el entregable 3.

## Restauración aislada real — 19/10/2026

El requisito previamente pendiente se ensayó realmente con scripts/verificar-restauracion-aislada.mjs, en cluster PostgreSQL18 nuevo, con puerto, credencial y bases propias, detenido al terminar. Últimos respaldos posteriores a rotación: local 2026-10-19T13-11-12-213Z-1013a65d.dump (41 bloques COPY/4775 filas/46 FK) y Supabase 2026-10-19T13-11-21-583Z-e55bdca9.dump (74 bloques COPY/4893 filas/75 FK). SHA-256, tamaño y todos los conteos COPY coinciden; ninguna FK sin validar. Manifiesto privado en backup/restauracion/ensayo-WNxj4g/resultado.json. Consultar FASE5-ENTREGABLE3.md para incidencias Windows, compatibilidad offline de roles/extensiones y exclusión exclusiva de CREATE SCHEMA public ya vacío. No se restauró sobre una base activa ni se validó un restore directo en un proyecto Supabase administrado. Repetir con el respaldo definitivo antes del corte; no incluye binarios Storage ni roles globales.
