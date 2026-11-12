import { readdir } from 'node:fs/promises';
import { join, relative, extname } from 'node:path';
const rootFiles=new Set(['app.cjs','compat.cjs','comprobar-conexion.cjs','package.json','package-lock.json','DEPLOY.md','FILES.json']);
const publicExtensions=new Set(['.html','.js','.css','.svg','.png','.jpg','.jpeg','.webp','.avif','.gif','.ico','.woff','.woff2','.ttf']);
export async function auditarPaquete(target) {
 const files=[];
 async function walk(dir) {
  for(const entry of await readdir(dir,{withFileTypes:true})) {
   const full=join(dir,entry.name),rel=relative(target,full).replaceAll('\\','/');
   if(entry.isSymbolicLink()) throw new Error('Enlace no permitido: '+rel);
   if((/(^|\/)\./.test(rel)&&rel!=='public/.htaccess')||/\.(sql|dump|log|pem|key|pfx|p12|crt|cer|der|map|ts|tsx)$/i.test(rel)||/(^|\/)(backup|tests?|node_modules)(\/|$)/i.test(rel)) throw new Error('Ruta privada o inesperada: '+rel);
   if(entry.isDirectory()) {
    if(!['server','public'].some(p=>rel===p||rel.startsWith(p+'/'))) throw new Error('Directorio imprevisto: '+rel);
    await walk(full);continue;
   }
   if(!entry.isFile()) throw new Error('Archivo especial: '+rel);
   if(!rel.includes('/')&&!rootFiles.has(rel)) throw new Error('Archivo raíz imprevisto: '+rel);
   if(rel.startsWith('server/')&&extname(rel)!=='.js'&&rel!=='server/web/index.html') throw new Error('Backend sin compilar: '+rel);
   if(rel==='public/index.html') throw new Error('La plantilla HTML debe quedar en server/web/index.html, fuera de public');
   if(rel.startsWith('public/')&&!['public/robots.txt','public/.htaccess'].includes(rel)&&!publicExtensions.has(extname(rel).toLowerCase())) throw new Error('Recurso público no autorizado: '+rel);
   files.push(rel);
  }
 }
 await walk(target);return files.sort();
}
// Vite may follow input links when copying public: reject them before copying.
export async function auditarPublicOrigen(dir,raiz=dir) {
 for(const entry of await readdir(dir,{withFileTypes:true})) {
  const rel=relative(raiz,join(dir,entry.name)).replaceAll('\\','/');
  if(entry.isSymbolicLink()||(entry.name.startsWith('.')&&rel!=='.htaccess')) throw new Error('Entrada pública oculta/enlazada');
  if(entry.isDirectory()) await auditarPublicOrigen(join(dir,entry.name),raiz);
  else if(!entry.isFile()||(!publicExtensions.has(extname(entry.name).toLowerCase())&&!['robots.txt','.htaccess'].includes(rel))) throw new Error('Recurso público no autorizado');
 }
}
