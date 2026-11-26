import { useRef, useState } from 'react';
import { Briefcase, MapPin } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import { VACANCIES } from '@/data/vacancies';
import PageHero from '@/components/layout/PageHero';
import { FormCard } from '@/components/forms';
import { Badge, Button, Grid, Section, SectionHeader } from '@/components/ui';
import WorkWithUsForm from '@/features/forms/WorkWithUsForm';
import styles from './WorkWithUs.module.css';

export default function WorkWithUs() {
  usePageMeta({ title: 'Trabaja con nosotros', description: 'Vacantes, vinculación de asesores comerciales y referidos en Reddcom Group.' });
  const formRef = useRef(null);
  const [preset, setPreset] = useState({});

  const goToForm = (option, position) => {
    setPreset({ option, position, key: Date.now() });
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      <PageHero title="Trabaja con nosotros" description="Haz parte de un equipo que conecta personas con oportunidades. Postúlate, vincúlate como asesor o refiere a alguien." breadcrumb={[{ label: 'Trabaja con nosotros' }]} />

      <Section>
        <SectionHeader eyebrow="Vacantes" title="Oportunidades abiertas" />
        <Grid columns={3}>
          {VACANCIES.map((v) => (
            <article key={v.id} className={styles.vacancy}>
              <Badge tone="teal">{v.type}</Badge>
              <h3>{v.title}</h3>
              <p className={styles.city}><MapPin size={16} aria-hidden="true" /> {v.city}</p>
              <p className={styles.desc}>{v.description}</p>
              <Button size="sm" variant="outline" icon={<Briefcase size={16} aria-hidden="true" />} onClick={() => goToForm('vacante', v.title)}>Postularme</Button>
            </article>
          ))}
        </Grid>
      </Section>

      <Section background="soft">
        <div className={styles.paths}>
          <article>
            <h3>Vincúlate como asesor comercial</h3>
            <p>Si tienes experiencia comercial o financiera, únete a nuestra red y crece con nosotros.</p>
            <Button size="sm" onClick={() => goToForm('asesor')}>Quiero ser asesor</Button>
          </article>
          <article>
            <h3>Refiere un asesor</h3>
            <p>¿Conoces a alguien con perfil comercial? Compártenos sus datos con su autorización.</p>
            <Button size="sm" variant="outline" onClick={() => goToForm('referido')}>Referir a alguien</Button>
          </article>
        </div>
      </Section>

      <Section narrow>
        <div ref={formRef} className={styles.anchor}>
          <FormCard title="Formulario de vinculación" description="Elige una opción y completa los campos correspondientes.">
            <WorkWithUsForm key={preset.key} preselectedOption={preset.option} preselectedPosition={preset.position} />
          </FormCard>
        </div>
      </Section>
    </>
  );
}
