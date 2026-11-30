-- Únicamente para la BD local. No ejecutar contra Supabase administrado.
DO $$ BEGIN
  IF EXISTS (SELECT 1 FROM information_schema.columns WHERE table_schema='auth' AND table_name='users' AND column_name='instance_id') THEN
    RAISE EXCEPTION 'Esta migración es local, no para Supabase Auth';
  END IF;
END $$;
CREATE TABLE public.iam_identidades_auth (
  usuario_id uuid PRIMARY KEY REFERENCES auth.users(id),
  auth_user_id uuid NOT NULL UNIQUE,
  proyecto text NOT NULL DEFAULT 'waeagbxknzkygvhpijcq',
  pendiente boolean NOT NULL DEFAULT true,
  sincronizar_clave boolean NOT NULL DEFAULT true,
  version integer NOT NULL DEFAULT 1,
  actualizado_en timestamptz NOT NULL DEFAULT now(),
  CONSTRAINT iam_identidad_uuid_estable CHECK (usuario_id=auth_user_id),
  CONSTRAINT iam_identidad_proyecto CHECK (proyecto='waeagbxknzkygvhpijcq')
);
