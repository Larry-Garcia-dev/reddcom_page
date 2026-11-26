import Field from './Field';
import { ariaProps } from './aria';
import styles from './Field.module.css';

export default function TextField({ id, label, required, hint, error, type = 'text', className, ...rest }) {
  return (
    <Field id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <input id={id} type={type} className={styles.control} {...ariaProps(id, error, hint, required)} {...rest} />
    </Field>
  );
}
