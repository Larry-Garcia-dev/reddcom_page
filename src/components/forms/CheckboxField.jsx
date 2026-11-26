import styles from './CheckboxField.module.css';

export default function CheckboxField({ id, name, label, checked, onChange, error, required }) {
  return (
    <div className={styles.wrapper}>
      <label className={styles.label} htmlFor={id}>
        <input
          id={id} name={name} type="checkbox" checked={Boolean(checked)} onChange={onChange}
          className={styles.input} aria-invalid={Boolean(error)} aria-required={required || undefined}
          aria-describedby={error ? `${id}-error` : undefined}
        />
        <span>{label}</span>
      </label>
      {error && <small id={`${id}-error`} className={styles.error} role="alert">{error}</small>}
    </div>
  );
}
