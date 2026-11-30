// Solo lectura. Compara el dump autorizado, la BD local y staging sin importar datos.
import { readFileSync } from 'node:fs'
import { parseEnv } from 'node:util'
import pg from 'pg'
import { configurarAuth, entornoAuth } from '../src/backend/contexts/identity-access-management/infrastructure/configuracion-auth.js'

const env = { ...parseEnv(readFileSync('.env','utf8')), ...process.env }
if (!env.DATABASE_URL || !['localhost','127.0.0.1','[::1]'].includes(new URL(env.DATABASE_URL).hostname)) throw new Error('Se requiere BD local')
const config = configurarAuth({ ...entornoAuth(), IAM_AUTH_PROVIDER:'supabase' })!
const local = new pg.Client({ connectionString: env.DATABASE_URL })
const remote = new pg.Client({ connectionString: config.databaseUrl, ssl: { ca:config.ca, rejectUnauthorized:true }, connectionTimeoutMillis:15000 })
const dump = readFileSync('docs/dump-correas_center-202610151551.sql','utf8')
const unescape = (v: string) => v.replace(/\\([0-7]{1,3}|[bfnrtv\\])/g, (_m, c: string) => {
    const chars: Record<string,string> = { b:'\b',f:'\f',n:'\n',r:'\r',t:'\t',v:'\v','\\':'\\' }
    return chars[c] ?? String.fromCharCode(parseInt(c,8))
})
const tables: { schema:string; table:string; columns:string[]; rows:(string|null)[][] }[] = []
let current: typeof tables[number] | undefined
for (const line of dump.split(/\r?\n/)) {
    const match = /^COPY (auth|public)\.([a-z_]+) \(([^)]+)\) FROM stdin;$/.exec(line)
    if (match) { current={schema:match[1],table:match[2],columns:match[3].split(', '),rows:[]};tables.push(current) }
    else if (line==='\\.') current=undefined
    else if(current) current.rows.push(line.split('\t').map(v=>v==='\\N'?null:unescape(v)))
}
try {
    await local.connect(); await remote.connect()
    for(const c of [local,remote]) { await c.query('BEGIN READ ONLY'); await c.query("SET LOCAL TIME ZONE 'UTC'") }
    const results=[]
    for(const t of tables) {
        const name=`${t.schema}.${t.table}`, target=`${t.schema==='auth'?'cc_stage_auth':'cc_stage'}.${t.table}`
        const meta=await local.query('SELECT column_name,data_type FROM information_schema.columns WHERE table_schema=$1 AND table_name=$2 ORDER BY ordinal_position',[t.schema,t.table])
        const objects=t.rows.map(row=>Object.fromEntries(t.columns.map((key,i)=>[key,row[i]!==null&&meta.rows.find(v=>v.column_name===key)?.data_type==='jsonb'?JSON.parse(row[i]!):row[i]])))
        const agg="count(*)::int AS n, md5(coalesce(string_agg(md5(to_jsonb(t)::text),'' ORDER BY md5(to_jsonb(t)::text)),'')) AS hash"
        const original=await local.query(`SELECT ${agg} FROM jsonb_populate_recordset(NULL::${name},$1::jsonb) t`,[JSON.stringify(objects)])
        const now=await local.query(`SELECT ${agg} FROM ${name} t`)
        const stage=await remote.query(`SELECT ${agg} FROM ${target} t`)
        results.push({tabla:name,filasDump:original.rows[0].n,filasLocal:now.rows[0].n,filasStaging:stage.rows[0].n,
            localIgualDump:original.rows[0].hash===now.rows[0].hash,stagingIgualDump:original.rows[0].hash===stage.rows[0].hash})
    }
    console.log(JSON.stringify({tablas:results.length,filasDump:results.reduce((n,v)=>n+v.filasDump,0),
        igualesLocal:results.filter(v=>v.localIgualDump).length,igualesStaging:results.filter(v=>v.stagingIgualDump).length,
        diferencias:results.filter(v=>!v.localIgualDump||!v.stagingIgualDump)},null,2))
} catch { console.error('No se pudo completar comparación de solo lectura; no se modificaron datos.'); process.exitCode=1 }
finally { for(const c of [local,remote]) {await c.query('ROLLBACK').catch(()=>{});await c.end().catch(()=>{})} }
