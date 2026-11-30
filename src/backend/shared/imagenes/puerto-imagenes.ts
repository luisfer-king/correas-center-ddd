/** La aplicación conserva referencias inmutables; sustituir no elimina el objeto anterior. */
export interface PuertoImagenes {
  guardar(recurso: string, base64: string): Promise<string>
  leer(recurso: string, nombre: string): Promise<Buffer>
  urlPublica?(recurso: string, nombre: string): string
}
