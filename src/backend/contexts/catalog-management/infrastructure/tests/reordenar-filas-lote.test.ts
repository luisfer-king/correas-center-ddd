import assert from 'node:assert/strict'
import {test} from 'node:test'
import {PGlite} from '@electric-sql/pglite'
import {Prisma} from '../../../../generated/prisma/client.js'
import type {TxCatalogo} from '../operaciones-catalogo.js'
import {reordenarFilasEnLote} from '../reordenar-filas-en-lote.js'

test('reordenación real PostgreSQL embebido: dos consultas, ámbito, enteros grandes, restricciones y rollback',async()=>{
 const db=new PGlite(),fecha=new Date('2026-11-03T00:00:00Z'),previa='2026-10-01T00:00:00.000Z';let consultas=0
 const tx={$executeRaw:async(strings:TemplateStringsArray,...values:unknown[])=>{consultas++;const q=Prisma.sql(strings,...values);const r=await db.query(q.text,q.values.map(v=>v instanceof Date?v.toISOString():typeof v==='bigint'?v.toString():v));return r.affectedRows}} as unknown as TxCatalogo
 try{for(const tabla of ['filas_gama','grupos_filas_gama'] as const){await db.exec(`CREATE TABLE ${tabla}(id bigint PRIMARY KEY,gama_id bigint NOT NULL,orden integer NOT NULL,estado text NOT NULL,actualizado_en timestamptz NOT NULL);CREATE UNIQUE INDEX ${tabla}_orden ON ${tabla}(gama_id,orden) WHERE estado<>'eliminado';`)
  const filas=Array.from({length:38},(_,i)=>({id:9007199254741000n+BigInt(i),orden:i+1}))
  for(const f of filas)await db.query(`INSERT INTO ${tabla} VALUES($1,1,$2,'activo',$3)`,[f.id.toString(),f.orden,previa])
  await db.query(`INSERT INTO ${tabla} VALUES(999,2,1,'activo',$1)`,[previa]);await db.query(`UPDATE ${tabla} SET estado='eliminado' WHERE id=$1`,[filas[23].id.toString()]);const activos=filas.filter((_,i)=>i!==23),ids=activos.map(f=>f.id).reverse();consultas=0
  await db.exec('BEGIN');await reordenarFilasEnLote(tx,tabla,1n,ids,activos,fecha);assert.equal(consultas,2)
  const r=await db.query<{id:string;orden:number}>(`SELECT id::text,orden FROM ${tabla} WHERE gama_id=1 AND estado='activo' ORDER BY orden`);assert.deepEqual(r.rows.map(f=>f.id),ids.map(String));assert.deepEqual(r.rows.map(f=>f.orden),Array.from({length:37},(_,i)=>i+1))
  assert.equal((await db.query<{actualizado_en:Date}>(`SELECT actualizado_en FROM ${tabla} WHERE id=999`)).rows[0].actualizado_en instanceof Date,true)
  await db.exec('ROLLBACK');const despues=await db.query<{orden:number}>(`SELECT orden FROM ${tabla} WHERE id=$1`,[filas[0].id.toString()]);assert.equal(despues.rows[0].orden,1)
  consultas=0;await assert.rejects(reordenarFilasEnLote(tx,tabla,1n,[...ids.slice(1),ids[1]],activos,fecha));await assert.rejects(reordenarFilasEnLote(tx,tabla,1n,ids.slice(1),activos,fecha));await assert.rejects(reordenarFilasEnLote(tx,tabla,1n,[...ids.slice(1),999n],activos,fecha));assert.equal(consultas,0)
  await reordenarFilasEnLote(tx,tabla,1n,[],[],fecha);assert.equal(consultas,0)
 }
 }finally{await db.close()}
})
