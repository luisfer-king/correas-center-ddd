import {conexiones45,guardarPrivado45} from './operativo-entorno.js'
const {local,remote}=conexiones45()
try{await local.connect();await remote.connect();
 const tablas=(await local.query(`select table_schema,table_name from information_schema.tables where table_schema in ('auth','public') and table_type='BASE TABLE' order by 1,2`)).rows
 const counts=[];for(const t of tablas){const q='"'+t.table_schema+'"."'+t.table_name+'"';counts.push({...t,n:(await local.query('select count(*)::int n from '+q)).rows[0].n})}
 const cuentas=(await local.query(`select u.id,u.email,p.nombre_completo,p.estado::text,p.eliminado_en from auth.users u left join public.perfiles p on p.id=u.id order by u.id`)).rows
 guardarPrivado45('inventario-inicial.json',{fecha:new Date().toISOString(),counts,cuentas})
 console.log(JSON.stringify({tablas:counts,cuentas:cuentas.length,perfilesPrueba:cuentas.filter(x=>/prueba|efímer|test|temporal/i.test(x.nombre_completo??'')).map(x=>({id:x.id,estado:x.estado})),migracionesLocales:(await local.query('select migration_name from public._prisma_migrations where finished_at is not null')).rows,correspondenciasRemotas:(await remote.query('select count(*)::int n from cc_iam.identidades')).rows},null,2))
 console.log('Inventario de cuentas privado guardado; sin emails/contraseñas en salida.')
}catch{console.error('Inventario no completado; revisar conexión/configuración privada.');process.exitCode=1}finally{await local.end();await remote.end()}
