-- No se habilitan trabajos ni sesiones: son datos de evidencia en un cluster aislado.
DO $validacion$
BEGIN
  IF EXISTS (
    SELECT 1 FROM pg_constraint c JOIN pg_namespace n ON n.oid=c.connamespace
    WHERE c.contype='f' AND n.nspname IN ('cc_iam','cc_catalogo','cc_cms','cc_crm')
      AND NOT c.convalidated
  ) THEN
    RAISE EXCEPTION 'Quedan claves foráneas operativas sin validar';
  END IF;
  IF EXISTS (SELECT 1 FROM pg_roles WHERE rolname IN ('cc_operativo_runtime','cc_auth_backend')
      AND (rolsuper OR rolbypassrls OR rolcreatedb OR rolcreaterole OR rolcanlogin)) THEN
    RAISE EXCEPTION 'Roles de ejecución restaurados fuera de su ámbito aislado';
  END IF;
END
$validacion$;
