# Fase 5 — Entregable 4.5: ensayo operativo remoto

Estado: E4.5 cerrado en su alcance de ensayo operativo de desarrollo. Allowlist4175
confirmada manualmente por el propietario el 20 de octubre de 2026. No publicación ni autorización implícita para E5.

## Destino, corte y respaldo

Solo proyecto nuevo waeagbxknzkygvhpijcq. PostgreSQL local habitual, proyecto antiguo,
cc_stage/cc_stage_auth y sitio productivo no se migran ni reemplazan.

Corte REPEATABLE READ READ ONLY exportado: **20/10/2026 02:13:00.966775 UTC**,
equivalente a **19/10/2026 22:13:00.966775 Bolivia**. Archivo privado bajo backup/fase45,
con SHA256 y valores de todas las columnas como texto para conservar precisión de timestamps,
números, JSON y nulos. 40 tablas/5.003 filas, excluyendo las8 filas de historial Prisma local.
No es copia del dump15oct: staging histórico tenía4.729 registros, incluidos7 de historial
Prisma; base comparable sin ese historial4.722. El corte actual agrega281 filas comparables.

Respaldos previos reales:
- backup/local/correas-center-local-2026-10-20T02-09-57-685Z-64a48854.dump
- backup/supabase/correas-center-supabase-2026-10-20T02-10-02-355Z-5c32f164.dump

Respaldos posteriores reales:
- backup/local/correas-center-local-2026-10-20T02-40-23-511Z-aa48f767.dump
- backup/supabase/correas-center-supabase-2026-10-20T02-40-38-973Z-05882e1c.dump

Verificación: índice pg_restore, lectura completa de bloques comprimidos a dispositivo nulo
y SHA256. NO restauración aislada de estos archivos. No incluyen roles globales ni binarios
Storage. Los SQL de migración y el registro de provisión complementan recuperación de permisos.
Se corrigió backup-db.mjs: ahora incorpora LOCAL_BACKUP_DATABASE_URL del archivo privado y
respalda cc_catalogo/cc_cms/cc_crm/cc_comun además de los esquemas anteriores. El primer intento
local usó runtime y falló; reintento con credencial separada pasó, y el comando corregido pasó.

## Mapeo aplicado

| Destino | Tablas del corte | Filas reconciliadas |
|---|---:|---:|
| cc_iam, incluida evidencia de sesiones |9|4523|
| cc_catalogo |17|286|
| cc_cms |9|187|
| cc_crm |5|7|
| Total |40|5003|

- auth.users LOCAL -> cc_iam.cuentas, mismo UUID/email/hash propio. Nunca Auth administrado.
- perfiles,roles,permisos,rol_permiso,usuario_rol,auditoria -> cc_iam, mismos nombres.
- public.iam_identidades_auth -> estado en cc_iam.identidades EXISTENTE. Se preservaron sus
  usuario_id/auth_user_id/origen/creado_en; se añadieron proyecto/pendiente/sincronizar_clave/
  version/actualizado_en. No se creó otro directorio de identidades. auth_user_id permanece
  nullable y con FK a Auth: intención pendiente puede existir antes de crear identidad real.
- sesiones -> cc_iam.sesiones_historicas:121 registros íntegros, aunque su estado original
  diga activo. No los consulta el proveedor de sesiones ni hay grants de ejecución sobre ellos.
  cc_iam.sesiones operativa comenzó vacía y quedó vacía tras retirar las fixtures de pruebas.
  No se fabricaron sesiones Supabase Auth a partir de evidencia histórica.
- empresas,sucursales,contactos,suscriptores,leads -> cc_crm.
- tipo_seccion,contenido_seccion,registros,registro_contenido,menus,menu_item,footers,
  pasos_wizard,configuracion_sitio -> cc_cms.
- Catálogo: atributos_tecnico,categoria_atributo,categorias,columnas_gama,filas_gama,
  gamas_categoria,grupos_columnas_gama,grupos_filas_gama,industria_asignacion,industrias,
  marcas,plantillas_gama_producto,producto_marca,productos,servicios,tipo_atributo,valores_gama.
- Los7 enums propios pasan a cc_comun; restricciones/defaults/índices se remapearon desde
  DDL actual del origen, no de un seed ni de db push. Historial Prisma antiguo NO copiado.

