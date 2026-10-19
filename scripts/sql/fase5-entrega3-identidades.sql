-- Aplicar mediante migración únicamente en waeagbxknzkygvhpijcq.
-- No cambia cc_stage, cc_stage_auth ni el esquema auth administrado.
CREATE SCHEMA cc_iam;
REVOKE ALL ON SCHEMA cc_iam FROM PUBLIC, anon, authenticated, service_role;
CREATE TABLE cc_iam.identidades (
  usuario_id uuid PRIMARY KEY,
  auth_user_id uuid UNIQUE REFERENCES auth.users(id) ON DELETE RESTRICT,
  origen text NOT NULL CHECK (origen IN ('historico','desarrollo')),
  creado_en timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT identidad_uuid_estable CHECK (auth_user_id IS NULL OR auth_user_id=usuario_id)
);
ALTER TABLE cc_iam.identidades ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON cc_iam.identidades FROM PUBLIC, anon, authenticated, service_role;
INSERT INTO cc_iam.identidades(usuario_id,origen)
SELECT u.id,'historico' FROM cc_stage_auth.users u
JOIN cc_stage.perfiles p ON p.id=u.id;
