import {hashLocal,verificarLocal} from './claves-iam.js'
import { randomBytes } from 'node:crypto'
import type { VerificadorClaveSeguro } from '../application/ports/verificador-clave-seguro.js'

export class Argon2Verificador implements VerificadorClaveSeguro {
    // Una comprobación Argon2id también para emails ausentes, sin cuenta real.
    private readonly hashFicticio = hashLocal(randomBytes(32).toString('hex'))
    async verificar(plaintext: string, hashArgon2id: string): Promise<boolean> {
        if (!hashArgon2id.startsWith('$argon2id$')) return false
        try { return await verificarLocal(hashArgon2id, plaintext) }
        catch { return false }
    }
    async verificarAusente(plaintext: string): Promise<void> {
        await verificarLocal(await this.hashFicticio, plaintext)
    }
}