Cambios frente al ensayo15oct: cuentas/perfiles2→3, auditoría3938→4199, sesiones113→121,
usuario_rol3→5, grupos_filas_gama0→5 y nueva tabla local de estado de identidades3.
filas_gama y gamas_categoria cambian de contenido manteniendo sus conteos. Se trasladó el
contenido vigente del corte; no se reejecutó la carga de staging. Comparación final confirma
origen sin cambios posteriores al corte y staging íntegro por conteo y huella de cada tabla.

## Cuentas y clasificación

Se conservan3 cuentas operativas. La cuenta cuyo nombre indica prueba ya era histórica antes
del15oct: no se la descartó por el nombre. Gmail fue originalmente temporal E3 y apareció activa.
Se la excluyó provisionalmente preservando78 filas/estados relacionados en evidencia privada.
El propietario autorizó expresamente **conservar Gmail como operativa**. Se incorporaron esos
78 registros/estados del MISMO corte con UUID/roles/estado originales, sin crear otra identidad.

cc_iam.evidencias_clasificacion conserva esos78 registros como procedencia de la decisión,
no como otra fuente operativa ni como fixtures activas. cc_iam.lotes_migracion registra lote y
reclasificación (2 filas). Son metadatos adicionales; no se suman como nuevos datos de negocio.
Primer intento de reclasificación hizo ROLLBACK por FK al insertar auditoría antes del perfil;
se ordenaron dependencias y el siguiente pasó íntegramente. No se borraron registros dudosos.

UUID/email y estados de correspondencia de las3 cuentas reconciliados. Los3 hashes propios
no son idénticos a Auth administrado, que puede usar otro algoritmo/sal. No se sobrescribieron
para forzar igualdad. Dos cuentas históricas accedieron REALMENTE con las credenciales privadas
ya rotadas y cerraron solo las sesiones nuevas de la prueba. No se conoce ni se solicitó aquí
la contraseña actual de Gmail; su login particular no se da por probado en este entregable.

## Migraciones aplicadas

| Versión Supabase | Nombre | Propósito |
|---|---|---|
|20261020021558|fase5_entrega45_estructura_operativa|Esquemas propios, tablas/enums/secuencias/índices, estados de identidad, RLS y rol NOLOGIN inicial|
|20261020021947|fase5_entrega45_relaciones_privilegios|45FK trasladadas, políticas y grants del rol de ejecución|
|20261020022529|fase5_entrega45_evidencia_clasificacion|Conservar procedencia de la reclasificación con nombre correcto de evidencia|

Fuentes SQL en scripts/sql/fase5-entrega45-*.sql, sin datos personales ni credenciales.
Transferencia parametrizada en transacción separada; contenido reconciliado antes de conceder
uso del runtime. La habilitación LOGIN del rol se provisionó con secreto privado, no en SQL
versionado. No migrate dev, db push, seed, DROP SCHEMA ni recarga de staging.
public._prisma_migrations remoto sigue ausente. No se copió el historial local como aplicado.

## Prisma, configuración y arranque

Prisma local sigue en prisma/schema.prisma y generated/prisma. Nuevo schema.operativo.prisma
mantiene la API lógica y remapea esquemas/tablas; genera generated/prisma-operativo. Build
genera y comprueba ambos. Un adaptador acotado convierte el tipo del cliente operativo a la
misma interfaz lógica; la nulabilidad de intención de identidad está tratada expresamente.
Consultas SQL de auditoría/gamas usan identificadores de lista fija, no entradas del usuario.

prisma7.config.ts conserva nombre y función local/administrativa. tsconfig.backend.json se
conserva para comprobación; tsconfig.backend.build.json emite backend y shared al paquete.
No se modificó DATABASE_URL habitual. .env.operativo.local contiene únicamente runtime;
.env.migracion.local permanece administrativa y .env.backup.local exclusiva de backup.
Ninguno se versiona. El backend no importa el helper administrativo de scripts.

Después de instalar dependencias y generar clientes con `pnpm build`, en terminales separadas:

```text
pnpm dev:backend:operativo
pnpm dev:frontend:operativo
```

Backend127.0.0.1:3003, frontend http://localhost:4175/portal/acceso, proxy /api→3003,
puerto estricto. Ctrl+C en cada terminal detiene solo su servicio. Se dejaron ejecutándose
al terminar las comprobaciones del ensayo; no se iniciaron servicios de producción.

Entorno habitual: pnpm dev:backend + pnpm dev:frontend, BD local. Auth con BD local conserva
pnpm dev:backend:auth + pnpm dev:frontend:auth en3002/4174. NO administrar simultáneamente
las mismas identidades desde ambos entornos Auth: comparten proveedor, pero bases IAM distintas.
Cambios locales posteriores al corte no se replican automáticamente: requieren reconciliación.

