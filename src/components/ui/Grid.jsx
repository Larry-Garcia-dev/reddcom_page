import styles from './Grid.module.css';

/** Grilla responsiva por número de columnas en escritorio */
export default function Grid({ children, columns = 3, className = '' }) {
  return <div className={`${styles.grid} ${styles[`cols${columns}`]} ${className}`}>{children}</div>;
}
