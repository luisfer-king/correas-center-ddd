# Pendientes de cierre académico

Revisión 23/10/2026. No cierra E8/E8.5/fase 5 ni autoriza operaciones.

## Datos por confirmar

- Autor, título formal, formato y tiempo de exposición.
- Usuarios del portal, visitantes, concurrencia y horas pico, con fuente o escenario explícitamente estimado.
- Volúmenes y crecimiento de catálogo, imágenes, contactos, auditoría y correo; no confundir fixtures o cuentas históricas con usuarios activos.
- Objetivos de latencia, disponibilidad y atención, presupuesto y responsables; acordar método y entorno antes de medir.
- Retención y privacidad de contactos, auditoría, correos y terceros Analytics/chat.
- Estado que debe narrarse: solicitud sitúa E8 en curso; E8.5 registra cierre de E8 e inicio posterior; E8 conserva textos discrepantes. No corregir seguimiento en esta tarea.
- Estado actual de servicios/flags: evidencia histórica no prueba disponibilidad actual. No activar ni enviar para completar el trabajo.
- Classroom: zona y formato final. La consigna indica domingo 25 de octubre, 23:59, gestión 2026.

## Revisar cuando termine fase 5

- Actualizar corte de rama/commit y contrastar cambios con código.
- Validación integral de público/portal, permisos, revocación, auditoría, captación, recuperación y errores. Separar pruebas reales, simuladas y confirmación humana.
- Aceptación de Sucursales/Nosotros y cambios posteriores sin atribuir evidencia de una versión a otra.
- Hosting real: Node de ejecución, Linux/dependencias nativas, Passenger/startup, raíces privadas/públicas, proxy /api, fallback SPA y HTTPS; el build no basta.
- Revisar bloqueos de producción de Auth/conexión/correo; quitarlos por sí solo tampoco demostraría preparación. Cualquier cambio pertenece a otra tarea.
- Restauración aislada del corte definitivo PostgreSQL más Storage/disco, reconciliación y copia externa protegida. Restauraciones anteriores no cubren el corte final.
- Recuperación y seguridad aplazadas; maxAge de cookie no demuestra expiración exacta del proveedor.
- Operación de Edge/SMTP, ambiguos, backlog y alertas; aceptado no significa recibido.
- Rendimiento representativo: no extrapolar desarrollo Vite a Plesk. E8.5 contiene resultados históricos con condiciones propias.

## Cumplimiento de los cuatro puntos

| Punto de consigna | Evidencia preparada | Estado |
| --- | --- | --- |
| 1. Caso, actores y uso esperado | Trabajo, sección 1: alcance, actores y datos que crecen | Parcial: faltan cifras y horas pico confirmadas; no inventadas |
| 2. Diagrama y comunicaciones | arquitectura.mmd: frontend, API modular, BD, archivos, Auth, correo, terceros y límites | Fuente completa; revisar render y legibilidad en medio final |
| 3. Tres a cinco decisiones | Trabajo, sección 3: cinco, con problema, elección, alternativa y costo | Cubierto en borrador con evidencia de código |
| 4. Evolución y señales | Trabajo, sección 4: caché, procesamiento, observabilidad, extracción y distribución de imágenes | Cubierto como propuesta; acordar objetivos medibles |

## Control documental

- [x] Materiales originales intactos; escritura solo en entrega/.
- [x] Rama, commit y cambios iniciales identificados.
- [x] Código, ensayo histórico y propuestas separados.
- [x] Contextos internos separados de servicios externos; DDD sin asumir microservicios.
- [x] Sin secretos/datos personales reproducidos, migraciones, envíos, despliegues, commit ni push.
- [x] Fallo de acceso al repo docente declarado; referencia conceptual local.
- [ ] Completar datos de uso, autor y discrepancia de estado.
- [ ] Renderizar Mermaid y verificar legibilidad; se entrega fuente, no imagen certificada.
- [ ] Si Classroom exige PDF o presentación, convertir y verificar visualmente después; esos formatos no se solicitaron aquí.

## Preguntas imprescindibles

1. ¿Cuántas personas usarán el portal y qué visitas/consultas se esperan, con qué fuente o supuesto?
2. ¿Qué picos, crecimiento y objetivos de respuesta/atención espera el negocio?
3. ¿Debe narrarse E8 en curso o el estado posterior registrado en E8.5, sin alterar seguimiento?
4. ¿Qué nombre de autor y formato/duración exige Classroom?
