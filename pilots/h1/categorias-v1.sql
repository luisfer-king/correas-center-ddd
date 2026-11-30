-- C85-4/H1. Solo ensayo waeagbxknzkygvhpijcq; empresa pública 1 confirmada.
-- Aplicar como migración aditiva. No datos, claves, flags ni configuración de API.
SET LOCAL lock_timeout = '3s';
CREATE ROLE cc_h1_reader NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOBYPASSRLS;
-- Solo el administrador migrador puede transferir propiedad dentro de esta transacción.
GRANT cc_h1_reader TO CURRENT_USER;
GRANT CREATE ON SCHEMA public TO cc_h1_reader;
CREATE SCHEMA cc_h1 AUTHORIZATION cc_h1_reader;
REVOKE ALL ON SCHEMA cc_h1 FROM PUBLIC, anon, authenticated;
GRANT USAGE ON SCHEMA cc_catalogo, cc_cms, cc_crm TO cc_h1_reader;
GRANT SELECT(id,estado,eliminado_en) ON cc_crm.empresas TO cc_h1_reader;
GRANT SELECT(id,empresa_id,nombre,slug,imagen,orden,estado,eliminado_en) ON cc_catalogo.productos TO cc_h1_reader;
GRANT SELECT(id,producto_id,nombre,slug,imagen,descripcion,descripcion_corta,uso,orden,estado,eliminado_en) ON cc_catalogo.categorias TO cc_h1_reader;
GRANT SELECT(id,nombre,slug,logo,orden,estado,eliminado_en) ON cc_catalogo.marcas TO cc_h1_reader;
GRANT SELECT(id,producto_id,marca_id,estado) ON cc_catalogo.producto_marca TO cc_h1_reader;
GRANT SELECT(id,categoria_id,producto_id,marca_id,estado,orden) ON cc_catalogo.categoria_marca TO cc_h1_reader;
GRANT SELECT(id,categoria_id,atributo_id,tipo_dato,valor_texto,valor_booleano,valor_personalizado,estado,orden) ON cc_catalogo.categoria_atributo TO cc_h1_reader;
GRANT SELECT(id,tipo_atributo_id,nombre,descripcion,valor_numerico,unidad_medida,tipo_dato,estado,eliminado_en) ON cc_catalogo.atributos_tecnico TO cc_h1_reader;
GRANT SELECT(id,nombre,slug,icono,estado,eliminado_en) ON cc_catalogo.tipo_atributo TO cc_h1_reader;
GRANT SELECT(empresa_id,registro_id,tipo_registro,estado,eliminado_en,mostrar,cargar_submenu) ON cc_cms.menus TO cc_h1_reader;

CREATE POLICY h1_lectura ON cc_crm.empresas FOR SELECT TO cc_h1_reader USING(id=1 AND estado='activo' AND eliminado_en IS NULL);
CREATE POLICY h1_lectura ON cc_catalogo.productos FOR SELECT TO cc_h1_reader USING(empresa_id=1 AND estado='activo' AND eliminado_en IS NULL);
CREATE POLICY h1_lectura ON cc_catalogo.categorias FOR SELECT TO cc_h1_reader USING(estado='activo' AND eliminado_en IS NULL);
CREATE POLICY h1_lectura ON cc_catalogo.marcas FOR SELECT TO cc_h1_reader USING(estado='activo' AND eliminado_en IS NULL);
CREATE POLICY h1_lectura ON cc_catalogo.producto_marca FOR SELECT TO cc_h1_reader USING(estado='activo');
CREATE POLICY h1_lectura ON cc_catalogo.categoria_marca FOR SELECT TO cc_h1_reader USING(estado='activo');
CREATE POLICY h1_lectura ON cc_catalogo.categoria_atributo FOR SELECT TO cc_h1_reader USING(estado='activo');
CREATE POLICY h1_lectura ON cc_catalogo.atributos_tecnico FOR SELECT TO cc_h1_reader USING(estado='activo' AND eliminado_en IS NULL);
CREATE POLICY h1_lectura ON cc_catalogo.tipo_atributo FOR SELECT TO cc_h1_reader USING(estado='activo' AND eliminado_en IS NULL);
CREATE POLICY h1_lectura ON cc_cms.menus FOR SELECT TO cc_h1_reader USING(empresa_id=1 AND estado='activo' AND eliminado_en IS NULL AND mostrar AND tipo_registro='producto' AND cargar_submenu='activo');

