import assert from 'node:assert/strict'
import { test } from 'node:test'
import * as originales from '@fortawesome/free-brands-svg-icons'
import { resolverIconoRedSocial } from '../src/frontend/features/publico/presentation/icono-red-social.js'

test('las subrutas de la versión instalada conservan los14 iconos y sus dibujos originales', () => {
    for (const nombre of ['faFacebookF', 'faFacebook', 'faInstagram', 'faLinkedinIn', 'faLinkedin', 'faYoutube', 'faTwitter', 'faXTwitter', 'faWhatsapp', 'faTiktok', 'faTelegram', 'faPinterest', 'faGithub', 'faThreads'] as const) {
        assert.deepEqual(resolverIconoRedSocial(nombre), originales[nombre])
    }
    assert.deepEqual(resolverIconoRedSocial('fab fa-instagram'), originales.faInstagram)
    assert.equal(resolverIconoRedSocial('no-existe'), null)
})
