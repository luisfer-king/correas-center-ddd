import {test} from 'node:test'
import assert from 'node:assert/strict'
import {SupabaseImagenes,URL_STORAGE} from '../supabase-imagenes.js'
test('Storage rechaza proyecto antiguo o clave ausente antes de conectar',()=>{
 assert.throws(()=>new SupabaseImagenes('cms',['contenidos-seccion'],{SUPABASE_URL:'https://qbanemsoqugelrgrynms.supabase.co',SUPABASE_SECRET_KEY:'sintetica'}))
 assert.throws(()=>new SupabaseImagenes('cms',['contenidos-seccion'],{SUPABASE_URL:URL_STORAGE}))
})
test('claves fijas rechazan traversal, otro recurso y URLs firmadas como nombres',()=>{
 const a=new SupabaseImagenes('catalogo',['marcas'],{SUPABASE_URL:URL_STORAGE,SUPABASE_SECRET_KEY:'sintetica-solo-test'})
 for(const [r,n]of [['../privado','x.png'],['productos','11111111-1111-1111-1111-111111111111.png'],['marcas','../secreto.png'],['marcas','11111111-1111-1111-1111-111111111111.png?token=x']])assert.throws(()=>a.clave(r,n))
 assert.match(a.urlPublica('marcas','11111111-1111-1111-1111-111111111111.png'),/cc-imagenes-publicas\/catalogo\/marcas\//)
})
