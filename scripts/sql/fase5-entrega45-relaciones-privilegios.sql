ALTER TABLE ONLY cc_catalogo.atributos_tecnico
    ADD CONSTRAINT atributos_tecnico_tipo_atributo_id_fkey FOREIGN KEY (tipo_atributo_id) REFERENCES cc_catalogo.tipo_atributo(id);

ALTER TABLE ONLY cc_iam.auditoria
    ADD CONSTRAINT auditoria_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES cc_iam.perfiles(id);

ALTER TABLE ONLY cc_catalogo.categoria_atributo
    ADD CONSTRAINT categoria_atributo_atributo_id_tipo_dato_fkey FOREIGN KEY (atributo_id, tipo_dato) REFERENCES cc_catalogo.atributos_tecnico(id, tipo_dato) ON UPDATE CASCADE;

ALTER TABLE ONLY cc_catalogo.categoria_atributo
    ADD CONSTRAINT categoria_atributo_categoria_id_fkey FOREIGN KEY (categoria_id) REFERENCES cc_catalogo.categorias(id);

ALTER TABLE ONLY cc_catalogo.categorias
    ADD CONSTRAINT categorias_producto_id_fkey FOREIGN KEY (producto_id) REFERENCES cc_catalogo.productos(id);

ALTER TABLE ONLY cc_catalogo.columnas_gama
    ADD CONSTRAINT columnas_gama_atributo_id_tipo_dato_fkey FOREIGN KEY (atributo_id, tipo_dato) REFERENCES cc_catalogo.atributos_tecnico(id, tipo_dato) ON UPDATE CASCADE;

ALTER TABLE ONLY cc_catalogo.columnas_gama
    ADD CONSTRAINT columnas_gama_gama_id_fkey FOREIGN KEY (gama_id) REFERENCES cc_catalogo.gamas_categoria(id);

ALTER TABLE ONLY cc_catalogo.columnas_gama
    ADD CONSTRAINT columnas_gama_grupo_id_gama_id_fkey FOREIGN KEY (grupo_id, gama_id) REFERENCES cc_catalogo.grupos_columnas_gama(id, gama_id);

ALTER TABLE ONLY cc_cms.configuracion_sitio
    ADD CONSTRAINT configuracion_sitio_empresa_id_fkey FOREIGN KEY (empresa_id) REFERENCES cc_crm.empresas(id);

ALTER TABLE ONLY cc_crm.contactos
    ADD CONSTRAINT contactos_empresa_id_fkey FOREIGN KEY (empresa_id) REFERENCES cc_crm.empresas(id);

ALTER TABLE ONLY cc_cms.contenido_seccion
    ADD CONSTRAINT contenido_seccion_empresa_id_fkey FOREIGN KEY (empresa_id) REFERENCES cc_crm.empresas(id);

ALTER TABLE ONLY cc_cms.contenido_seccion
    ADD CONSTRAINT contenido_seccion_tipo_seccion_id_fkey FOREIGN KEY (tipo_seccion_id) REFERENCES cc_cms.tipo_seccion(id);

ALTER TABLE ONLY cc_catalogo.filas_gama
    ADD CONSTRAINT filas_gama_gama_id_fkey FOREIGN KEY (gama_id) REFERENCES cc_catalogo.gamas_categoria(id);

ALTER TABLE ONLY cc_catalogo.filas_gama
    ADD CONSTRAINT filas_gama_grupo_id_gama_id_fkey FOREIGN KEY (grupo_id, gama_id) REFERENCES cc_catalogo.grupos_filas_gama(id, gama_id);

ALTER TABLE ONLY cc_cms.footers
    ADD CONSTRAINT footers_empresa_id_fkey FOREIGN KEY (empresa_id) REFERENCES cc_crm.empresas(id);

ALTER TABLE ONLY cc_catalogo.gamas_categoria
    ADD CONSTRAINT gamas_categoria_categoria_id_producto_id_fkey FOREIGN KEY (categoria_id, producto_id) REFERENCES cc_catalogo.categorias(id, producto_id);

ALTER TABLE ONLY cc_catalogo.gamas_categoria
    ADD CONSTRAINT gamas_categoria_gama_origen_id_producto_id_fkey FOREIGN KEY (gama_origen_id, producto_id) REFERENCES cc_catalogo.gamas_categoria(id, producto_id);

