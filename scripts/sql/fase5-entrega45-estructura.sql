CREATE SCHEMA cc_catalogo;
CREATE SCHEMA cc_cms;
CREATE SCHEMA cc_crm;
CREATE SCHEMA cc_comun;
REVOKE ALL ON SCHEMA cc_iam FROM PUBLIC,anon,authenticated,service_role;
REVOKE ALL ON SCHEMA cc_catalogo FROM PUBLIC,anon,authenticated,service_role;
REVOKE ALL ON SCHEMA cc_cms FROM PUBLIC,anon,authenticated,service_role;
REVOKE ALL ON SCHEMA cc_crm FROM PUBLIC,anon,authenticated,service_role;
REVOKE ALL ON SCHEMA cc_comun FROM PUBLIC,anon,authenticated,service_role;
CREATE TYPE cc_comun.enum_accion_auditoria AS ENUM (
    'Lectura',
    'Creación',
    'Edición',
    'Eliminación'
);

CREATE TYPE cc_comun.enum_estado AS ENUM (
    'activo',
    'inactivo',
    'eliminado'
);

CREATE TYPE cc_comun.enum_estado_asignacion AS ENUM (
    'activo',
    'inactivo'
);

CREATE TYPE cc_comun.enum_estado_contacto AS ENUM (
    'nuevo',
    'respondido',
    'archivado'
);

CREATE TYPE cc_comun.enum_estado_lead AS ENUM (
    'nuevo',
    'calificado',
    'descartado'
);

CREATE TYPE cc_comun.enum_estado_suscriptor AS ENUM (
    'activo',
    'inactivo',
    'desuscrito'
);

CREATE TYPE cc_comun.enum_tipo_dato_atributo AS ENUM (
    'texto',
    'numero',
    'booleano'
);

CREATE TABLE cc_iam.cuentas (
    id uuid NOT NULL,
    email character varying,
    encrypted_password character varying
);

CREATE TABLE cc_catalogo.atributos_tecnico (
    id bigint NOT NULL,
    tipo_atributo_id bigint NOT NULL,
    nombre character varying NOT NULL,
    descripcion text,
    valor_numerico numeric,
    unidad_medida character varying,
    orden integer DEFAULT 0 NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    tipo_dato cc_comun.enum_tipo_dato_atributo DEFAULT 'numero'::cc_comun.enum_tipo_dato_atributo NOT NULL,
    CONSTRAINT atributo_valor_heredado_tipo_check CHECK (((valor_numerico IS NULL) OR ((tipo_dato = 'numero'::cc_comun.enum_tipo_dato_atributo) AND ((valor_numerico)::text <> ALL (ARRAY['NaN'::text, 'Infinity'::text, '-Infinity'::text])))))
);

CREATE SEQUENCE cc_catalogo.atributos_tecnico_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_catalogo.atributos_tecnico_id_seq OWNED BY cc_catalogo.atributos_tecnico.id;

