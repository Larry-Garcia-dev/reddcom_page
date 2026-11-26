import { useId, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import styles from './Accordion.module.css';

/** Acordeón accesible (preguntas frecuentes). items: [{ q, a }] */
export default function Accordion({ items }) {
  const [open, setOpen] = useState(0);
  const baseId = useId();
  return (
    <div className={styles.accordion}>
      {items.map((item, i) => {
        const isOpen = open === i;
        const panelId = `${baseId}-panel-${i}`;
        const btnId = `${baseId}-btn-${i}`;
        return (
          <div key={item.q} className={`${styles.item} ${isOpen ? styles.open : ''}`}>
            <h3 className={styles.heading}>
              <button id={btnId} type="button" aria-expanded={isOpen} aria-controls={panelId} onClick={() => setOpen(isOpen ? -1 : i)} className={styles.trigger}>
                {item.q}
                <ChevronDown size={20} aria-hidden="true" className={styles.chevron} />
              </button>
            </h3>
            <div id={panelId} role="region" aria-labelledby={btnId} hidden={!isOpen} className={styles.panel}>
              <p>{item.a}</p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
