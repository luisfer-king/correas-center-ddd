import {createHash} from 'node:crypto'

import type {PrismaClient} from '../../../generated/prisma/client.js'

import {tablaSql} from '../../../sql-operativo.js'

import {EventoAuditoria} from '../../identity-access-management/domain/evento-auditoria.js'

import {insertarAuditoria} from '../../identity-access-management/infrastructure/insertar-auditoria.js'

import type {RepositorioMarcasCategoria} from '../application/ports/repositorio-marcas-categoria.js'

import {ConflictoMarcasCategoria,validarCambioMarcasCategoria,type CambioMarcasCategoria} from '../domain/marcas-categoria.js'

import {permitirCatalogo,transaccionCatalogo,type TxCatalogo} from './operaciones-catalogo.js'

const huella=(d:unknown)=>createHash('sha256').update(JSON.stringify(d,(_k,v)=>typeof v==='bigint'?String(v):v)).digest('hex')


async function leer(tx:TxCatalogo,id:bigint){

 const categoria=await tx.categoria.findFirst({where:{id,eliminadoEn:null},select:{id:true,productoId:true,estado:true,actualizadoEn:true,producto:{select:{estado:true,eliminadoEn:true}}}})

 if(!categoria)throw new Error('Registro no disponible')

 const [vinculos,selecciones]=await Promise.all([

 tx.productoMarca.findMany({where:{productoId:categoria.productoId},orderBy:{marcaId:'asc'},include:{marca:true}}),

 tx.categoriaMarca.findMany({where:{categoriaId:id},orderBy:{marcaId:'asc'}})])

 const seleccionadas=selecciones.filter(s=>s.estado==='activo').map(s=>String(s.marcaId))

 const marcas=vinculos.filter(v=>v.estado==='activo'||seleccionadas.includes(String(v.marcaId))).map(v=>({id:String(v.marcaId),nombre:v.marca.eliminadoEn!==null||v.marca.estado==='eliminado'?'Marca asignada no disponible (#'+v.marcaId+')':v.marca.nombre,logo:v.marca.eliminadoEn!==null||v.marca.estado==='eliminado'?null:v.marca.logo,estado:v.marca.estado,seleccionable:v.estado==='activo'&&v.marca.estado==='activo'&&v.marca.eliminadoEn===null&&categoria.estado==='activo'&&categoria.producto.estado==='activo'&&categoria.producto.eliminadoEn===null}))

 return {categoria,selecciones,version:huella([categoria.actualizadoEn,selecciones]),elegibilidad:huella([categoria.producto,vinculos]),seleccionadas,marcas}

}

export class PrismaMarcasCategoria implements RepositorioMarcasCategoria {

 constructor(private readonly db:PrismaClient){}

 async obtener(id:bigint){return this.db.$transaction(async tx=>{const {version,elegibilidad,seleccionadas,marcas}=await leer(tx,id);return {version,elegibilidad,seleccionadas,marcas}},{isolationLevel:'RepeatableRead'})}

 async actualizar(id:bigint,d:CambioMarcasCategoria,actor:string){validarCambioMarcasCategoria(d);await transaccionCatalogo(this.db,async tx=>{

 await permitirCatalogo(tx,actor,'categorias');await permitirCatalogo(tx,actor,'asignaciones-marca')

 const base=await tx.categoria.findUnique({where:{id},select:{productoId:true}});if(!base)throw new Error('Registro no disponible')

 await tx.$queryRaw`SELECT id FROM ${tablaSql('productos')} WHERE id=${base.productoId} FOR UPDATE`

 await tx.$queryRaw`SELECT id FROM ${tablaSql('categorias')} WHERE id=${id} FOR UPDATE`

 const actual=await leer(tx,id)

 if(actual.version!==d.version||actual.elegibilidad!==d.elegibilidad)throw new ConflictoMarcasCategoria('Las marcas o la categoría cambiaron. Conserva tu selección, actualiza la consulta y revisa los cambios antes de guardar.')

 for(const marca of d.asignar){const m=actual.marcas.find(m=>m.id===String(marca));const anterior=actual.selecciones.find(s=>s.marcaId===marca);if(!m?.seleccionable||anterior?.estado==='eliminado')throw new ConflictoMarcasCategoria('La marca ya no es elegible para este producto o su relación está eliminada.')}

 if(!d.asignar.length&&!d.desasignar.length)return

 const ahora=new Date(Math.max(Date.now(),actual.categoria.actualizadoEn.getTime()+1))

 for(const [ids,estado]of [[d.asignar,'activo'],[d.desasignar,'inactivo']] as const)for(const marcaId of ids){

 const anterior=actual.selecciones.find(s=>s.marcaId===marcaId);if(anterior?.estado==='eliminado')throw new ConflictoMarcasCategoria('La relación está eliminada; no puede modificarse desde este selector.')

 if(anterior?.estado===estado||(!anterior&&estado==='inactivo'))continue

 const fila=anterior?await tx.categoriaMarca.update({where:{id:anterior.id},data:{estado,actualizadoEn:ahora}}):await tx.categoriaMarca.create({data:{categoriaId:id,productoId:base.productoId,marcaId,estado,orden:0,creadoEn:ahora,actualizadoEn:ahora}})

 await insertarAuditoria(tx,EventoAuditoria.registrar({usuarioId:actor,accion:anterior?'Edición':'Creación',tablaAfectada:'categoria_marca',registroId:String(fila.id),datosAnteriores:anterior?{categoriaId:String(id),productoId:String(base.productoId),marcaId:String(marcaId),estado:anterior.estado}:null,datosNuevos:{categoriaId:String(id),productoId:String(base.productoId),marcaId:String(marcaId),estado},metadata:{operacion:'catalog.categorias.marcas'},ipAddress:null,userAgent:null,creadoEn:ahora}))

 }

 await tx.categoria.update({where:{id},data:{actualizadoEn:ahora}})

 })}

}
