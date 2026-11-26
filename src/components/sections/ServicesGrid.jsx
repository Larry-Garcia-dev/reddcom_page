import { SERVICES } from '@/data/services';
import Card from '../ui/Card';
import Grid from '../ui/Grid';

export default function ServicesGrid({ services = SERVICES, columns = 4 }) {
  return (
    <Grid columns={columns}>
      {services.map((s) => (
        <Card key={s.slug} icon={s.icon} title={s.title} text={s.summary} to={`/servicios/${s.slug}`} linkLabel="Conocer más" />
      ))}
    </Grid>
  );
}
