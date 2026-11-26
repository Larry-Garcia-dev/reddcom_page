import Container from './Container';
import styles from './Section.module.css';
import { useReveal } from '@/hooks/useReveal';

/** Sección de página con fondo configurable: default | soft | dark */
export default function Section({ children, id, background = 'default', narrow = false, className = '', ...rest }) {
  const ref = useReveal();
  return (
    <section id={id} className={`${styles.section} ${styles[background]} ${className}`} {...rest}>
      <Container narrow={narrow}>
        <div ref={ref} className="reveal">{children}</div>
      </Container>
    </section>
  );
}
