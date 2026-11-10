# Arquitectura de Correas Center

Trabajo individual de Masterclass de cierre del Diplomado en Desarrollo de Aplicaciones Full Stack.
Autor: por completar. Revisión: 23/10/2026, America/La_Paz.
Rama `feature/fase-5`, commit `49d781c1e5755d03e7765b4eaebfc9b8b3da5a7d`.

## 1. Caso y uso esperado

Correas Center publica un catálogo técnico y contenido institucional, y permite gestionar consultas comerciales. Los visitantes consultan productos, categorías, marcas, gamas, industrias, servicios y sucursales, y envían consultas o suscripciones. El personal mantiene contenido y atiende leads mediante un portal con permisos. El alcance verificado no incorpora checkout, pagos bancarios ni reserva de inventario como la tienda del docente.

Actores: visitante, personal de contenido/catálogo, personal comercial, administrador de identidades y roles y superadministrador. Son responsabilidades funcionales, no cantidades confirmadas de empleados o usuarios.

Se espera una combinación de consultas públicas y escrituras administrativas/captación. Que predominen las lecturas es una hipótesis por validar. Usuarios activos, concurrencia, visitas, horarios pico y objetivos de respuesta quedan pendientes, sin cifras inventadas. Crecen catálogo y atributos, imágenes y contenido, contactos/leads/suscriptores, sesiones, auditoría y avisos. Deben confirmarse volúmenes y retención. Esta revisión no ejecutó carga ni determinó capacidad productiva.

## 2. Arquitectura y comunicaciones

Una SPA React/TypeScript con Vite consume una API Node/Fastify mediante HTTP/JSON de mismo origen y cookie HttpOnly. En desarrollo, Vite reenvía /api. El backend valida sesión, origen y permisos; ocultar controles en pantalla no sustituye autorización.

La API es un **monolito modular** con dominio, aplicación, infraestructura y presentación por contexto. IAM administra identidad de aplicación, perfiles, permisos, sesiones y auditoría. Catálogo mantiene oferta y estructura técnica. CMS configura contenido y navegación. Comercial/CRM mantiene empresa, sucursales, contactos, leads y suscriptores. La publicación combina consultas de estos módulos. Se comunican mediante funciones dentro del proceso, no gRPC ni un bus de eventos. DDD delimita responsabilidades sin exigir microservicios.

Prisma 7 con adaptador pg accede a PostgreSQL compartido. Local usa auth/public; el ensayo operativo mapea cc_iam, cc_catalogo, cc_cms, cc_crm y cc_comun con TLS y rol limitado. Hay relaciones y transacciones entre módulos: no son bases independientes. Supabase Auth aporta identidad remota; IAM conserva autorización y vigencia de sesiones. También existen proveedor local Argon2/JWT y modo híbrido de negocio local con Auth remoto.

Las imágenes se validan y normalizan en backend, con referencias en BD y binarios en disco local o Supabase Storage operativo. Pueden leerse imágenes públicas por HTTPS. No hay atomicidad BD/Storage; hay que reconciliar objetos sin referencia. El bucket privado documentado no acredita un flujo general de documentos privados terminado.

La captación guarda contacto, lead y aviso pendiente en una transacción. Un despachador Node reclama trabajo y llama por HTTPS a send-contact-email o send-crm-email; las Edge Functions consultan estado en PostgreSQL y envían SMTP/TLS. El navegador no recibe credenciales de despacho ni SMTP. Es consistencia eventual: aceptar el contacto no significa entregar inmediatamente su correo, y aceptar SMTP no demuestra llegada al buzón.

Google Maps, WhatsApp, Analytics y Tawk.to son integraciones del navegador, según configuración; su disponibilidad actual no se certificó. El diagrama arquitectura.mmd identifica protocolos, procesos, módulos y fronteras.

### Estado del sistema

- **Implementado y respaldado por código:** SPA, API modular, persistencia, controles IAM, auditoría, adaptadores de imágenes y flujo persistido de avisos.
- **Ensayo documentado y validación pendiente:** informes de fase 5 registran pruebas remotas y confirmaciones humanas. No se repitieron. Frontend/API operativos siguen siendo locales conectados a servicios remotos; los informes conservan despacho general apagado y modo prueba, por confirmar hoy.
- **Propuesto:** alojamiento de SPA y API en Plesk con HTTPS, proxy /api y servidor/secretos fuera de la raíz pública. Hay empaquetado candidato, pero falta validar Linux, Node/Passenger, raíces, proxy y TLS. El destino operativo actual rechaza producción en código. No se afirma despliegue realizado.

La documentación contiene estados históricos discrepantes sobre E8/E8.5; el diagnóstico los señala sin resolverlos ni alterar entregables.

## 3. Cinco decisiones

### D1. Monolito modular

**Problema:** separar reglas de identidad, oferta, contenido y CRM manteniendo operaciones relacionadas. **Elección observada:** un proceso Fastify y contextos internos. **Alternativa descartada para este caso:** microservicios con bases por contexto, sin evidencia de demanda independiente que compense red y operación distribuida. **Costo:** despliegue conjunto, base compartida y riesgo de acoplamiento. Evidencia: app.ts y composition/componer-publicacion.ts.

