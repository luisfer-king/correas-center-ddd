-- Proyecto autorizado: waeagbxknzkygvhpijcq. Solo infraestructura privada de Auth.
-- Sin contraseñas en migraciones. LOGIN se provisiona fuera del repositorio.
DO $$ BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname='cc_auth_backend') THEN
    CREATE ROLE cc_auth_backend NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOBYPASSRLS;
  END IF;
  IF EXISTS (SELECT FROM pg_roles WHERE rolname='cc_auth_backend' AND (rolsuper OR rolbypassrls OR rolcreatedb OR rolcreaterole)) THEN
    RAISE EXCEPTION 'Rol backend incompatible';
  END IF;
END $$;
GRANT USAGE ON SCHEMA cc_iam TO cc_auth_backend;
GRANT SELECT, INSERT, UPDATE ON cc_iam.identidades TO cc_auth_backend;
CREATE POLICY backend_identidades ON cc_iam.identidades
  TO cc_auth_backend USING (true) WITH CHECK (true);
-- Estas funciones privadas encapsulan solo las dos comprobaciones necesarias.
-- SECURITY DEFINER justificado para leer Auth con RLS sin conceder lectura de hashes/tablas.
-- No son RPC públicas: sin USAGE ni EXECUTE para PUBLIC o los roles de la Data API.
CREATE FUNCTION cc_iam.sesion_vigente(p_sesion uuid, p_usuario uuid) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT EXISTS (SELECT 1 FROM auth.sessions s
    JOIN auth.users u ON u.id=s.user_id JOIN cc_iam.identidades i ON i.auth_user_id=u.id
    WHERE s.id=p_sesion AND s.user_id=p_usuario AND i.usuario_id=u.id
      AND (s.not_after IS NULL OR s.not_after>now()) AND u.deleted_at IS NULL
      AND (u.banned_until IS NULL OR u.banned_until<=now()));
$$;
CREATE FUNCTION cc_iam.hash_coincide(p_usuario uuid, p_hash text) RETURNS boolean
LANGUAGE sql STABLE SECURITY DEFINER SET search_path = '' AS $$
  SELECT EXISTS (SELECT 1 FROM auth.users u JOIN cc_iam.identidades i ON i.auth_user_id=u.id
    WHERE u.id=p_usuario AND i.usuario_id=u.id AND u.encrypted_password=p_hash);
$$;
REVOKE ALL ON FUNCTION cc_iam.sesion_vigente(uuid,uuid), cc_iam.hash_coincide(uuid,text)
  FROM PUBLIC, anon, authenticated, service_role;
GRANT EXECUTE ON FUNCTION cc_iam.sesion_vigente(uuid,uuid), cc_iam.hash_coincide(uuid,text) TO cc_auth_backend;
REVOKE ALL ON SCHEMA cc_stage, cc_stage_auth, cc_iam FROM anon, authenticated, service_role;
ALTER DEFAULT PRIVILEGES IN SCHEMA cc_iam REVOKE EXECUTE ON FUNCTIONS FROM PUBLIC;