El destino remoto exige selector explícito IAM_DATABASE_TARGET=operativo, Supabase Auth,
proyecto nuevo, Session/directo5432, CA y TLS verify-full; verifica además usuario efectivo
cc_operativo_runtime sin super/bypass/createdb/createrole. NODE_ENV=production se sigue
rechazando. No hay bypass para habilitar producción. El modo local rechaza URL remota implícita.
El arranque operativo no carga .env local ni su secreto JWT/seed: usa solo la selección privada
permitida de .env.operativo.local; .env habitual sigue funcionando en los comandos locales.
Cookie cc_portal_operativo_dev distinta de cc_portal_supabase_dev: localhost comparte cookies
entre puertos. Recuperación deriva su cookie del mismo prefijo, sin cambiar plazos.

Retorno de recuperación del nuevo origen: el propietario confirmó manualmente la allowlist de Supabase para
http://localhost:4175/portal/acceso?recuperacion=1, conservando Site URL/entradas previas.
Confirmación recibida el 20 de octubre de 2026; no observada directamente por el agente.
El recorrido correo/navegador no se repitió; E3 conserva su evidencia en4174. No se enviaron
correos en estas pruebas ni se consultó/cambió expiración remota exacta.

## Pruebas y alcance de evidencia

- REAL SQL: conteo y SHA256 por todas las columnas de las40 tablas del corte:5003 filas.
  46FK válidas (45 trasladadas + vínculo Auth existente),30CHECK válidos y111 índices válidos/listos.
  Todas las secuencias verificadas respecto a max(ID) y valor capturado. Los ensayos consumen
  secuencias y pueden dejar huecos; no se rebajan para aparentar continuidad.
- REAL SQL: RLS en43 tablas propias; runtime sin privilegios administrativos, DDL, Auth crudo,
  staging, archivos históricos/evidencias/lotes ni UPDATE/DELETE/TRUNCATE de auditoría.
  No puede DELETE de correspondencias. Los permisos DML de negocio son del servidor confiable;
  la autorización por usuario sigue en IAM. No se afirma RLS por usuario final.
- REAL SQL:21 denegaciones bajo anon/authenticated/service_role con SET ROLE efectivo exitoso.
- REAL HTTP Data API: rechazo de los4 esquemas privados incluso usando credencial server,
  sin recuperar filas. Backend API protegida:401 sin sesión y403 sin permiso.
- REAL BD/Auth con transporte Fastify.inject: login, lecturas de4 contextos; crear/leer
  Marca/TipoSeccion/Empresa; crear usuario IAM y su identidad Auth; retirar permiso sin renovar
  cookie; impedir que no-super modifique super y que super se dé de baja a sí mismo;
  restaurar solo como super conservando UUID/roles, sesión anterior inválida y login nuevo;
  auditoría y revocación. No navegador real ni TCP para ese recorrido funcional.
- MIXTA sincronización: proveedor fallido inyectado, persistencia/bloqueo401 en BD/API reales,
  después reintento REAL a Supabase, pendiente despejada y acceso recuperado.
- REAL TCP local: backend3003 health200/protegido401; frontend4175 y proxy operativo comprobados.
- SIMULADAS/unitarias:675 regresiones de contextos. Primera ejecución673pasaron y2dobles de
  auditoría fallaron porque contaban fragmentos SQL como parámetros; se adaptaron a Prisma.sql
  y las2 pasaron al repetirlas. No se afirma una ejecución monolítica posterior675/675.
  3 nuevas pruebas pasan para proyecto/TLS/producción e identificadores SQL de lista fija.
- Cookies de entornos aisladas y cookie de otro entorno rechazada401 en prueba real de API.
  Se repitió el ensayo remoto afectado tras esa corrección; fixtures propias limpiadas.
- Build final y paquete con ambos clientes Prisma: ver evidencias de cierre abajo.156 versiones del lock conservadas.
- Lint dirigido de cambios sin errores nuevos. Deuda general241errores/5advertencias no aprobada.

Las cuentas/roles/registros de las fixtures se retiraron exclusivamente por sus IDs recién
creados; auditoría de esas pruebas retirada por su actor efímero. No se borró evidencia real,
cuentas históricas ni la cuenta Gmail reclasificada. Sesiones operativas quedaron0 tras limpieza.

