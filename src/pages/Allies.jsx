import { usePageMeta } from '@/hooks/usePageMeta';
import { ALLIES } from '@/data/allies';
import PageHero from '@/components/layout/PageHero';
import { Grid, Section } from '@/components/ui';
import { AllyCard, CtaBanner } from '@/components/sections';

export default function Allies() {
  usePageMeta({ title: 'Aliados', description: 'Entidades financieras con convenio vigente con Reddcom Group.' });
  return (
    <>
      <PageHero title="Nuestros aliados" description="Entidades con convenio vigente con las que trabajamos para ofrecerte más alternativas." breadcrumb={[{ label: 'Servicios', to: '/servicios' }, { label: 'Aliados' }]} />
      <Section>
        <Grid columns={2}>
          {ALLIES.map((a) => <AllyCard key={a.id} ally={a} />)}
        </Grid>
      </Section>
      <CtaBanner title="¿Tu entidad quiere ser aliada?" text="Escríbenos al área comercial y conversemos." primary={{ label: 'Contactar al área comercial', to: '/contacto?area=comercial' }} secondary={null} />
    </>
  );
}
