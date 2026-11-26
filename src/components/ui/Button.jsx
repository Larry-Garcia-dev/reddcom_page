import { Link } from 'react-router-dom';
import styles from './Button.module.css';

/**
 * Botón reutilizable. Renderiza <Link>, <a> o <button> según las props.
 * variant: primary | secondary | outline | ghost | light
 */
export default function Button({
  children, to, href, variant = 'primary', size = 'md', icon, iconRight, full = false, className = '', loading = false, ...rest
}) {
  const classes = [styles.btn, styles[variant], styles[size], full && styles.full, className].filter(Boolean).join(' ');
  const content = (
    <>
      {icon}
      <span>{loading ? 'Enviando…' : children}</span>
      {iconRight}
    </>
  );

  if (to) return <Link to={to} className={classes} {...rest}>{content}</Link>;
  if (href) return <a href={href} className={classes} target="_blank" rel="noopener noreferrer" {...rest}>{content}</a>;
  return (
    <button className={classes} disabled={loading || rest.disabled} aria-busy={loading} {...rest}>
      {content}
    </button>
  );
}
