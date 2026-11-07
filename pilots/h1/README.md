# C85-4 / H1 — comparador aislado

## Estado vigente: piloto evaluado, no promovido y con acceso público deshabilitado

Por decisión del propietario se conserva el recorrido habitual. Migración adicional aplicada al ensayo: `20261107012002_h1_cerrar_acceso_publico`; SQL reproducible en `supabase/migrations/20261107012002_h1_cerrar_acceso_publico.sql`, relativo a esta carpeta. Revoca EXECUTE de la RPC exacta a PUBLIC/anon/authenticated y conserva el runtime, sin promover Node→RPC. No elimina código, función, rol lector, políticas ni datos ni reescribe la migración original. [Verificación y límites](../../FASE5-ENTREGABLE8.5.md#cierre-de-acceso-público-h1--piloto-evaluado-y-no-promovido-06112026).

El comparador directo ahora falla **intencionalmente**, sin fallback: GET/POST anónimos401/42501; HEAD sin conteo puede responder200 sin cuerpo, sin recuperar datos. No reactivar para completar revisión visual. SQL anon/authenticated rechazado; JWT authenticated real por HTTP no probado. No existe aprobación manual de esta interfaz. H2 aplazado/no autorizado, H3/H4 fuera del alcance; E8.5 abierto.

Los comandos y resultados inferiores se conservan como instrucciones/evidencia del piloto original. **No ejecutar verificar-remoto.ts ni verificar-browser.mjs esperando éxito de tres variantes en el ensayo cerrado:** el rechazo directo es el resultado esperado ahora. Detener procesos o quitar el enlace nunca fue suficiente para cerrar permisos remotos; el cierre vigente sí se hizo por ACL. Reapertura solo mediante autorización y migración nuevas, no reaplicando categorias-v1.sql. No se añadió reactivación automática.

Solo ensayo del proyecto autorizado. **No es la ruta habitual ni una migración de la aplicación completa.** No importa `app.ts`, no inicia Auth ni correo y no utiliza 3003/4175.

## Preparación privada

Reutiliza `.env.operativo.local` (conexión runtime con CA y empresa pública1) y `.env.h1.local` (únicamente `H1_PUBLISHABLE_KEY`). Ambos están ignorados por Git. Nunca utilizar una secret/service key en el archivo web. No ejecutar en production. Los artefactos, capturas, respaldo y resultados están fuera del paquete, en `backup/fase85/h1-20261106` y `backup/supabase`.

La migración remota `20261106181743_h1_lectura_categorias_v1` fue aplicada al ensayo; **no volver a ejecutarla**. `categorias-v1.sql` conserva su definición revisable. El lector no puede iniciar sesión, saltar RLS ni escribir; solo la función pública versionada tiene EXECUTE para los roles clientes. Su propietario no es postgres ni tiene CREATE permanente. Las dos advertencias de asesor por ejecución pública de SECURITY DEFINER son intencionales y requieren revisión; no se presentan como un resultado sin avisos.

## Arranque explícito del piloto

Desde la raíz del repositorio:

```powershell
node --import tsx pilots/h1/preparar-web.ts
node --import tsx pilots/h1/servidor.ts
# En otra terminal, desarrollo:
node node_modules/vite/bin/vite.js --config pilots/h1/vite.config.ts
```

Frontend: `http://127.0.0.1:4186/`; API de comparación: `http://127.0.0.1:3016/lectura/actual` o `/lectura/rpc`. El selector permite consultas actuales, Node→RPC y Frontend→RPC. CORS de la API local se limita al frontend piloto. La lectura directa utiliza Data API y clave publicable, sin cookie IAM ni fallback. Nombre, producto y Mostrar más son controles del comparador, no cambios de diseño del sitio.

Para compilado **del comparador**, detener únicamente su Vite4186 antes de iniciar preview:

```powershell
node node_modules/vite/bin/vite.js build --config pilots/h1/vite.config.ts
node node_modules/vite/bin/vite.js preview --config pilots/h1/vite.config.ts
```

No confundir este build controlado con la página React completa ni con Plesk. El build habitual sigue siendo `pnpm build`, sin modificaciones de su contrato y sin incluir este piloto en `release/plesk`.

## Verificaciones reproducibles

```powershell
node --import tsx pilots/h1/verificar-aislado.mjs
node --import tsx pilots/h1/verificar-remoto.ts
node node_modules/typescript/bin/tsc -p pilots/h1/tsconfig.json
```

El primero crea PostgreSQL efímero con fixtures propios, revisa publicación, filtros, marcas, tipos, estados, actualizaciones, roles y reversión sin tocar el ensayo compartido. El segundo hace lecturas remotas acotadas, compara contenido y guarda evidencia privada; no crea fixtures ni envía correos. No repetir mediciones mientras hay build u otra carga local que distorsione la comparación.

`verificar-browser.mjs` utiliza el módulo playwright-core ya instalado indicado por `H1_PLAYWRIGHT_MODULE` y Edge aislado. No instala dependencias ni se presenta como Chrome conectado. Guarda capturas y resultados privados; sus fallos inducidos de503 y bloqueo de red se distinguen de la lectura remota real. Usar solo el frontend piloto4186.

## Límites y reversión

- La API directa no hereda el límite por IP de Fastify. El límite de100elementos, offset10000, campos validados y rol mínimo acotan la operación, pero no equivalen a control de frecuencia. Resolver ese punto requiere una decisión antes de promover o ampliar, sin activar otros bloques.
- Una consulta independiente no hace independiente toda la página: la aplicación habitual todavía pide vista/menú, empresa, configuración, footer, productos y, en detalle, gama y contenido a Node.
- No hay caché nueva ni cambios de registros, sesiones, imágenes o asociaciones; actualización reflejada se comprueba con fixtures aislados.
- Para abandonar la interfaz de ensayo se puede seleccionar el recorrido actual/detener únicamente procesos propios3016/4186; esto **no cierra la RPC remota**. El acceso público se cerró con la migración adicional indicada arriba. No restaurar datos. `revertir.sql` retira exclusivamente objetos/permisos H1 en una transacción, después de revisar consumidores y con autorización; está probado en aislado, **no ejecutado remotamente**.
- No usar un fallo directo para volver silenciosamente a Node ni promover el selector a la aplicación habitual. H1 espera la revisión del propietario; H2/H3/H4, I2 y E9 no están autorizados.
