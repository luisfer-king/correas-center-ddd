// PostgreSQL efímero real (PGlite). Nunca abre .env ni se conecta al ensayo compartido.
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { PGlite } from '@electric-sql/pglite'
import { PGLiteSocketServer } from '@electric-sql/pglite-socket'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../../src/backend/generated/prisma-operativo/client.ts'
import { lecturaActual, lecturaRpc } from './adaptadores.ts'
import { EmpresaNoPublicada } from '../../src/backend/shared/application/lectura-publica.ts'

const mem = new PGlite(); let socket, db, pruebas = 0
try {
    await mem.exec(`CREATE ROLE anon; CREATE ROLE authenticated; CREATE ROLE service_role;
      CREATE ROLE cc_operativo_runtime; CREATE SCHEMA cc_catalogo; CREATE SCHEMA cc_cms; CREATE SCHEMA cc_crm; CREATE SCHEMA cc_comun;`)
    const ddl = await readFile('scripts/sql/fase5-entrega45-estructura.sql', 'utf8')
    for (const m of ddl.matchAll(/CREATE TYPE cc_comun\.[\s\S]*?\n\);/g)) await mem.exec(m[0])
    const tablas = ['cc_crm.empresas', 'cc_catalogo.productos', 'cc_catalogo.categorias', 'cc_catalogo.marcas', 'cc_catalogo.producto_marca', 'cc_catalogo.categoria_atributo', 'cc_catalogo.atributos_tecnico', 'cc_catalogo.tipo_atributo', 'cc_cms.menus']
    for (const tabla of tablas) {
        const def = ddl.match(new RegExp('CREATE TABLE ' + tabla.replace('.', '\\.') + ' \\([\\s\\S]*?\\n\\);'))?.[0]
        assert.ok(def, tabla); await mem.exec(def)
        await mem.exec(`ALTER TABLE ${tabla} ENABLE ROW LEVEL SECURITY; REVOKE ALL ON ${tabla} FROM PUBLIC,anon,authenticated;`)
    }
    await mem.exec(`CREATE TABLE cc_catalogo.categoria_marca(id bigint, categoria_id bigint, producto_id bigint,marca_id bigint,estado cc_comun.enum_estado,orden integer); ALTER TABLE cc_catalogo.categoria_marca ENABLE ROW LEVEL SECURITY;
      INSERT INTO cc_crm.empresas(id,nombre) VALUES(1,'SINTETICO H1'),(2,'NO PUBLICABLE H1');
      INSERT INTO cc_catalogo.productos(id,empresa_id,nombre,slug) VALUES(1,1,'SINTETICO H1','prueba'),(2,2,'OTRA EMPRESA','otra'),(3,1,'OCULTO CMS','oculto');
      INSERT INTO cc_catalogo.categorias(id,producto_id,nombre,slug,orden) SELECT n,1,'SINTETICO '||n,'prueba/categoria-'||n,n/3 FROM generate_series(1,135)n;
      INSERT INTO cc_catalogo.categorias(id,producto_id,nombre,slug) VALUES(200,2,'AJENO','ajeno'),(201,3,'OCULTO','oculto/categoria');
      UPDATE cc_catalogo.categorias SET estado='inactivo' WHERE id=2;
      UPDATE cc_catalogo.categorias SET eliminado_en=now() WHERE id=3;
      INSERT INTO cc_cms.menus(id,empresa_id,grupo,tipo_registro,registro_id,ruta,mostrar,cargar_submenu) VALUES(1,1,'producto','producto',1,'/products/prueba',true,'activo');
      INSERT INTO cc_catalogo.marcas(id,nombre,slug) VALUES(1,'MARCA SINTETICA','marca'),(2,'MARCA NO ASIGNADA','no-asignada'),(3,'MARCA INACTIVA','inactiva');
      UPDATE cc_catalogo.marcas SET estado='inactivo' WHERE id=3;
      INSERT INTO cc_catalogo.producto_marca(id,producto_id,marca_id) VALUES(1,1,1),(2,1,2),(3,1,3);
      INSERT INTO cc_catalogo.categoria_marca VALUES(1,1,1,1,'activo',0),(2,1,1,3,'activo',0);
      INSERT INTO cc_catalogo.tipo_atributo(id,nombre,slug,permite_valor_numerico) VALUES(1,'MEDIDA','medida',true);
      INSERT INTO cc_catalogo.atributos_tecnico(id,tipo_atributo_id,nombre,valor_numerico,unidad_medida) VALUES(1,1,'DIMENSION',12.500,'mm');
      INSERT INTO cc_catalogo.categoria_atributo(id,categoria_id,atributo_id,tipo_dato,valor_personalizado) VALUES(1,1,1,'numero',NULL),(2,201,1,'numero',999);
      REVOKE ALL ON SCHEMA cc_catalogo,cc_cms,cc_crm,cc_comun FROM PUBLIC,anon,authenticated;`)
    const sql = await readFile('pilots/h1/categorias-v1.sql', 'utf8')
    await mem.exec('BEGIN;'+sql+'COMMIT;')
    socket = new PGLiteSocketServer({ db: mem, host: '127.0.0.1', port: 0, maxConnections: 1 }); await socket.start()
    const addr = socket.getServerConn(), connectionString = addr.startsWith('postgres') ? addr : 'postgresql://postgres:postgres@' + addr + '/postgres'
    db = new PrismaClient({ adapter: new PrismaPg({ connectionString, max: 1 }) })
    const actual = lecturaActual(db), rpc = lecturaRpc(db)
    for (const p of [{ limite: 100, desplazamiento: 0 }, { limite: 3, desplazamiento: 1 }, { limite: 100, desplazamiento: 100 }, { limite: 4, desplazamiento: 9999 }, { limite: 5, desplazamiento: 0, q: 'SINTETICO 13' }, { limite: 10, desplazamiento: 0, q: '__' }, { limite: 5, desplazamiento: 0, productoSlug: 'prueba', slug: 'categoria-1' }, { limite: 5, desplazamiento: 0, productoSlug: 'oculto', slug: 'categoria' }, { limite: 5, desplazamiento: 0, slug: 'no-existe' }]) {
        assert.deepEqual(await rpc(p), await actual(p)); pruebas++
    }
    const categoria = (await rpc({ limite: 1, desplazamiento: 0 })).items[0]
    assert.deepEqual(categoria.marcas.map(m => m.id), ['1']); assert.equal(categoria.atributos[0].valor, '12.5'); pruebas += 2
    for (const n of ['0','-0.0000001','0.0000009999','0.000001','1000000000000000000000','1234567890123456789012.345','-125.500']) {
        await mem.query('UPDATE cc_catalogo.categoria_atributo SET valor_personalizado=$1 WHERE id=1', [n])
        assert.deepEqual(await rpc({ limite: 1, desplazamiento: 0 }), await actual({ limite: 1, desplazamiento: 0 })); pruebas++
    }
    for (const campo of ['texto','booleano']) {
        await mem.query('UPDATE cc_catalogo.categoria_atributo SET tipo_dato=$1,valor_personalizado=NULL,valor_texto=$2,valor_booleano=$3 WHERE id=1', [campo,campo==='texto'?'SINTETICO < > ñ':null,campo==='booleano'?false:null])
        assert.deepEqual(await rpc({ limite: 1, desplazamiento: 0 }), await actual({ limite: 1, desplazamiento: 0 })); pruebas++
        await mem.query('UPDATE cc_catalogo.atributos_tecnico SET tipo_dato=$1,valor_numerico=NULL WHERE id=1', [campo])
        assert.deepEqual(await rpc({ limite: 1, desplazamiento: 0 }), await actual({ limite: 1, desplazamiento: 0 })); pruebas++
    }
    // Escrituras únicamente sobre fixture efímero: invalidación, estados y publicación.
    for (const mutation of ["UPDATE cc_catalogo.categorias SET nombre='EDICION H1' WHERE id=1", "UPDATE cc_catalogo.producto_marca SET estado='inactivo' WHERE id=1", "UPDATE cc_cms.menus SET cargar_submenu='inactivo' WHERE id=1", "UPDATE cc_catalogo.productos SET estado='inactivo' WHERE id=1"]) {
        await mem.exec(mutation); assert.deepEqual(await rpc({ limite: 100, desplazamiento: 0 }), await actual({ limite: 100, desplazamiento: 0 })); pruebas++
    }
    // Una función SECURITY DEFINER no habilita SELECT/UPDATE de tablas a roles clientes.
    for (const role of ['anon','authenticated']) {
        await mem.exec(`SET ROLE ${role}`)
        await mem.query('SELECT public.cc_h1_categorias_v1($1::jsonb)', ['{}']); pruebas++
        for (const query of ['SELECT * FROM cc_catalogo.categorias', "UPDATE cc_catalogo.categorias SET nombre='NO' WHERE id=1", 'SELECT * FROM cc_cms.menus']) { await assert.rejects(mem.exec(query), /permission denied/); pruebas++ }
        for (const p of [null, [], { empresa: 2 }, { limite: 101 }, { limite: null }, { desplazamiento: -1 }, { limite: 1.5 }, { q: '' }, { q: '  ' }, { q: 42 }, { slug: '../x' }, { productoSlug: 'a/b' }]) {
            await assert.rejects(mem.query('SELECT public.cc_h1_categorias_v1($1::jsonb)', [JSON.stringify(p)]), e => e.code === 'PT400'); pruebas++
        }
        await mem.exec('RESET ROLE')
    }
    await mem.exec("UPDATE cc_crm.empresas SET estado='inactivo' WHERE id=1")
    await assert.rejects(rpc({ limite: 1, desplazamiento: 0 }), e => e instanceof EmpresaNoPublicada); pruebas++
    await db.$disconnect(); db = undefined; await socket.stop(); socket = undefined
    await mem.exec('BEGIN;'+await readFile('pilots/h1/revertir.sql','utf8')+'COMMIT;')
    assert.equal((await mem.query("SELECT count(*)::int n FROM cc_catalogo.categorias")).rows[0].n,137); pruebas++
    console.log(JSON.stringify({ entorno: 'PostgreSQL PGlite aislado; fixtures propios no remotos', comprobaciones: pruebas, equivalencia: true, roles: ['anon','authenticated'], cambiosCompartidos: 0, reversion: true }))
} finally { await db?.$disconnect(); await socket?.stop(); await mem.close() }
