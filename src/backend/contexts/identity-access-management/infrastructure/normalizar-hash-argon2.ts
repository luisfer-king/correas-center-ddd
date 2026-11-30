// El parser GoTrue exige m,t,p; PHC permite que el productor use otro orden.
// No deriva otra clave ni cambia sal/digest: conserva exactamente sus bytes.
export function normalizarHashArgon2(hash: string): string {
    const parts = hash.split('$')
    if (parts.length !== 6 || !['argon2id','argon2i'].includes(parts[1]) || parts[2] !== 'v=19') {
        throw new Error('Hash de identidad no compatible')
    }
    const entries = parts[3].split(',').map(v => v.split('='))
    const params = Object.fromEntries(entries)
    if (entries.length !== 3 || Object.keys(params).length !== 3 || !['m','t','p'].every(k => /^\d+$/.test(params[k] ?? '')) ||
        ![parts[4],parts[5]].every(v => /^[A-Za-z0-9+/]+$/.test(v))) throw new Error('Hash de identidad no compatible')
    parts[3] = `m=${params.m},t=${params.t},p=${params.p}`
    return parts.join('$')
}
