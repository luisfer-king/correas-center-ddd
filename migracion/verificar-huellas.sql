select 'cc_stage_auth.users' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage_auth.users t
UNION ALL
select 'cc_stage._prisma_migrations' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage._prisma_migrations t
UNION ALL
select 'cc_stage.atributos_tecnico' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.atributos_tecnico t
UNION ALL
select 'cc_stage.auditoria' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.auditoria t
UNION ALL
select 'cc_stage.categoria_atributo' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.categoria_atributo t
UNION ALL
select 'cc_stage.categorias' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.categorias t
UNION ALL
select 'cc_stage.columnas_gama' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.columnas_gama t
UNION ALL
select 'cc_stage.configuracion_sitio' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.configuracion_sitio t
UNION ALL
select 'cc_stage.contactos' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.contactos t
UNION ALL
select 'cc_stage.contenido_seccion' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.contenido_seccion t
UNION ALL
select 'cc_stage.empresas' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.empresas t
UNION ALL
select 'cc_stage.filas_gama' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.filas_gama t
UNION ALL
select 'cc_stage.footers' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.footers t
UNION ALL
select 'cc_stage.gamas_categoria' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.gamas_categoria t
UNION ALL
select 'cc_stage.grupos_columnas_gama' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.grupos_columnas_gama t
UNION ALL
select 'cc_stage.grupos_filas_gama' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.grupos_filas_gama t
UNION ALL
select 'cc_stage.industria_asignacion' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.industria_asignacion t
UNION ALL
select 'cc_stage.industrias' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.industrias t
UNION ALL
select 'cc_stage.leads' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.leads t
UNION ALL
select 'cc_stage.marcas' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.marcas t
UNION ALL
select 'cc_stage.menu_item' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.menu_item t
UNION ALL
select 'cc_stage.menus' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.menus t
UNION ALL
select 'cc_stage.pasos_wizard' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.pasos_wizard t
UNION ALL
select 'cc_stage.perfiles' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.perfiles t
UNION ALL
select 'cc_stage.permisos' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.permisos t
UNION ALL
select 'cc_stage.plantillas_gama_producto' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.plantillas_gama_producto t
UNION ALL
select 'cc_stage.producto_marca' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.producto_marca t
UNION ALL
select 'cc_stage.productos' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.productos t
UNION ALL
select 'cc_stage.registro_contenido' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.registro_contenido t
UNION ALL
select 'cc_stage.registros' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.registros t
UNION ALL
select 'cc_stage.rol_permiso' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.rol_permiso t
UNION ALL
select 'cc_stage.roles' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.roles t
UNION ALL
select 'cc_stage.servicios' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.servicios t
UNION ALL
select 'cc_stage.sesiones' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.sesiones t
UNION ALL
select 'cc_stage.sucursales' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.sucursales t
UNION ALL
select 'cc_stage.suscriptores' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.suscriptores t
UNION ALL
select 'cc_stage.tipo_atributo' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.tipo_atributo t
UNION ALL
select 'cc_stage.tipo_seccion' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.tipo_seccion t
UNION ALL
select 'cc_stage.usuario_rol' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.usuario_rol t
UNION ALL
select 'cc_stage.valores_gama' as tabla,count(*)::int as filas,md5(coalesce(string_agg(to_jsonb(t)::text,E'\n' order by to_jsonb(t)::text COLLATE "C"),'')) as huella from cc_stage.valores_gama t;