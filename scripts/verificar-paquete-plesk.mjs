import { cp, mkdtemp, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { resolve, join, dirname } from 'node:path';
import { spawn } from 'node:child_process';
import { randomBytes } from 'node:crypto';
import { createServer } from 'node:net';
const source=resolve('release/plesk');
JSON.parse(await (await import('node:fs/promises')).readFile(join(source,'FILES.json'),'utf8'));
const isolated=await mkdtemp(join(tmpdir(),'cc-plesk-'));
await cp(source,isolated,{recursive:true});
const env=Object.fromEntries(Object.entries(process.env).filter(([key])=>/^(PATH|PATHEXT|SYSTEMROOT|WINDIR|TEMP|TMP|HOME|USERPROFILE|LOCALAPPDATA|APPDATA|COMSPEC)$/i.test(key)));
await writeFile(join(isolated,'npm-empty.conf'),'');
const run=async(args,extra={})=>new Promise((ok,bad)=>{const p=spawn(process.execPath,args,{cwd:isolated,env:{...env,...extra},stdio:'inherit'});p.once('error',bad);p.once('exit',code=>code===0?ok():bad(new Error('Comando de verificación falló')));});
await run([join(dirname(process.execPath),'node_modules/npm/bin/npm-cli.js'),'ci','--userconfig=./npm-empty.conf','--omit=dev','--no-audit','--no-fund','--registry=https://registry.npmjs.org','--fetch-retries=0','--fetch-timeout=20000']);
// All modules must resolve under isolated/node_modules; no NODE_PATH or inherited secrets.
await writeFile(join(isolated,'check.mjs'),`import {createRequire} from 'node:module'; import {readFileSync,realpathSync} from 'node:fs'; import {resolve,sep} from 'node:path'; const require=createRequire(import.meta.url); const p=JSON.parse(readFileSync('package.json')); for(const name of Object.keys(p.dependencies)){const path=realpathSync(require.resolve(name)); if(!path.startsWith(resolve('node_modules')+sep)) throw new Error('Dependencia externa');} console.log('Resolución aislada: correcta');`);
await run(['check.mjs']);
await writeFile(join(isolated,'sin-red.mjs'), "import {Socket} from 'node:net'; import {syncBuiltinESMExports} from 'node:module'; Socket.prototype.connect=function(){console.error('Conexión saliente prohibida en prueba aislada');process.exit(91)};syncBuiltinESMExports();");
async function freePort(){const s=createServer();await new Promise(r=>s.listen(0,'127.0.0.1',r));const port=s.address().port;await new Promise(r=>s.close(r));return port;}
async function start(entry,port,extra={}) {
 let output=''; const p=spawn(process.execPath,['--import','./sin-red.mjs',entry],{cwd:isolated,env:{...env,API_PORT:String(port),...extra},stdio:['pipe','pipe','pipe']});
 p.stdout.on('data',d=>{output+=d});p.stderr.on('data',d=>{output+=d});
 let ready=false;
 try { for(let i=0;i<160;i++){ if(p.exitCode!==null) throw new Error('Inicio fallido: '+output); try{const r=await fetch('http://127.0.0.1:'+port+'/api/health'); if(r.ok){const body=await r.json();if(entry==='compat.cjs'?body.ok===true&&body.modo==='compatibilidad':body.status==='ok'){ready=true;break}}}catch{} await new Promise(r=>setTimeout(r,250));} if(!ready) throw new Error('Sin health');
 console.log(entry+': HTTP real 200, sin conexión a BD');
 } finally { p.kill('SIGINT'); await new Promise((r,b)=>{if(p.exitCode!==null)return r(); const t=setTimeout(()=>b(new Error('Proceso propio pendiente de detener')),10000);p.once('exit',()=>{clearTimeout(t);r()});}); }
}
await start('compat.cjs',await freePort());
const apiPort=await freePort();
await start('app.cjs',apiPort,{NODE_ENV:'development',DATABASE_URL:'postgresql://synthetic:synthetic@127.0.0.1:1/synthetic',IAM_AUTH_PROVIDER:'local',IAM_JWT_SECRET_B64:randomBytes(32).toString('base64url'),IAM_JWT_ISSUER:'compat-local',IAM_JWT_AUDIENCE:'compat-local',PUBLIC_EMPRESA_ID:'1',PORTAL_ORIGIN:'http://localhost:'+apiPort});
await run(['--import','./sin-red.mjs','--input-type=module','-e',"import assert from 'node:assert/strict'; import {configurarAuth} from './server/backend/contexts/identity-access-management/infrastructure/configuracion-auth.js'; assert.throws(()=>configurarAuth({NODE_ENV:'production',IAM_AUTH_PROVIDER:'supabase'}),/solo para desarrollo/);"]);
await run([join(dirname(process.execPath),'node_modules/npm/bin/npm-cli.js'),'ls','--omit=dev','--all','--userconfig=./npm-empty.conf']);
console.log('Restricción production/Auth: rechazo conservado');
console.log('Instalación y dos arranques aislados completados. Carpeta temporal conservada: '+isolated);
