-- C85-2. Additive; stop on duplicate parents, never deduplicate business data.
SET LOCAL lock_timeout = '3s';
ALTER TABLE cc_catalogo.producto_marca ADD CONSTRAINT producto_marca_producto_marca_key UNIQUE (producto_id,marca_id);
CREATE TABLE cc_catalogo.categoria_marca (
 id bigserial PRIMARY KEY,
 categoria_id bigint NOT NULL, producto_id bigint NOT NULL, marca_id bigint NOT NULL,
 estado cc_comun.enum_estado NOT NULL DEFAULT 'activo', orden integer NOT NULL DEFAULT 0 CHECK(orden>=0),
 creado_en timestamptz(6) NOT NULL DEFAULT now(), actualizado_en timestamptz(6) NOT NULL DEFAULT now(),
 CONSTRAINT categoria_marca_categoria_id_marca_id_key UNIQUE(categoria_id,marca_id),
 CONSTRAINT categoria_marca_categoria_fkey FOREIGN KEY(categoria_id,producto_id) REFERENCES cc_catalogo.categorias(id,producto_id) ON DELETE NO ACTION ON UPDATE NO ACTION,
 CONSTRAINT categoria_marca_producto_marca_fkey FOREIGN KEY(producto_id,marca_id) REFERENCES cc_catalogo.producto_marca(producto_id,marca_id) ON DELETE NO ACTION ON UPDATE NO ACTION
);
CREATE INDEX categoria_marca_producto_id_marca_id_estado_idx ON cc_catalogo.categoria_marca(producto_id,marca_id,estado);
CREATE INDEX categoria_marca_categoria_id_estado_orden_idx ON cc_catalogo.categoria_marca(categoria_id,estado,orden);
ALTER TABLE cc_catalogo.columnas_gama ADD COLUMN rol_publico varchar(20) NOT NULL DEFAULT 'dato' CHECK(rol_publico IN('dato','fabricante','perfil'));
-- A withdrawal never silently cascades to the category selection.
CREATE FUNCTION cc_catalogo.proteger_categoria_marca() RETURNS trigger LANGUAGE plpgsql SECURITY INVOKER SET search_path=pg_catalog AS $$
BEGIN
 IF OLD.estado='activo' AND (TG_OP='DELETE' OR NEW.estado<>'activo' OR NEW.producto_id<>OLD.producto_id OR NEW.marca_id<>OLD.marca_id) THEN
   IF EXISTS(SELECT 1 FROM cc_catalogo.categoria_marca WHERE producto_id=OLD.producto_id AND marca_id=OLD.marca_id AND estado='activo') THEN
     RAISE EXCEPTION 'categoria_marca_dependencia' USING ERRCODE='23514';
   END IF;
 END IF;
 IF TG_OP='DELETE' THEN RETURN OLD; END IF;
 RETURN NEW;
END;$$;
REVOKE ALL ON FUNCTION cc_catalogo.proteger_categoria_marca() FROM PUBLIC;
CREATE TRIGGER proteger_categoria_marca BEFORE UPDATE OR DELETE ON cc_catalogo.producto_marca FOR EACH ROW EXECUTE FUNCTION cc_catalogo.proteger_categoria_marca();

ALTER TABLE cc_catalogo.categoria_marca ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON cc_catalogo.categoria_marca FROM PUBLIC,anon,authenticated,service_role;
REVOKE ALL ON SEQUENCE cc_catalogo.categoria_marca_id_seq FROM PUBLIC,anon,authenticated,service_role;
GRANT SELECT,INSERT,UPDATE ON cc_catalogo.categoria_marca TO cc_operativo_runtime;
GRANT USAGE,SELECT ON SEQUENCE cc_catalogo.categoria_marca_id_seq TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.categoria_marca TO cc_operativo_runtime USING(true) WITH CHECK(true);
