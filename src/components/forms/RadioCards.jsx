import styles from './RadioCards.module.css';

/** Selector tipo tarjetas (p. ej. opciones de "Trabaja con nosotros") */
export default function RadioCards({ name, legend, options, value, onChange, error }) {
  return (
    <fieldset className={styles.fieldset} aria-invalid={Boolean(error)}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.grid}>
        {options.map((o) => (
          <label key={o.value} className={`${styles.card} ${value === o.value ? styles.active : ''}`}>
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={onChange} className={styles.input} />
            {o.icon && <span className={styles.icon}>{o.icon}</span>}
            <span className={styles.title}>{o.label}</span>
            {o.description && <span className={styles.desc}>{o.description}</span>}
          </label>
        ))}
      </div>
      {error && <small className={styles.error} role="alert">{error}</small>}
    </fieldset>
  );
}
