from pathlib import Path
from datetime import datetime
from zoneinfo import ZoneInfo
import json,re,base64,html

OUT=Path(__file__).resolve().parent.parent
CORTE=json.loads((OUT/'_tmp/corte-inicial.json').read_text(encoding='utf-8'))
FECHA=datetime.now(ZoneInfo('America/La_Paz')).strftime('%d/%m/%Y')
TITLE='Arquitectura de una plataforma B2B de catálogo industrial y gestión comercial para Correas Center'

diagramas={
'arquitectura':'''flowchart TB
 B["Navegador del usuario"]
 subgraph LOCAL["EQUIPO LOCAL DEL ENSAYO"]
  F["React / TypeScript<br/>Vite y proxy /api"]
  API["Fastify: un proceso Node<br/>IAM · Catálogo · CMS · CRM<br/>Despachador condicional integrado"]
  F -->|"HTTP /api · JSON y cookie"| API
 end
 subgraph SB["SUPABASE: SERVICIOS REMOTOS"]
  P[("PostgreSQL<br/>Datos y colas")]
  A["Auth<br/>Identidad"]
  S[("Storage<br/>Imágenes")]
  E["Edge Functions<br/>Correo; consulta cola<br/>por SQL/TLS"]
 end
 SMTP["Proveedor SMTP externo"]
 B -->|"HTTP local"| F
 API -->|"Prisma/pg: SQL/TLS"| P
 API -->|"HTTPS"| A
 API -->|"HTTPS: carga"| S
 API -->|"HTTPS privado: despacho"| E
 B -->|"HTTPS: imágenes"| S
 E -->|"SMTP/TLS 465"| SMTP
''',
'despliegue-propuesto':'''flowchart TB
 B["Navegador del usuario"]
 subgraph HOST["PLESK: PROPUESTA PENDIENTE DE VALIDACIÓN"]
  W["Servidor web HTTPS<br/>Estáticos y proxy /api"]
  F["React compilado<br/>Raíz pública"]
  API["Node / Fastify en raíz privada<br/>IAM · Catálogo · CMS · CRM<br/>Despachador condicional integrado"]
  W -->|"Estáticos"| F
  W -->|"HTTP interno /api"| API
 end
 subgraph SB["SERVICIOS EXTERNOS"]
  P[("PostgreSQL<br/>Datos y colas")]
  A["Auth<br/>Identidad"]
  S[("Storage<br/>Imágenes")]
  E["Edge Functions<br/>Correo; consulta cola<br/>por SQL/TLS"]
 end
 SMTP["Proveedor SMTP externo"]
 B -->|"HTTPS: interfaz y /api"| W
 API -->|"Prisma/pg: SQL/TLS"| P
 API -->|"HTTPS"| A
 API -->|"HTTPS: carga"| S
 API -->|"HTTPS privado: despacho"| E
 B -->|"HTTPS: imágenes"| S
 E -->|"SMTP/TLS 465"| SMTP
'''}

def tabla(headers,rows):
 return '<table><thead><tr>'+''.join('<th>'+x+'</th>' for x in headers)+'</tr></thead><tbody>'+''.join('<tr>'+''.join('<td>'+x+'</td>' for x in row)+'</tr>' for row in rows)+'</tbody></table>'

def figura(nombre,titulo):
 return f'<figure><img src="EMBED:{nombre}" alt="{titulo}"><figcaption>{titulo}</figcaption></figure>'

pages=[]
pages.append(f'''<div class="eyebrow">UNIOR · DIRECCIÓN DE POSTGRADO · GESTIÓN 2026</div>
<div class="cover-rule"></div><p class="cover-label">MASTERCLASS DE CIERRE</p>
<h1>{TITLE}</h1>
<p class="subtitle">Arquitectura implementada y despliegue propuesto</p>
<div class="cover-meta"><p><strong>Autor</strong><br>Luis Fernando Camacho Ballivián</p>
<p><strong>Programa</strong><br>Diplomado en Desarrollo de Aplicaciones Full Stack</p>
<p><strong>Docente</strong><br>David Morales Vega</p>
<p><strong>Modalidad</strong> Individual<br><strong>Fecha de generación</strong> {FECHA} · America/La_Paz</p></div>
<div class="cover-bottom">Caso propio: Correas Center<br>Corte de código: feature/fase-5 · {CORTE['commit'][:12]}</div>''')

