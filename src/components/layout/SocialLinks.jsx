import { Facebook, Instagram, Linkedin, Youtube } from 'lucide-react';
import { SOCIAL_LINKS } from '@/config/site';
import styles from './SocialLinks.module.css';

const ICONS = { facebook: Facebook, instagram: Instagram, linkedin: Linkedin, youtube: Youtube };

export default function SocialLinks({ variant = 'light' }) {
  return (
    <ul className={`${styles.list} ${styles[variant]}`}>
      {SOCIAL_LINKS.map(({ id, label, url }) => {
        const IconCmp = ICONS[id];
        return (
          <li key={id}>
            <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label} de Reddcom`} className={styles.link}>
              <IconCmp size={18} aria-hidden="true" />
            </a>
          </li>
        );
      })}
    </ul>
  );
}
