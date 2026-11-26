import { Clock, MapPin, Phone } from 'lucide-react';
import Badge from '../ui/Badge';
import styles from './OfficeCard.module.css';

export default function OfficeCard({ office, showMap = false }) {
  return (
    <article className={styles.card}>
      {showMap && (
        <iframe
          title={`Mapa de la oficina de ${office.city}`}
          className={styles.map}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          src={`https://maps.google.com/maps?q=${encodeURIComponent(office.mapQuery)}&z=12&output=embed`}
        />
      )}
      <div className={styles.body}>
        <div className={styles.head}>
          <h3 className={styles.city}>{office.city}</h3>
          <Badge tone="blue">Oficina física</Badge>
        </div>
        <ul className={styles.list}>
          <li><MapPin size={17} aria-hidden="true" /> {office.address}</li>
          <li><Clock size={17} aria-hidden="true" /> {office.schedule}</li>
          <li><Phone size={17} aria-hidden="true" /> <a href={`tel:${office.phone.replace(/\s/g, '')}`}>{office.phone}</a></li>
        </ul>
      </div>
    </article>
  );
}
