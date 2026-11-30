# Guion de exposición: aproximadamente cinco minutos

Luis Fernando Camacho Ballivián · Arquitectura de una plataforma B2B de catálogo industrial y gestión comercial para Correas Center.

## 0:00–0:45 · Caso y demanda

Correas Center necesita presentar su oferta industrial y organizar la atención comercial. El visitante consulta productos, gamas técnicas, servicios y sucursales, y envía consultas. Ocho personas del departamento industrial utilizarán el portal según sus permisos; no son necesariamente administradores. El alcance analizado no incluye pagos ni reserva de inventario.

La demanda prevista de la nueva plataforma se estima a partir del tráfico histórico del sitio de Correas Center. Entre agosto y el 23 de octubre, el sitio anterior registró 619 sesiones: aproximadamente 7,4 al día. Organic Search aporta 47,33 %, por lo que comprobar la indexación del catálogo será importante. Estos datos no son mediciones de la nueva plataforma.

## 0:45–1:20 · Escenario y metas

Para los primeros doce meses estimamos 20 a 50 sesiones diarias y 100 en campañas. La futura validación considerará ocho usuarios internos y diez visitantes simultáneos. Es un escenario de planificación, no una prueba realizada. Esperamos de una a cinco consultas por día laboral; no todas implican un lead nuevo.

Los objetivos son p95 de un segundo para catálogo y dos segundos para operaciones administrativas habituales, con exclusiones. Para inicio y detalle de producto buscamos LCP de tres segundos en laboratorio. Todo queda pendiente de comprobar en versión compilada y condiciones registradas.

## 1:20–2:20 · Arquitectura: figura 1

React muestra el sitio y el portal. Se comunica por HTTP y JSON con Fastify, una API Node. Dentro de ese proceso hay cuatro módulos: IAM controla perfiles, roles, permisos, sesiones y auditoría; Catálogo mantiene la oferta técnica; CMS organiza contenido y navegación; CRM gestiona empresa, sucursales, contactos y leads. Se llaman mediante funciones internas: no son microservicios.

Prisma conecta PostgreSQL compartido. En el ensayo operativo, frontend y API son locales; los servicios de datos, Auth y Storage son remotos. Auth identifica; IAM decide qué permite hacer el negocio. Las imágenes se validan en backend y se guardan fuera de la base, que conserva referencias. Recuperar el sistema requiere datos y archivos coordinados.

Las consultas comerciales y sus avisos pendientes se guardan juntos. Un despachador llama por HTTPS a funciones Edge, que envían mediante SMTP. La cola ya está implementada. Aceptación SMTP no significa recepción en buzón; los resultados ambiguos requieren tratamiento específico.

## 2:20–3:45 · Cinco decisiones

Primero, monolito modular: separa reglas sin añadir fallos de red y operación distribuida no justificados por este volumen. Su costo es el despliegue conjunto y cuidar el acoplamiento.

Segundo, SPA y API HTTP/JSON: cubren los clientes actuales. No incorporamos GraphQL o gRPC solo por haberlos visto en clase. Debemos cuidar carga inicial, consultas e indexación: una SPA no garantiza SEO.

Tercero, PostgreSQL compartido y Prisma: sirven para relaciones y transacciones entre contactos, leads y auditoría. Aceptamos dependencia común y migraciones coordinadas, en lugar de separar bases sin necesidad.

Cuarto, autenticación mediante proveedor y autorización IAM: una identidad válida no implica permiso de negocio. Su costo es la sincronización y dependencia de red; no se amplían permisos para facilitar tareas.

Quinto, notificaciones persistidas y procesamiento asíncrono: SMTP no debe bloquear ni perder la consulta. La salida transaccional evita ese acoplamiento, pero requiere reintentos y gestión de estados ambiguos; no promete exactamente una vez.

## 3:45–4:15 · Despliegue: figura 2

Proponemos Plesk con frontend estático y API Node privada, bajo HTTPS y proxy /api. Es una propuesta: hay que verificar Node, Linux, Passenger, raíces y TLS antes de desplegar. También se dimensionarán hosting y costo; no es necesario terminar esa validación para justificar hoy la arquitectura.

## 4:15–5:00 · Evolución

Evaluaremos caché si p95 del catálogo supera un segundo en tres mediciones, tras optimizar consultas e índices. Un despachador independiente se considerará si avisos listos esperan más de quince minutos en tres días de una semana, con despacho habilitado y proveedor disponible, excluyendo bloqueados y ambiguos.

Mejoraremos correlación si tres incidentes tardan más de treinta minutos en diagnosticarse por falta de información. Optimizaremos imágenes si causan LCP superior a tres segundos repetidamente, revisando la entrega existente antes de añadir CDN. Microservicios solo se evaluarán ante necesidades independientes y beneficio documentado. Cada pieza debe resolver un problema demostrado.

---

## Preguntas del docente (fuera del tiempo principal)

| Pregunta | Respuesta y sustento |
| --- | --- |
| ¿DDD implica microservicios? | No. app.ts compone módulos en un proceso y publicación combina sus consultas. |
| ¿Por qué no ocho administradores? | Ocho es el número de usuarios internos confirmado; roles y permisos corresponden a responsabilidades, no a comodidad. |
| ¿Las cifras prueban rendimiento? | No. Analytics es del sitio anterior y mide interacción/tráfico. Latencia y LCP son objetivos futuros, con método definido. |
| ¿Por qué canales suman 618 y total 619? | Es la discrepancia visible del informe; se conserva sin inventar un canal ni atribuir una causa no demostrada. |
| ¿Qué pasa si SMTP falla? | El aviso ya está persistido; despachar-contactos.ts usa lease, reintentos y ambiguos. No se promete recepción ni exactamente una vez. |
| ¿Dónde se autoriza? | En backend: prisma-autorizacion.ts y revalidación transaccional. Auth y controles visibles no sustituyen permisos. |
| ¿Está desplegado en Plesk? | No se acredita. Hay configuración candidata; PREPARACION-PLESK.md mantiene validación pendiente. |
| ¿Por qué no copiar la tienda de clase? | Su caso incluye pagos y servicios independientes. Aquí se adopta el razonamiento por problemas, no tecnologías sin necesidad. |
| ¿Ya se cumple recuperación de 24 h? | Es objetivo propuesto, exige copias coordinadas y restauración ensayada; no se declara cumplimiento. |
| ¿Auditoría es Event Sourcing? | No. Se guarda historial de cambios, mientras el estado del negocio permanece en tablas. |
