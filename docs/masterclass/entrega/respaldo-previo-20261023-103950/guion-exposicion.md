# Guion de exposición

Borrador breve; ajustar duración al docente. Corte 23/10/2026, commit 49d781c1e575. No cierra hitos ni certifica producción.

## Caso

“Correas Center publica un catálogo técnico y contenido institucional. Los visitantes consultan productos, servicios y sucursales y envían consultas. El personal mantiene contenido y atiende leads con permisos. El alcance no incorpora pagos ni reserva de stock como la tienda de referencia. Debo confirmar usuarios, concurrencia y horas pico; no presentaré capacidad sin medirla.”

## Recorrido del diagrama

“React muestra público y portal y llama por HTTP/JSON a una API Fastify. Vite reenvía /api en desarrollo. Dentro de un proceso están IAM, Catálogo, CMS y CRM: son módulos que se llaman directamente. Publicación combina contenido, oferta y empresa; Prisma conecta PostgreSQL compartido.

Hay modos alternativos: negocio y archivos locales; negocio local con Auth remoto; ensayo operativo con BD, Auth y Storage remotos. No son réplicas productivas. En el ensayo, frontend y API siguen locales. Plesk aparece separado como propuesta por validar.

Una consulta se guarda con su lead y aviso pendiente. Node reclama el aviso y llama una función Edge por HTTPS; la función usa SMTP/TLS. Guardar la consulta no depende de que SMTP termine inmediatamente. Aceptación SMTP no prueba recepción en buzón.”

## Decisiones

1. Monolito modular para separar reglas sin costo distribuido no justificado. Acepta despliegue/base compartidos.
2. SPA y HTTP/JSON acordes con los clientes actuales; no se agregan GraphQL/gRPC por haberlos visto en clase. Exige cuidar carga y consultas.
3. PostgreSQL/Prisma por relaciones y transacciones. Acepta dependencia común y coordinación de esquemas.
4. Auth remoto más IAM porque identidad válida no implica permiso de negocio. Acepta dependencia de red y sincronización.
5. Avisos persistidos y binarios separados para tolerar fallos externos. Exige reintentos, reconciliación y respaldo coordinado.

“Las futuras piezas se justificarán con p95, edad de cola, incidentes y costos. Primero se valida hosting y restauración definitiva. La referencia enseña problema antes que tecnología; no traslado sus cifras a este proyecto.”

## Preguntas posibles

| Pregunta | Respuesta sustentada |
| --- | --- |
| ¿DDD implica microservicios? | No. app.ts compone contextos en un proceso; los límites organizan reglas y lenguaje. |
| ¿Dónde se controla el permiso? | Backend: prisma-autorizacion.ts y exigir-permiso-en-transaccion.ts. La navegación solo refleja capacidades. |
| ¿Supabase sustituye la API? | No. Fastify coordina negocio, permisos y auditoría; integra servicios externos. Véanse app.ts y componer-iam.ts. |
| ¿Qué pasa si falla SMTP? | Contacto/lead/outbox se confirman juntos; despachar-contactos.ts usa lease, reintentos y ambiguos. No garantiza exactamente una vez. |
| ¿Por qué no un broker? | Ya existe salida persistida. Medir backlog y edad antes de añadir infraestructura. |
| ¿Auditoría es Event Sourcing? | No. insertar-auditoria.ts guarda historial; el estado de negocio está en tablas, sin reconstrucción general desde eventos. |
| ¿Está publicado en Plesk? | Hay empaquetado candidato. PREPARACION-PLESK.md mantiene compatibilidad y HTTPS pendientes. No se verificó publicación aquí. |
| ¿Cuántos usuarios soporta? | No se determinó: faltan carga representativa y objetivos. Las métricas del docente o de Vite no acreditan capacidad productiva. |
| ¿Cómo se recuperan imágenes? | Dump conserva referencias, no binarios. Hace falta restauración coordinada PostgreSQL/Storage o disco. |
| ¿Todo está terminado? | Hay código y ensayos históricos; faltan validación integral y preparación productiva. Los estados contradictorios E8/E8.5 se deben aclarar sin cambiarlos aquí. |
| ¿Se revisó el repo del docente? | Ambos enlaces devolvieron Cache miss. La comparación conceptual usa materiales locales; el código remoto no se verificó. |
| ¿La caché mantiene permisos obsoletos? | lecturas-por-solicitud.ts limita memoización a una petición; escrituras revalidan en transacción. No se ejecutó una prueba de revocación hoy. |

## Preparación

Usar trabajo-masterclass.md como texto, arquitectura.mmd como apoyo y el diagnóstico para localizar evidencia. No activar despacho ni preparar una demo que envíe correos. Completar pendientes-cierre.md antes de presentar el borrador como definitivo.