ALTER TABLE ONLY cc_catalogo.grupos_columnas_gama
    ADD CONSTRAINT grupos_columnas_gama_gama_id_fkey FOREIGN KEY (gama_id) REFERENCES cc_catalogo.gamas_categoria(id);

ALTER TABLE ONLY cc_catalogo.grupos_filas_gama
    ADD CONSTRAINT grupos_filas_gama_gama_id_fkey FOREIGN KEY (gama_id) REFERENCES cc_catalogo.gamas_categoria(id);

ALTER TABLE ONLY cc_catalogo.industria_asignacion
    ADD CONSTRAINT industria_asignacion_industria_id_fkey FOREIGN KEY (industria_id) REFERENCES cc_catalogo.industrias(id);

ALTER TABLE ONLY cc_catalogo.industrias
    ADD CONSTRAINT industrias_empresa_id_fkey FOREIGN KEY (empresa_id) REFERENCES cc_crm.empresas(id);

ALTER TABLE ONLY cc_crm.leads
    ADD CONSTRAINT leads_contacto_id_fkey FOREIGN KEY (contacto_id) REFERENCES cc_crm.contactos(id);

ALTER TABLE ONLY cc_crm.leads
    ADD CONSTRAINT leads_empresa_id_fkey FOREIGN KEY (empresa_id) REFERENCES cc_crm.empresas(id);

ALTER TABLE ONLY cc_crm.leads
    ADD CONSTRAINT leads_responsable_id_fkey FOREIGN KEY (responsable_id) REFERENCES cc_iam.perfiles(id);

ALTER TABLE ONLY cc_cms.menu_item
    ADD CONSTRAINT menu_item_menu_id_fkey FOREIGN KEY (menu_id) REFERENCES cc_cms.menus(id);

ALTER TABLE ONLY cc_cms.menus
    ADD CONSTRAINT menus_empresa_id_fkey FOREIGN KEY (empresa_id) REFERENCES cc_crm.empresas(id);

ALTER TABLE ONLY cc_cms.pasos_wizard
    ADD CONSTRAINT pasos_wizard_empresa_id_fkey FOREIGN KEY (empresa_id) REFERENCES cc_crm.empresas(id);

ALTER TABLE ONLY cc_iam.perfiles
    ADD CONSTRAINT perfiles_id_fkey FOREIGN KEY (id) REFERENCES cc_iam.cuentas(id);

ALTER TABLE ONLY cc_catalogo.plantillas_gama_producto
    ADD CONSTRAINT plantillas_gama_producto_gama_id_producto_id_fkey FOREIGN KEY (gama_id, producto_id) REFERENCES cc_catalogo.gamas_categoria(id, producto_id);

ALTER TABLE ONLY cc_catalogo.plantillas_gama_producto
    ADD CONSTRAINT plantillas_gama_producto_producto_id_fkey FOREIGN KEY (producto_id) REFERENCES cc_catalogo.productos(id);

ALTER TABLE ONLY cc_catalogo.producto_marca
    ADD CONSTRAINT producto_marca_marca_id_fkey FOREIGN KEY (marca_id) REFERENCES cc_catalogo.marcas(id);

ALTER TABLE ONLY cc_catalogo.producto_marca
    ADD CONSTRAINT producto_marca_producto_id_fkey FOREIGN KEY (producto_id) REFERENCES cc_catalogo.productos(id);

ALTER TABLE ONLY cc_catalogo.productos
    ADD CONSTRAINT productos_empresa_id_fkey FOREIGN KEY (empresa_id) REFERENCES cc_crm.empresas(id);

ALTER TABLE ONLY cc_cms.registro_contenido
    ADD CONSTRAINT registro_contenido_empresa_id_fkey FOREIGN KEY (empresa_id) REFERENCES cc_crm.empresas(id);

ALTER TABLE ONLY cc_cms.registro_contenido
    ADD CONSTRAINT registro_contenido_registro_id_fkey FOREIGN KEY (registro_id) REFERENCES cc_cms.registros(id);

ALTER TABLE ONLY cc_iam.rol_permiso
    ADD CONSTRAINT rol_permiso_permiso_id_fkey FOREIGN KEY (permiso_id) REFERENCES cc_iam.permisos(id);

