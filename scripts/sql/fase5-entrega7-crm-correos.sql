CREATE TABLE cc_crm.crm_correos (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(), tipo text NOT NULL CHECK(tipo IN ('lead_asignado','suscripcion_confirmar')),
 dedupe text NOT NULL UNIQUE, lead_id uuid REFERENCES cc_crm.leads(id), suscriptor_id bigint REFERENCES cc_crm.suscriptores(id), responsable_id uuid REFERENCES cc_iam.perfiles(id),
 destinatario text, datos jsonb NOT NULL CHECK(jsonb_typeof(datos)='object'), secreto jsonb,
 estado text NOT NULL DEFAULT 'pendiente' CHECK(estado IN ('pendiente','procesando','enviando','aceptado','reintentar','ambiguo','fallido','bloqueado','cancelado')),
 intentos integer NOT NULL DEFAULT 0 CHECK(intentos BETWEEN 0 AND 3), disponible_en timestamptz NOT NULL DEFAULT now(),
 lease_id uuid,lease_hasta timestamptz,error_codigo text,creado_en timestamptz NOT NULL DEFAULT now(),actualizado_en timestamptz NOT NULL DEFAULT now(),aceptado_en timestamptz,
 CHECK((tipo='lead_asignado' AND lead_id IS NOT NULL AND responsable_id IS NOT NULL) OR (tipo='suscripcion_confirmar' AND suscriptor_id IS NOT NULL))
);
CREATE INDEX crm_correos_pendientes ON cc_crm.crm_correos(disponible_en,creado_en) WHERE estado IN ('pendiente','reintentar','procesando');
CREATE TABLE cc_crm.suscripcion_intentos (
 id uuid PRIMARY KEY, suscriptor_id bigint NOT NULL REFERENCES cc_crm.suscriptores(id), confirmar_hash text NOT NULL UNIQUE CHECK(confirmar_hash~'^[0-9a-f]{64}$'),
 baja_hash text NOT NULL UNIQUE CHECK(baja_hash~'^[0-9a-f]{64}$'),vence_en timestamptz NOT NULL,version_suscriptor timestamptz NOT NULL,
 confirmado_en timestamptz,baja_en timestamptz,invalidado_en timestamptz,creado_en timestamptz NOT NULL DEFAULT now()
);
CREATE INDEX suscripcion_intentos_suscriptor ON cc_crm.suscripcion_intentos(suscriptor_id,creado_en DESC);
CREATE TABLE cc_crm.suscripcion_eventos (
 id uuid PRIMARY KEY DEFAULT gen_random_uuid(),suscriptor_id bigint, intento_id uuid,accion text NOT NULL CHECK(accion IN ('solicitada','confirmada','baja')),creado_en timestamptz NOT NULL DEFAULT now()
);
ALTER TABLE cc_crm.crm_correos ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_crm.suscripcion_intentos ENABLE ROW LEVEL SECURITY;
ALTER TABLE cc_crm.suscripcion_eventos ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON cc_crm.crm_correos,cc_crm.suscripcion_intentos,cc_crm.suscripcion_eventos FROM PUBLIC,anon,authenticated,service_role;
GRANT SELECT,INSERT,UPDATE ON cc_crm.crm_correos,cc_crm.suscripcion_intentos TO cc_operativo_runtime;
GRANT SELECT,INSERT ON cc_crm.suscripcion_eventos TO cc_operativo_runtime;
CREATE POLICY crm_correos_runtime ON cc_crm.crm_correos TO cc_operativo_runtime USING(true) WITH CHECK(true);
CREATE POLICY suscripcion_intentos_runtime ON cc_crm.suscripcion_intentos TO cc_operativo_runtime USING(true) WITH CHECK(true);
CREATE POLICY suscripcion_eventos_runtime ON cc_crm.suscripcion_eventos TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT ON cc_crm.crm_correos TO cc_contact_mail;
GRANT UPDATE(estado,error_codigo,actualizado_en,aceptado_en,disponible_en) ON cc_crm.crm_correos TO cc_contact_mail;
CREATE POLICY crm_correos_edge ON cc_crm.crm_correos TO cc_contact_mail USING(true) WITH CHECK(estado IN ('enviando','aceptado','reintentar','ambiguo','fallido','bloqueado','cancelado'));
