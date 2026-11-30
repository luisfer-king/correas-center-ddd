export const esquemasOperativos = ['cc_iam','cc_catalogo','cc_cms','cc_crm','cc_comun'] as const
const iam=new Set(['users','perfiles','roles','permisos','rol_permiso','usuario_rol','auditoria','sesiones','iam_identidades_auth'])
const cms=new Set(['tipo_seccion','contenido_seccion','registros','registro_contenido','menus','menu_item','footers','pasos_wizard','configuracion_sitio'])
const crm=new Set(['empresas','sucursales','contactos','suscriptores','leads'])
export function destinoTabla45(tabla:string){return iam.has(tabla)?'cc_iam':cms.has(tabla)?'cc_cms':crm.has(tabla)?'cc_crm':'cc_catalogo'}
export function nombreTabla45(tabla:string){return tabla==='users'?'cuentas':tabla==='iam_identidades_auth'?'identidades':tabla}
