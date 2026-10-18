"""Lee un dump pg_dump plano de Correas Center; genera ensayo privado sin ejecutarlo.
Uso: python scripts/preparar-ensayo.py respaldo.sql carpeta_privada_salida
La salida contiene datos privados: nunca subirla a Git ni a httpdocs.
"""
import re,json,hashlib,sys
from pathlib import Path
if len(sys.argv)!=3: raise SystemExit('Uso: python preparar-ensayo.py respaldo.sql carpeta_privada_salida')
source=Path(sys.argv[1]); digest=hashlib.sha256(source.read_bytes()).hexdigest()
if digest!='70830070a65990bf455e891c3e34821a053409a92150d999cec44a8bab60bd00': raise SystemExit('Dump distinto al auditado: revisar perfil antes de convertir.')
s=source.read_text(encoding='utf-8');out=Path(sys.argv[2]);out.mkdir(parents=True,exist_ok=True)
blocks=[]
pat=r'^COPY ([\w.]+) \(([^\n]+)\) FROM stdin;\n(.*?)^\\\.$'
def unescape(v):
 if v==r'\N':return None
 return re.sub(r'\\([0-7]{1,3}|x[0-9a-fA-F]{1,2}|.)',lambda m: chr(int(m[1],8)) if re.fullmatch('[0-7]{1,3}',m[1]) else chr(int(m[1][1:],16)) if m[1].startswith('x') and len(m[1])>1 else {'b':'\b','f':'\f','n':'\n','r':'\r','t':'\t','v':'\v'}.get(m[1],m[1]),v)
def target(t):return t.replace('public.','cc_stage.').replace('auth.','cc_stage_auth.')
for m in re.finditer(pat,s,re.M|re.S):
 cols=m[2].split(', ');rows=[[unescape(v) for v in l.split('\t')] for l in m[3].splitlines()];assert all(len(r)==len(cols) for r in rows)
 blocks.append({'table':target(m[1]),'columns':cols,'rows':rows})
assert len(blocks)==40,'Se requieren los 40 bloques esperados; revisar cambios antes de continuar.'
s=re.sub(pat,'',s,flags=re.M|re.S)
s='\n'.join(l for l in s.splitlines() if not l.startswith(('--','\\')))
# Este perfil acepta exclusivamente DDL tabular de este proyecto; no funciones/código ejecutable.
statements=[x.strip() for x in s.split(';') if x.strip()];ddl=[];seq=[]
for q in statements:
 if q.startswith(('SET ','SELECT pg_catalog.set_config','CREATE SCHEMA ','ALTER SCHEMA ')) or re.search(r' OWNER TO ',q):continue
 if q.startswith('SELECT pg_catalog.setval'):seq.append(target(q)+';');continue
 if not q.startswith(('CREATE TYPE ','CREATE TABLE ','CREATE SEQUENCE ','CREATE UNIQUE INDEX ','CREATE INDEX ','ALTER TABLE ','ALTER SEQUENCE ')):raise ValueError('Sentencia no admitida: '+q[:70])
 ddl.append(target(q)+';')
security=[]
for schema in ['cc_stage','cc_stage_auth']:
 security += [f'REVOKE ALL ON SCHEMA {schema} FROM PUBLIC, anon, authenticated, service_role;',f'REVOKE ALL ON ALL TABLES IN SCHEMA {schema} FROM PUBLIC, anon, authenticated, service_role;',f'REVOKE ALL ON ALL SEQUENCES IN SCHEMA {schema} FROM PUBLIC, anon, authenticated, service_role;']
for b in blocks:security.append(f'ALTER TABLE {b["table"]} ENABLE ROW LEVEL SECURITY;')
# Estructura y relaciones desde el inicio. Los datos se cargan con orden topológico.
foreign=[]
for q in ddl:
 m=re.search(r'ALTER TABLE ONLY (\w+\.\w+)\s+ADD CONSTRAINT \w+ FOREIGN KEY .*? REFERENCES (\w+\.\w+)',q,re.S)
 if m:foreign.append((m[1],m[2]))
ordered=[];pending=blocks[:]
while pending:
 ready=[b for b in pending if all(parent in [x['table'] for x in ordered] or parent==b['table'] for child,parent in foreign if child==b['table'])]
 if not ready:raise ValueError('Dependencia circular requiere revisión')
 for b in ready:ordered.append(b);pending.remove(b)
header='CREATE SCHEMA cc_stage;\nCREATE SCHEMA cc_stage_auth;\n'
(out/'baseline.sql').write_text(header+'\n'.join(ddl+security),encoding='utf-8')
# Literales con standard_conforming_strings=on; escape simple no modifica contenido.
def literal(v):return 'NULL' if v is None else "'"+v.replace("'","''")+"'"
batches=[]
for b in ordered:
 for pos in range(0,len(b['rows']),60):
  chunk=b['rows'][pos:pos+60]
  batches.append({'table':b['table'],'count':len(chunk),'sql':"SET standard_conforming_strings=on;\nINSERT INTO "+b['table']+' ('+', '.join('"'+c+'"' for c in b['columns'])+') VALUES\n'+',\n'.join('('+','.join(literal(v) for v in row)+')' for row in chunk)+';'})
(out/'batches.json').write_text(json.dumps(batches,ensure_ascii=False),encoding='utf-8')
# Conserva avances de secuencia y corrige atrasos sin rebajar last_value.
fix=[]
for name,table,col in re.findall(r'ALTER SEQUENCE (\w+\.\w+) OWNED BY (\w+\.\w+)\.(\w+);','\n'.join(ddl)):
 fix.append(f"SELECT setval('{name}', GREATEST((SELECT last_value FROM {name}), COALESCE((SELECT max({col}) FROM {table}),0),1), (SELECT is_called FROM {name}) OR COALESCE((SELECT max({col}) FROM {table}) >= (SELECT last_value FROM {name}),false));")
(out/'secuencias.sql').write_text('\n'.join(seq+fix),encoding='utf-8')
expected=[{'table':b['table'],'count':len(b['rows'])} for b in blocks]
(out/'conteos.json').write_text(json.dumps(expected,indent=2),encoding='utf-8')
(out/'verificar.sql').write_text('\nUNION ALL\n'.join(f"SELECT '{b['table']}' AS tabla, count(*) AS filas FROM {b['table']}" for b in blocks)+';',encoding='utf-8')
print(json.dumps({'tablas':len(blocks),'filas':sum(len(b['rows']) for b in blocks),'lotes':len(batches),'sha256_dump':hashlib.sha256(Path(sys.argv[1]).read_bytes()).hexdigest()}))
