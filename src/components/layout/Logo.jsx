import { Link } from 'react-router-dom';
import logo from '@/assets/logo.png';
import { SITE } from '@/config/site';

export default function Logo({ height = 44, className = '' }) {
  return (
    <Link to="/" className={className} aria-label={`${SITE.name} – Ir al inicio`}>
      <img src={logo} alt={SITE.name} height={height} width={Math.round(height * 4.35)} style={{ height, width: 'auto' }} />
    </Link>
  );
}
