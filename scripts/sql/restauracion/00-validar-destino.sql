-- Este guard es obligatorio ANTES de ejecutar roles, objetos o datos del respaldo.
DO $guard$
BEGIN
  IF current_database() !~ '^cc_restore_[0-9]{8}_[a-f0-9]{8}$'
     OR inet_server_addr() IS DISTINCT FROM '127.0.0.1'::inet
     OR current_setting('cc.restauracion_aislada', true) IS DISTINCT FROM 'si'
     OR current_user <> 'cc_restore_admin'
     OR EXISTS (SELECT 1 FROM pg_namespace WHERE nspname = 'cc_catalogo') THEN
    RAISE EXCEPTION 'Destino de restauración no autorizado o no vacío';
  END IF;
END
$guard$;