## Sincronización fallida y recuperación

La edición local del entorno operativo puede quedar confirmada con identidad pendiente si
falla Auth: responde error, no anuncia éxito completo y el acceso queda bloqueado hasta reparar.
La versión y advisory lock evitan confirmar un estado obsoleto. No es transacción distribuida.
Para reintentar una identidad pendiente del operativo sin exponer contraseñas:

```text
pnpm db:auth:sync:operativo <UUID>
```

El comando usa SOLO runtime operativo y proveedor Auth, no credencial de migración. Si una
clave pendiente no puede verificarse por hash, reingresarla por el formulario administrativo o
recuperación autorizado; nunca pasar contraseña en CLI ni copiar un hash para fingir sincronía.
Reintentar tras corregir conectividad/credencial; confirmar pendiente=false, auditoría y login.

Ante fallo de carga: detener backend remoto, no repetir sobre destino con datos, conservar
corte/respaldo/lotes y corregir hacia adelante. El script rechaza un lote ya aplicado o tabla no
vacía. Volver a entorno local solo cambia selección, no revierte datos. No DROP/TRUNCATE ni
restauración sobre base activa. Restauración de emergencia se ensaya aislada y se reconcilia;
con escrituras posteriores se exige plan específico antes de cualquier sustitución.

## Límites antes de producción

No Plesk/DNS/raíces/publicación en E4.5. Sitio actual sigue en httpdocs; propuesta futura es
releases privados con public como Document Root, rutas y Node24.22.0 pendientes de comprobar.
pruebas.correascenter.com queda fuera del trabajo, sin afirmar existencia ni modificarlo.
E9 conserva validación integral final; ninguna prueba Windows acredita Linux/Passenger.
E10 exige respaldo DEFINITIVO, restauración AISLADA y reconciliación antes del corte.
Restaurar cuentas efímeras no sustituye restaurar una BD.

E5 pendiente: CATALOGO_IMAGENES_DIR/CMS_IMAGENES_DIR/CRM_LOGOS_DIR y referencias de medios
siguen locales. No se subieron binarios, crearon buckets ni cambiaron URLs a Storage. Un backend
en otra máquina no encontrará automáticamente esos archivos; deben migrarse/reconciliarse.
Correos/Edge Functions no iniciados; secretos de esas funciones no se transfieren a Node.

Advisor:43 INFO RLS sin políticas esperados en staging y3tablas privadas de evidencia/lotes,
sin grants runtime/API. No abrir políticas para silenciarlo. Remediación/contexto:
https://supabase.com/docs/guides/database/database-linter?lint=0008_rls_enabled_no_policy
Un WARN protección de contraseñas filtradas sigue desactivada; plan/configuración no verificados,
sin cambios de facturación. https://supabase.com/docs/guides/auth/password-security
Plazos actuales intactos; expiración remota exacta aplazada por instrucción del propietario.

## Cierre técnico local

Build definitivo correcto: valida tipos y emite ambos clientes Prisma con Vite1797módulos,
sin BD ni secretos. La primera variante de importación condicional dotenv/config no tenía
declaración TypeScript; se sustituyó por API config tipada, sin instalar paquetes ni suprimir
errores de tipos. El arranque remoto evita cargar secretos JWT/seed del entorno local.
La instalación limpia del paquete final se verifica separadamente y no acredita Linux/Plesk.
8pruebas de hardening del arranque/HTTP pasan, además de las regresiones descritas arriba.
No se repitieron recorridos visuales, correos, vencimiento ni restauración aislada de BD.

Cumplidos los criterios SQL, datos, Prisma y backend de desarrollo comprobados. La confirmación
manual de la allowlist4175 elimina el último bloqueo de configuración registrado: E4.5 cerrado
en su alcance de ensayo de desarrollo. No acredita recepción/cambio por correo en4175; ese
recorrido no se repitió y corresponde a la validación integral antes de producción.
Los pendientes Plesk/producción, Storage, seguridad y respaldo definitivo mantienen su alcance.

Comprobación final del paquete: `pnpm build` correcto con los2 clientes,156 versiones e
integridades conservadas; `scripts/verificar-paquete-plesk.mjs` ejecutó npm ci limpio fuera
del repositorio, resolución propia de dependencias, nativas y dos arranques HTTP200 con
conexiones salientes bloqueadas; production/Auth rechazado. Windows, NO Linux/Plesk.
Lint dirigido final sin errores nuevos. Artefactos y logs privados quedan fuera del commit.