pages.append('''<h2>1. Caso y demanda histórica</h2>
<p>Correas Center requiere una plataforma B2B para presentar su oferta industrial y organizar la atención comercial. El sitio público permite consultar productos, categorías, marcas, gamas técnicas, industrias, servicios y sucursales, además de enviar consultas y suscripciones. El portal reúne mantenimiento del catálogo, contenido institucional y seguimiento de contactos y leads.</p>
<p>El portal será utilizado por <strong>8 personas del departamento industrial</strong>, según sus permisos. Esto no implica ocho administradores. Los actores son visitantes y clientes potenciales, personal de catálogo y contenido, responsables comerciales y administradores de identidad. El alcance analizado no incluye checkout, cobro bancario ni reserva de inventario.</p>
<h3>Línea base: sitio anterior</h3>
<p><strong>La demanda prevista de la nueva plataforma se estima a partir del tráfico histórico del sitio de Correas Center.</strong> Los informes de Analytics corresponden al sitio anterior, del <strong>1 de agosto al 23 de octubre de 2026</strong>; no miden la nueva implementación [2–4].</p>'''+tabla(['Indicador histórico','Valor y significado'],[
('Usuarios','470 activos; 464 nuevos; 60 recurrentes. Nuevos y recurrentes no se suman como usuarios únicos.'),
('Sesiones e interacción','619 sesiones; 284 con interacción; 45,88 % de interacción.'),
('Tiempo de interacción','48 s por usuario activo y 36 s por sesión. No son tiempos de respuesta del sistema.'),
('Vistas y eventos','1.132 vistas: suma de dos filas visibles (907 + 225). 2.991 eventos; 4,83 por sesión; 0 eventos clave registrados.')])+
tabla(['Canal','Sesiones','Participación'],[('Direct','295','47,66 %'),('Organic Search','293','47,33 %'),('Referral','16','2,58 %'),('Organic Social','7','1,13 %'),('AI Assistant','6','0,97 %'),('Unassigned','1','0,16 %')])+'''
<p class="small">Las filas de canales suman 618 frente al total de 619 del informe; se conserva la discrepancia sin reasignarla. Son aproximadamente 7,4 sesiones diarias sobre 84 fechas; el último día puede estar incompleto. Sesiones, vistas, eventos y consultas comerciales son magnitudes diferentes. Cero eventos clave no prueba ausencia de contactos o ventas; no se calcula una tasa de retención ni se deducen horas pico de gráficos diarios.</p>''')

pages.append('''<h2>2. Escenario previsto y objetivos</h2>
<p>Los siguientes valores son <strong>supuestos autorizados de planificación para los primeros 12 meses</strong>; no son mediciones de la nueva plataforma ni restricciones de la aplicación.</p>'''+tabla(['Dimensión','Escenario estimado'],[
('Demanda pública','20–50 sesiones diarias habituales; 100 en un día ocasional de campaña.'),
('Concurrencia para validar','8 usuarios internos y 10 visitantes públicos simultáneos.'),
('Actividad de referencia','Lunes a viernes, 08:00–12:00 y 14:00–18:00, America/La_Paz. No es un pico demostrado por Analytics.'),
('Consultas comerciales web','1–5 por día laboral: aproximadamente 22–110 al mes tomando 22 días laborales. No todas generan un lead nuevo.'),
('Crecimiento','Hasta 20 % anual de productos y hasta 30 % anual de almacenamiento de imágenes. Medir inventario y espacio actuales antes de contratar o ampliar capacidad.')])+'''
<h3>Objetivos de diseño pendientes de comprobar</h3>'''+tabla(['Objetivo','Método futuro de validación'],[
('Catálogo: API p95 ≤ 1 s.','Versión compilada, entorno de pruebas representativo, datos sintéticos y concurrencia definida.'),
('Administración: p95 ≤ 2 s para consultas y guardados habituales.','Mismo método; excluir cargas de archivos, exportaciones y procesamiento externo.'),
('Inicio y detalle de producto: LCP ≤ 3 s.','Cinco ejecuciones por página, perfil móvil y conexión constantes; registrar herramienta, configuración y mediana. Objetivo inicial de laboratorio.'),
('Captación: éxito después de persistir.','Pruebas controladas posteriores de éxito y fallo; no anunciar éxito ante persistencia fallida.'),
('Correo: 95 % aceptado por SMTP en menos de 5 min.','Solo con despacho habilitado y proveedor disponible; no equivale a recepción en buzón.'),
('Atención: primera respuesta en un día hábil.','Meta operativa del departamento industrial; seguimiento de fecha de recepción y primera respuesta.'),
('Recuperación: pérdida máxima propuesta de 24 h y recuperación en un día hábil.','Respaldos coordinados de PostgreSQL y archivos, más ensayo de restauración. No se declara cumplimiento actual.')])+'''
<p>Después de iniciar operación se propone medir mensualmente el crecimiento de auditoría y sesiones, sin establecer borrado automático. El dimensionamiento y costo del hosting se verificarán antes del despliegue; no se fijan presupuesto monetario ni porcentaje de disponibilidad sin evidencia. Ninguna prueba de carga, envío o restauración se ejecuta para este trabajo.</p>''')

