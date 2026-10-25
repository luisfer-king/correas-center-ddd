import assert from 'node:assert/strict'
import test from 'node:test'
import { resolverDetalleCatalogo } from '../src/frontend/features/publico/api/cliente-catalogo-publico.ts'
import type { MenuPublicado } from '../src/shared/publico/cms.ts'
import type { CategoriaPublica, DetalleProductoPublico } from '../src/shared/publico/catalogo.ts'
const ruta='/products/correas/acanaladas'
const menu={tipoRegistro:'producto',registroId:'p',ruta:'/products/correas',cargarSubmenu:true,items:[{categoriaId:'c',ruta}]} as MenuPublicado
const categoria={id:'c',slug:'acanaladas',producto:{id:'p',slug:'correas'}} as CategoriaPublica
const producto={id:'p',slug:'correas',categorias:[{id:'c',slug:'acanaladas'}]} as DetalleProductoPublico
function consultas(directa:CategoriaPublica|null=categoria){
 const llamadas:string[]=[]
 return {llamadas,productosCatalogo:async()=>{llamadas.push('productos');return [producto]},detalleProducto:async(slug:string)=>{llamadas.push('producto:'+slug);return producto},detalleCategoria:async(p:string,c:string)=>{llamadas.push('categoria:'+p+'/'+c);return llamadas.length===1?directa:categoria}}
}
test('canónica: una consulta con y sin menú',async()=>{for(const menus of [[],[menu]]){const c=consultas();assert.deepEqual(await resolverDetalleCatalogo(ruta,menus,undefined,c),{categoria});assert.deepEqual(c.llamadas,['categoria:correas/acanaladas'])}})
test('alias CMS resuelve por IDs guardados',async()=>{const c=consultas();await resolverDetalleCatalogo('/catalogo/alias',[{...menu,items:[{...menu.items[0],ruta:'/catalogo/alias'}]}],undefined,c);assert.deepEqual(c.llamadas,['productos','producto:correas','producto:correas','categoria:correas/acanaladas'])})
test('IDs discordantes y respuesta vacía conservan fallback',async()=>{for(const directa of [null,{...categoria,id:'otra'},{...categoria,producto:{...categoria.producto,id:'otro'}}]){const c=consultas(directa);assert.deepEqual(await resolverDetalleCatalogo(ruta,[menu],undefined,c),{categoria});assert.deepEqual(c.llamadas,['categoria:correas/acanaladas','productos','producto:correas','producto:correas','categoria:correas/acanaladas'])}})
test('submenu bloqueado no consulta',async()=>{const c=consultas();assert.equal(await resolverDetalleCatalogo(ruta,[{...menu,cargarSubmenu:false}],undefined,c),null);assert.deepEqual(c.llamadas,[])})
test('padre exacto con forma de categoría y producto raíz mantienen resolución',async()=>{for(const path of [ruta,'/products/correas']){const c=consultas();const r=await resolverDetalleCatalogo(path,[{...menu,ruta:path}],undefined,c);assert.deepEqual(r,{producto});assert.deepEqual(c.llamadas,['productos','producto:correas'])}})
test('errores de API se propagan sin fallback',async()=>{const c=consultas();const error=Object.assign(new Error('API'),{estado:500});c.detalleCategoria=async()=>{throw error};await assert.rejects(resolverDetalleCatalogo(ruta,[menu],undefined,c),e=>e===error);assert.deepEqual(c.llamadas,[])})
test('rutas codificadas inválidas sin menú no consultan',async()=>{for(const path of ['/products/correas/%','/products/correas/a%2Fb','/products/correas/a%5Cb','/products/correas/a%20b']){const c=consultas();assert.equal(await resolverDetalleCatalogo(path,[],undefined,c),null);assert.deepEqual(c.llamadas,[])}})
test('cancelación previa y durante consulta rechaza sin fallback',async()=>{const c=consultas();const antes=new AbortController();antes.abort();await assert.rejects(resolverDetalleCatalogo(ruta,[menu],antes.signal,c),{name:'AbortError'});assert.deepEqual(c.llamadas,[]);const durante=new AbortController();c.detalleCategoria=async()=>{durante.abort();return categoria};await assert.rejects(resolverDetalleCatalogo(ruta,[menu],durante.signal,c),{name:'AbortError'});assert.deepEqual(c.llamadas,[])})
test('detalleDisponible false se conserva para rechazo de la vista',async()=>{const c=consultas({...categoria,detalleDisponible:false});assert.deepEqual(await resolverDetalleCatalogo(ruta,[menu],undefined,c),{categoria:{...categoria,detalleDisponible:false}})})

test('alias CMS codificado y con más segmentos conserva recorrido por IDs',async()=>{for(const path of ['/catalogo/alias%20tecnico','/catalogo/grupo/alias/tecnico']){const c=consultas();assert.deepEqual(await resolverDetalleCatalogo(path,[{...menu,items:[{...menu.items[0],ruta:path}]}],undefined,c),{categoria});assert.deepEqual(c.llamadas,['productos','producto:correas','producto:correas','categoria:correas/acanaladas'])}})
