import {readFileSync,writeFileSync}from'node:fs'
import{destinoTabla45,nombreTabla45,esquemasOperativos}from'./operativo-mapeo.js'
const data=JSON.parse(readFileSync('backup/fase45/corte.json','utf8'))
const seq=JSON.parse(readFileSync('backup/fase45/secuencias.json','utf8'))
const map=new Map<string,string>()
for(const t of data.data)if(t.table_name!=='iam_identidades_auth')map.set(t.table_schema+'.'+t.table_name,destinoTabla45(t.table_name)+'.'+nombreTabla45(t.table_name))
for(const s of seq)if(s.owner)map.set(s.schemaname+'.'+s.sequencename,destinoTabla45(s.owner.tabla)+'.'+s.sequencename)
let source=readFileSync('backup/fase45/estructura.sql','utf8')
if(/CREATE (FUNCTION|TRIGGER|VIEW|EXTENSION)/.test(source))throw Error('Revisar DDL adicional manualmente')
source=source.split('\n').filter(x=>!/^--|^\\/.test(x)).join('\n')
source=source.replace(/\bpublic\.(enum_\w+)/g,'cc_comun.$1')
for(const [from,to]of [...map].sort((a,b)=>b[0].length-a[0].length))source=source.replace(new RegExp('\\b'+from.replace('.','\\.')+'\\b','g'),to)
const ddl=source.split(';').map(s=>s.trim()).filter(s=>s&&!/^(SET |SELECT |CREATE SCHEMA |COMMENT ON SCHEMA)/.test(s))
if(ddl.some(s=>/\b(auth|public)\./.test(s)))throw Error('Referencia al origen sin mapear')
const fk=ddl.filter(s=>s.includes('FOREIGN KEY')),base=ddl.filter(s=>!s.includes('FOREIGN KEY'))
const header=esquemasOperativos.filter(x=>x!=='cc_iam').map(s=>`CREATE SCHEMA ${s};`).join('\n')
const close=esquemasOperativos.map(s=>`REVOKE ALL ON SCHEMA ${s} FROM PUBLIC,anon,authenticated,service_role;`).join('\n')
const extra=`
ALTER TABLE cc_iam.identidades ADD COLUMN proyecto text NOT NULL DEFAULT 'waeagbxknzkygvhpijcq', ADD COLUMN pendiente boolean NOT NULL DEFAULT true, ADD COLUMN sincronizar_clave boolean NOT NULL DEFAULT true, ADD COLUMN version integer NOT NULL DEFAULT 1, ADD COLUMN actualizado_en timestamptz NOT NULL DEFAULT now();
ALTER TABLE cc_iam.identidades ALTER COLUMN origen SET DEFAULT 'desarrollo';
CREATE TABLE cc_iam.sesiones_historicas (LIKE cc_iam.sesiones INCLUDING ALL);
CREATE TABLE cc_iam.evidencias_prueba (tabla text NOT NULL, clave text NOT NULL, datos jsonb NOT NULL, PRIMARY KEY(tabla,clave));
CREATE TABLE cc_iam.lotes_migracion (id text PRIMARY KEY, corte timestamptz NOT NULL, sha256 text NOT NULL, resumen jsonb NOT NULL, creado_en timestamptz NOT NULL DEFAULT now());
CREATE ROLE cc_operativo_runtime NOLOGIN NOSUPERUSER NOCREATEDB NOCREATEROLE NOINHERIT NOBYPASSRLS;
`
let security=''
for(const t of data.data)if(t.table_name!=='iam_identidades_auth')security+=`ALTER TABLE ${map.get(t.table_schema+'.'+t.table_name)} ENABLE ROW LEVEL SECURITY;\n`
for(const t of ['sesiones_historicas','evidencias_prueba','lotes_migracion'])security+=`ALTER TABLE cc_iam.${t} ENABLE ROW LEVEL SECURITY;\n`
security+=esquemasOperativos.map(s=>`REVOKE ALL ON ALL TABLES IN SCHEMA ${s} FROM PUBLIC,anon,authenticated,service_role;\nREVOKE ALL ON ALL SEQUENCES IN SCHEMA ${s} FROM PUBLIC,anon,authenticated,service_role;`).join('\n')
writeFileSync('scripts/sql/fase5-entrega45-estructura.sql',header+'\n'+close+'\n'+base.join(';\n\n')+';\n'+extra+security)
let grants=esquemasOperativos.map(s=>`GRANT USAGE ON SCHEMA ${s} TO cc_operativo_runtime;\nGRANT USAGE ON ALL TYPES IN SCHEMA ${s} TO cc_operativo_runtime;`).join('\n')
// PostgreSQL types grant uses individual TYPE syntax, not ALL TYPES.
grants=grants.replace(/^GRANT USAGE ON ALL TYPES IN SCHEMA.*\n?/gm,'')
for(const t of data.data)if(!['iam_identidades_auth','sesiones'].includes(t.table_name)){
 const name=map.get(t.table_schema+'.'+t.table_name)!
 grants+=`\nGRANT ${t.table_name==='auditoria'?'SELECT,INSERT':'SELECT,INSERT,UPDATE,DELETE'} ON ${name} TO cc_operativo_runtime;\nCREATE POLICY operativo_backend ON ${name} TO cc_operativo_runtime USING(true) WITH CHECK(true);`
}
grants+=`\nGRANT SELECT,INSERT,UPDATE,DELETE ON cc_iam.sesiones TO cc_operativo_runtime;
CREATE POLICY operativo_backend ON cc_iam.sesiones TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT SELECT,INSERT,UPDATE ON cc_iam.identidades TO cc_operativo_runtime;
CREATE POLICY operativo_runtime ON cc_iam.identidades TO cc_operativo_runtime USING(true) WITH CHECK(true);
GRANT EXECUTE ON FUNCTION cc_iam.sesion_vigente(uuid,uuid),cc_iam.hash_coincide(uuid,text) TO cc_operativo_runtime;\n`
grants+=esquemasOperativos.map(s=>`GRANT USAGE,SELECT ON ALL SEQUENCES IN SCHEMA ${s} TO cc_operativo_runtime;`).join('\n')
writeFileSync('scripts/sql/fase5-entrega45-relaciones-privilegios.sql',fk.join(';\n\n')+';\n'+grants)
let schema=readFileSync('prisma/schema.prisma','utf8').replace('generated/prisma"','generated/prisma-operativo"').replace('schemas  = ["auth", "public"]','schemas  = ["cc_iam", "cc_catalogo", "cc_cms", "cc_crm", "cc_comun"]')
schema=schema.replace(/(model|enum)\s+(\w+)\s*\{[\s\S]*?\n\}/g,(block,kind)=>{
 const tabla=block.match(/@@map\("([^"]+)"\)/)?.[1];if(!tabla)throw Error('Modelo sin mapa')
 const target=kind==='enum'?'cc_comun':destinoTabla45(tabla)
 block=block.replace(/@@schema\("(?:public|auth)"\)/,'@@schema("'+target+'")')
 if(tabla==='users')block=block.replace('@@map("users")','@@map("cuentas")')
 if(tabla==='iam_identidades_auth')block=block.replace('@@map("iam_identidades_auth")','@@map("identidades")').replace('authUserId      String','authUserId      String?')
 return block
})
writeFileSync('prisma/schema.operativo.prisma',schema)
console.log(JSON.stringify({tablasNuevas:data.data.length-1,relaciones:fk.length,ddlBytes:readFileSync('scripts/sql/fase5-entrega45-estructura.sql').length}))