pages.append('''<h2>3. Arquitectura implementada</h2>
<p>El proyecto combina una SPA <strong>React/TypeScript</strong> y una API <strong>Node/Fastify</strong>. La API es un <strong>monolito modular</strong>: dominio, aplicación, infraestructura y presentación por contexto, compuestos dentro de un proceso. DDD separa responsabilidades; no exige microservicios [5].</p>'''+figura('arquitectura','Figura 1. Ensayo operativo de referencia: frontend y API locales; servicios indicados remotos.')+'''
<p class="small">El navegador es un cliente separado, no parte del servidor. El diagrama describe la topología respaldada por el código y los ensayos documentados; no certifica que todos los procesos o servicios estén disponibles hoy. Los módulos internos se comunican mediante llamadas TypeScript, sin gRPC ni bus entre contextos. HTTP /api transporta JSON y cookie; SQL/TLS usa Prisma/pg en Node. Edge agrupa send-contact-email y send-crm-email, consulta la cola por SQL/TLS y usa SMTP/TLS 465. Puertos y modos alternativos se documentan en el diagnóstico.</p>'''+tabla(['Módulo interno','Responsabilidad y relación'],[
('IAM','Perfiles, usuarios, roles, permisos, sesiones y auditoría; autorización transversal.'),
('Catálogo','Productos, categorías, marcas, atributos, industrias, servicios y gamas técnicas.'),
('CMS','Configuración del sitio, menús, secciones, footer, registros y wizard.'),
('Comercial/CRM','Empresa, sucursales, contactos, leads y suscriptores; recepción de captación y avisos.')])+'''
<p>La publicación combina datos de CRM, Catálogo y CMS. Prisma 7 y el adaptador pg acceden a PostgreSQL compartido, con relaciones y transacciones entre contextos. En ensayo operativo se usan cc_iam, cc_catalogo, cc_cms, cc_crm y cc_comun. La separación de esquemas no convierte cada módulo en una base autónoma.</p>''')

