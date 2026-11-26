import Field from './Field';
import { ariaProps } from './aria';
import styles from './Field.module.css';

export default function TextAreaField({ id, label, required, hint, error, maxLength, className, ...rest }) {
  const count = rest.value?.length ?? 0;
  return (
    <Field id={id} label={label} required={required} hint={hint ?? (maxLength ? `${count}/${maxLength} caracteres` : undefined)} error={error} className={className}>
      <textarea id={id} className={styles.control} maxLength={maxLength} {...ariaProps(id, error, hint || maxLength, required)} {...rest} />
    </Field>
  );
}
