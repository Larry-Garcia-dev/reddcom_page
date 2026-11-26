import { WHATSAPP } from '@/config/site';
import { trackEvent } from '@/services/analytics';
import { whatsappUrl } from '@/utils/format';
import styles from './WhatsAppButton.module.css';

/** Botón flotante de WhatsApp visible en todas las páginas */
export default function WhatsAppButton() {
  return (
    <a
      href={whatsappUrl(WHATSAPP.number, WHATSAPP.defaultMessage)}
      target="_blank" rel="noopener noreferrer" className={styles.button}
      aria-label="Escríbenos por WhatsApp" onClick={() => trackEvent('whatsapp_click', { location: 'floating' })}
    >
      <svg viewBox="0 0 32 32" width="30" height="30" aria-hidden="true" fill="currentColor">
        <path d="M16.04 3C8.88 3 3.06 8.82 3.06 15.98c0 2.29.6 4.53 1.74 6.5L3 29l6.68-1.75a12.94 12.94 0 0 0 6.36 1.62h.01c7.16 0 12.98-5.82 12.98-12.98C29.03 8.82 23.2 3 16.04 3Zm0 23.68h-.01a10.77 10.77 0 0 1-5.49-1.5l-.39-.23-3.97 1.04 1.06-3.87-.26-.4a10.74 10.74 0 0 1-1.65-5.74c0-5.95 4.84-10.79 10.8-10.79 2.88 0 5.59 1.12 7.62 3.17a10.71 10.71 0 0 1 3.16 7.63c0 5.95-4.84 10.79-10.87 10.79Zm5.92-8.08c-.32-.16-1.92-.95-2.22-1.06-.3-.11-.51-.16-.73.16-.22.32-.84 1.06-1.03 1.28-.19.22-.38.24-.7.08-.32-.16-1.37-.5-2.6-1.6-.96-.86-1.61-1.92-1.8-2.24-.19-.32-.02-.5.14-.66.15-.14.32-.38.49-.57.16-.19.21-.32.32-.54.11-.22.05-.4-.03-.57-.08-.16-.73-1.75-1-2.4-.26-.63-.53-.54-.73-.55h-.62c-.22 0-.57.08-.86.4-.3.32-1.14 1.11-1.14 2.7s1.16 3.13 1.33 3.35c.16.22 2.29 3.5 5.55 4.9.78.34 1.38.54 1.85.69.78.25 1.49.21 2.05.13.63-.09 1.92-.78 2.19-1.54.27-.76.27-1.41.19-1.54-.08-.14-.3-.22-.62-.38Z" />
      </svg>
      <span className={styles.tooltip}>¿Hablamos?</span>
    </a>
  );
}
