-- E6: datos privados. No backfill de correos históricos, ninguna modificación de E7/Auth.
CREATE TABLE cc_crm.contacto_solicitudes (
 empresa_id bigint NOT NULL REFERENCES cc_crm.empresas(id), solicitud_id uuid NOT NULL,
 huella text NOT NULL CHECK(huella ~ '^[0-9a-f]{64}$'),
 contacto_id bigint NOT NULL REFERENCES cc_crm.contactos(id), creado_en timestamptz NOT NULL DEFAULT now(),
 PRIMARY KEY(empresa_id,solicitud_id)
);
CREATE TABLE cc_crm.contacto_correos (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), contacto_id bigint NOT NULL REFERENCES cc_crm.contactos(id),
 lead_id uuid NOT NULL REFERENCES cc_crm.leads(id), plantilla text NOT NULL DEFAULT 'contacto_inicio_v1' CHECK(plantilla='contacto_inicio_v1'),
 datos jsonb NOT NULL CHECK(jsonb_typeof(datos)='object'),
 estado text NOT NULL DEFAULT 'pendiente' CHECK(estado IN ('pendiente','procesando','enviando','aceptado','reintentar','ambiguo','fallido','bloqueado')),
 intentos integer NOT NULL DEFAULT 0 CHECK(intentos BETWEEN 0 AND 3), disponible_en timestamptz NOT NULL DEFAULT now(),
 lease_id uuid, lease_hasta timestamptz, error_codigo text, creado_en timestamptz NOT NULL DEFAULT now(), actualizado_en timestamptz NOT NULL DEFAULT now(),
 aceptado_en timestamptz, UNIQUE(contacto_id,plantilla)
);
CREATE INDEX contacto_correos_pendientes ON cc_crm.contacto_correos(disponible_en,creado_en) WHERE estado IN ('pendiente','reintentar','procesando');
ALTER TABLE cc_crm.contacto_solicitudes ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_crm.contacto_correos ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON cc_crm.contacto_solicitudes,cc_crm.contacto_correos FROM PUBLIC,anon,authenticated,service_role;
GRANT SELECT,INSERT ON cc_crm.contacto_solicitudes TO cc_operativo_runtime;
GRANT SELECT,INSERT,UPDATE ON cc_crm.contacto_correos TO cc_operativo_runtime;
CREATE POLICY contacto_solicitudes_runtime ON cc_crm.contacto_solicitudes TO cc_operativo_runtime USING(true) WITH CHECK(true);
CREATE POLICY contacto_correos_runtime ON cc_crm.contacto_correos TO cc_operativo_runtime USING(true) WITH CHECK(true);
DO $$BEGIN IF NOT EXISTS(SELECT 1 FROM pg_roles WHERE rolname='cc_contact_mail') THEN CREATE ROLE cc_contact_mail NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOBYPASSRLS; END IF; END$$;
GRANT USAGE ON SCHEMA cc_crm TO cc_contact_mail;
GRANT SELECT ON cc_crm.contacto_correos TO cc_contact_mail;
GRANT UPDATE(estado,error_codigo,actualizado_en,aceptado_en,disponible_en) ON cc_crm.contacto_correos TO cc_contact_mail;
CREATE POLICY contacto_correos_edge ON cc_crm.contacto_correos TO cc_contact_mail USING(true) WITH CHECK(estado IN ('enviando','aceptado','reintentar','ambiguo','fallido','bloqueado'));
