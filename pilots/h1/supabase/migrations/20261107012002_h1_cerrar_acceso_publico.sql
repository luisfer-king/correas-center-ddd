-- C85-4 / H1: cierre autorizado del acceso público del piloto evaluado.
-- Destino exclusivo: ensayo waeagbxknzkygvhpijcq.
-- No reaplicar la migración de creación ni promover Node->RPC.
-- apply_migration ejecuta este archivo en una transacción.
SET LOCAL lock_timeout = '3s';

DO $pre$
BEGIN
  IF to_regprocedure('public.cc_h1_categorias_v1(jsonb)') IS NULL THEN
    RAISE EXCEPTION 'Falta la firma esperada de H1';
  END IF;
  IF (SELECT pg_get_userbyid(proowner) FROM pg_proc
      WHERE oid='public.cc_h1_categorias_v1(jsonb)'::regprocedure) <> 'cc_h1_reader' THEN
    RAISE EXCEPTION 'El propietario H1 cambió: revisar antes de modificar ACL';
  END IF;
  IF current_user <> 'postgres' OR EXISTS (
    SELECT 1 FROM pg_auth_members
    WHERE roleid=(SELECT oid FROM pg_roles WHERE rolname='cc_h1_reader')
      AND member=(SELECT oid FROM pg_roles WHERE rolname='postgres')
      AND grantor=(SELECT oid FROM pg_roles WHERE rolname='postgres')) THEN
    RAISE EXCEPTION 'Revisar identidad o membresía temporal del migrador';
  END IF;
  IF NOT has_function_privilege('cc_operativo_runtime',
      'public.cc_h1_categorias_v1(jsonb)', 'EXECUTE') THEN
    RAISE EXCEPTION 'Runtime sin acceso previo: no ampliar privilegios automáticamente';
  END IF;
END $pre$;

-- El grant original es del propietario NOLOGIN, no de postgres.
-- Membresía administrativa temporal propia; la fila de supabase_admin no se altera.
GRANT cc_h1_reader TO postgres WITH INHERIT FALSE, SET TRUE GRANTED BY postgres;
SET LOCAL ROLE cc_h1_reader;
REVOKE EXECUTE ON FUNCTION public.cc_h1_categorias_v1(jsonb)
  FROM PUBLIC, anon, authenticated;
RESET ROLE;
REVOKE cc_h1_reader FROM postgres GRANTED BY postgres;

DO $post$
BEGIN
  IF has_function_privilege('anon', 'public.cc_h1_categorias_v1(jsonb)', 'EXECUTE')
     OR has_function_privilege('authenticated', 'public.cc_h1_categorias_v1(jsonb)', 'EXECUTE') THEN
    RAISE EXCEPTION 'Permanece acceso efectivo público: revisar herencia sin ampliar el alcance';
  END IF;
  IF NOT has_function_privilege('cc_operativo_runtime',
      'public.cc_h1_categorias_v1(jsonb)', 'EXECUTE') THEN
    RAISE EXCEPTION 'Debe conservarse el acceso limitado del runtime';
  END IF;
END $post$;

NOTIFY pgrst, 'reload schema';
-- Reapertura futura solo con nueva autorización y migración; no hay GRANT automático.