ALTER TABLE ONLY cc_iam.rol_permiso
    ADD CONSTRAINT rol_permiso_rol_id_fkey FOREIGN KEY (rol_id) REFERENCES cc_iam.roles(id);

ALTER TABLE ONLY cc_catalogo.servicios
    ADD CONSTRAINT servicios_empresa_id_fkey FOREIGN KEY (empresa_id) REFERENCES cc_crm.empresas(id);

ALTER TABLE ONLY cc_iam.sesiones
    ADD CONSTRAINT sesiones_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES cc_iam.cuentas(id);

ALTER TABLE ONLY cc_crm.sucursales
    ADD CONSTRAINT sucursales_empresa_id_fkey FOREIGN KEY (empresa_id) REFERENCES cc_crm.empresas(id);

ALTER TABLE ONLY cc_crm.suscriptores
    ADD CONSTRAINT suscriptores_empresa_id_fkey FOREIGN KEY (empresa_id) REFERENCES cc_crm.empresas(id);

ALTER TABLE ONLY cc_iam.usuario_rol
    ADD CONSTRAINT usuario_rol_rol_id_fkey FOREIGN KEY (rol_id) REFERENCES cc_iam.roles(id);

ALTER TABLE ONLY cc_iam.usuario_rol
    ADD CONSTRAINT usuario_rol_usuario_id_fkey FOREIGN KEY (usuario_id) REFERENCES cc_iam.perfiles(id);

ALTER TABLE ONLY cc_catalogo.valores_gama
    ADD CONSTRAINT valores_gama_columna_id_gama_id_tipo_dato_fkey FOREIGN KEY (columna_id, gama_id, tipo_dato) REFERENCES cc_catalogo.columnas_gama(id, gama_id, tipo_dato) ON UPDATE CASCADE;

ALTER TABLE ONLY cc_catalogo.valores_gama
    ADD CONSTRAINT valores_gama_fila_id_gama_id_fkey FOREIGN KEY (fila_id, gama_id) REFERENCES cc_catalogo.filas_gama(id, gama_id);
GRANT USAGE ON SCHEMA cc_iam TO cc_operativo_runtime;
GRANT USAGE ON SCHEMA cc_catalogo TO cc_operativo_runtime;
GRANT USAGE ON SCHEMA cc_cms TO cc_operativo_runtime;
GRANT USAGE ON SCHEMA cc_crm TO cc_operativo_runtime;
GRANT USAGE ON SCHEMA cc_comun TO cc_operativo_runtime;

