import { Building2 } from 'lucide-react';
import Badge from '../ui/Badge';
import styles from './AllyCard.module.css';

/** Si hay logo autorizado se muestra; si no, un marcador neutro. */
export default function AllyCard({ ally, compact = false }) {
  return (
    <article className={`${styles.card} ${compact ? styles.compact : ''}`}>
      <div className={styles.logo}>
        {ally.logo ? <img src={ally.logo} alt={`Logo de ${ally.name}`} loading="lazy" /> : <Building2 size={34} aria-hidden="true" />}
      </div>
      <div>
        <h3 className={styles.name}>{ally.name}</h3>
        {!compact && (
          <>
            <Badge tone="teal">{ally.type}</Badge>
            <p className={styles.relation}>{ally.relation}</p>
          </>
        )}
      </div>
    </article>
  );
}
