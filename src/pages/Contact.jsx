import { useSearchParams } from 'react-router-dom';
import { Clock, Mail, MapPin, MessageCircle, Phone, ShieldAlert } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { SITE, WHATSAPP } from '@/config/site';
import { CONTACT_AREAS } from '@/data/formOptions';
import { trackEvent } from '@/services/analytics';
import { whatsappUrl } from '@/utils/format';
import PageHero from '@/components/layout/PageHero';
import SocialLinks from '@/components/layout/SocialLinks';
import { FormCard } from '@/components/forms';
import { Button, Section } from '@/components/ui';
import ContactForm from '@/features/forms/ContactForm';
import styles from './FormPageLayout.module.css';

export default function Contact() {
  usePageMeta({ title: 'Atención y contacto', description: 'Contáctanos, radica una PQRS o comunícate con el área que necesitas.' });
  const [params] = useSearchParams();
  const area = CONTACT_AREAS.some((a) => a.value === params.get('area')) ? params.get('area') : '';

  return (
    <>
      <PageHero title="Atención y contacto" description="Escríbenos, radica una petición, queja, reclamo o sugerencia, o comunícate con el área que necesitas." breadcrumb={[{ label: 'Contacto' }]} />
      <Section>
        <div className={styles.layout}>
          <FormCard title="Contáctenos" description="Selecciona el área o motivo y te responderemos con un número de radicado.">
            <ContactForm defaultArea={area} />
          </FormCard>
          <aside className={styles.aside}>
            <div className={styles.infoCard}>
              <h3>Información general</h3>
              <ul className={styles.infoList}>
                <li><MapPin size={18} aria-hidden="true" /> {SITE.address}</li>
                <li><Phone size={18} aria-hidden="true" /> <a href={`tel:${SITE.phone.replace(/\s/g, '')}`}>{SITE.phone}</a></li>
                <li><Mail size={18} aria-hidden="true" /> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></li>
                <li><Clock size={18} aria-hidden="true" /> {SITE.schedule}</li>
              </ul>
            </div>
            <div className={styles.infoCard}>
              <h3>Canales digitales</h3>
              <Button href={whatsappUrl(WHATSAPP.number, WHATSAPP.defaultMessage)} variant="secondary" full icon={<MessageCircle size={18} aria-hidden="true" />} onClick={() => trackEvent('whatsapp_click', { location: 'contact' })}>
                Escríbenos por WhatsApp
              </Button>
              <div style={{ marginTop: '1rem' }}><SocialLinks variant="dark" /></div>
            </div>
            <div className={styles.ethicsCard}>
              <h3><ShieldAlert size={20} aria-hidden="true" /> Línea ética</h3>
              <p>¿Conoces una posible irregularidad? Repórtala de forma confidencial o anónima por un canal independiente.</p>
              <Button to="/linea-etica" variant="light" size="sm">Ir a la línea ética</Button>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
