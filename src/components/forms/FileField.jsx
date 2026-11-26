import { Paperclip, X } from 'lucide-react';
import Field from './Field';
import styles from './FileField.module.css';

/** Adjunto con validación de formato/tamaño (se valida en el esquema) */
export default function FileField({ id, name, label, required, error, accept = [], maxMB, onChange, onBlur, value, className }) {
  const hint = `Formatos: ${accept.join(', ')} · Máximo ${maxMB} MB`;
  const clear = () => onChange({ target: { name, type: 'file', files: [] } });
  return (
    <Field id={id} label={label} required={required} hint={hint} error={error} className={className}>
      <div className={`${styles.drop} ${error ? styles.error : ''}`}>
        <Paperclip size={18} aria-hidden="true" />
        <span className={styles.name}>{value?.name ?? 'Seleccionar archivo'}</span>
        <input
          id={id} name={name} type="file" accept={accept.join(',')} onChange={onChange} onBlur={onBlur}
          className={styles.input} aria-invalid={Boolean(error)} aria-describedby={error ? `${id}-error` : `${id}-hint`}
          // Reinicia el input al quitar el archivo
          key={value ? 'has-file' : 'empty'}
        />
        {value && (
          <button type="button" className={styles.clear} onClick={clear} aria-label="Quitar archivo">
            <X size={16} />
          </button>
        )}
      </div>
    </Field>
  );
}
