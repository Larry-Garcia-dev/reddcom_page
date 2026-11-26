import styles from './FormLayout.module.css';

/** Contenedor visual de formularios + fila de 2 columnas */
export function FormCard({ children, title, description }) {
  return (
    <div className={styles.card}>
      {title && <h2 className={styles.title}>{title}</h2>}
      {description && <p className={styles.description}>{description}</p>}
      {children}
    </div>
  );
}

export function FormGrid({ children }) {
  return <div className={styles.grid}>{children}</div>;
}

export function FormStack({ children, onSubmit, noValidate = true }) {
  return (
    <form className={styles.stack} onSubmit={onSubmit} noValidate={noValidate}>
      {children}
    </form>
  );
}
