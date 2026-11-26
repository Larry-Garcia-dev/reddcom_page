import { AlertCircle, CheckCircle2, Info } from 'lucide-react';
import styles from './Alert.module.css';

const ICONS = { success: CheckCircle2, error: AlertCircle, info: Info, warning: AlertCircle };

export default function Alert({ type = 'info', title, children }) {
  const IconCmp = ICONS[type];
  return (
    <div className={`${styles.alert} ${styles[type]}`} role={type === 'error' ? 'alert' : 'status'}>
      <IconCmp size={22} aria-hidden="true" className={styles.icon} />
      <div>
        {title && <strong className={styles.title}>{title}</strong>}
        {children}
      </div>
    </div>
  );
}
