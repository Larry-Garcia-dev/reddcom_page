import { Camera } from 'lucide-react';
import styles from './PhotoPlaceholder.module.css';

/**
 * Espacio reservado para fotografías reales del equipo/oficinas.
 * Reemplazar `src` por fotos aprobadas (no usar modelos como integrantes reales).
 */
export default function PhotoPlaceholder({ src, alt = '', label = 'Fotografía real del equipo', ratio = '4 / 3' }) {
  if (src) return <img src={src} alt={alt} loading="lazy" className={styles.img} style={{ aspectRatio: ratio }} />;
  return (
    <div className={styles.placeholder} style={{ aspectRatio: ratio }} role="img" aria-label={label}>
      <Camera size={34} aria-hidden="true" />
      <span>{label}</span>
    </div>
  );
}