pages.append('''<h2>4. Despliegue propuesto e integraciones</h2>
<p>Se propone servir el frontend compilado y la API Node desde Plesk, bajo HTTPS y un mismo origen. El servidor web entrega estáticos y deriva /api al proceso privado. <strong>Es una propuesta pendiente de validación</strong>, no un despliegue acreditado [5–6].</p>'''+figura('despliegue-propuesto','Figura 2. Propuesta Plesk: frontera pública/privada y dependencias externas.')+'''
<h3>Identidad, seguridad y trazabilidad</h3>
<p>Supabase Auth aporta identidad en el ensayo remoto; IAM mantiene permisos, perfil activo, correspondencia de identidad y vigencia de sesión. Existe además proveedor local Argon2/JWT. La API usa cookie HttpOnly, SameSite y Secure según HTTPS, comprueba origen y revalida permisos en escrituras. La auditoría registra actor, acción y cambios en los flujos instrumentados; no se afirma cobertura exhaustiva ni Event Sourcing.</p>
<h3>Imágenes, correo y terceros</h3>
<p>El backend valida y normaliza imágenes con sharp. PostgreSQL guarda referencias; los binarios están en disco local o Storage operativo. No hay transacción atómica BD/Storage: se requiere reconciliación de objetos sin referencia y respaldo de ambos. La existencia de un bucket privado no acredita un gestor general de documentos privados terminado.</p>
<p>Los avisos se guardan en tablas de salida y se procesan mediante Node, Edge Functions y SMTP/TLS. Maps, WhatsApp, Analytics y Tawk.to son integraciones del navegador según configuración, omitidas del gráfico para destacar el despliegue principal. Por el 47,33 % de sesiones de Organic Search, se deberá comprobar la indexación del catálogo; una SPA no garantiza SEO ni se propone migrarla aquí.</p>''')

pages.append('''<h2>5. Cinco decisiones justificadas</h2>
<div class="decision"><h3>D1. Monolito modular</h3>
<p><strong>Problema:</strong> separar reglas de identidad, catálogo, contenido y CRM manteniendo operaciones relacionadas. <strong>Elección:</strong> un proceso Fastify con cuatro contextos internos. <strong>Alternativa descartada:</strong> microservicios y bases por contexto. <strong>Justificación:</strong> los ocho usuarios internos y el escenario previsto no demuestran necesidad de escalado independiente; se evita añadir fallos de red y coordinación distribuida. <strong>Costo:</strong> despliegue conjunto, base compartida y disciplina para limitar acoplamiento.</p></div>
<div class="decision"><h3>D2. SPA y API HTTP/JSON</h3>
<p><strong>Problema:</strong> atender público y administración con una interfaz coherente y acceso controlado. <strong>Elección:</strong> React con fetch /api y cookie de mismo origen; permisos en backend. <strong>Alternativa descartada:</strong> GraphQL/gRPC incorporados solo por aparecer en clase. <strong>Justificación:</strong> los endpoints actuales cubren los clientes y no hay contratos poliglotas internos que lo exijan. <strong>Costo:</strong> cuidar cantidad de consultas, carga inicial, proxy e indexación pública; la SPA no garantiza SEO.</p></div>
<div class="decision"><h3>D3. PostgreSQL compartido y Prisma</h3>
<p><strong>Problema:</strong> conservar relaciones y consistencia entre empresa, oferta, contactos, leads, permisos y auditoría. <strong>Elección:</strong> PostgreSQL relacional, Prisma/pg, transacciones y SQL parametrizado específico. <strong>Alternativa descartada:</strong> base documental o una base por módulo por defecto. <strong>Justificación:</strong> las relaciones y confirmaciones atómicas son parte del caso. <strong>Costo:</strong> dependencia común y migraciones coordinadas; los mapas local/operativo y las tablas auxiliares SQL deben mantenerse coherentes.</p></div>
<div class="decision"><h3>D4. Autenticación mediante proveedor y autorización IAM</h3>
<p><strong>Problema:</strong> integrar identidad administrada sin perder permisos y estados del negocio. <strong>Elección:</strong> adaptador Supabase Auth en ensayo, con sesión/perfil y autorización IAM; proveedor local conservado. <strong>Alternativa descartada:</strong> autorizar por autenticación externa solamente o por controles visibles. <strong>Justificación:</strong> una identidad válida no implica permiso para modificar datos. <strong>Costo:</strong> red, correspondencia y sincronización de identidades; recuperación y expiración se verifican por entorno, sin ampliar permisos para facilitar tareas.</p></div>
<div class="decision"><h3>D5. Notificaciones persistidas y procesamiento asíncrono</h3>
<p><strong>Problema:</strong> evitar que SMTP lento o fallido pierda o bloquee la consulta comercial. <strong>Elección:</strong> contacto, lead y aviso se confirman juntos; despachador con lease y estados, Edge Functions y SMTP. La cola ya está implementada. <strong>Alternativa descartada:</strong> enviar SMTP dentro de la petición o añadir un broker sin necesidad medida. <strong>Justificación:</strong> la salida persistida desacopla recepción y envío. <strong>Costo:</strong> consistencia eventual, reintentos y resultados ambiguos; no garantiza exactamente una vez ni recepción en buzón.</p></div>
<p class="small">Respaldo de decisiones: composición de API, repositorios, controles IAM y despachadores del commit analizado [5]. Los patrones del docente se usan como referencia conceptual, sin copiar su topología ni sus cifras [7–8].</p>''')

