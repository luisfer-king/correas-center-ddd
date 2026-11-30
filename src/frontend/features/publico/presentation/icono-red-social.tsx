import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { config, type IconDefinition } from '@fortawesome/fontawesome-svg-core'
import { faFacebookF } from '@fortawesome/free-brands-svg-icons/faFacebookF'
import { faFacebook } from '@fortawesome/free-brands-svg-icons/faFacebook'
import { faInstagram } from '@fortawesome/free-brands-svg-icons/faInstagram'
import { faLinkedinIn } from '@fortawesome/free-brands-svg-icons/faLinkedinIn'
import { faLinkedin } from '@fortawesome/free-brands-svg-icons/faLinkedin'
import { faYoutube } from '@fortawesome/free-brands-svg-icons/faYoutube'
import { faTwitter } from '@fortawesome/free-brands-svg-icons/faTwitter'
import { faXTwitter } from '@fortawesome/free-brands-svg-icons/faXTwitter'
import { faWhatsapp } from '@fortawesome/free-brands-svg-icons/faWhatsapp'
import { faTiktok } from '@fortawesome/free-brands-svg-icons/faTiktok'
import { faTelegram } from '@fortawesome/free-brands-svg-icons/faTelegram'
import { faPinterest } from '@fortawesome/free-brands-svg-icons/faPinterest'
import { faGithub } from '@fortawesome/free-brands-svg-icons/faGithub'
import { faThreads } from '@fortawesome/free-brands-svg-icons/faThreads'
config.autoAddCss = false
const iconos:Record<string,IconDefinition>={facebook:faFacebook,facebookf:faFacebookF,instagram:faInstagram,linkedin:faLinkedin,linkedinin:faLinkedinIn,youtube:faYoutube,twitter:faTwitter,xtwitter:faXTwitter,whatsapp:faWhatsapp,tiktok:faTiktok,telegram:faTelegram,pinterest:faPinterest,github:faGithub,threads:faThreads}
export function resolverIconoRedSocial(nombre:string|null):IconDefinition|null {
 if(!nombre)return null
 // Admite faInstagram, fab fa-instagram, fa-brands fa-instagram y nombres de marca.
 const token=nombre.trim().split(/\s+/).find(t=>t.startsWith('fa-')&&!['fa-brands','fa-solid','fa-regular'].includes(t))||nombre.trim().split(/\s+/).at(-1)||''
 const clave=token.replace(/^fa[-_]/i,'').replace(/^fa(?=[A-Z])/,'').replace(/[^a-z0-9]/gi,'').toLowerCase()
 return iconos[clave]||null
}
export function IconoRedSocial({nombre}:{nombre:string|null}) { const icono=resolverIconoRedSocial(nombre);return icono?<FontAwesomeIcon icon={icono} aria-hidden="true" className="publico-fa" />:null }
