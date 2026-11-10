# Anexo B. Entornos, despliegue y alcance de la evidencia

**Autor:** Luis Fernando Camacho Ballivián.  
**Fecha:** 23 de octubre de 2026, America/La_Paz.  
**Trabajo principal:** [Arquitectura de una plataforma B2B de catálogo industrial y gestión comercial para Correas Center](Trabajo-Masterclass-Correas-Center.pdf).

Este complemento se entrega junto con el informe y el **Anexo A. Arquitectura y trazabilidad técnica de Correas Center**. Distingue las versiones del sistema, la procedencia de las afirmaciones y aquello que todavía requiere validación. Puede leerse sin acceso al repositorio ni a documentación privada.

## 1. Relación entre el sitio publicado y la evolución local

El autor informa que **existe una versión del sitio publicada en Plesk**, de la cual proceden los informes de Google Analytics utilizados como línea base. Paralelamente, se desarrollan cambios en un entorno local. Esta información no equivale a una inspección del servidor por quien realiza la revisión ni demuestra qué componentes están instalados allí.

El análisis de implementación describe la evolución local con React, Fastify, Prisma y los contextos IAM, Catálogo, CMS y Comercial/CRM. La preparación del alojamiento conserva validaciones pendientes para esa arquitectura y el código operativo revisado mantiene restricciones de desarrollo. No hay evidencia suficiente en las fuentes revisadas para declarar que la nueva arquitectura ya esté publicada en Plesk. Desconocer la topología exacta del sitio publicado no impide usar sus métricas como referencia de demanda ni presentar el diseño de la evolución.

**Interpretación de los resultados:** los datos de uso proceden de Analytics del sitio publicado; los componentes y mecanismos se sustentan en código local; las pruebas previas tienen el alcance de sus informes históricos; el despliegue de la nueva arquitectura y las mejoras futuras son propuestas pendientes de validación.

## 2. Tabla de entornos y fuentes

| Entorno o versión | Qué se conoce | Fuente y naturaleza de la evidencia | Qué no se concluye |
| --- | --- | --- | --- |
| **Sitio publicado en Plesk** | Existe una versión accesible del sitio y el autor la identifica como origen de los informes de Analytics. | Declaración del autor sobre alojamiento y procedencia; exportaciones históricas de Analytics como evidencia de tráfico e interacción. | No se identificó técnicamente el código instalado ni se atribuyen Fastify, Prisma o los cuatro contextos a ese servidor. |
| **Desarrollo local de la evolución** | El código contiene una SPA React/TypeScript, una API modular Fastify, repositorios Prisma y adaptadores de identidad, imágenes y correo. | Lectura estática de la rama `feature/fase-5`, commit `49d781c1e5755d03e7765b4eaebfc9b8b3da5a7d`; trazabilidad en Anexo A. | Existir código o configuración no prueba ejecución satisfactoria, disponibilidad o aceptación de todas las funciones. |
| **Ensayo operativo documentado** | Frontend y API se ejecutan localmente en la topología de referencia y conectan con servicios remotos de PostgreSQL, Auth, Storage y funciones Edge. | Lanzadores/configuración contrastados con código e informes históricos de integración, con pruebas reales, simuladas y confirmaciones humanas diferenciadas. | No equivale a alojar la API Node en Supabase ni a desplegar la nueva arquitectura en Plesk. Los informes no certifican disponibilidad actual. |
| **Despliegue propuesto de la nueva arquitectura en Plesk** | Frontend compilado público, API Node privada, HTTPS y proxy de API, con dependencias externas. | Preparación técnica y configuración candidatas, contrastadas con los límites del código. | No se declara ejecutado, compatible con el hosting real o apto para producción sin las comprobaciones posteriores. |

Como variantes de desarrollo, el código conserva negocio y archivos locales con identidad local, y un modo híbrido que cambia el proveedor de identidad manteniendo negocio y archivos locales. Son alternativas de configuración, no réplicas productivas. No es necesario conocerlas para interpretar los dos diagramas del informe, que separan el ensayo operativo y la propuesta de la nueva arquitectura.

## 3. Procedencia e interpretación de Analytics

Se revisaron las exportaciones **Informe panorámico**, **Adquisición de tráfico: Grupo de canales principal de la sesión (Grupo de canales predeterminado)** y **Resumen de la retención**, correspondientes al **1 de agosto al 23 de octubre de 2026**, página 1 de cada informe. El vínculo de tiempo real disponible no es una exportación histórica ni se empleó para construir la línea base. No se accedió a la cuenta de Analytics.

