-- Solo objetos H1; no datos ni restauración. Antes, detener únicamente consumidor piloto.
SET LOCAL lock_timeout='3s';
DROP FUNCTION public.cc_h1_categorias_v1(jsonb);
DROP FUNCTION cc_h1.decimal_v1(numeric);
DROP POLICY h1_lectura ON cc_crm.empresas;
DROP POLICY h1_lectura ON cc_catalogo.productos;
DROP POLICY h1_lectura ON cc_catalogo.categorias;
DROP POLICY h1_lectura ON cc_catalogo.marcas;
DROP POLICY h1_lectura ON cc_catalogo.producto_marca;
DROP POLICY h1_lectura ON cc_catalogo.categoria_marca;
DROP POLICY h1_lectura ON cc_catalogo.categoria_atributo;
DROP POLICY h1_lectura ON cc_catalogo.atributos_tecnico;
DROP POLICY h1_lectura ON cc_catalogo.tipo_atributo;
DROP POLICY h1_lectura ON cc_cms.menus;
DROP SCHEMA cc_h1;
DROP OWNED BY cc_h1_reader;
DROP ROLE cc_h1_reader;
NOTIFY pgrst,'reload schema';
