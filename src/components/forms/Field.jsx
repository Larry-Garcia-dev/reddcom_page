import styles from './Field.module.css';

/** Envoltorio común: etiqueta, ayuda y mensaje de error accesible */
export default function Field({ id, label, required, hint, error, children, className = '' }) {
  return (
    <div className={`${styles.field} ${error ? styles.hasError : ''} ${className}`}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label} {required && <span className={styles.required} aria-hidden="true">*</span>}
        </label>
      )}
      {children}
      {hint && !error && <small id={`${id}-hint`} className={styles.hint}>{hint}</small>}
      {error && <small id={`${id}-error`} className={styles.error} role="alert">{error}</small>}
    </div>
  );
}
