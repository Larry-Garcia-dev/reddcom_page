import { STATS } from '@/data/company';
import Container from '../ui/Container';
import styles from './StatsBar.module.css';

export default function StatsBar({ stats = STATS }) {
  return (
    <Container>
      <dl className={styles.bar}>
        {stats.map((s) => (
          <div key={s.label} className={styles.item}>
            <dt className={styles.label}>{s.label}</dt>
            <dd className={styles.value}>{s.value}</dd>
          </div>
        ))}
      </dl>
    </Container>
  );
}