-- Decimal.js (actual DTO): notación exponencial en <=1e-7 o >=1e21.
CREATE FUNCTION cc_h1.decimal_v1(n numeric) RETURNS text LANGUAGE plpgsql IMMUTABLE STRICT
SECURITY INVOKER SET search_path=pg_catalog AS $$
DECLARE s text:=trim_scale(abs(n))::text; dig text; ex integer;
BEGIN
 IF n=0 THEN RETURN '0'; END IF;
 IF abs(n)>=1e21 OR abs(n)<1e-6 THEN
  IF abs(n)>=1 THEN ex:=length(split_part(s,'.',1))-1;
  ELSE ex:=-length(substring(split_part(s,'.',2) FROM '^0*'))-1; END IF;
  dig:=rtrim(ltrim(replace(s,'.',''),'0'),'0');
  RETURN CASE WHEN n<0 THEN '-' ELSE '' END || left(dig,1) || CASE WHEN length(dig)>1 THEN '.'||substring(dig FROM 2) ELSE '' END || 'e' || CASE WHEN ex>=0 THEN '+' ELSE '' END || ex::text;
 END IF;
 RETURN trim_scale(n)::text;
END $$;
ALTER FUNCTION cc_h1.decimal_v1(numeric) OWNER TO cc_h1_reader;
REVOKE ALL ON FUNCTION cc_h1.decimal_v1(numeric) FROM PUBLIC,anon,authenticated;

