import { ArrowRight, ShieldCheck } from 'lucide-react';
import Button from '../ui/Button';
import Container from '../ui/Container';
import NetworkPattern from './NetworkPattern';
import logoMark from '@/assets/logo-mark.png';
import { VALUES } from '@/data/company';
import Icon from '../ui/Icon';
import styles from './HomeHero.module.css';

export default function HomeHero() {
  return (
    <section className={styles.hero}>
      <div className={styles.bg} aria-hidden="true" />
      <Container className={styles.inner}>
        <div className={styles.copy}>
          <span className={styles.badge}><ShieldCheck size={16} aria-hidden="true" /> Asesoría financiera confiable</span>
          <h1 className={styles.title}>
            Conectamos a las personas con las <span className={styles.highlight}>soluciones financieras</span> que necesitan
          </h1>
          <p className={styles.lead}>
            En Reddcom Group te acompañamos en cada paso: te asesoramos, te orientamos y te conectamos con entidades
            financieras aliadas para que tomes las mejores decisiones.
          </p>
          <div className={styles.actions}>
            <Button to="/servicios" size="lg" iconRight={<ArrowRight size={18} aria-hidden="true" />}>Conoce nuestros servicios</Button>
            <Button to="/solicita-tu-credito" size="lg" variant="light">Solicita tu crédito</Button>
          </div>
          <ul className={styles.values}>
            {VALUES.map((v) => (
              <li key={v.title}><Icon name={v.icon} size={18} /> {v.title}</li>
            ))}
          </ul>
        </div>
        <div className={styles.visual} aria-hidden="true">
          <NetworkPattern className={styles.network} />
          <div className={styles.markWrap}>
            <img src={logoMark} alt="" className={styles.mark} />
          </div>
        </div>
      </Container>
      <svg className={styles.wave} viewBox="0 0 1440 90" preserveAspectRatio="none" aria-hidden="true">
        <path d="M0 60 C 360 110 720 0 1440 50 L1440 90 L0 90 Z" fill="#ffffff" />
      </svg>
    </section>
  );
}
