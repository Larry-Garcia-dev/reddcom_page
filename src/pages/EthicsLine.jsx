import { EyeOff, KeyRound, Lock, ShieldCheck } from 'lucide-react';
import { usePageMeta } from '@/hooks/usePageMeta';
import PageHero from '@/components/layout/PageHero';
import { FormCard } from '@/components/forms';
import { Card, Grid, Section, SectionHeader } from '@/components/ui';
import EthicsReportForm from '@/features/forms/EthicsReportForm';
import EthicsTrackForm from '@/features/forms/EthicsTrackForm';
import styles from './FormPageLayout.module.css';

const GUARANTEES = [
  { icon: <EyeOff size={26} />, title: 'Anonimato', text: 'Puedes reportar sin identificarte.' },
  { icon: <Lock size={26} />, title: 'Acceso restringido', text: 'Solo el Comité de Ética accede a los reportes.' },
  { icon: <KeyRound size={26} />, title: 'Código de consulta', text: 'Haz seguimiento sin exponer información del caso.' },
  { icon: <ShieldCheck size={26} />, title: 'No represalias', text: 'Protegemos a quien reporta de buena fe.' },
];

export default function EthicsLine() {
  usePageMeta({ title: 'Línea ética', description: 'Canal confidencial y anónimo para reportar posibles irregularidades.' });
  return (
    <>
      <PageHero title="Línea ética" description="Canal independiente, confidencial y con opción anónima para reportar conductas contrarias a la ética o posibles irregularidades." breadcrumb={[{ label: 'Línea ética' }]} />
      <Section background="soft">
        <Grid columns={4}>
          {GUARANTEES.map((g) => <Card key={g.title} icon={g.icon} title={g.title} text={g.text} variant="flat" />)}
        </Grid>
      </Section>
      <Section>
        <div className={styles.layout}>
          <FormCard title="Realizar un reporte" description="Este canal es distinto al formulario de contacto general y se gestiona de forma reservada.">
            <EthicsReportForm />
          </FormCard>
          <aside className={styles.aside} id="consulta">
            <FormCard title="Consultar reporte">
              <EthicsTrackForm />
            </FormCard>
          </aside>
        </div>
      </Section>
      <Section background="soft" narrow>
        <SectionHeader eyebrow="Transparencia" title="¿Cómo tratamos tu reporte?" />
        <ol>
          <li><strong>Almacenamiento:</strong> los reportes se guardan separados de las demás solicitudes, con acceso cifrado y restringido.</li>
          <li><strong>Acceso:</strong> únicamente los integrantes autorizados del Comité de Ética pueden ver su contenido.</li>
          <li><strong>Notificaciones:</strong> el Comité recibe un aviso de nuevo reporte sin el contenido del caso.</li>
          <li><strong>Seguimiento:</strong> con tu código consultas el estado y las respuestas públicas, sin revelar información.</li>
        </ol>
      </Section>
    </>
  );
}
