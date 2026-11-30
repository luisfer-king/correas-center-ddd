# Suscripción pública E7: checklist de implementación

Página nueva de acción por enlace, frente a las vistas de acceso por correo de E3. Referencia solicitada: `acceso-portal.tsx`; familia acotada a esa vista (login/solicitud/nueva contraseña) y `suscripcion-publica.tsx`, leídas el 21 de octubre de 2026. La página de acción y su colocación están autorizadas en el alcance E7; no se propone un rediseño general.

- [ ] Contenedor `main` y tarjeta centrada adaptable: utilidades existentes de acceso, ancho máximo y espaciado de Tailwind; referencia E3, sin copiar el panel institucional exclusivo de administración.
- [ ] Tema: reutilizar `TemaPortal` y `usarTemaPortal`, con botón explícito Tema claro/oscuro; paleta de acceso rojo/neutros mantenida mediante propiedades CSS locales con nombre, sin alterar los temas de otras páginas.
- [ ] Marca y título: Correas Center y `h1` Confirmar suscripción/Dar de baja, texto nuevo específico de E7; jerarquía de acceso con utilidades compartidas.
- [ ] Explicación: acción explícita sobre suscripción, sin dirección de correo ni otros datos personales; requisito E7.
- [ ] Token: fragmento `accion`/`token` validado en memoria, URL limpiada por efecto, compatible con StrictMode; no persistir, mostrar ni registrar el token. Política de referencia no-referrer durante la vista.
- [ ] Acción: formulario con botón nativo de ancho completo, foco visible, estado ocupado y guardia síncrona de doble envío; patrón de formulario público existente. No POST/GET de negocio al montar.
- [ ] Respuesta: éxito en español `role=status`; error genérico de enlace inválido/vencido/usado para 410, error de disponibilidad/reintento sin datos internos para otros fallos, `role=alert`; helper compartido `solicitarApi`.
- [ ] Retorno: `Link` Volver al inicio con área táctil y foco visible como E3; disponible sin sesión.
- [ ] Formulario de solicitud existente: conservar validaciones, consentimiento y honeypot; éxito neutral que pide revisar correo si corresponde, sin revelar existencia o estado.
- [ ] No copiar de E3: sesión IAM, recuperación PKCE, campos de contraseña, rutas privadas ni datos de cuenta. Revisión independiente y comprobación visual real siguen separadas de implementación/tipos.

Plan acotado: implementar `/suscripcion`, integrar su ruta, ajustar únicamente la confirmación neutral del formulario existente; verificar tipos y lint dirigidos y entregar al revisor independiente. No ejecutar envíos ni pruebas de navegador en esta tarea.

Verificación posterior: revisión independiente estática calibrada sin hallazgos y recorrido
REAL en Edge aislado realizados por el agente principal; evidencias en FASE5-ENTREGABLE7.md.
Añadido al criterio de token: capturar enlaces nuevos con hashchange/popstate en la misma
pestaña y descartar respuestas de peticiones anteriores. Falló el primer recorrido, se corrigió
y el mismo recorrido pasó. No atribuir las pruebas de navegador a la tarea de autoría ni
la revisión de Gmail a esos resultados.
