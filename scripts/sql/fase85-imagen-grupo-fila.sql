-- Ensayo nuevo: imagen opcional de familia. No modifica Auth, staging o permisos.
ALTER TABLE cc_catalogo.grupos_filas_gama ADD COLUMN imagen varchar(2048);
