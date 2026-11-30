# Revisión final para Classroom y pendientes operativos

Autor: Luis Fernando Camacho Ballivián. Revisión: 23/10/2026, America/La_Paz.

## Archivos principales de la entrega

1. Trabajo-Masterclass-Correas-Center.pdf: informe A4 de aproximadamente ocho páginas.
2. Anexo-A-Arquitectura-y-Trazabilidad-Tecnica.md: síntesis autónoma de componentes y evidencia de las cinco decisiones.
3. Anexo-B-Entornos-Despliegue-y-Evidencia.md: versiones, demanda, ensayos históricos y validaciones pendientes.

HTML imprimible, trabajo Markdown, fuentes/exportaciones de diagramas, guion y diagnóstico se conservan como respaldo documental. Los anexos se adjuntan por separado; no es necesario incorporar sus contenidos íntegros al PDF.

## Cumplimiento de la consigna

| Punto | Evidencia |
| --- | --- |
| 1. Caso y uso esperado | Caso B2B, ocho personas internas según permisos, línea base del sitio publicado, escenario a doce meses y objetivos separados de las mediciones. |
| 2. Arquitectura y comunicaciones | Dos diagramas: evolución local/ensayo remoto y propuesta de despliegue de la nueva arquitectura en Plesk; protocolos y fronteras diferenciados. |
| 3. Tres a cinco decisiones | Cinco decisiones con problema, elección, alternativa, justificación y costo. La cola persistida es implementación existente. |
| 4. Evolución con señales | Criterios concretos para caché, despachador independiente, correlación, imágenes y eventual extracción de servicios. |

## Revisión de contenido

- [x] Sitio publicado en Plesk identificado como origen de Analytics según declaración del autor, sin afirmar inspección técnica del servidor.
- [x] Implementación local, ensayos documentados y propuestas separados; no se atribuyen componentes locales al sitio publicado.
- [x] Cifras originales conservadas, incluida discrepancia 619/618; no se usan como capacidad del backend.
- [x] Referencia 5 simplificada a código propio y versión; trazabilidad relativa en Anexo A.
- [x] Referencia 6 remite a Anexos A y B de esta entrega, con títulos académicos y sin requisitos de acceso a documentos internos.
- [x] Bibliografía sin nombres de informes Markdown internos ni rutas privadas; fuentes académicas y Analytics con títulos legibles.
- [x] Guion y anexos armonizados con el informe; los anexos son síntesis, no certificaciones ni sustitutos de registros originales.
- [x] Versiones previas preservadas en `respaldo-revision-anexos-20261023-141033/` y archivos temporales dentro de _tmp.

## Verificación final de formatos y protección

Revisión completada el 23/10/2026, America/La_Paz:

- [x] PDF de ocho páginas A4, renderizadas e inspeccionadas visualmente a 1.600 píxeles de lado mayor; texto, diagramas y bibliografía legibles, sin cortes ni solapamientos detectados.
- [x] HTML autónomo con dos SVG incorporados y sin recursos externos necesarios para imprimir; Markdown con bibliografía numerada de forma coherente.
- [x] Ocho referencias y sus citas verificadas; la referencia 6 corresponde a los anexos A y B creados. Enlaces locales de los anexos al PDF y rutas de código del Anexo A existentes.
- [x] Tablas de Analytics, escenario/objetivos y evolución conservados respecto del respaldo. Fuentes y exportaciones de diagramas intactas; títulos y pies de figura ajustados en el informe.
- [x] Rama y commit iguales al inicio; estado Git fuera de entrega idéntico y 1.705 huellas externas sin cambios. Sin reversiones de cambios ajenos.
- [x] Ninguna migración, consulta de BD, prueba de aplicación/carga, envío, despliegue, commit, push ni cambio de seguimiento.

La entrega cumple los cuatro puntos y está lista para presentación académica con los dos anexos separados. Evidencia: _tmp/verificacion-revision-anexos.json y _tmp/revision-anexos/revision-visual.json. Esta revisión de documentos no equivale a pruebas o certificación del sistema.

## Limitaciones y verificaciones futuras que no bloquean Classroom

- No se identificó técnicamente la arquitectura exacta del sitio ya publicado. El vínculo entre Plesk y Analytics procede del autor; el código revisado describe la evolución local.
- Despliegue de esa evolución: compatibilidad Node/Linux/Passenger, raíces, proxy, HTTPS, restricciones de desarrollo y dimensionamiento/costo pendientes.
- API compilada con datos sintéticos y concurrencia 8+10: catálogo p95 ≤1 s y administración ≤2 s, con exclusiones del informe; no probado aquí.
- LCP ≤3 s en inicio y detalle, cinco ejecuciones por página y mediana con condiciones constantes; indexación pública por comprobar.
- Captación con confirmación después de persistir y manejo de fallos; correo con objetivo de 95 % aceptado SMTP en menos de cinco minutos solo bajo condiciones habilitadas. No se activa despacho ni se envían correos aquí.
- Atención comercial en un día hábil; pérdida máxima propuesta de 24 h y recuperación en un día hábil, con respaldo coordinado y restauración ensayada. No se declara cumplimiento.
- Medir inventario y espacio antes de contratar capacidad, y crecimiento mensual de auditoría/sesiones al operar, sin borrado automático.

La entrega académica no requiere cerrar E8, E8.5 ni fase 5. No se cambian sus estados, el código ni los servicios.
