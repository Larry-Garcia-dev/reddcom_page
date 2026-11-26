import { MapPin } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { COMMERCIAL_COVERAGE, OFFICES } from '@/data/offices';
import PageHero from '@/components/layout/PageHero';
import { Badge, Grid, Section, SectionHeader } from '@/components/ui';
import { CtaBanner, OfficeCard } from '@/components/sections';
import styles from './Coverage.module.css';

export default function Coverage() {
  usePageMeta({ title: 'Cobertura', description: 'Oficinas físicas y ciudades con cobertura comercial de Reddcom Group.' });
  return (
    <>
      <PageHero title="Cobertura" description="Oficinas físicas y una red comercial que llega a diferentes ciudades del país." breadcrumb={[{ label: 'Servicios', to: '/servicios' }, { label: 'Cobertura' }]} />
      <Section>
        <SectionHeader align="left" eyebrow="Presencia física" title="Nuestras oficinas" />
        <Grid columns={3}>
          {OFFICES.map((o) => <OfficeCard key={o.id} office={o} showMap />)}
        </Grid>
      </Section>
      <Section background="soft">
        <SectionHeader align="left" eyebrow="Cobertura comercial" title="Ciudades atendidas por nuestros asesores" description="En estas ciudades te atendemos a través de nuestra red de asesores comerciales." />
        <ul className={styles.cities}>
          {COMMERCIAL_COVERAGE.map((c) => <li key={c}><MapPin size={16} aria-hidden="true" /> {c}</li>)}
        </ul>
        <p className={styles.legend}><Badge tone="blue">Oficina física</Badge> Atención presencial · <Badge tone="teal">Cobertura comercial</Badge> Atención a través de asesores</p>
      </Section>
      <CtaBanner />
    </>
  );
}