CREATE TABLE cc_iam.auditoria (
    id bigint NOT NULL,
    usuario_id uuid,
    accion cc_comun.enum_accion_auditoria NOT NULL,
    tabla_afectada character varying NOT NULL,
    registro_id character varying,
    datos_anteriores jsonb,
    datos_nuevos jsonb,
    ip_address character varying,
    user_agent text,
    metadata jsonb DEFAULT '{}'::jsonb,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE SEQUENCE cc_iam.auditoria_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_iam.auditoria_id_seq OWNED BY cc_iam.auditoria.id;

CREATE TABLE cc_catalogo.categoria_atributo (
    id bigint NOT NULL,
    categoria_id bigint NOT NULL,
    atributo_id bigint NOT NULL,
    valor_personalizado numeric,
    orden integer DEFAULT 0 NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    tipo_dato cc_comun.enum_tipo_dato_atributo DEFAULT 'numero'::cc_comun.enum_tipo_dato_atributo NOT NULL,
    valor_booleano boolean,
    valor_texto text,
    CONSTRAINT categoria_atributo_valor_tipo_check CHECK (((num_nonnulls(valor_personalizado, valor_texto, valor_booleano) <= 1) AND ((valor_personalizado IS NULL) OR ((tipo_dato = 'numero'::cc_comun.enum_tipo_dato_atributo) AND ((valor_personalizado)::text <> ALL (ARRAY['NaN'::text, 'Infinity'::text, '-Infinity'::text])))) AND ((valor_texto IS NULL) OR (tipo_dato = 'texto'::cc_comun.enum_tipo_dato_atributo)) AND ((valor_booleano IS NULL) OR (tipo_dato = 'booleano'::cc_comun.enum_tipo_dato_atributo))))
);

CREATE SEQUENCE cc_catalogo.categoria_atributo_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_catalogo.categoria_atributo_id_seq OWNED BY cc_catalogo.categoria_atributo.id;

CREATE TABLE cc_catalogo.categorias (
    id bigint NOT NULL,
    producto_id bigint NOT NULL,
    nombre character varying NOT NULL,
    slug character varying NOT NULL,
    imagen character varying,
    descripcion text,
    descripcion_corta text,
    uso character varying,
    orden integer DEFAULT 0 NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE SEQUENCE cc_catalogo.categorias_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_catalogo.categorias_id_seq OWNED BY cc_catalogo.categorias.id;

CREATE TABLE cc_catalogo.columnas_gama (
    id bigint NOT NULL,
    gama_id bigint NOT NULL,
    atributo_id bigint NOT NULL,
    tipo_dato cc_comun.enum_tipo_dato_atributo NOT NULL,
    grupo_id bigint,
    etiqueta character varying(255),
    unidad_medida character varying(80),
    orden integer NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT columnas_gama_estado_fechas_check CHECK ((((estado = 'eliminado'::cc_comun.enum_estado) = (eliminado_en IS NOT NULL)) AND (actualizado_en >= creado_en) AND ((eliminado_en IS NULL) OR (eliminado_en >= creado_en)))),
    CONSTRAINT columnas_gama_orden_check CHECK ((orden >= 1))
);

CREATE SEQUENCE cc_catalogo.columnas_gama_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_catalogo.columnas_gama_id_seq OWNED BY cc_catalogo.columnas_gama.id;

CREATE TABLE cc_cms.configuracion_sitio (
    id integer NOT NULL,
    empresa_id bigint,
    clave character varying NOT NULL,
    valor text,
    tipo character varying DEFAULT 'texto'::character varying,
    descripcion text,
    grupo character varying,
    activo boolean DEFAULT true,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP
);

CREATE SEQUENCE cc_cms.configuracion_sitio_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_cms.configuracion_sitio_id_seq OWNED BY cc_cms.configuracion_sitio.id;

CREATE TABLE cc_crm.contactos (
    id bigint NOT NULL,
    empresa_id bigint NOT NULL,
    nombre character varying NOT NULL,
    empresa character varying,
    telefono character varying NOT NULL,
    email character varying NOT NULL,
    mensaje text NOT NULL,
    estado cc_comun.enum_estado_contacto DEFAULT 'nuevo'::cc_comun.enum_estado_contacto NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE SEQUENCE cc_crm.contactos_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_crm.contactos_id_seq OWNED BY cc_crm.contactos.id;

CREATE TABLE cc_cms.contenido_seccion (
    id bigint NOT NULL,
    empresa_id bigint NOT NULL,
    tipo_seccion_id bigint NOT NULL,
    titulo character varying,
    subtitulo character varying,
    descripcion text,
    icono character varying,
    imagen character varying,
    metadata jsonb DEFAULT '{}'::jsonb NOT NULL,
    orden integer DEFAULT 0 NOT NULL,
    mostrar boolean DEFAULT true NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE SEQUENCE cc_cms.contenido_seccion_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_cms.contenido_seccion_id_seq OWNED BY cc_cms.contenido_seccion.id;

CREATE TABLE cc_crm.empresas (
    id bigint NOT NULL,
    nombre character varying NOT NULL,
    logo character varying,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT empresas_nombre_no_vacio CHECK (((nombre)::text <> ''::text))
);

CREATE SEQUENCE cc_crm.empresas_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_crm.empresas_id_seq OWNED BY cc_crm.empresas.id;

CREATE TABLE cc_catalogo.filas_gama (
    id bigint NOT NULL,
    gama_id bigint NOT NULL,
    grupo_id bigint,
    codigo character varying(80) NOT NULL,
    nombre character varying(255) NOT NULL,
    descripcion text,
    enlace_detalle character varying(2048),
    orden integer NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT filas_gama_codigo_check CHECK (((codigo)::text ~ '^[a-z0-9][a-z0-9_-]{0,79}$'::text)),
    CONSTRAINT filas_gama_estado_fechas_check CHECK ((((estado = 'eliminado'::cc_comun.enum_estado) = (eliminado_en IS NOT NULL)) AND (actualizado_en >= creado_en) AND ((eliminado_en IS NULL) OR (eliminado_en >= creado_en)))),
    CONSTRAINT filas_gama_nombre_check CHECK ((length(btrim((nombre)::text)) > 0)),
    CONSTRAINT filas_gama_orden_check CHECK ((orden >= 1))
);

CREATE SEQUENCE cc_catalogo.filas_gama_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_catalogo.filas_gama_id_seq OWNED BY cc_catalogo.filas_gama.id;

CREATE TABLE cc_cms.footers (
    id bigint NOT NULL,
    empresa_id bigint NOT NULL,
    tipo character varying NOT NULL,
    tipo_registro character varying,
    registro_id bigint,
    titulo character varying,
    url character varying,
    icono character varying,
    orden integer DEFAULT 0 NOT NULL,
    mostrar boolean DEFAULT true NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT footers_tipo_registro_valido CHECK (((tipo_registro)::text = ANY ((ARRAY['producto'::character varying, 'industria'::character varying, 'servicio'::character varying])::text[]))),
    CONSTRAINT footers_tipo_valido CHECK (((tipo)::text = ANY ((ARRAY['producto'::character varying, 'industria'::character varying, 'servicio'::character varying, 'red_social'::character varying])::text[])))
);

CREATE SEQUENCE cc_cms.footers_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_cms.footers_id_seq OWNED BY cc_cms.footers.id;

CREATE TABLE cc_catalogo.gamas_categoria (
    id bigint NOT NULL,
    categoria_id bigint NOT NULL,
    producto_id bigint NOT NULL,
    titulo character varying(255) NOT NULL,
    descripcion text,
    imagen character varying(2048),
    gama_origen_id bigint,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT gama_origen_distinto_check CHECK ((gama_origen_id IS DISTINCT FROM id)),
    CONSTRAINT gama_titulo_check CHECK ((length(btrim((titulo)::text)) > 0)),
    CONSTRAINT gamas_categoria_estado_fechas_check CHECK ((((estado = 'eliminado'::cc_comun.enum_estado) = (eliminado_en IS NOT NULL)) AND (actualizado_en >= creado_en) AND ((eliminado_en IS NULL) OR (eliminado_en >= creado_en))))
);

CREATE SEQUENCE cc_catalogo.gamas_categoria_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_catalogo.gamas_categoria_id_seq OWNED BY cc_catalogo.gamas_categoria.id;

CREATE TABLE cc_catalogo.grupos_columnas_gama (
    id bigint NOT NULL,
    gama_id bigint NOT NULL,
    codigo character varying(80) NOT NULL,
    nombre character varying(255) NOT NULL,
    orden integer NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT grupos_columnas_gama_codigo_check CHECK (((codigo)::text ~ '^[a-z0-9][a-z0-9_-]{0,79}$'::text)),
    CONSTRAINT grupos_columnas_gama_estado_fechas_check CHECK ((((estado = 'eliminado'::cc_comun.enum_estado) = (eliminado_en IS NOT NULL)) AND (actualizado_en >= creado_en) AND ((eliminado_en IS NULL) OR (eliminado_en >= creado_en)))),
    CONSTRAINT grupos_columnas_gama_nombre_check CHECK ((length(btrim((nombre)::text)) > 0)),
    CONSTRAINT grupos_columnas_gama_orden_check CHECK ((orden >= 1))
);

CREATE SEQUENCE cc_catalogo.grupos_columnas_gama_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_catalogo.grupos_columnas_gama_id_seq OWNED BY cc_catalogo.grupos_columnas_gama.id;

CREATE TABLE cc_catalogo.grupos_filas_gama (
    id bigint NOT NULL,
    gama_id bigint NOT NULL,
    codigo character varying(80) NOT NULL,
    nombre character varying(255) NOT NULL,
    orden integer NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT grupos_filas_gama_codigo_check CHECK (((codigo)::text ~ '^[a-z0-9][a-z0-9_-]{0,79}$'::text)),
    CONSTRAINT grupos_filas_gama_estado_fechas_check CHECK ((((estado = 'eliminado'::cc_comun.enum_estado) = (eliminado_en IS NOT NULL)) AND (actualizado_en >= creado_en) AND ((eliminado_en IS NULL) OR (eliminado_en >= creado_en)))),
    CONSTRAINT grupos_filas_gama_nombre_check CHECK ((length(btrim((nombre)::text)) > 0)),
    CONSTRAINT grupos_filas_gama_orden_check CHECK ((orden >= 1))
);

CREATE SEQUENCE cc_catalogo.grupos_filas_gama_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_catalogo.grupos_filas_gama_id_seq OWNED BY cc_catalogo.grupos_filas_gama.id;

CREATE TABLE cc_catalogo.industria_asignacion (
    id bigint NOT NULL,
    industria_id bigint NOT NULL,
    tipo_registro character varying NOT NULL,
    registro_id bigint NOT NULL,
    orden integer DEFAULT 0 NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT industria_asignacion_tipo_valido CHECK (((tipo_registro)::text = ANY ((ARRAY['categoria'::character varying, 'servicio'::character varying])::text[])))
);

CREATE SEQUENCE cc_catalogo.industria_asignacion_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_catalogo.industria_asignacion_id_seq OWNED BY cc_catalogo.industria_asignacion.id;

CREATE TABLE cc_catalogo.industrias (
    id bigint NOT NULL,
    empresa_id bigint NOT NULL,
    nombre character varying NOT NULL,
    slug character varying NOT NULL,
    imagen character varying,
    orden integer DEFAULT 0 NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE SEQUENCE cc_catalogo.industrias_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_catalogo.industrias_id_seq OWNED BY cc_catalogo.industrias.id;

CREATE TABLE cc_crm.leads (
    id uuid NOT NULL,
    empresa_id bigint NOT NULL,
    contacto_id bigint,
    responsable_id uuid,
    estado cc_comun.enum_estado_lead DEFAULT 'nuevo'::cc_comun.enum_estado_lead NOT NULL,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    eliminado_en timestamp(6) with time zone
);

CREATE TABLE cc_catalogo.marcas (
    id bigint NOT NULL,
    nombre character varying NOT NULL,
    slug character varying NOT NULL,
    logo character varying,
    orden integer DEFAULT 0 NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE SEQUENCE cc_catalogo.marcas_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_catalogo.marcas_id_seq OWNED BY cc_catalogo.marcas.id;

CREATE TABLE cc_cms.menu_item (
    id bigint NOT NULL,
    menu_id bigint NOT NULL,
    ruta character varying NOT NULL,
    orden integer DEFAULT 1 NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(3) without time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    nombre character varying(255) NOT NULL,
    categoria_id bigint
);

CREATE SEQUENCE cc_cms.menu_item_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_cms.menu_item_id_seq OWNED BY cc_cms.menu_item.id;

CREATE TABLE cc_cms.menus (
    id bigint NOT NULL,
    empresa_id bigint NOT NULL,
    grupo character varying NOT NULL,
    tipo_registro character varying NOT NULL,
    registro_id bigint NOT NULL,
    ruta character varying NOT NULL,
    icono character varying,
    mostrar boolean DEFAULT true NOT NULL,
    orden integer DEFAULT 0 NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    cargar_submenu text DEFAULT 'activo'::text,
    CONSTRAINT menus_cargar_submenu_valido CHECK ((cargar_submenu = ANY (ARRAY['activo'::text, 'inactivo'::text]))),
    CONSTRAINT menus_tipo_registro_valido CHECK (((tipo_registro)::text = ANY ((ARRAY['producto'::character varying, 'industria'::character varying, 'servicio'::character varying])::text[])))
);

CREATE SEQUENCE cc_cms.menus_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_cms.menus_id_seq OWNED BY cc_cms.menus.id;

CREATE TABLE cc_cms.pasos_wizard (
    id bigint NOT NULL,
    empresa_id bigint NOT NULL,
    identificador character varying NOT NULL,
    titulo character varying NOT NULL,
    descripcion character varying NOT NULL,
    fuente_datos character varying NOT NULL,
    campo_filtro character varying,
    orden integer DEFAULT 0 NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE SEQUENCE cc_cms.pasos_wizard_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_cms.pasos_wizard_id_seq OWNED BY cc_cms.pasos_wizard.id;

CREATE TABLE cc_iam.perfiles (
    id uuid NOT NULL,
    nombre_completo character varying NOT NULL,
    telefono character varying,
    avatar_url character varying,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    email character varying,
    email_verified_at timestamp(6) with time zone
);

CREATE TABLE cc_iam.permisos (
    id bigint NOT NULL,
    nombre character varying NOT NULL,
    slug character varying NOT NULL,
    grupo character varying NOT NULL,
    descripcion text,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE SEQUENCE cc_iam.permisos_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_iam.permisos_id_seq OWNED BY cc_iam.permisos.id;

CREATE TABLE cc_catalogo.plantillas_gama_producto (
    producto_id bigint NOT NULL,
    gama_id bigint NOT NULL,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT plantillas_gama_producto_fechas_check CHECK ((actualizado_en >= creado_en))
);

CREATE TABLE cc_catalogo.producto_marca (
    id bigint NOT NULL,
    producto_id bigint NOT NULL,
    marca_id bigint NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    orden integer
);

CREATE SEQUENCE cc_catalogo.producto_marca_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_catalogo.producto_marca_id_seq OWNED BY cc_catalogo.producto_marca.id;

CREATE TABLE cc_catalogo.productos (
    id bigint NOT NULL,
    empresa_id bigint NOT NULL,
    nombre character varying NOT NULL,
    slug character varying NOT NULL,
    imagen character varying,
    orden integer DEFAULT 0 NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE SEQUENCE cc_catalogo.productos_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_catalogo.productos_id_seq OWNED BY cc_catalogo.productos.id;

CREATE TABLE cc_cms.registro_contenido (
    id bigint NOT NULL,
    empresa_id bigint NOT NULL,
    registro_id bigint NOT NULL,
    titulo character varying,
    subtitulo character varying,
    descripcion text,
    icono character varying,
    orden integer DEFAULT 0 NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE SEQUENCE cc_cms.registro_contenido_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_cms.registro_contenido_id_seq OWNED BY cc_cms.registro_contenido.id;

CREATE TABLE cc_cms.registros (
    id bigint NOT NULL,
    identificador character varying NOT NULL,
    nombre character varying NOT NULL,
    descripcion text,
    orden integer DEFAULT 0 NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE SEQUENCE cc_cms.registros_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_cms.registros_id_seq OWNED BY cc_cms.registros.id;

CREATE TABLE cc_iam.rol_permiso (
    rol_id bigint NOT NULL,
    permiso_id bigint NOT NULL,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    estado cc_comun.enum_estado_asignacion DEFAULT 'activo'::cc_comun.enum_estado_asignacion NOT NULL
);

CREATE TABLE cc_iam.roles (
    id bigint NOT NULL,
    nombre character varying NOT NULL,
    slug character varying NOT NULL,
    descripcion text,
    es_sistema boolean DEFAULT false NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE SEQUENCE cc_iam.roles_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_iam.roles_id_seq OWNED BY cc_iam.roles.id;

CREATE TABLE cc_catalogo.servicios (
    id bigint NOT NULL,
    empresa_id bigint NOT NULL,
    nombre character varying NOT NULL,
    descripcion text,
    imagen character varying,
    orden integer DEFAULT 0 NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE SEQUENCE cc_catalogo.servicios_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_catalogo.servicios_id_seq OWNED BY cc_catalogo.servicios.id;

CREATE TABLE cc_iam.sesiones (
    id uuid NOT NULL,
    usuario_id uuid NOT NULL,
    huella_token character varying(64) NOT NULL,
    expira_en timestamp(6) with time zone NOT NULL,
    revocada_en timestamp(6) with time zone,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    eliminado_en timestamp(6) with time zone
);

CREATE TABLE cc_crm.sucursales (
    id bigint NOT NULL,
    empresa_id bigint NOT NULL,
    nombre character varying NOT NULL,
    direccion character varying NOT NULL,
    telefono character varying NOT NULL,
    email character varying,
    horarios character varying,
    mapa_incrustado text,
    latitud numeric,
    longitud numeric,
    es_principal boolean DEFAULT false NOT NULL,
    orden integer DEFAULT 0 NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE SEQUENCE cc_crm.sucursales_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_crm.sucursales_id_seq OWNED BY cc_crm.sucursales.id;

CREATE TABLE cc_crm.suscriptores (
    id bigint NOT NULL,
    email character varying NOT NULL,
    nombre character varying,
    estado cc_comun.enum_estado_suscriptor DEFAULT 'activo'::cc_comun.enum_estado_suscriptor NOT NULL,
    email_verificado_en timestamp(6) with time zone,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    empresa_id bigint NOT NULL
);

CREATE SEQUENCE cc_crm.suscriptores_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_crm.suscriptores_id_seq OWNED BY cc_crm.suscriptores.id;

CREATE TABLE cc_catalogo.tipo_atributo (
    id bigint NOT NULL,
    nombre character varying NOT NULL,
    slug character varying NOT NULL,
    descripcion text,
    permite_descripcion boolean DEFAULT false NOT NULL,
    permite_valor_numerico boolean DEFAULT false NOT NULL,
    permite_unidad_medida boolean DEFAULT false NOT NULL,
    icono character varying,
    orden integer DEFAULT 0 NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE SEQUENCE cc_catalogo.tipo_atributo_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_catalogo.tipo_atributo_id_seq OWNED BY cc_catalogo.tipo_atributo.id;

CREATE TABLE cc_cms.tipo_seccion (
    id bigint NOT NULL,
    nombre character varying NOT NULL,
    slug character varying NOT NULL,
    descripcion text,
    campos_metadata jsonb DEFAULT '[]'::jsonb NOT NULL,
    icono character varying,
    orden integer DEFAULT 0 NOT NULL,
    estado cc_comun.enum_estado DEFAULT 'activo'::cc_comun.enum_estado NOT NULL,
    eliminado_en timestamp(6) with time zone,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL
);

CREATE SEQUENCE cc_cms.tipo_seccion_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;

ALTER SEQUENCE cc_cms.tipo_seccion_id_seq OWNED BY cc_cms.tipo_seccion.id;

CREATE TABLE cc_iam.usuario_rol (
    usuario_id uuid NOT NULL,
    rol_id bigint NOT NULL,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    estado cc_comun.enum_estado_asignacion DEFAULT 'activo'::cc_comun.enum_estado_asignacion NOT NULL
);

CREATE TABLE cc_catalogo.valores_gama (
    fila_id bigint NOT NULL,
    columna_id bigint NOT NULL,
    gama_id bigint NOT NULL,
    tipo_dato cc_comun.enum_tipo_dato_atributo NOT NULL,
    valor_texto text,
    valor_numero numeric,
    valor_booleano boolean,
    creado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    actualizado_en timestamp(6) with time zone DEFAULT CURRENT_TIMESTAMP NOT NULL,
    CONSTRAINT valor_gama_tipo_check CHECK (((num_nonnulls(valor_numero, valor_texto, valor_booleano) = 1) AND ((valor_numero IS NULL) OR ((tipo_dato = 'numero'::cc_comun.enum_tipo_dato_atributo) AND ((valor_numero)::text <> ALL (ARRAY['NaN'::text, 'Infinity'::text, '-Infinity'::text])))) AND ((valor_texto IS NULL) OR (tipo_dato = 'texto'::cc_comun.enum_tipo_dato_atributo)) AND ((valor_booleano IS NULL) OR (tipo_dato = 'booleano'::cc_comun.enum_tipo_dato_atributo)))),
    CONSTRAINT valores_gama_fechas_check CHECK ((actualizado_en >= creado_en))
);

ALTER TABLE ONLY cc_catalogo.atributos_tecnico ALTER COLUMN id SET DEFAULT nextval('cc_catalogo.atributos_tecnico_id_seq'::regclass);

ALTER TABLE ONLY cc_iam.auditoria ALTER COLUMN id SET DEFAULT nextval('cc_iam.auditoria_id_seq'::regclass);

ALTER TABLE ONLY cc_catalogo.categoria_atributo ALTER COLUMN id SET DEFAULT nextval('cc_catalogo.categoria_atributo_id_seq'::regclass);

ALTER TABLE ONLY cc_catalogo.categorias ALTER COLUMN id SET DEFAULT nextval('cc_catalogo.categorias_id_seq'::regclass);

ALTER TABLE ONLY cc_catalogo.columnas_gama ALTER COLUMN id SET DEFAULT nextval('cc_catalogo.columnas_gama_id_seq'::regclass);

ALTER TABLE ONLY cc_cms.configuracion_sitio ALTER COLUMN id SET DEFAULT nextval('cc_cms.configuracion_sitio_id_seq'::regclass);

ALTER TABLE ONLY cc_crm.contactos ALTER COLUMN id SET DEFAULT nextval('cc_crm.contactos_id_seq'::regclass);

ALTER TABLE ONLY cc_cms.contenido_seccion ALTER COLUMN id SET DEFAULT nextval('cc_cms.contenido_seccion_id_seq'::regclass);

ALTER TABLE ONLY cc_crm.empresas ALTER COLUMN id SET DEFAULT nextval('cc_crm.empresas_id_seq'::regclass);

ALTER TABLE ONLY cc_catalogo.filas_gama ALTER COLUMN id SET DEFAULT nextval('cc_catalogo.filas_gama_id_seq'::regclass);

ALTER TABLE ONLY cc_cms.footers ALTER COLUMN id SET DEFAULT nextval('cc_cms.footers_id_seq'::regclass);

ALTER TABLE ONLY cc_catalogo.gamas_categoria ALTER COLUMN id SET DEFAULT nextval('cc_catalogo.gamas_categoria_id_seq'::regclass);

ALTER TABLE ONLY cc_catalogo.grupos_columnas_gama ALTER COLUMN id SET DEFAULT nextval('cc_catalogo.grupos_columnas_gama_id_seq'::regclass);

ALTER TABLE ONLY cc_catalogo.grupos_filas_gama ALTER COLUMN id SET DEFAULT nextval('cc_catalogo.grupos_filas_gama_id_seq'::regclass);

ALTER TABLE ONLY cc_catalogo.industria_asignacion ALTER COLUMN id SET DEFAULT nextval('cc_catalogo.industria_asignacion_id_seq'::regclass);

ALTER TABLE ONLY cc_catalogo.industrias ALTER COLUMN id SET DEFAULT nextval('cc_catalogo.industrias_id_seq'::regclass);

ALTER TABLE ONLY cc_catalogo.marcas ALTER COLUMN id SET DEFAULT nextval('cc_catalogo.marcas_id_seq'::regclass);

ALTER TABLE ONLY cc_cms.menu_item ALTER COLUMN id SET DEFAULT nextval('cc_cms.menu_item_id_seq'::regclass);

ALTER TABLE ONLY cc_cms.menus ALTER COLUMN id SET DEFAULT nextval('cc_cms.menus_id_seq'::regclass);

ALTER TABLE ONLY cc_cms.pasos_wizard ALTER COLUMN id SET DEFAULT nextval('cc_cms.pasos_wizard_id_seq'::regclass);

ALTER TABLE ONLY cc_iam.permisos ALTER COLUMN id SET DEFAULT nextval('cc_iam.permisos_id_seq'::regclass);

ALTER TABLE ONLY cc_catalogo.producto_marca ALTER COLUMN id SET DEFAULT nextval('cc_catalogo.producto_marca_id_seq'::regclass);

ALTER TABLE ONLY cc_catalogo.productos ALTER COLUMN id SET DEFAULT nextval('cc_catalogo.productos_id_seq'::regclass);

ALTER TABLE ONLY cc_cms.registro_contenido ALTER COLUMN id SET DEFAULT nextval('cc_cms.registro_contenido_id_seq'::regclass);

ALTER TABLE ONLY cc_cms.registros ALTER COLUMN id SET DEFAULT nextval('cc_cms.registros_id_seq'::regclass);

ALTER TABLE ONLY cc_iam.roles ALTER COLUMN id SET DEFAULT nextval('cc_iam.roles_id_seq'::regclass);

ALTER TABLE ONLY cc_catalogo.servicios ALTER COLUMN id SET DEFAULT nextval('cc_catalogo.servicios_id_seq'::regclass);

ALTER TABLE ONLY cc_crm.sucursales ALTER COLUMN id SET DEFAULT nextval('cc_crm.sucursales_id_seq'::regclass);

ALTER TABLE ONLY cc_crm.suscriptores ALTER COLUMN id SET DEFAULT nextval('cc_crm.suscriptores_id_seq'::regclass);

ALTER TABLE ONLY cc_catalogo.tipo_atributo ALTER COLUMN id SET DEFAULT nextval('cc_catalogo.tipo_atributo_id_seq'::regclass);

ALTER TABLE ONLY cc_cms.tipo_seccion ALTER COLUMN id SET DEFAULT nextval('cc_cms.tipo_seccion_id_seq'::regclass);

ALTER TABLE ONLY cc_iam.cuentas
    ADD CONSTRAINT users_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_catalogo.atributos_tecnico
    ADD CONSTRAINT atributos_tecnico_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_iam.auditoria
    ADD CONSTRAINT auditoria_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_catalogo.categoria_atributo
    ADD CONSTRAINT categoria_atributo_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_catalogo.categorias
    ADD CONSTRAINT categorias_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_catalogo.columnas_gama
    ADD CONSTRAINT columnas_gama_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_cms.configuracion_sitio
    ADD CONSTRAINT configuracion_sitio_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_crm.contactos
    ADD CONSTRAINT contactos_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_cms.contenido_seccion
    ADD CONSTRAINT contenido_seccion_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_crm.empresas
    ADD CONSTRAINT empresas_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_catalogo.filas_gama
    ADD CONSTRAINT filas_gama_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_cms.footers
    ADD CONSTRAINT footers_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_catalogo.gamas_categoria
    ADD CONSTRAINT gamas_categoria_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_catalogo.grupos_columnas_gama
    ADD CONSTRAINT grupos_columnas_gama_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_catalogo.grupos_filas_gama
    ADD CONSTRAINT grupos_filas_gama_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_catalogo.industria_asignacion
    ADD CONSTRAINT industria_asignacion_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_catalogo.industrias
    ADD CONSTRAINT industrias_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_crm.leads
    ADD CONSTRAINT leads_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_catalogo.marcas
    ADD CONSTRAINT marcas_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_cms.menu_item
    ADD CONSTRAINT menu_item_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_cms.menus
    ADD CONSTRAINT menus_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_cms.pasos_wizard
    ADD CONSTRAINT pasos_wizard_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_iam.perfiles
    ADD CONSTRAINT perfiles_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_iam.permisos
    ADD CONSTRAINT permisos_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_catalogo.plantillas_gama_producto
    ADD CONSTRAINT plantillas_gama_producto_pkey PRIMARY KEY (producto_id);

ALTER TABLE ONLY cc_catalogo.producto_marca
    ADD CONSTRAINT producto_marca_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_catalogo.productos
    ADD CONSTRAINT productos_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_cms.registro_contenido
    ADD CONSTRAINT registro_contenido_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_cms.registros
    ADD CONSTRAINT registros_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_iam.rol_permiso
    ADD CONSTRAINT rol_permiso_pkey PRIMARY KEY (rol_id, permiso_id);

ALTER TABLE ONLY cc_iam.roles
    ADD CONSTRAINT roles_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_catalogo.servicios
    ADD CONSTRAINT servicios_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_iam.sesiones
    ADD CONSTRAINT sesiones_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_crm.sucursales
    ADD CONSTRAINT sucursales_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_crm.suscriptores
    ADD CONSTRAINT suscriptores_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_catalogo.tipo_atributo
    ADD CONSTRAINT tipo_atributo_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_cms.tipo_seccion
    ADD CONSTRAINT tipo_seccion_pkey PRIMARY KEY (id);

ALTER TABLE ONLY cc_iam.usuario_rol
    ADD CONSTRAINT usuario_rol_pkey PRIMARY KEY (usuario_id, rol_id);

ALTER TABLE ONLY cc_catalogo.valores_gama
    ADD CONSTRAINT valores_gama_pkey PRIMARY KEY (fila_id, columna_id);

CREATE UNIQUE INDEX users_email_key ON cc_iam.cuentas USING btree (email);

CREATE UNIQUE INDEX users_email_normalizado_unique ON cc_iam.cuentas USING btree (lower((email)::text)) WHERE (email IS NOT NULL);

CREATE UNIQUE INDEX atributos_tecnico_id_tipo_dato_key ON cc_catalogo.atributos_tecnico USING btree (id, tipo_dato);

CREATE INDEX atributos_tecnico_tipo_atributo_id_estado_idx ON cc_catalogo.atributos_tecnico USING btree (tipo_atributo_id, estado);

CREATE INDEX categoria_atributo_categoria_id_estado_orden_idx ON cc_catalogo.categoria_atributo USING btree (categoria_id, estado, orden);

CREATE UNIQUE INDEX categorias_id_producto_gama_key ON cc_catalogo.categorias USING btree (id, producto_id);

CREATE INDEX categorias_producto_id_estado_orden_idx ON cc_catalogo.categorias USING btree (producto_id, estado, orden);

CREATE UNIQUE INDEX categorias_slug_key ON cc_catalogo.categorias USING btree (slug);

CREATE INDEX columnas_gama_atributo_id_idx ON cc_catalogo.columnas_gama USING btree (atributo_id);

CREATE UNIQUE INDEX columnas_gama_atributo_vigente_key ON cc_catalogo.columnas_gama USING btree (gama_id, atributo_id) WHERE (estado <> 'eliminado'::cc_comun.enum_estado);

CREATE INDEX columnas_gama_gama_id_estado_orden_idx ON cc_catalogo.columnas_gama USING btree (gama_id, estado, orden);

CREATE UNIQUE INDEX columnas_gama_id_gama_id_tipo_dato_key ON cc_catalogo.columnas_gama USING btree (id, gama_id, tipo_dato);

CREATE UNIQUE INDEX columnas_gama_orden_vigente_key ON cc_catalogo.columnas_gama USING btree (gama_id, orden) WHERE (estado <> 'eliminado'::cc_comun.enum_estado);

CREATE INDEX contactos_empresa_id_estado_creado_en_idx ON cc_crm.contactos USING btree (empresa_id, estado, creado_en);

CREATE INDEX contenido_seccion_empresa_id_tipo_seccion_id_estado_mostrar_idx ON cc_cms.contenido_seccion USING btree (empresa_id, tipo_seccion_id, estado, mostrar, orden);

CREATE UNIQUE INDEX filas_gama_codigo_vigente_key ON cc_catalogo.filas_gama USING btree (gama_id, codigo) WHERE (estado <> 'eliminado'::cc_comun.enum_estado);

CREATE INDEX filas_gama_gama_id_estado_orden_idx ON cc_catalogo.filas_gama USING btree (gama_id, estado, orden);

CREATE UNIQUE INDEX filas_gama_id_gama_id_key ON cc_catalogo.filas_gama USING btree (id, gama_id);

CREATE UNIQUE INDEX filas_gama_orden_vigente_key ON cc_catalogo.filas_gama USING btree (gama_id, orden) WHERE (estado <> 'eliminado'::cc_comun.enum_estado);

CREATE INDEX footers_empresa_id_estado_mostrar_orden_idx ON cc_cms.footers USING btree (empresa_id, estado, mostrar, orden);

CREATE UNIQUE INDEX gamas_categoria_categoria_id_key ON cc_catalogo.gamas_categoria USING btree (categoria_id);

CREATE UNIQUE INDEX gamas_categoria_categoria_id_producto_id_key ON cc_catalogo.gamas_categoria USING btree (categoria_id, producto_id);

CREATE UNIQUE INDEX gamas_categoria_id_producto_id_key ON cc_catalogo.gamas_categoria USING btree (id, producto_id);

CREATE INDEX gamas_categoria_producto_id_estado_idx ON cc_catalogo.gamas_categoria USING btree (producto_id, estado);

CREATE UNIQUE INDEX grupos_columnas_gama_codigo_vigente_key ON cc_catalogo.grupos_columnas_gama USING btree (gama_id, codigo) WHERE (estado <> 'eliminado'::cc_comun.enum_estado);

CREATE INDEX grupos_columnas_gama_gama_id_estado_orden_idx ON cc_catalogo.grupos_columnas_gama USING btree (gama_id, estado, orden);

CREATE UNIQUE INDEX grupos_columnas_gama_id_gama_id_key ON cc_catalogo.grupos_columnas_gama USING btree (id, gama_id);

CREATE UNIQUE INDEX grupos_columnas_gama_orden_vigente_key ON cc_catalogo.grupos_columnas_gama USING btree (gama_id, orden) WHERE (estado <> 'eliminado'::cc_comun.enum_estado);

CREATE UNIQUE INDEX grupos_filas_gama_codigo_vigente_key ON cc_catalogo.grupos_filas_gama USING btree (gama_id, codigo) WHERE (estado <> 'eliminado'::cc_comun.enum_estado);

CREATE INDEX grupos_filas_gama_gama_id_estado_orden_idx ON cc_catalogo.grupos_filas_gama USING btree (gama_id, estado, orden);

CREATE UNIQUE INDEX grupos_filas_gama_id_gama_id_key ON cc_catalogo.grupos_filas_gama USING btree (id, gama_id);

CREATE UNIQUE INDEX grupos_filas_gama_orden_vigente_key ON cc_catalogo.grupos_filas_gama USING btree (gama_id, orden) WHERE (estado <> 'eliminado'::cc_comun.enum_estado);

CREATE INDEX industria_asignacion_industria_id_estado_orden_idx ON cc_catalogo.industria_asignacion USING btree (industria_id, estado, orden);

CREATE INDEX industrias_empresa_id_estado_orden_idx ON cc_catalogo.industrias USING btree (empresa_id, estado, orden);

CREATE UNIQUE INDEX industrias_slug_key ON cc_catalogo.industrias USING btree (slug);

CREATE UNIQUE INDEX leads_contacto_id_key ON cc_crm.leads USING btree (contacto_id);

CREATE INDEX leads_empresa_id_estado_idx ON cc_crm.leads USING btree (empresa_id, estado);

CREATE INDEX leads_responsable_id_estado_idx ON cc_crm.leads USING btree (responsable_id, estado);

CREATE UNIQUE INDEX marcas_slug_key ON cc_catalogo.marcas USING btree (slug);

CREATE INDEX menu_item_menu_id_estado_orden_idx ON cc_cms.menu_item USING btree (menu_id, estado, orden);

CREATE UNIQUE INDEX menu_item_menu_orden_vigente_key ON cc_cms.menu_item USING btree (menu_id, orden) WHERE ((eliminado_en IS NULL) AND (orden > 0));

CREATE INDEX menus_empresa_id_estado_mostrar_orden_idx ON cc_cms.menus USING btree (empresa_id, estado, mostrar, orden);

CREATE INDEX pasos_wizard_empresa_id_estado_orden_idx ON cc_cms.pasos_wizard USING btree (empresa_id, estado, orden);

CREATE UNIQUE INDEX permisos_nombre_key ON cc_iam.permisos USING btree (nombre);

CREATE UNIQUE INDEX permisos_slug_key ON cc_iam.permisos USING btree (slug);

CREATE INDEX producto_marca_producto_id_estado_orden_idx ON cc_catalogo.producto_marca USING btree (producto_id, estado, orden);

CREATE INDEX productos_empresa_id_estado_orden_idx ON cc_catalogo.productos USING btree (empresa_id, estado, orden);

CREATE UNIQUE INDEX productos_slug_key ON cc_catalogo.productos USING btree (slug);

CREATE INDEX registro_contenido_empresa_id_registro_id_estado_orden_idx ON cc_cms.registro_contenido USING btree (empresa_id, registro_id, estado, orden);

CREATE UNIQUE INDEX registros_identificador_key ON cc_cms.registros USING btree (identificador);

CREATE INDEX rol_permiso_permiso_id_idx ON cc_iam.rol_permiso USING btree (permiso_id);

CREATE UNIQUE INDEX roles_nombre_key ON cc_iam.roles USING btree (nombre);

CREATE UNIQUE INDEX roles_slug_key ON cc_iam.roles USING btree (slug);

CREATE INDEX servicios_empresa_id_estado_orden_idx ON cc_catalogo.servicios USING btree (empresa_id, estado, orden);

CREATE UNIQUE INDEX sesiones_huella_token_key ON cc_iam.sesiones USING btree (huella_token);

CREATE INDEX sesiones_usuario_id_estado_expira_en_idx ON cc_iam.sesiones USING btree (usuario_id, estado, expira_en);

CREATE INDEX sucursales_empresa_id_estado_orden_idx ON cc_crm.sucursales USING btree (empresa_id, estado, orden);

CREATE UNIQUE INDEX suscriptores_email_key ON cc_crm.suscriptores USING btree (email);

CREATE INDEX suscriptores_empresa_id_estado_idx ON cc_crm.suscriptores USING btree (empresa_id, estado);

CREATE UNIQUE INDEX tipo_atributo_nombre_key ON cc_catalogo.tipo_atributo USING btree (nombre);

CREATE UNIQUE INDEX tipo_atributo_slug_key ON cc_catalogo.tipo_atributo USING btree (slug);

CREATE UNIQUE INDEX tipo_seccion_nombre_key ON cc_cms.tipo_seccion USING btree (nombre);

CREATE UNIQUE INDEX tipo_seccion_slug_key ON cc_cms.tipo_seccion USING btree (slug);

CREATE INDEX usuario_rol_rol_id_idx ON cc_iam.usuario_rol USING btree (rol_id);

CREATE INDEX valores_gama_columna_id_gama_id_tipo_dato_idx ON cc_catalogo.valores_gama USING btree (columna_id, gama_id, tipo_dato);

ALTER TABLE cc_iam.identidades ADD COLUMN proyecto text NOT NULL DEFAULT 'waeagbxknzkygvhpijcq', ADD COLUMN pendiente boolean NOT NULL DEFAULT true, ADD COLUMN sincronizar_clave boolean NOT NULL DEFAULT true, ADD COLUMN version integer NOT NULL DEFAULT 1, ADD COLUMN actualizado_en timestamptz NOT NULL DEFAULT now();
ALTER TABLE cc_iam.identidades ALTER COLUMN origen SET DEFAULT 'desarrollo';
CREATE TABLE cc_iam.sesiones_historicas (LIKE cc_iam.sesiones INCLUDING ALL);
CREATE TABLE cc_iam.evidencias_prueba (tabla text NOT NULL, clave text NOT NULL, datos jsonb NOT NULL, PRIMARY KEY(tabla,clave));
CREATE TABLE cc_iam.lotes_migracion (id text PRIMARY KEY, corte timestamptz NOT NULL, sha256 text NOT NULL, resumen jsonb NOT NULL, creado_en timestamptz NOT NULL DEFAULT now());
CREATE ROLE cc_operativo_runtime NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOBYPASSRLS;
ALTER TABLE cc_iam.cuentas ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.atributos_tecnico ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_iam.auditoria ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.categoria_atributo ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.categorias ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.columnas_gama ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_cms.configuracion_sitio ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_crm.contactos ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_cms.contenido_seccion ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_crm.empresas ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.filas_gama ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_cms.footers ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.gamas_categoria ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.grupos_columnas_gama ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.grupos_filas_gama ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.industria_asignacion ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.industrias ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_crm.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.marcas ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_cms.menu_item ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_cms.menus ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_cms.pasos_wizard ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_iam.perfiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_iam.permisos ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.plantillas_gama_producto ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.producto_marca ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.productos ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_cms.registro_contenido ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_cms.registros ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_iam.rol_permiso ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_iam.roles ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.servicios ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_iam.sesiones ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_crm.sucursales ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_crm.suscriptores ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.tipo_atributo ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_cms.tipo_seccion ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_iam.usuario_rol ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_catalogo.valores_gama ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_iam.sesiones_historicas ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_iam.evidencias_prueba ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_iam.lotes_migracion ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON ALL TABLES IN SCHEMA cc_iam FROM PUBLIC,anon,authenticated,service_role;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA cc_iam FROM PUBLIC,anon,authenticated,service_role;
REVOKE ALL ON ALL TABLES IN SCHEMA cc_catalogo FROM PUBLIC,anon,authenticated,service_role;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA cc_catalogo FROM PUBLIC,anon,authenticated,service_role;
REVOKE ALL ON ALL TABLES IN SCHEMA cc_cms FROM PUBLIC,anon,authenticated,service_role;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA cc_cms FROM PUBLIC,anon,authenticated,service_role;
REVOKE ALL ON ALL TABLES IN SCHEMA cc_crm FROM PUBLIC,anon,authenticated,service_role;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA cc_crm FROM PUBLIC,anon,authenticated,service_role;
REVOKE ALL ON ALL TABLES IN SCHEMA cc_comun FROM PUBLIC,anon,authenticated,service_role;
REVOKE ALL ON ALL SEQUENCES IN SCHEMA cc_comun FROM PUBLIC,anon,authenticated,service_role;