-- Único endpoint público del piloto. No acepta empresa, actor, SQL ni tablas.
CREATE FUNCTION public.cc_h1_categorias_v1(p jsonb DEFAULT '{}'::jsonb) RETURNS jsonb
LANGUAGE plpgsql STABLE SECURITY DEFINER SET search_path=pg_catalog
SET statement_timeout='5s' AS $$
DECLARE lim integer:=30; offst integer:=0; result jsonb; k text;
BEGIN
 IF jsonb_typeof(p) IS DISTINCT FROM 'object' THEN RAISE SQLSTATE 'PT400' USING MESSAGE='Solicitud inválida'; END IF;
 FOR k IN SELECT jsonb_object_keys(p) LOOP
  IF k NOT IN ('limite','desplazamiento','q','slug','productoSlug') THEN RAISE SQLSTATE 'PT400' USING MESSAGE='Solicitud inválida'; END IF;
 END LOOP;
 IF p ? 'limite' THEN
  IF jsonb_typeof(p->'limite')<>'number' OR (p->>'limite')!~'^[0-9]{1,3}$' THEN RAISE SQLSTATE 'PT400' USING MESSAGE='Paginación inválida'; END IF;
  lim:=(p->>'limite')::integer;
 END IF;
 IF p ? 'desplazamiento' THEN
  IF jsonb_typeof(p->'desplazamiento')<>'number' OR (p->>'desplazamiento')!~'^[0-9]{1,5}$' THEN RAISE SQLSTATE 'PT400' USING MESSAGE='Paginación inválida'; END IF;
  offst:=(p->>'desplazamiento')::integer;
 END IF;
 IF lim NOT BETWEEN 1 AND 100 OR offst NOT BETWEEN 0 AND 10000 THEN RAISE SQLSTATE 'PT400' USING MESSAGE='Paginación inválida'; END IF;
 IF p ? 'q' AND (jsonb_typeof(p->'q')<>'string' OR length(p->>'q') NOT BETWEEN 2 AND 100 OR (p->>'q')!~'[^[:space:]]') THEN RAISE SQLSTATE 'PT400' USING MESSAGE='Búsqueda inválida'; END IF;
 IF p ? 'slug' AND (jsonb_typeof(p->'slug')<>'string' OR length(p->>'slug') NOT BETWEEN 1 AND 255 OR (p->>'slug')!~'^[a-zA-Z0-9_-]+(/[a-zA-Z0-9_-]+)*$') THEN RAISE SQLSTATE 'PT400' USING MESSAGE='Ruta inválida'; END IF;
 IF p ? 'productoSlug' AND (jsonb_typeof(p->'productoSlug')<>'string' OR length(p->>'productoSlug') NOT BETWEEN 1 AND 255 OR (p->>'productoSlug')~E'[/\\\\[:space:]]') THEN RAISE SQLSTATE 'PT400' USING MESSAGE='Producto inválido'; END IF;
 IF NOT EXISTS(SELECT 1 FROM cc_crm.empresas WHERE id=1 AND estado='activo' AND eliminado_en IS NULL) THEN RAISE SQLSTATE 'PT404' USING MESSAGE='Empresa pública no disponible'; END IF;

 WITH base AS MATERIALIZED (
  SELECT c.id,c.producto_id,c.nombre,c.slug,c.imagen,c.descripcion,c.descripcion_corta,c.uso,c.orden, pr.nombre producto_nombre,pr.slug producto_slug,pr.imagen producto_imagen,pr.orden producto_orden
  FROM cc_catalogo.categorias c JOIN cc_catalogo.productos pr ON pr.id=c.producto_id
  WHERE c.estado='activo' AND c.eliminado_en IS NULL AND pr.empresa_id=1 AND pr.estado='activo' AND pr.eliminado_en IS NULL
  AND (NOT p ? 'q' OR c.nombre ILIKE '%'||(p->>'q')||'%')
  AND (NOT p ? 'productoSlug' OR pr.slug=p->>'productoSlug')
  AND (NOT p ? 'slug' OR c.slug=p->>'slug' OR (p ? 'productoSlug' AND position('/' IN p->>'slug')=0 AND c.slug=(p->>'productoSlug')||'/'||(p->>'slug')))
  ORDER BY c.orden,c.id LIMIT lim+1 OFFSET offst
 ), pagina AS (SELECT * FROM base ORDER BY orden,id LIMIT lim), datos AS (
  SELECT c.orden,c.id, jsonb_build_object('id',c.id::text,'nombre',c.nombre,'slug',c.slug,'imagen',c.imagen,'descripcion',c.descripcion,'descripcionCorta',c.descripcion_corta,'uso',c.uso,'orden',c.orden,
   'producto',jsonb_build_object('id',c.producto_id::text,'nombre',c.producto_nombre,'slug',c.producto_slug,'imagen',c.producto_imagen,'orden',c.producto_orden),
   'detalleDisponible',d.permitido,
   'marcas',COALESCE((SELECT jsonb_agg(jsonb_build_object('id',m.id::text,'nombre',m.nombre,'slug',m.slug,'logo',m.logo,'orden',m.orden) ORDER BY cm.orden,cm.id)
    FROM cc_catalogo.categoria_marca cm JOIN cc_catalogo.producto_marca pm ON (pm.producto_id,pm.marca_id)=(cm.producto_id,cm.marca_id) JOIN cc_catalogo.marcas m ON m.id=pm.marca_id
    WHERE cm.categoria_id=c.id AND cm.estado='activo' AND pm.estado='activo' AND m.estado='activo' AND m.eliminado_en IS NULL),'[]'::jsonb),
   'atributos',CASE WHEN NOT d.permitido THEN '[]'::jsonb ELSE COALESCE((SELECT jsonb_agg(jsonb_build_object('id',ca.id::text,'nombre',a.nombre,'descripcion',a.descripcion,'tipoDato',ca.tipo_dato::text,
    'valor',CASE WHEN ca.tipo_dato::text='booleano' THEN to_jsonb(ca.valor_booleano) WHEN ca.tipo_dato::text='texto' THEN to_jsonb(ca.valor_texto) ELSE to_jsonb(cc_h1.decimal_v1(coalesce(ca.valor_personalizado,a.valor_numerico))) END,
    'unidadMedida',a.unidad_medida,'orden',ca.orden,'tipo',jsonb_build_object('nombre',ta.nombre,'slug',ta.slug,'icono',ta.icono)) ORDER BY ca.orden,ca.id)
    FROM cc_catalogo.categoria_atributo ca JOIN cc_catalogo.atributos_tecnico a ON a.id=ca.atributo_id AND a.tipo_dato=ca.tipo_dato JOIN cc_catalogo.tipo_atributo ta ON ta.id=a.tipo_atributo_id
    WHERE ca.categoria_id=c.id AND ca.estado='activo' AND a.estado='activo' AND a.eliminado_en IS NULL AND ta.estado='activo' AND ta.eliminado_en IS NULL),'[]'::jsonb) END) obj
  FROM pagina c CROSS JOIN LATERAL (SELECT EXISTS(SELECT 1 FROM cc_cms.menus m WHERE m.empresa_id=1 AND m.registro_id=c.producto_id AND m.tipo_registro='producto' AND m.estado='activo' AND m.eliminado_en IS NULL AND m.mostrar AND m.cargar_submenu='activo') permitido) d
  WHERE NOT p ? 'slug' OR d.permitido
 ) SELECT jsonb_build_object('items',COALESCE((SELECT jsonb_agg(obj ORDER BY orden,id) FROM datos),'[]'::jsonb),'limite',lim,'desplazamiento',offst,'hayMas',(SELECT count(*)>lim FROM base)) INTO result;
 RETURN result;
END $$;
ALTER FUNCTION public.cc_h1_categorias_v1(jsonb) OWNER TO cc_h1_reader;
REVOKE ALL ON FUNCTION public.cc_h1_categorias_v1(jsonb) FROM PUBLIC,anon,authenticated,service_role;
GRANT EXECUTE ON FUNCTION public.cc_h1_categorias_v1(jsonb) TO anon,authenticated,cc_operativo_runtime;
COMMENT ON FUNCTION public.cc_h1_categorias_v1(jsonb) IS 'C85-4/H1: piloto solo lectura empresa1, no ruta habitual; contrato v1';
REVOKE CREATE ON SCHEMA public FROM cc_h1_reader;
REVOKE cc_h1_reader FROM CURRENT_USER;
NOTIFY pgrst, 'reload schema';