pages.append('''<h2>6. Evolución futura por señales concretas</h2>
<p>Todas las piezas siguientes son <strong>propuestas</strong>. Primero se medirá el entorno representativo; estos criterios no autorizan implementación ni presuponen que exista hoy un problema que las requiera.</p>'''+tabla(['Pieza','Señal para evaluarla','Condición y costo'],[
('Caché pública','p95 del catálogo supera 1 s en tres mediciones representativas.','Después de optimizar consultas e índices. Diseñar invalidación y evitar datos privados obsoletos.'),
('Despachador independiente','Avisos listos para enviar esperan más de 15 min en tres días de una semana.','Proveedor disponible y despacho habilitado; excluir bloqueos de configuración y estados ambiguos. Añade operación de otro proceso.'),
('Correlación de logs','En tres incidentes, el diagnóstico supera 30 min por falta de información.','Correlacionar API/BD/Edge sin datos sensibles. Considerar acceso y retención de logs.'),
('Optimización de imágenes','LCP supera 3 s en mediciones repetidas y las imágenes son la causa principal.','Optimizar tamaños y evaluar entrega existente antes de añadir CDN; medir nuevamente.'),
('Extracción a microservicios','Necesidades independientes de recursos o despliegue, con beneficio documentado frente al costo operativo.','El volumen previsto no obliga a extraer. Definir contratos, propiedad de datos y tratamiento de fallos parciales.')])+'''
<h3>Secuencia de validación posterior</h3>
<p>Para API se usará una versión compilada en pruebas representativas con datos sintéticos y 8 usuarios internos más 10 visitantes simultáneos. Se registrarán distribución de latencias, condiciones y errores; no se extrapolarán resultados de Vite. Para LCP se conservarán cinco ejecuciones por página y su mediana bajo perfil móvil y conexión constantes.</p>
<p>La captación se probará con persistencia exitosa y fallida. El correo se evaluará solo en una actividad posteriormente autorizada y con proveedor disponible, distinguiendo aceptación SMTP de recepción. La primera respuesta en un día hábil depende del proceso comercial, no solo del software.</p>
<p>La meta de recuperación de 24 horas de pérdida máxima y un día hábil de recuperación exige respaldo coordinado y restauración ensayada. El inventario y espacio ocupados se medirán antes de contratar capacidad; auditoría y sesiones se observarán mensualmente. No se fija eliminación automática.</p>
<div class="callout">La evolución se decide por evidencia: primero medir y localizar la causa; después comparar el beneficio de una pieza con su costo de operación.</div>''')

