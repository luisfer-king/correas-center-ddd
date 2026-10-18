# Continuidad — Correas Center — 18/10/2026

Trabajar sobre F:\Data\ReactJS_Dev\correas-center-ddd. Revisar primero estado git y cambios locales; no sobreescribir trabajo del usuario. Ignorar carpeta docs existente como fuente de requisitos (instrucción del usuario). No renombrar prisma7.config.ts; el usuario ya corrigió tsconfig.backend.json para incluirlo.

Proyecto DDD Node/Fastify/Prisma7 + React/Vite. Contextos IAM, Catálogo, CMS, Comercial/CRM. Fase4 hasta entrega8 validada por el usuario. Fase5 entrega1 diagnóstico y entrega2 ensayo de migración completados. Este parche corrige los comandos de backup; no inicia entrega3 sin orden.

Supabase nuevo: Correas Center, ref waeagbxknzkygvhpijcq, organización rrawzjsdboiqujphvtzn, São Paulo, PostgreSQL17.11. Proyecto antiguo qbanemsoqugelrgrynms no modificar. Conectar plugin Supabase en el nuevo entorno si no está disponible. El usuario autorizó aplicar directamente las migraciones correspondientes al entregable solicitado.

Carga ya aplicada y verificada el 18/10: esquemas privados cc_stage y cc_stage_auth, 40 tablas y 4729 filas, 45 FK validadas; 40 huellas coincidentes local/remoto. 2 usuarios históricos, 113 sesiones históricas y 7 migraciones Prisma conservadas, sin activarlos como autenticación real. auth.users administrado vacío, public sin tablas propias en ese corte. RLS en40 tablas y sin grants para anon/authenticated/service_role. Avisos INFO RLS sin políticas esperados para staging cerrado. Secuencia configuracion_sitio corregida a17/siguiente18. No repetir carga ni ejecutar migrate dev/seed/db push remoto.

Aplicación sigue conectada a PostgreSQL local18.6. Mantener DATABASE_URL local. No tratar el auth.users local como reemplazo del Auth administrado. No validar viejas sesiones como Supabase Auth. No copiar checksums del historial viejo como migraciones operativas nuevas.

Backup: package.json del ZIP original no incluía db:backup. Primer entregable2 requería integrador; usuario solo copió archivos. Este parche incluye package.json completo basado en último proyecto recibido, sin cambiar dependencias, y scripts/backup-db.mjs para local/supabase. Revisar diferencias contra package actual antes de reemplazar. Supabase requiere SUPABASE_BACKUP_DATABASE_URL propia del equipo; no existe una contraseña de BD disponible en este resumen. No solicitar secretos en el chat. Ver LEEME del parche para alcance y pruebas simuladas. Falta ejecutar respaldo real en el PC y probar restauración separada.

Plan restante: entrega3 Auth/IAM y transición operativa con identidades;4 hardening permisos/RLS/API;5 Storage (93 archivos en corte inicial);6 Edge contacto + formulario Inicio;7 aviso a responsable y suscripción;8 sucursales/Nosotros;9 despliegue de ensayo integral;10 corte productivo y reconciliación. Backend Node se mantiene; compatibilidad Plesk pendiente, no asumir capacidad de producción solo por menú npm. Correos por Edge Functions; SMTP secretos en Supabase, nunca en frontend. Credencial SMTP compartida previamente no se reproduce aquí ni debe incluirse en código. Integración SMTP pendiente, revisar restricciones vigentes de puertos antes de implementar.

Cinco mejoras reservadas: destinatarios del proyecto antiguo, formulario Inicio, aviso al asignar lead, sucursales expandibles, Nosotros. No aplicar ciegamente el ZIP reservado que usa SMTP local; adaptar en entregas6–8. Preservar todos los datos del dump local y solicitar un corte actualizado antes del cambio productivo.

Los resultados anteriores pertenecen al corte indicado; verificar estado real antes de nuevas migraciones. La nueva conversación no debe asumir acceso al historial completo ni a los archivos de este entorno remoto: usar este resumen y el proyecto local como contexto.