La asociación de esas exportaciones con el sitio publicado en Plesk proviene de la información del autor; los PDF sustentan las cifras, no la identificación de la infraestructura del servidor.

| Magnitud histórica | Valor conservado |
| --- | --- |
| Usuarios | 470 activos y 464 nuevos en el panorámico; el resumen de retención informa 60 recurrentes. |
| Interacción media | 48 segundos por usuario activo; 36 segundos por sesión. |
| Vistas mostradas | 1.132, suma de las dos filas visibles: 907 + 225. |
| Adquisición | 619 sesiones; 284 con interacción; 45,88 % de interacción. |
| Eventos | 2.991; 4,83 por sesión; 0 eventos clave registrados. |

| Canal | Sesiones | Participación mostrada |
| --- | --- | --- |
| Direct | 295 | 47,66 % |
| Organic Search | 293 | 47,33 % |
| Referral | 16 | 2,58 % |
| Organic Social | 7 | 1,13 % |
| AI Assistant | 6 | 0,97 % |
| Unassigned | 1 | 0,16 % |

Las filas de canal suman **618**, frente a **619** sesiones totales. Se mantiene la discrepancia de la fuente sin ajustar valores, inventar un canal o atribuir una causa no demostrada. El promedio aproximado es 7,4 sesiones diarias sobre 84 fechas inclusivas; el último día puede estar incompleto.

Los usuarios nuevos y recurrentes no se suman como usuarios únicos. Sesiones, vistas, eventos y consultas comerciales son magnitudes distintas; cero eventos clave no prueba ausencia de contactos o ventas. No se calcula una tasa de retención que las exportaciones no permitan obtener claramente, ni se infieren horarios pico de gráficos diarios. Los tiempos de interacción no son tiempos de respuesta del sistema. El peso de Organic Search justifica comprobar después la indexación del catálogo; no demuestra que una SPA garantice SEO.

## 4. Datos medidos, supuestos y objetivos

**Datos medidos:** exclusivamente las cifras históricas de las exportaciones citadas. **Dato organizacional confirmado por el autor:** ocho personas del departamento industrial utilizarán el portal según sus permisos; esto no implica ocho administradores.

**Supuestos autorizados para los primeros doce meses:** 20–50 sesiones públicas diarias habituales y 100 en un día ocasional de campaña; escenario futuro de validación con ocho usuarios internos y diez visitantes simultáneos. Actividad de referencia: lunes a viernes, 08:00–12:00 y 14:00–18:00, America/La_Paz; no es un horario pico probado por Analytics.

Se planifican 1–5 consultas comerciales web por día laboral, aproximadamente 22–110 al mes con 22 días laborales; no todas generan un lead nuevo. El crecimiento de planificación contempla hasta 20 % anual en cantidad de productos y hasta 30 % en almacenamiento de imágenes, sin imponer restricciones a la aplicación. Inventario y espacio ocupados deberán medirse antes de contratar o ampliar capacidad. Después de iniciar operación se propone medir mensualmente auditoría y sesiones, sin establecer borrado automático.

**Objetivos de diseño pendientes de comprobar:**

| Objetivo | Método o condición futura |
| --- | --- |
| Catálogo: respuesta API p95 ≤1 segundo. | Versión compilada, entorno representativo, datos sintéticos y concurrencia definida. |
| Administración: p95 ≤2 segundos en consultas y guardados habituales. | Mismo método; excluir cargas de archivos, exportaciones y procesamiento externo. |
| Inicio y detalle de producto: LCP ≤3 segundos. | Cinco ejecuciones por página con perfil móvil y conexión constantes; registrar herramienta, configuración y mediana. Meta inicial de laboratorio, no certificación de campo. |
| Captación: confirmar éxito después de persistir. | Pruebas controladas posteriores de éxito y fallo. |
| Correo: 95 % de avisos aceptado por SMTP en menos de cinco minutos. | Despacho habilitado y proveedor disponible; aceptación SMTP no equivale a recepción en buzón. |
| Atención: primera respuesta en un día hábil. | Meta operativa del departamento industrial. |
| Recuperación: pérdida máxima propuesta de 24 horas y recuperación en un día hábil. | Copias coordinadas de PostgreSQL y archivos y ensayo de restauración; no se declara cumplimiento actual. |