pages.append(f'''<h2>7. Alcance de la evidencia y referencias</h2>
<h3>Corte y nivel de afirmación</h3>
<p>El análisis describe el código de la rama <strong>{CORTE['rama']}</strong>, commit <strong>{CORTE['commit']}</strong>. Al inicio no había cambios en archivos rastreados; los materiales académicos, Analytics y la entrega previa estaban sin seguimiento. El diagnóstico complementario conserva las rutas y el inventario del corte.</p>
<p>La arquitectura modular, los adaptadores, la autorización y la cola de avisos están respaldados por código. Los informes técnicos registran ensayos históricos y confirmaciones humanas, que no equivalen a disponibilidad actual. Plesk y la preparación productiva requieren validación de Linux, Node/Passenger, raíces, proxy, TLS y respaldos. El código de conexión operativa conserva restricciones de desarrollo. Este trabajo no necesita terminar la fase de desarrollo para justificar la arquitectura.</p>
<h3>Referencias</h3>
<ol class="refs">
<li><strong>David Morales Vega.</strong> <em>Masterclass de cierre · Trabajo: La arquitectura de su proyecto.</em> Diplomado en Desarrollo de Aplicaciones Full Stack, Dirección de Postgrado, UNIOR, gestión 2026. Archivo: Masterclass-Trabajo.pdf, sección 02.</li>
<li><strong>Google Analytics, sitio anterior de Correas Center.</strong> <em>Informe panorámico.</em> Período 01/08–23/10/2026, página 1. Archivo: Informe_panorámico.pdf, docs/GA.</li>
<li><strong>Google Analytics, sitio anterior de Correas Center.</strong> <em>Adquisición de tráfico: Grupo de canales principal de la sesión (Grupo de canales predeterminado).</em> Mismo período, página 1. Total de sesiones, interacción, eventos y tabla de canales; docs/GA.</li>
<li><strong>Google Analytics, sitio anterior de Correas Center.</strong> <em>Resumen de la retención.</em> Mismo período, página 1. Archivo: Resumen_de_la_retención.pdf, docs/GA. El TXT de tiempo real es un enlace, no una exportación histórica; no se usó como serie de datos.</li>
<li><strong>Correas Center, código fuente propio.</strong> Corte indicado: src/backend/app.ts; composition/componer-publicacion.ts; infraestructura IAM y Comercial; src/frontend/shared/api/cliente-http.ts; prisma/schema.prisma y schema.operativo.prisma; shared/imagenes; supabase/functions. Rutas de backend relativas a src/backend salvo indicación expresa.</li>
<li><strong>Correas Center, documentación técnica.</strong> PREPARACION-PLESK.md, CONTINUIDAD-CODEX.md e informes FASE5-ENTREGABLE3 a FASE5-ENTREGABLE8.5. Evidencia histórica y límites de despliegue; no certificación productiva.</li>
<li><strong>David Morales Vega.</strong> <em>Masterclass de cierre · Guía del producto: Una tienda en línea, de punta a punta.</em> Gestión 2026. Materiales Masterclass-Guia-del-producto.pdf, masterclass.pdf y masterclass.html.</li>
<li><strong>David Morales Vega.</strong> Repositorio público <em>tienda-microservicios-unior</em>, README de rama v2, consulta {FECHA}. <a href="https://github.com/DavidMoralesVega/tienda-microservicios-unior/blob/v2/README.md">github.com/DavidMoralesVega/tienda-microservicios-unior/blob/v2/README.md</a>. Referencia conceptual de protocolos y separación de servicios.</li>
</ol>
<p class="small">Los supuestos, objetivos y criterios de evolución provienen de las definiciones del autor para este trabajo. No se presentan como métricas obtenidas del repositorio del docente ni como resultados de la nueva plataforma.</p>''')


