import { Link } from 'react-router-dom';
import Icon from './Icon';
import styles from './Card.module.css';

/** Tarjeta genérica con ícono, título, texto, contenido extra y enlace opcional */
export default function Card({ icon, title, text, children, to, linkLabel = 'Ver más', variant = 'default', className = '' }) {
  return (
    <article className={`${styles.card} ${styles[variant]} ${className}`}>
      {icon && (
        <div className={styles.icon}>
          {typeof icon === 'string' ? <Icon name={icon} size={26} /> : icon}
        </div>
      )}
      {title && <h3 className={styles.title}>{title}</h3>}
      {text && <p className={styles.text}>{text}</p>}
      {children}
      {to && (
        <Link to={to} className={styles.link}>
          {linkLabel} <span aria-hidden="true">→</span>
        </Link>
      )}
    </article>
  );
}
