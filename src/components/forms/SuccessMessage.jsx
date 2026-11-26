import { CheckCircle2 } from 'lucide-react';
import { useEffect, useRef } from 'react';
import Button from '../ui/Button';
import styles from './SuccessMessage.module.css';

/** Confirmación mostrada solo tras un registro exitoso */
export default function SuccessMessage({ title = '¡Solicitud recibida!', code, codeLabel = 'Número de radicado', children, onReset, resetLabel = 'Enviar otra solicitud' }) {
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus(); }, []);
  return (
    <div ref={ref} tabIndex={-1} className={styles.box} role="status" aria-live="polite">
      <CheckCircle2 size={56} className={styles.icon} aria-hidden="true" />
      <h2 className={styles.title}>{title}</h2>
      {code && (
        <div className={styles.code}>
          <span>{codeLabel}</span>
          <strong>{code}</strong>
        </div>
      )}
      <div className={styles.body}>{children}</div>
      {onReset && <Button variant="outline" onClick={onReset}>{resetLabel}</Button>}
    </div>
  );
}