# Los diagramas ocupan páginas amplias para conservar texto de lectura cercano a 9 pt.
pages[3]='''<h2>3. Arquitectura implementada</h2>
<p>Una SPA React/TypeScript consume una API Node/Fastify: <strong>un proceso con cuatro módulos internos</strong>. IAM controla accesos y auditoría; Catálogo mantiene la oferta técnica; CMS organiza contenido; CRM gestiona empresa, sucursales, contactos, leads y suscriptores [5].</p>
<p>La publicación combina sus consultas mediante llamadas TypeScript. Prisma 7/pg accede a PostgreSQL compartido; los esquemas cc_iam, cc_catalogo, cc_cms, cc_crm y cc_comun no son bases independientes. DDD no exige microservicios.</p>'''+figura('arquitectura','Figura 1. Ensayo operativo: frontend y API locales; dependencias indicadas remotas.')+'''<p class="small">Topología respaldada por código y ensayos documentados, sin certificar disponibilidad actual. El despachador está dentro de la API. Edge agrupa send-contact-email y send-crm-email. Puertos y modos alternativos se detallan en el diagnóstico.</p>'''
pages[4]='''<h2>4. Despliegue propuesto</h2>
<p>Se propone Plesk con frontend estático y una API Node privada bajo el mismo origen HTTPS. El servidor web deriva /api al backend. <strong>Es una propuesta pendiente de validación</strong>, no un despliegue acreditado [5–6].</p>'''+figura('despliegue-propuesto','Figura 2. Propuesta Plesk: raíz pública, proceso privado y servicios externos.')+'''<p>HTTP /api transporta JSON y cookie. La API usa PostgreSQL/TLS y HTTPS para identidad, archivos y despacho; Edge consulta la cola por SQL/TLS y envía SMTP/TLS 465. Antes de desplegar se verificarán Linux, Node/Passenger, raíces, proxy, TLS y costo del hosting.</p>'''
a=pages[7].index('<h3>Corte y nivel de afirmación</h3>');b=pages[7].index('<h3>Referencias</h3>')
pages[7]=pages[7][:a]+'''<h3>Integraciones y alcance de la evidencia</h3>
<p>Supabase Auth aporta identidad; IAM conserva permisos, perfil y sesión. Existe proveedor local Argon2/JWT. La API usa cookie HttpOnly, SameSite y Secure según HTTPS, comprueba origen y revalida permisos en escrituras. La auditoría registra cambios en flujos instrumentados, sin afirmar cobertura exhaustiva ni Event Sourcing.</p>
<p>Las imágenes se validan y normalizan con sharp; BD guarda referencias y disco o Storage guarda binarios. No hay atomicidad BD/Storage: se requiere reconciliación y respaldo coordinado. Un bucket privado no acredita un gestor general de documentos terminado. Los avisos usan Node/Edge/SMTP. Maps, WhatsApp, Analytics y Tawk.to dependen de configuración del navegador; se omitieron del gráfico principal.</p>
<p>Organic Search aporta 47,33 % de sesiones: se comprobará la indexación; una SPA no garantiza SEO ni se propone migrarla aquí. El corte es feature/fase-5, commit 49d781c1e5755d03e7765b4eaebfc9b8b3da5a7d. Código implementado no equivale a ejecución satisfactoria. Ensayos históricos no certifican producción; las restricciones de desarrollo se conservan.</p>
'''+pages[7][b:]

CSS='''@page {size:A4; margin:0} *{box-sizing:border-box} body{margin:0;background:#e7ebee;color:#192c38;font-family:Arial,Helvetica,sans-serif;font-size:10.3pt;line-height:1.36} .page{width:210mm;height:297mm;padding:16mm 18mm 17mm;background:white;margin:8mm auto;position:relative;break-after:page;overflow:visible}.page:last-child{break-after:auto} h1{font-size:29pt;line-height:1.15;font-weight:600;max-width:165mm;margin:14mm 0 6mm}h2{font-size:20pt;line-height:1.15;color:#244e64;margin:0 0 6mm}h3{font-size:11.5pt;color:#244e64;margin:4mm 0 1.6mm}p{margin:0 0 3mm}table{border-collapse:collapse;width:100%;font-size:9.4pt;margin:3mm 0 4mm;line-height:1.28}th{text-align:left;background:#edf3f6;color:#244e64;font-weight:bold}td,th{padding:2.1mm 2.4mm;border-bottom:1px solid #dce4e9;vertical-align:top}td:first-child{font-weight:500}figure{margin:2mm 0 3mm;text-align:center}figure img{width:100%;height:195mm;object-fit:contain}figcaption{font-size:8.4pt;color:#536977;margin:1mm 0}.small{font-size:8.7pt;line-height:1.34;color:#435765}.footer{position:absolute;bottom:8mm;left:18mm;right:18mm;border-top:1px solid #dce4e9;padding-top:2mm;font-size:8pt;color:#536977;display:flex;justify-content:space-between}.eyebrow{font-size:9pt;letter-spacing:1px;color:#476779}.cover-rule{width:25mm;height:1.5mm;background:#476779;margin-top:20mm}.cover-label{font-size:12pt;letter-spacing:2px;margin-top:8mm}.subtitle{font-size:14pt;color:#536977}.cover-meta{margin-top:15mm;font-size:11pt}.cover-meta p{margin-bottom:5mm}.cover-bottom{position:absolute;bottom:25mm;color:#536977;font-size:10pt}.decision h3{margin-top:4mm}.decision p{font-size:10.1pt;line-height:1.34}.callout{padding:4mm;border-left:3px solid #476779;background:#f1f5f7;margin-top:6mm}.refs{padding-left:5mm;font-size:9.1pt;line-height:1.30}.refs li{margin-bottom:2.5mm}a{color:#244e64;overflow-wrap:anywhere;text-decoration:none}@media print{body{background:white}.page{margin:0;box-shadow:none}}'''

