import { ArrowRight, MapPin } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { VALUES } from '@/data/company';
import { ALLIES } from '@/data/allies';
import { COMMERCIAL_COVERAGE, OFFICES } from '@/data/offices';
import { Button, Card, Grid, Section, SectionHeader } from '@/components/ui';
import { AllyCard, CtaBanner, HomeHero, PhotoPlaceholder, ServicesGrid, StatsBar, StepsTimeline } from '@/components/sections';
import styles from './Home.module.css';

export default function Home() {
  usePageMeta({ description: 'Reddcom Group: asesoría financiera, créditos de libranza, pensionados y compra de cartera con entidades aliadas.' });

  return (
    <>
      <HomeHero />
      <StatsBar />

      <Section>
        <div className={styles.split}>
          <div>
            <SectionHeader align="left" eyebrow="Quiénes somos" title="Una red que conecta personas con oportunidades" />
            <p className={styles.lead}>
              Somos un grupo especializado en asesoría financiera. Acompañamos a empleados, pensionados e independientes
              para que accedan a soluciones de crédito con entidades aliadas, con información clara y un trato cercano.
            </p>
            <Button to="/sobre-reddcom" variant="outline" iconRight={<ArrowRight size={18} aria-hidden="true" />}>Conoce más de nosotros</Button>
          </div>
          <PhotoPlaceholder label="Foto real del equipo Reddcom" />
        </div>
      </Section>

      <Section background="soft">
        <SectionHeader eyebrow="Servicios" title="Soluciones pensadas para ti" description="Te orientamos para elegir la alternativa que mejor se ajusta a tu perfil." />
        <ServicesGrid />
        <div className={styles.center}>
          <Button to="/servicios" iconRight={<ArrowRight size={18} aria-hidden="true" />}>Conoce nuestros servicios</Button>
        </div>
      </Section>

      <Section background="dark">
        <SectionHeader light eyebrow="Nuestra propuesta de valor" title="Por qué elegir Reddcom" />
        <Grid columns={4}>
          {VALUES.map((v) => <Card key={v.title} variant="glass" icon={v.icon} title={v.title} text={v.text} />)}
        </Grid>
      </Section>

      <Section>
        <SectionHeader eyebrow="Así te acompañamos" title="Un proceso claro, paso a paso" />
        <StepsTimeline />
      </Section>

      <Section background="soft">
        <SectionHeader eyebrow="Aliados" title="Entidades que confían en nosotros" description="Trabajamos con entidades financieras con convenio vigente." />
        <Grid columns={4}>
          {ALLIES.map((a) => <AllyCard key={a.id} ally={a} compact />)}
        </Grid>
        <div className={styles.center}><Button to="/aliados" variant="ghost">Ver todos los aliados →</Button></div>
      </Section>

      <Section>
        <div className={styles.split}>
          <div>
            <SectionHeader align="left" eyebrow="Cobertura" title="Presentes en todo el país" description="Oficinas físicas y una red comercial que llega a más ciudades." />
            <ul className={styles.cities}>
              {OFFICES.map((o) => <li key={o.id} className={styles.office}><MapPin size={16} aria-hidden="true" /> {o.city}</li>)}
              {COMMERCIAL_COVERAGE.slice(0, 6).map((c) => <li key={c}>{c}</li>)}
              <li>y más…</li>
            </ul>
            <Button to="/cobertura" variant="outline">Ver cobertura completa</Button>
          </div>
          <PhotoPlaceholder label="Foto real de nuestras oficinas" />
        </div>
      </Section>

      <CtaBanner />
    </>
  );
}
