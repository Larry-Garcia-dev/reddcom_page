import { useEffect, useState } from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import { ChevronDown, Menu, X, ShieldAlert } from 'lucide-react';
import { NAVIGATION } from '@/config/site';
import Container from '../ui/Container';
import Button from '../ui/Button';
import Logo from './Logo';
import styles from './Header.module.css';

const canHover = () => typeof window !== 'undefined' && window.matchMedia('(hover: hover) and (min-width: 1081px)').matches;

function NavItem({ item, onNavigate }) {
  const [open, setOpen] = useState(false);
  const linkClass = ({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`;

  if (!item.children) {
    return (
      <li>
        <NavLink to={item.to} end={item.to === '/'} className={linkClass} onClick={onNavigate}>
          {item.label}
        </NavLink>
      </li>
    );
  }

  return (
    <li
      className={`${styles.hasChildren} ${open ? styles.open : ''}`}
      onMouseEnter={() => canHover() && setOpen(true)}
      onMouseLeave={() => canHover() && setOpen(false)}
      onKeyDown={(e) => e.key === 'Escape' && setOpen(false)}
    >
      <button type="button" className={styles.link} aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((v) => !v)}>
        {item.label} <ChevronDown size={16} aria-hidden="true" className={styles.chevron} />
      </button>
      <ul className={styles.submenu}>
        {item.children.map((child) => (
          <li key={child.to}>
            <NavLink to={child.to} end className={styles.sublink} onClick={() => { setOpen(false); onNavigate(); }}>
              {child.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </li>
  );
}

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => setMenuOpen(false), [pathname]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.topbar}>
        <Container className={styles.topbarInner}>
          <span>Asesoría financiera con confianza</span>
          <NavLink to="/linea-etica" className={styles.ethics}>
            <ShieldAlert size={15} aria-hidden="true" /> Línea ética
          </NavLink>
        </Container>
      </div>
      <Container className={styles.inner}>
        <Logo height={42} />
        <nav id="main-nav" className={`${styles.nav} ${menuOpen ? styles.navOpen : ''}`} aria-label="Navegación principal">
          <ul className={styles.list}>
            {NAVIGATION.map((item) => (
              <NavItem key={item.label} item={item} onNavigate={() => setMenuOpen(false)} />
            ))}
          </ul>
          <Button to="/solicita-tu-credito" size="sm" className={styles.cta}>Solicita tu crédito</Button>
        </nav>
        <button
          type="button" className={styles.toggle} aria-expanded={menuOpen} aria-controls="main-nav"
          aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setMenuOpen((v) => !v)}
        >
          {menuOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </Container>
    </header>
  );
}
