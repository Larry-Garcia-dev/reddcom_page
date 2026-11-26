import { Link } from 'react-router-dom';
import Container from '../ui/Container';
import NetworkPattern from '../sections/NetworkPattern';
import styles from './PageHero.module.css';

/** Encabezado de páginas interiores con migas de pan */
export default function PageHero({ title, description, breadcrumb = [], children }) {
  return (
    <section className={styles.hero}>
      <NetworkPattern className={styles.pattern} />
      <Container className={styles.inner}>
        <nav aria-label="Ruta de navegación">
          <ol className={styles.breadcrumb}>
            <li><Link to="/">Inicio</Link></li>
            {breadcrumb.map((b) => (
              <li key={b.label}>{b.to ? <Link to={b.to}>{b.label}</Link> : <span aria-current="page">{b.label}</span>}</li>
            ))}
          </ol>
        </nav>
        <h1 className={styles.title}>{title}</h1>
        {description && <p className={styles.description}>{description}</p>}
        {children}
      </Container>
    </section>
  );
}
