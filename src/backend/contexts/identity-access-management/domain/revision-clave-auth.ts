/** Referencia opaca de una operación Auth; nunca es un hash ni verifica una contraseña. */
export function esRevisionClaveAuth(valor: string | null | undefined): boolean {
 return typeof valor === 'string' && /^supabase:v1:[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(valor)
}
