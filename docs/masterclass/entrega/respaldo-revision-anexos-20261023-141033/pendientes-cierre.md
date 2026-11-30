# Verificación y pendientes de cierre académico

## Consigna

| Punto | Evidencia final |
| --- | --- |
| 1. Caso y uso esperado | PDF/HTML, secciones 1–2: ocho usuarios internos, base histórica del sitio anterior y supuestos a 12 meses. |
| 2. Arquitectura y comunicaciones | Secciones 3–4, dos diagramas separados, fuentes Mermaid y SVG/PNG; módulos internos y fronteras identificados. |
| 3. Entre tres y cinco decisiones | Sección 5: D1–D5, cada una con problema, elección, alternativa, justificación y costo. |
| 4. Evolución con señales | Sección 6: cinco propuestas con condiciones concretas, sin autorizar implementación. |

## Confirmado y cerrado en lo documental

- Autor, título, español, formato A4 y escenario/metas definidos por el autor incorporados.
- Institución/programa/docente tomados de la consigna, sin expandir siglas ni inventar logotipos.
- Datos de los tres PDF de Analytics contrastados: la discrepancia 618/619 se conserva y explica.
- Demanda medida del sitio anterior, supuestos y metas distinguidos; no se confunden interacción y latencia ni usuarios nuevos/recurrentes.
- Cola implementada confirmada en código; D5 trata exclusivamente notificaciones, e imágenes se explica en arquitectura.
- Fuentes iniciales respaldadas en respaldo-previo-20261023-103950/; originales conservados.
- Diagnóstico conserva rutas, corte, modos, límites y la única nota administrativa; trabajo y guion se centran en el proyecto.

## Verificación de formatos

Verificación completada el 23/10/2026, America/La_Paz:

- [x] Los 12 archivos solicitados están presentes; PDF de 8 páginas A4.
- [x] Renderizadas e inspeccionadas visualmente las 8 páginas finales a 1.600 píxeles de lado mayor, conservadas en _tmp/lectura-final-1.png a lectura-final-8.png.
- [x] Texto, tablas, referencias y diagramas legibles; sin cortes, desbordamientos ni solapamientos detectados. Diagramas ampliados dentro de sus páginas; no se aprueba la primera maquetación, sustituida por esta versión.
- [x] Dos SVG válidos como XML, dos PNG y fuentes Mermaid; HTML con SVG incorporados, estilos internos y sin scripts o recursos externos necesarios para imprimir.
- [x] Rama y commit iguales al corte inicial; estado Git externo idéntico y 1.705 huellas externas sin cambios.
- [x] Sin conexiones a BD, pruebas de aplicación, correos, migraciones, restauraciones, despliegue, commit o push.

Evidencia técnica: _tmp/verificacion-final.json y _tmp/revision-layout.json. Herramientas reproducibles: _tmp/preparar_entrega.py, _tmp/render-documento.cjs y _tmp/verificar_entrega.py; dependencias documentales aisladas en _tmp/herramientas. No confundir esta verificación de documentos con pruebas de la aplicación.

## Pendientes de operación: no bloquean la entrega académica

- Medir inventario actual y espacio ocupado antes de contratar o ampliar hosting; validar costos sin cifra monetaria inventada.
- Probar API compilada con datos sintéticos y concurrencia 8+10. Catálogo p95 ≤1 s; administración ≤2 s, excluyendo cargas, exportaciones y procesamiento externo.
- Medir LCP en inicio/detalle: cinco ejecuciones, perfil móvil/conexión constantes y mediana, herramienta y configuración registradas; objetivo de laboratorio ≤3 s.
- Comprobar indexación pública por el peso de Organic Search; no se propone migrar frontend aquí.
- Verificar confirmación de captación solo tras persistir, en éxitos y fallos controlados.
- Medir aceptación SMTP del 95 % antes de cinco minutos, únicamente con despacho habilitado/proveedor disponible en una actividad autorizada; no equivale a entrega a buzón.
- Primera respuesta comercial en un día hábil como meta del departamento industrial.
- Recuperación propuesta: pérdida máxima 24 h y recuperación en un día hábil, con respaldo coordinado PostgreSQL/archivos y restauración ensayada; no se declara cumplimiento actual.
- Medición mensual del crecimiento de auditoría/sesiones después de iniciar operación; sin borrado automático.
- Al terminar fase 5, actualizar corte y verificar recorridos, permisos, recuperación, auditoría, errores e integraciones según alcance autorizado.
- Validar Linux/Node/Passenger, raíces/proxy, HTTPS y restricciones productivas antes de despliegue. Esta tarea no cambia estados ni activa servicios.

No quedan datos académicos imprescindibles por solicitar: las estimaciones y objetivos fueron definidos por el autor. Los pendientes anteriores son validaciones técnicas y operativas futuras.