def markdown_from_html(s):
 s=re.sub(r'<figure>.*?EMBED:([^" ]+).*?</figure>',lambda m:'\n!['+m.group(1)+']('+m.group(1)+'.png)\n',s,flags=re.S)
 def table_md(m):
  rows=re.findall(r'<tr>(.*?)</tr>',m.group(),re.S)
  cells=[[re.sub('<[^>]+>','',c) for c in re.findall(r'<t[hd]>(.*?)</t[hd]>',r,re.S)] for r in rows]
  if not cells:return ''
  return '\n'+'\n'.join(['| '+' | '.join(cells[0])+' |','| '+' | '.join(['---']*len(cells[0]))+' |']+['| '+' | '.join(r)+' |' for r in cells[1:]])+'\n\n'
 s=re.sub(r'<table>.*?</table>',table_md,s,flags=re.S)
 for n in [1,2,3]:s=re.sub(fr'<h{n}>(.*?)</h{n}>',lambda m:'\n'+'#'*n+' '+m.group(1)+'\n\n',s,flags=re.S)
 s=re.sub(r'<strong>(.*?)</strong>',r'**\1**',s,flags=re.S)
 s=re.sub(r'<a href="([^"]+)">(.*?)</a>',r'[\2](\1)',s,flags=re.S)
 s=s.replace('<br>','\n').replace('</p>','\n\n').replace('</li>','\n\n').replace('<li>','- ')
 s=re.sub('<[^>]+>','',s)
 return html.unescape(s).strip()

def build():
 for n,s in diagramas.items():(OUT/(n+'.mmd')).write_text(s,encoding='utf-8')
 (OUT/'_tmp/mermaid-config.json').write_text(json.dumps({'theme':'base','themeVariables':{'fontFamily':'Arial','fontSize':'17px','primaryColor':'#eef4f7','primaryTextColor':'#192c38','primaryBorderColor':'#627d8c','lineColor':'#627d8c','clusterBkg':'#ffffff','clusterBorder':'#a5b4bc'},'flowchart':{'htmlLabels':False,'curve':'linear','nodeSpacing':16,'rankSpacing':5,'padding':10,'wrappingWidth':290}},ensure_ascii=False),encoding='utf-8')
 (OUT/'_tmp/puppeteer-config.json').write_text(json.dumps({'executablePath':'C:/Program Files/Google/Chrome/Application/chrome.exe','headless':True,'userDataDir':str(OUT/'_tmp/chrome-mermaid')}),encoding='utf-8')
 (OUT/'trabajo-masterclass.md').write_text('\n\n'.join(markdown_from_html(s) for s in pages)+'\n',encoding='utf-8')
 content=''.join('<section class="page" data-page="'+str(i+1)+'"><main>'+s+'</main><footer class="footer"><span>Correas Center · Masterclass de cierre</span><span>'+str(i+1)+' / '+str(len(pages))+'</span></footer></section>' for i,s in enumerate(pages))
 for n in diagramas:
  file=OUT/(n+'.svg')
  if file.exists():content=content.replace('EMBED:'+n,'data:image/svg+xml;base64,'+base64.b64encode(file.read_bytes()).decode())
 (OUT/'Trabajo-Masterclass-Correas-Center.html').write_text('<!doctype html><html lang="es"><head><meta charset="utf-8"><title>'+TITLE+'</title><meta name="author" content="Luis Fernando Camacho Ballivián"><style>'+CSS+'</style></head><body>'+content+'</body></html>',encoding='utf-8')
 print('Contenido preparado:',len(pages),'páginas; fecha',FECHA)

if __name__=='__main__':build()
