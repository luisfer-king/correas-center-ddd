-- Solo la BD local del proyecto; no cambia tablas, estados ni propietarios.
DO $$ BEGIN
  IF NOT EXISTS (SELECT FROM pg_roles WHERE rolname='cc_backend_runtime') THEN
    CREATE ROLE cc_backend_runtime NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOBYPASSRLS;
  END IF;
  IF EXISTS (SELECT FROM pg_roles WHERE rolname='cc_backend_runtime' AND (rolsuper OR rolbypassrls OR rolcreatedb OR rolcreaterole)) THEN
    RAISE EXCEPTION 'Rol runtime incompatible';
  END IF;
  EXECUTE format('GRANT CONNECT ON DATABASE %I TO cc_backend_runtime', current_database());
END $$;
GRANT USAGE ON SCHEMA public, auth TO cc_backend_runtime;
GRANT SELECT, INSERT, UPDATE, DELETE ON ALL TABLES IN SCHEMA public, auth TO cc_backend_runtime;
GRANT USAGE, SELECT ON ALL SEQUENCES IN SCHEMA public, auth TO cc_backend_runtime;
REVOKE ALL ON public._prisma_migrations FROM cc_backend_runtime;
REVOKE UPDATE, DELETE, TRUNCATE ON public.auditoria FROM cc_backend_runtime;
-- Tablas futuras no heredan acceso: revisar grants explícitamente tras cada migración.
