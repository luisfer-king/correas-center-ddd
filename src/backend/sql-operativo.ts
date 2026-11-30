import { Prisma } from './generated/prisma/client.js'
const destinos={valores_gama:'cc_catalogo',filas_gama:'cc_catalogo',grupos_filas_gama:'cc_catalogo',productos:'cc_catalogo',categorias:'cc_catalogo',gamas_categoria:'cc_catalogo',auditoria:'cc_iam',menus:'cc_cms',industrias:'cc_catalogo',servicios:'cc_catalogo'} as const
export function tablaSql(nombre:keyof typeof destinos){if(!Object.hasOwn(destinos,nombre))throw new Error('Tabla SQL no autorizada');return Prisma.raw((process.env.IAM_DATABASE_TARGET==='operativo'?destinos[nombre]:'public')+'.'+nombre)}
export function tipoAuditoriaSql(){return Prisma.raw((process.env.IAM_DATABASE_TARGET==='operativo'?'cc_comun':'public')+'.enum_accion_auditoria')}
