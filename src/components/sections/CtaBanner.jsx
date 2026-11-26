import Button from '../ui/Button';
import Container from '../ui/Container';
import NetworkPattern from './NetworkPattern';
import styles from './CtaBanner.module.css';

export default function CtaBanner({
  title = '¿Listo para recibir asesoría?',
  text = 'Déjanos tus datos y un asesor se comunicará contigo para orientarte.',
  primary = { label: 'Solicita tu crédito', to: '/solicita-tu-credito' },
  secondary = { label: 'Contáctanos', to: '/contacto' },
}) {
  return (
    <section className={styles.wrap}>
      <Container>
        <div className={styles.banner}>
          <NetworkPattern className={styles.pattern} />
          <div className={styles.copy}>
            <h2 className={styles.title}>{title}</h2>
            <p className={styles.text}>{text}</p>
          </div>
          <div className={styles.actions}>
            {primary && <Button to={primary.to} variant="light" size="lg">{primary.label}</Button>}
            {secondary && <Button to={secondary.to} variant="secondary" size="lg">{secondary.label}</Button>}
          </div>
        </div>
      </Container>
    </section>
  );
}
