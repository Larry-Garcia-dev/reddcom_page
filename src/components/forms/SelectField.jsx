import Field from './Field';
import { ariaProps } from './aria';
import styles from './Field.module.css';

export default function SelectField({ id, label, required, hint, error, options, placeholder = 'Selecciona una opción', className, ...rest }) {
  return (
    <Field id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <select id={id} className={styles.control} {...ariaProps(id, error, hint, required)} {...rest}>
        <option value="">{placeholder}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>{o.label}</option>
        ))}
      </select>
    </Field>
  );
}
