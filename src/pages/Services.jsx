import { usePageMeta } from '@/hooks/usePageMeta';
import { FAQS } from '@/data/services';
import PageHero from '@/components/layout/PageHero';
import { Accordion, Section, SectionHeader } from '@/components/ui';
import { CtaBanner, ServicesGrid, StepsTimeline } from '@/components/sections';

export default function Services() {
  usePageMeta({ title: 'Servicios', description: 'Crédito de libranza, crédito para pensionados, compra de cartera y asesoría financiera.' });
  return (
    <>
      <PageHero title="Nuestros servicios" description="Asesoría y acompañamiento para acceder a soluciones financieras con entidades aliadas." breadcrumb={[{ label: 'Servicios' }]} />
      <Section>
        <ServicesGrid columns={2} />
      </Section>
      <Section background="soft">
        <SectionHeader eyebrow="Acompañamiento" title="Pasos del proceso" />
        <StepsTimeline />
      </Section>
      <Section narrow>
        <SectionHeader eyebrow="Preguntas frecuentes" title="Resolvemos tus dudas" />
        <Accordion items={FAQS} />
      </Section>
      <CtaBanner />
    </>
  );
}
