import { ACCOMPANIMENT_STEPS } from '@/data/services';
import styles from './StepsTimeline.module.css';

export default function StepsTimeline({ steps = ACCOMPANIMENT_STEPS }) {
  return (
    <ol className={styles.steps}>
      {steps.map((step, i) => (
        <li key={step.title} className={styles.step}>
          <span className={styles.number} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
          <h3 className={styles.title}>{step.title}</h3>
          <p className={styles.text}>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}
