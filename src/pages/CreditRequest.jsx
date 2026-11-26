import { useSearchParams } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { SERVICES, ACCOMPANIMENT_STEPS } from '@/data/services';
import PageHero from '@/components/layout/PageHero';
import { FormCard } from '@/components/forms';
import { Section } from '@/components/ui';
import CreditForm from '@/features/forms/CreditForm';
import styles from './FormPageLayout.module.css';

export default function CreditRequest() {
  usePageMeta({ title: 'Solicita tu crédito', description: 'Solicita asesoría para tu crédito. Un asesor de Reddcom te contactará.' });
  const [params] = useSearchParams();
  const product = SERVICES.some((s) => s.slug === params.get('producto')) ? params.get('producto') : '';

  return (
    <>
      <PageHero title="Solicita tu crédito o recibe asesoría" description="Déjanos tus datos y un asesor te contactará para orientarte." breadcrumb={[{ label: 'Solicita tu crédito' }]} />
      <Section>
        <div className={styles.layout}>
          <FormCard title="Solicitud de asesoría" description="Completa el formulario; te tomará menos de 2 minutos.">
            <CreditForm defaultProduct={product} />
          </FormCard>
          <aside className={styles.aside}>
            <div className={styles.infoCard}>
              <h3>¿Qué sigue después?</h3>
              <ul className={styles.infoList}>
                {ACCOMPANIMENT_STEPS.map((s) => (
                  <li key={s.title}><CheckCircle2 size={18} aria-hidden="true" /> <span><strong>{s.title}:</strong> {s.text}</span></li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