### D2. SPA con API HTTP/JSON de mismo origen

**Problema:** atender público y administración con acceso común y sesión protegida. **Elección observada:** React, fetch /api y controles backend de cookie/origen/permisos. **Alternativa descartada:** incorporar GraphQL/gRPC solo por aparecer en clase; no hay contratos poliglotas internos ni necesidad demostrada. **Costo:** varias consultas por vista, cuidado de carga inicial/indexación y dependencia del proxy. Evidencia: cliente-http.ts, rutas.tsx y seguridad-http.ts.

### D3. PostgreSQL compartido y Prisma

**Problema:** preservar relaciones y consistencia entre captación, leads, contenido, permisos y auditoría. **Elección observada:** modelo relacional, transacciones, Prisma/pg y SQL parametrizado específico. **Alternativa descartada:** bases por módulo o almacenamiento documental por defecto; añadirían coordinación sin beneficio probado. **Costo:** dependencia común, migraciones coordinadas y diferencias local/operativo; algunas tablas auxiliares de correo están en SQL y no solo en Prisma. Evidencia: ambos esquemas Prisma y prisma-recepcion-contactos-publicos.ts.

### D4. Auth remoto más autorización IAM

**Problema:** autenticar con un proveedor administrado conservando permisos, estado, revocación y auditoría de negocio. **Elección observada:** adaptador Supabase Auth y comprobación adicional de sesión/perfil IAM, conservando proveedor local. **Alternativa descartada:** autorizar por autenticación remota únicamente o por controles visibles. **Costo:** dependencia de red, correspondencia y sincronización de identidades; recuperación y expiración necesitan validación por entorno. Evidencia: componer-iam.ts, sesiones-supabase.ts y prisma-autorizacion.ts.

### D5. Avisos persistidos y binarios separados

**Problema:** no perder consultas por lentitud del correo y administrar imágenes fuera de los datos relacionales. **Elección observada:** outbox transaccional, despachador Node/Edge/SMTP y puerto de imágenes disco/Storage. **Alternativa descartada:** SMTP dentro de la petición y binarios incrustados en tablas de negocio; tampoco se añade un broker sin medir necesidad. **Costo:** consistencia eventual, estados ambiguos, objetos sin referencia y respaldo coordinado. No existe transacción distribuida con SMTP o Storage. Evidencia: prisma-recepcion-contactos-publicos.ts, despachar-contactos.ts y shared/imagenes/componer-almacen.ts.

## 4. Evolución futura

Estas señales son **criterios propuestos por validar**, no mediciones ni compromisos aprobados. Acordar SLO, ventanas, presupuesto y responsables antes de aplicarlas.

| Pieza pospuesta | Señal medible | Paso previo y costo |
| --- | --- | --- |
| Caché compartida pública | p95 de catálogo incumple el objetivo acordado en ventanas repetidas y predominan consultas repetidas | Medir y optimizar consultas/índices y caché existente; diseñar invalidación y aislamiento privado |
| Worker separado o broker | La edad del aviso pendiente más antiguo excede el plazo acordado o el backlog crece sostenidamente | Medir entradas/salidas y fallos SMTP; preservar deduplicación, leases y ambiguos; agrega operación |
| Observabilidad centralizada | Tiempo de diagnóstico excede el objetivo por falta de correlación API/BD/Edge | Empezar por IDs, métricas y logs saneados; costo de retención y privacidad |
| Extraer un contexto como servicio | Recursos de un módulo crecen independientemente y los despliegues conjuntos generan incidentes o bloqueos medidos | Definir contratos, propiedad de datos y beneficio económico; agrega red y consistencia eventual |
| Distribución adicional de imágenes/CDN | Imágenes dominan p95 de carga o transferencia/cuotas exceden presupuesto acordado | Medir entrega actual de Storage y tamaños; no añadir una capa por suposición |

Primero corresponde validar hosting y restauración aislada del corte definitivo PostgreSQL más binarios. Estas propuestas no autorizan implementación ni avanzan fase 5.

## 5. Referencias

- [Consigna](../Masterclass-Trabajo.pdf), sección 02: caso, diagrama, decisiones y evolución; problema antes que pieza.
- [Guía del producto](../Masterclass-Guia-del-producto.pdf), contratos, capas, seguridad y patrones de producción; [diapositivas PDF](../masterclass.pdf) y [HTML](../masterclass.html). Se toma su razonamiento, no sus cifras ni topología.
- [Repositorio del docente](https://github.com/DavidMoralesVega/tienda-microservicios-unior) y [rama v2](https://github.com/DavidMoralesVega/tienda-microservicios-unior/tree/v2). Consulta intentada 23/10/2026: Cache miss; código remoto no verificado.
- Código propio del commit indicado: src/frontend, src/backend, ambos esquemas Prisma, supabase/functions, deploy y package.json. El [diagnóstico](diagnostico-arquitectura.md) detalla rutas por afirmación.
- Evidencia histórica secundaria: CONTINUIDAD-CODEX.md, informes FASE5-ENTREGABLE3 a FASE5-ENTREGABLE8.5 y PREPARACION-PLESK.md. No sustituyen verificación actual ni aceptación administrativa.