No se ejecutaron estas validaciones para la entrega académica ni se extrapolan resultados de Vite a producción. No se fijan porcentajes de disponibilidad ni presupuestos monetarios sin fundamento; el costo y dimensionamiento del hosting se verificarán antes del despliegue.

## 5. Síntesis de ensayos históricos documentados

La documentación técnica revisada registra los siguientes antecedentes de desarrollo durante octubre de 2026. Se resumen como **resultados documentados**, no como pruebas repetidas en esta revisión ni como certificaciones del sitio publicado.

| Materia del antecedente | Qué documenta | Límite conservado |
| --- | --- | --- |
| Integración de identidad, permisos y sesión | Comprobaciones con identidad remota y reglas IAM, junto con validaciones de interfaz y confirmaciones manuales del propietario. | Parte de la evidencia usa respuestas simuladas; una confirmación humana se distingue de observación directa. La expiración remota exacta conserva verificación pendiente. |
| Transición al ensayo de datos operativos | Reconciliación y comprobaciones de restricciones/privilegios; operaciones de API con BD/Auth reales, algunas mediante transporte de prueba Fastify.inject. | No equivale a una prueba de navegador para todos los recorridos ni a compatibilidad con Plesk. Se separan los fallos de proveedor inyectados de las respuestas reales del sistema. |
| Imágenes y Storage | Transferencias y comprobaciones de objetos/referencias, junto con revisión visual comunicada por el propietario. | Algunos fallos fueron inyectados; no prueban una caída real de infraestructura ni un sistema general de archivos privados. |
| Captación y avisos de correo | Persistencia transaccional, comportamiento controlado de funciones Edge, reintentos y escenarios de fallo; el propietario comunicó recepción en pruebas específicas. | No constituye una garantía general de entrega. Se distingue aceptación SMTP, recepción comunicada y estados simulados de recuperación. No se comprobó hoy la habilitación del despacho. |
| Rendimiento y revisión de vistas | Mediciones anteriores de recorridos concretos y cambios en el entorno local conectado a servicios remotos. | Condiciones de desarrollo, transporte y servicios bloqueados/simulados limitan su alcance. No acreditan los objetivos del backend compilado ni del hosting productivo. |
| Recuperación de respaldos anteriores | La documentación de identidad registra restauraciones aisladas para cortes de base de datos anteriores. | No cubre automáticamente el respaldo definitivo ni la recuperación coordinada con archivos. Restaurar un usuario de prueba no equivale a restaurar una base o acreditar recuperación ante desastre. |

Las materias se consultaron en los registros de integración de identidad, ensayo de datos operativos, imágenes, captación, avisos y revisiones del portal. Los nombres descriptivos permiten entender la síntesis sin adjuntar los registros internos. Este anexo no reemplaza esos documentos ni certifica sus resultados originales.

## 6. Validaciones pendientes y criterio académico

Antes de desplegar la nueva arquitectura se deben comprobar compatibilidad de Node/Linux y dependencias nativas, modalidad de arranque, separación de raíces, proxy de API y HTTPS del hosting; también las restricciones de desarrollo todavía presentes. Tener configuración o un paquete compilado no prueba esas condiciones.

Las metas de latencia y LCP requieren el método representativo descrito; la captación y el correo exigen pruebas controladas posteriores. La recuperación requiere respaldos coordinados, restauración aislada del corte definitivo y reconciliación. La capacidad contratada y el costo deben ajustarse a mediciones, sin inventar el inventario o espacio actual.

Los criterios de evolución del informe se conservan: evaluar caché tras tres mediciones de p95 de catálogo superiores a un segundo, después de optimizar consultas e índices; evaluar un despachador independiente si avisos listos esperan más de quince minutos en tres días de una semana, con proveedor disponible y despacho habilitado, excluyendo bloqueados y ambiguos; mejorar correlación cuando tres incidentes superen treinta minutos de diagnóstico por falta de información; optimizar imágenes si causan LCP superior a tres segundos en mediciones repetidas; considerar microservicios solo ante necesidades independientes y beneficio documentado.

**Estos pendientes productivos no impiden presentar el diseño académico.** La consigna exige explicar caso, componentes, decisiones y evolución con sus razones; no exige certificar un despliegue nuevo terminado. El informe, el Anexo A y este anexo distinguen lo medido, implementado, documentado y propuesto sin cambiar el estado de los entregables de desarrollo.
