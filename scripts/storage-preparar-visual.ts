/** Prepara solo fixtures nuevas para revisión humana. No ejecuta migraciones ni cambia datos reales. */
import {existsSync,readFileSync} from 'node:fs'
import {mkdir,writeFile} from 'node:fs/promises'
import {parseEnv} from 'node:util'
import sharp from 'sharp'
import {crearClienteIam} from '../src/backend/contexts/identity-access-management/infrastructure/prisma-iam-client.js'
import {SupabaseImagenes} from '../src/backend/shared/imagenes/supabase-imagenes.js'
const privado='backup/fase5/visual/fixtures.json'
if(existsSync(privado))throw Error('La preparación visual ya tiene manifiesto; conservar sus registros y no duplicarlos.')
const env=parseEnv(readFileSync('.env.operativo.local','utf8'))
if(process.env.NODE_ENV==='production')throw Error('Solo ensayo de desarrollo')
Object.assign(process.env,env,{NODE_ENV:'development',IAM_DATABASE_TARGET:'operativo'})
const db=crearClienteIam(env.DATABASE_URL)
const prefijo='[PRUEBA E5 VISUAL 20261020]',slug='prueba-e5-visual-20261020'
const objetos:{contexto:string;nombre:string;url:string}[]=[]
let creado=false
const guardar=async(data:unknown)=>writeFile(privado,JSON.stringify(data,(_k,v)=>typeof v==='bigint'?v.toString():v,2),{mode:0o600})
try{
 if(await db.marca.findUnique({where:{slug}})||await db.tipoSeccion.findUnique({where:{slug}})||await db.empresa.findFirst({where:{nombre:prefijo+' Empresa'}}))throw Error('Existe una coincidencia no identificada: no modificarla')
 await mkdir('backup/fase5/visual',{recursive:true})
 const png=async(letra:string,color:string)=>sharp(Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="640" height="360"><rect width="640" height="360" fill="${color}"/><text x="320" y="180" fill="white" text-anchor="middle" font-family="sans-serif" font-size="80">E5 ${letra}</text><text x="320" y="260" fill="white" text-anchor="middle" font-family="sans-serif" font-size="26">SOLO PRUEBA VISUAL</text></svg>`)).png().toBuffer()
 const a=await png('A','#1463b8'),b=await png('B','#227538')
 await writeFile('backup/fase5/visual/A-azul.png',a);await writeFile('backup/fase5/visual/B-verde.png',b)
 await guardar({estado:'preparando',objetos})
 for(const [contexto,recurso]of [['catalogo','marcas'],['cms','contenidos-seccion'],['crm','logos']] as const){
  const almacen=new SupabaseImagenes(contexto,[recurso]),nombre=await almacen.guardar(recurso,a.toString('base64'))
  objetos.push({contexto,nombre,url:almacen.urlPublica(recurso,nombre)})
  await guardar({estado:'preparando',objetos})
 }
 const registros=await db.$transaction(async tx=>{
  const marca=await tx.marca.create({data:{nombre:prefijo+' Marca',slug,logo:objetos[0].url,orden:100000}})
  const empresa=await tx.empresa.create({data:{nombre:prefijo+' Empresa',logo:objetos[2].url}})
  const tipo=await tx.tipoSeccion.create({data:{nombre:prefijo+' Tipo de sección',slug,orden:100000}})
  const seccion=await tx.contenidoSeccion.create({data:{empresaId:empresa.id,tipoSeccionId:tipo.id,titulo:prefijo+' Sección',imagen:objetos[1].url,mostrar:false,orden:100000}})
  return{marca:marca.id,empresa:empresa.id,tipo:tipo.id,seccion:seccion.id}
 });creado=true
 await guardar({fecha:new Date().toISOString(),estado:'preparado',prefijo,registros,objetos,publicacion:false})
 // Solo lectura de registros públicos para indicar rutas representativas al propietario.
 const empresaPublica=BigInt(env.PUBLIC_EMPRESA_ID!)
 const producto=await db.producto.findFirst({where:{empresaId:empresaPublica,estado:'activo',imagen:{not:null}},orderBy:{orden:'asc'},select:{id:true,nombre:true,slug:true}})
 const categoria=producto?await db.categoria.findFirst({where:{productoId:producto.id,estado:'activo',imagen:{not:null}},orderBy:{orden:'asc'},select:{id:true,nombre:true,slug:true}}):null
 const seccionReal=await db.contenidoSeccion.findFirst({where:{empresaId:empresaPublica,estado:'activo',mostrar:true,imagen:{not:null}},orderBy:{orden:'asc'},select:{id:true,titulo:true,tipoSeccionId:true}})
 console.log(JSON.stringify({registros,producto,categoria,seccionReal,empresaPublica},(_k,v)=>typeof v==='bigint'?v.toString():v,2))
}catch{console.error(creado?'Fixtures creadas; revisar su manifiesto privado sin repetir preparación.':'Preparación incompleta; conservar manifiesto y objetos propios para reconciliar, no repetir a ciegas.');process.exitCode=1}finally{await db.$disconnect()}
