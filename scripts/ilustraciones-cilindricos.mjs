/** Esquemas originales de construcción. No fotografías ni planos dimensionales.
 * Referencias: catálogo Schaeffler HR1 aportado por propietario, imágenes02/03;
 * NSK Cylindrical Roller Bearings; Schaeffler SP1 NN30; sin copiar imágenes del catálogo.
 */
import{mkdirSync,writeFileSync,readFileSync}from'node:fs'
import{resolve,relative,isAbsolute}from'node:path'
import{createHash}from'node:crypto'
import sharp from'sharp'
const salida=resolve(process.argv.find(x=>x.startsWith('--salida='))?.slice(9)??'backup/fase85/cilindricos-imagenes-20261103/ilustraciones'),rel=relative(resolve('backup'),salida)
if(rel.startsWith('..')||isAbsolute(rel))throw Error('Salida privada fuera de backup no permitida')
mkdirSync(salida,{recursive:true})
const grupos=[
 {codigo:'nu-n',nombre:'Rodamientos libres',variantes:['NU','N']},
 {codigo:'nj',nombre:'Rodamientos de apoyo',variantes:['NJ']},
 {codigo:'nup',nombre:'Fijos con disco lateral',variantes:['NUP']},
 {codigo:'nj-hj',nombre:'Con anillo angular lateral',variantes:['NJ + HJ']},
 {codigo:'sl-una-hilera',nombre:'Series SL de una hilera',variantes:['SL18','SL19']},
 {codigo:'sl-dos-hileras',nombre:'Series SL de dos hileras',variantes:['SL02','SL1850','SL01','SL04…-PP']},
 {codigo:'nn30',nombre:'Serie NN',variantes:['NN30']},
]
const rect=(x,y,w,h,fill='url(#metal)',r=2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${fill}" stroke="#334155" stroke-width="2"/>`
function seccion(tipo){
 const doble=['SL02','SL1850','SL01','SL04…-PP','NN30'].includes(tipo),internos=['N','SL18','SL02','SL1850','SL01','SL04…-PP','NN30'].includes(tipo)?(doble?[36,134,232]:[36,232]):['NJ','NUP','NJ + HJ','SL19'].includes(tipo)?[36]:[],externos=['NU','NJ','NUP','NJ + HJ','SL19','SL01'].includes(tipo)?[36,232]:['SL18','SL1850'].includes(tipo)?[36]:[]
 let s=rect(36,20,214,28)+rect(36,110,tipo==='NUP'?190:214,32)
 for(const x of externos)s+=rect(x,47,14,30)
 for(const x of internos)s+=rect(x,83,14,28)
 const rollers=doble?[[57,72],[155,72]]:[[58,174]]
 for(const[x,w]of rollers)s+=rect(x,53,w,52,'url(#rodillo)',8)+`<path d="M ${x+8} 60 H ${x+w-8}" stroke="#fff" stroke-width="3" opacity=".8"/>`
 if(['NU','N','NJ','NUP','NJ + HJ','NN30'].includes(tipo))s+=doble?rect(132,73,18,13,'#d5aa65'):rect(132,74,20,12,'#d5aa65')
 if(tipo==='NUP')s+=rect(232,83,14,60,'#a5c6d8')
 if(tipo==='NJ + HJ')s+=`<path d="M 257 83 H 270 V 154 H 215 V 143 H 257 Z" fill="#a5c6d8" stroke="#334155" stroke-width="2"/>`
 if(['SL18','SL1850'].includes(tipo))s+=rect(240,48,5,27,'#94a3b8',0)
 if(['SL02','SL01','SL1850','SL04…-PP'].includes(tipo))s+=`<path d="M 141 20 V 48" stroke="#475569" stroke-width="2"/>`
 if(tipo==='SL02')s+=rect(138,48,6,15,'#94a3b8',0)
 if(tipo==='SL04…-PP')s+=rect(30,59,7,48,'#b91c1c',0)+rect(250,59,7,48,'#b91c1c',0)+`<path d="M 141 111 V 142 M 62 20 V 26 H 72 V 20 M 214 20 V 26 H 224 V 20" fill="none" stroke="#475569" stroke-width="2"/>`
 s+=`<path d="M 18 174 H 282" stroke="#94a3b8" stroke-dasharray="8 6"/>`
 return s
}
const resultados=[]
for(const g of grupos){const columnas=g.variantes.length>1?2:1,filas=Math.ceil(g.variantes.length/columnas),ancho=columnas*340+32,alto=filas*240+58
 let partes='';for(const[v,tipo]of g.variantes.entries()){const x=16+(v%columnas)*340,y=16+Math.floor(v/columnas)*240;partes+=`<g transform="translate(${x},${y})"><text x="150" y="25" text-anchor="middle" fill="#0f172a" font-size="28" font-weight="700">${tipo}</text><g transform="translate(0,44)">${seccion(tipo)}</g></g>`}
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${ancho}" height="${alto}" viewBox="0 0 ${ancho} ${alto}"><defs><linearGradient id="metal" x2="0" y2="1"><stop stop-color="#f1f5f9"/><stop offset="1" stop-color="#a7b4c5"/></linearGradient><linearGradient id="rodillo" x2="0" y2="1"><stop stop-color="#f8fafc"/><stop offset=".5" stop-color="#bdd2df"/><stop offset="1" stop-color="#7f9bab"/></linearGradient></defs><rect width="100%" height="100%" fill="white"/><g font-family="Arial,sans-serif">${partes}<text x="${ancho/2}" y="${alto-12}" text-anchor="middle" font-size="17" fill="#475569">Sección esquemática · Sin escala</text></g></svg>`
 const archivo=g.codigo+'-v1';writeFileSync(salida+'/'+archivo+'.svg',svg,{flag:'wx'});const png=await sharp(Buffer.from(svg)).resize({width:1200,withoutEnlargement:true}).png({compressionLevel:9}).toBuffer();writeFileSync(salida+'/'+archivo+'.png',png,{flag:'wx'});resultados.push({...g,archivo:archivo+'.png',bytes:png.length,sha256:createHash('sha256').update(png).digest('hex'),svgSha256:createHash('sha256').update(readFileSync(salida+'/'+archivo+'.svg')).digest('hex')})
}
writeFileSync(salida+'/manifest.json',JSON.stringify({origen:'Ilustraciones vectoriales originales rasterizadas mediante Sharp; no IA fotográfica ni imágenes de fabricante republicadas.',grupos:resultados},null,2),{flag:'wx'});console.log(JSON.stringify(resultados.map(g=>({codigo:g.codigo,bytes:g.bytes}))))
