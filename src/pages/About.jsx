import { Eye, Target } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { ABOUT, MILESTONES, TEAM, VALUES } from '@/data/company';
import PageHero from '@/components/layout/PageHero';
import { Card, Grid, Section, SectionHeader } from '@/components/ui';
import { CtaBanner, PhotoPlaceholder, StatsBar } from '@/components/sections';
import styles from './About.module.css';

export default function About() {
  usePageMeta({ title: 'Sobre Reddcom', description: 'Historia, misión, visión, valores y equipo de Reddcom Group.' });
  return (
    <>
      <PageHero title="Sobre Reddcom" description="Conoce nuestra historia, lo que nos mueve y el equipo que lo hace posible." breadcrumb={[{ label: 'Sobre Reddcom' }]} />
      <div className={styles.statsGap}><StatsBar /></div>

      <Section>
        <div className={styles.split}>
          <div>
            <SectionHeader align="left" eyebrow="Nuestra historia" title="Crecemos conectando personas" />
            <p className={styles.text}>{ABOUT.history}</p>
          </div>
          <PhotoPlaceholder label="Foto real de la empresa" />
        </div>
      </Section>

      <Section background="soft">
        <Grid columns={2}>
          <Card icon={<Target size={26} />} title="Misión" text={ABOUT.mission} variant="flat" />
          <Card icon={<Eye size={26} />} title="Visión" text={ABOUT.vision} variant="flat" />
        </Grid>
      </Section>

      <Section>
        <SectionHeader eyebrow="Valores" title="Lo que nos define" />
        <Grid columns={4}>
          {VALUES.map((v) => <Card key={v.title} icon={v.icon} title={v.title} text={v.text} />)}
        </Grid>
      </Section>

      <Section background="dark">
        <SectionHeader light eyebrow="Trayectoria" title="Nuestro camino" />
        <ol className={styles.timeline}>
          {MILESTONES.map((m) => (
            <li key={m.year}><span className={styles.year}>{m.year}</span><p>{m.text}</p></li>
          ))}
        </ol>
      </Section>

      <Section>
        <SectionHeader eyebrow="Equipo" title="Equipo directivo y comercial" description="Personas comprometidas con brindar un acompañamiento honesto y profesional." />
        <Grid columns={4}>
          {TEAM.map((t) => (
            <article key={t.name} className={styles.member}>
              <PhotoPlaceholder label="Foto real" ratio="1 / 1" />
              <h3>{t.name}</h3>
              <p>{t.role}</p>
            </article>
          ))}
        </Grid>
      </Section>
      <CtaBanner title="¿Quieres ser parte de Reddcom?" text="Conoce nuestras vacantes o vincúlate como asesor comercial." primary={{ label: 'Trabaja con nosotros', to: '/trabaja-con-nosotros' }} secondary={null} />
    </>
  );
}
