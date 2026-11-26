import { Navigate, useParams } from 'react-router-dom';
import { CheckCircle2, FileText, Users } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { FAQS, SERVICES } from '@/data/services';
import PageHero from '@/components/layout/PageHero';
import { Accordion, Alert, Button, Card, Grid, Section, SectionHeader } from '@/components/ui';
import { ServicesGrid, StepsTimeline } from '@/components/sections';
import styles from './ServiceDetail.module.css';

function List({ items }) {
  return (
    <ul className={styles.list}>
      {items.map((i) => <li key={i}><CheckCircle2 size={18} aria-hidden="true" /> {i}</li>)}
    </ul>
  );
}

export default function ServiceDetail() {
  const { slug } = useParams();
  const service = SERVICES.find((s) => s.slug === slug);
  usePageMeta({ title: service?.title, description: service?.summary });
  if (!service) return <Navigate to="/servicios" replace />;

  return (
    <>
      <PageHero title={service.title} description={service.summary} breadcrumb={[{ label: 'Servicios', to: '/servicios' }, { label: service.title }]}>
        <div className={styles.heroActions}>
          <Button to={`/solicita-tu-credito?producto=${service.slug}`} variant="light" size="lg">Solicitar asesoría</Button>
        </div>
      </PageHero>

      <Section>
        <Grid columns={3}>
          <Card icon={<Users size={26} />} title="¿A quién va dirigido?" variant="flat"><List items={service.audience} /></Card>
          <Card icon={<CheckCircle2 size={26} />} title="Características" variant="flat"><List items={service.features} /></Card>
          <Card icon={<FileText size={26} />} title="Requisitos generales" variant="flat"><List items={service.requirements} /></Card>
        </Grid>
        <div className={styles.note}>
          <Alert type="info">
            Los requisitos pueden variar según la entidad financiera. La aprobación, condiciones y desembolso dependen de
            la entidad y de su estudio.
          </Alert>
        </div>
      </Section>

      <Section background="soft">
        <SectionHeader eyebrow="Acompañamiento" title="Así funciona" />
        <StepsTimeline />
      </Section>

      <Section narrow>
        <SectionHeader eyebrow="Preguntas frecuentes" title="Dudas comunes" />
        <Accordion items={FAQS} />
      </Section>

      <Section background="soft">
        <SectionHeader title="Otros servicios" />
        <ServicesGrid services={SERVICES.filter((s) => s.slug !== slug)} columns={3} />
      </Section>
    </>
  );
}