GRANT SELECT,INSERT,UPDATE,DELETE ON cc_iam.cuentas TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_iam.cuentas TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.atributos_tecnico TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.atributos_tecnico TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT ON cc_iam.auditoria TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_iam.auditoria TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.categoria_atributo TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.categoria_atributo TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.categorias TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.categorias TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.columnas_gama TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.columnas_gama TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_cms.configuracion_sitio TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_cms.configuracion_sitio TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_crm.contactos TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_crm.contactos TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_cms.contenido_seccion TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_cms.contenido_seccion TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_crm.empresas TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_crm.empresas TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.filas_gama TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.filas_gama TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_cms.footers TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_cms.footers TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.gamas_categoria TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.gamas_categoria TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.grupos_columnas_gama TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.grupos_columnas_gama TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.grupos_filas_gama TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.grupos_filas_gama TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.industria_asignacion TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.industria_asignacion TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.industrias TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.industrias TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_crm.leads TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_crm.leads TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.marcas TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.marcas TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_cms.menu_item TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_cms.menu_item TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_cms.menus TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_cms.menus TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_cms.pasos_wizard TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_cms.pasos_wizard TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_iam.perfiles TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_iam.perfiles TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_iam.permisos TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_iam.permisos TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.plantillas_gama_producto TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.plantillas_gama_producto TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.producto_marca TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.producto_marca TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.productos TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.productos TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_cms.registro_contenido TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_cms.registro_contenido TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_cms.registros TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_cms.registros TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_iam.rol_permiso TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_iam.rol_permiso TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_iam.roles TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_iam.roles TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.servicios TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.servicios TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_crm.sucursales TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_crm.sucursales TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_crm.suscriptores TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_crm.suscriptores TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.tipo_atributo TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.tipo_atributo TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_cms.tipo_seccion TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_cms.tipo_seccion TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_iam.usuario_rol TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_iam.usuario_rol TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_catalogo.valores_gama TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_catalogo.valores_gama TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE,DELETE ON cc_iam.sesiones TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_iam.sesiones TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE ON cc_iam.identidades TO cc_operativo_runtime;
CREATE POLICY operativo_runtime ON cc_iam.identidades TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT EXECUTE ON FUNCTION cc_iam.sesion_vigente(uuid,uuid),cc_iam.hash_coincide(uuid,text) TO cc_operativo_runtime;
GRANT USAGE,SELECT ON ALL SEQUENCES IN SCHEMA cc_iam TO cc_operativo_runtime;
GRANT USAGE,SELECT ON ALL SEQUENCES IN SCHEMA cc_catalogo TO cc_operativo_runtime;
GRANT USAGE,SELECT ON ALL SEQUENCES IN SCHEMA cc_cms TO cc_operativo_runtime;
GRANT USAGE,SELECT ON ALL SEQUENCES IN SCHEMA cc_crm TO cc_operativo_runtime;
GRANT USAGE,SELECT ON ALL SEQUENCES IN SCHEMA cc_comun TO cc_operativo_runtime;
REVOKE ALL ON TYPE cc_comun.enum_estado FROM PUBLIC,anon,authenticated,service_role;
GRANT USAGE ON TYPE cc_comun.enum_estado TO cc_operativo_runtime;
REVOKE ALL ON TYPE cc_comun.enum_estado_asignacion FROM PUBLIC,anon,authenticated,service_role;
GRANT USAGE ON TYPE cc_comun.enum_estado_asignacion TO cc_operativo_runtime;
REVOKE ALL ON TYPE cc_comun.enum_estado_contacto FROM PUBLIC,anon,authenticated,service_role;
GRANT USAGE ON TYPE cc_comun.enum_estado_contacto TO cc_operativo_runtime;
REVOKE ALL ON TYPE cc_comun.enum_estado_suscriptor FROM PUBLIC,anon,authenticated,service_role;
GRANT USAGE ON TYPE cc_comun.enum_estado_suscriptor TO cc_operativo_runtime;
REVOKE ALL ON TYPE cc_comun.enum_accion_auditoria FROM PUBLIC,anon,authenticated,service_role;
GRANT USAGE ON TYPE cc_comun.enum_accion_auditoria TO cc_operativo_runtime;
REVOKE ALL ON TYPE cc_comun.enum_estado_lead FROM PUBLIC,anon,authenticated,service_role;
GRANT USAGE ON TYPE cc_comun.enum_estado_lead TO cc_operativo_runtime;
REVOKE ALL ON TYPE cc_comun.enum_tipo_dato_atributo FROM PUBLIC,anon,authenticated,service_role;
GRANT USAGE ON TYPE cc_comun.enum_tipo_dato_atributo TO cc_operativo_runtime;
ALTER DEFAULT PRIVILEGES IN SCHEMA cc_iam REVOKE ALL ON TABLES FROM PUBLIC,anon,authenticated,service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA cc_iam REVOKE ALL ON SEQUENCES FROM PUBLIC,anon,authenticated,service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA cc_iam REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC,anon,authenticated,service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA cc_catalogo REVOKE ALL ON TABLES FROM PUBLIC,anon,authenticated,service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA cc_catalogo REVOKE ALL ON SEQUENCES FROM PUBLIC,anon,authenticated,service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA cc_catalogo REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC,anon,authenticated,service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA cc_cms REVOKE ALL ON TABLES FROM PUBLIC,anon,authenticated,service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA cc_cms REVOKE ALL ON SEQUENCES FROM PUBLIC,anon,authenticated,service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA cc_cms REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC,anon,authenticated,service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA cc_crm REVOKE ALL ON TABLES FROM PUBLIC,anon,authenticated,service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA cc_crm REVOKE ALL ON SEQUENCES FROM PUBLIC,anon,authenticated,service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA cc_crm REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC,anon,authenticated,service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA cc_comun REVOKE ALL ON TABLES FROM PUBLIC,anon,authenticated,service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA cc_comun REVOKE ALL ON SEQUENCES FROM PUBLIC,anon,authenticated,service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA cc_comun REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC,anon,authenticated,service_role;
