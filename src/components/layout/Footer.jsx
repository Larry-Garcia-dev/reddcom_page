import { Link } from 'react-router-dom';
import { Mail, MapPin, Phone, ShieldAlert, ExternalLink } from 'lucide-react';
import { LEGAL_LINKS, NAVIGATION, SITE } from '@/config/site';
import { SERVICES } from '@/data/services';
import Container from '../ui/Container';
import Logo from './Logo';
import SocialLinks from './SocialLinks';
import styles from './Footer.module.css';

const flatNav = NAVIGATION.flatMap((i) => (i.children ? i.children : [i])).filter(
  (v, i, arr) => arr.findIndex((x) => x.to === v.to) === i,
);

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <div className={styles.grid}>
          <div className={styles.brand}>
            <div className={styles.logoChip}><Logo height={38} /></div>
            <p>{SITE.description}</p>
            <SocialLinks />
          </div>

          <nav aria-label="Mapa del sitio">
            <h3 className={styles.heading}>Navegación</h3>
            <ul className={styles.links}>
              {flatNav.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}
            </ul>
          </nav>

          <nav aria-label="Servicios">
            <h3 className={styles.heading}>Servicios</h3>
            <ul className={styles.links}>
              {SERVICES.map((s) => <li key={s.slug}><Link to={`/servicios/${s.slug}`}>{s.title}</Link></li>)}
            </ul>
          </nav>

          <div>
            <h3 className={styles.heading}>Contacto</h3>
            <ul className={styles.contact}>
              <li><MapPin size={18} aria-hidden="true" /> {SITE.address}</li>
              <li><Phone size={18} aria-hidden="true" /> <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a></li>
              <li><Mail size={18} aria-hidden="true" /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
            </ul>
            <Link to="/linea-etica" className={styles.ethics}>
              <ShieldAlert size={18} aria-hidden="true" /> Línea ética confidencial
            </Link>
            {SITE.frontComercialUrl && (
              <a href={SITE.frontComercialUrl} target="_blank" rel="noopener noreferrer" className={styles.front}>
                Front Comercial <ExternalLink size={14} aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        <div className={styles.bottom}>
          <p>© {new Date().getFullYear()} {SITE.name}. Todos los derechos reservados.</p>
          <ul className={styles.legal}>
            {LEGAL_LINKS.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}
          </ul>
        </div>
        <p className={styles.disclaimer}>
          Reddcom Group brinda asesoría y acompañamiento. La aprobación, condiciones y desembolso de los créditos dependen
          exclusivamente de la entidad financiera y de su estudio.
        </p>
      </Container>
    </footer>
  );
}
