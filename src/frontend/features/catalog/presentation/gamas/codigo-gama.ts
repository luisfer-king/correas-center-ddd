export const patronCodigoGama = '[a-z0-9][a-z0-9_\\-]{0,79}'
export const mensajeCodigoGama = 'Usa de 1 a 80 caracteres: letras minúsculas a–z, números, guion o guion bajo. Empieza con letra o número; sin tildes ni ñ.'
export const codigoGamaValido = (codigo:string) => /^[a-z0-9][a-z0-9_-]{0,79}$/.test(codigo)
