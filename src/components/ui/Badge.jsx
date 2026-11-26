import styles from './Badge.module.css';

export default function Badge({ children, tone = 'blue' }) {
  return <span className={`${styles.badge} ${styles[tone]}`}>{children}</span>;
}
