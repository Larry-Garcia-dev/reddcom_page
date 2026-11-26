import { usePageMeta } from '@/hooks/usePageMeta';
import PageHero from '@/components/layout/PageHero';
import { Alert, Section } from '@/components/ui';
import { SITE } from '@/config/site';

const CONTENT = {
  privacy: {
    title: 'Política de tratamiento de datos personales',
    sections: [
      ['Responsable', `${SITE.name}, con domicilio en ${SITE.address}. Correo: ${SITE.email}.`],
      ['Finalidades', 'Atender solicitudes, PQRS, procesos de selección, vinculación de asesores, asesoría financiera y gestión de reportes éticos.'],
      ['Derechos del titular', 'Conocer, actualizar, rectificar y suprimir sus datos, revocar la autorización y presentar quejas ante la autoridad competente, conforme a la Ley 1581 de 2012.'],
      ['Conservación', 'Los datos se conservan durante el tiempo necesario para cumplir las finalidades y las obligaciones legales aplicables.'],
      ['Cookies y medición', 'El sitio utiliza herramientas de medición de visitas y eventos (por ejemplo, clics en WhatsApp y envíos de formularios) con fines estadísticos.'],
    ],
  },
  terms: {
    title: 'Términos y condiciones',
    sections: [
      ['Objeto', 'Este sitio ofrece información institucional y canales de contacto de Reddcom Group.'],
      ['Alcance de la asesoría', 'Reddcom brinda asesoría y acompañamiento. La aprobación, condiciones y desembolso de los créditos dependen exclusivamente de la entidad financiera.'],
      ['Propiedad intelectual', 'Los contenidos, marcas y logotipos son propiedad de sus respectivos titulares.'],
    ],
  },
};

export default function Legal({ type }) {
  const { title, sections } = CONTENT[type];
  usePageMeta({ title });
  return (
    <>
      <PageHero title={title} breadcrumb={[{ label: title }]} />
      <Section narrow>
        <Alert type="warning">Texto de referencia. Debe reemplazarse por la versión aprobada por Reddcom.</Alert>
        {sections.map(([h, p]) => (
          <div key={h} style={{ marginTop: '2rem' }}>
            <h2 style={{ fontSize: '1.3rem' }}>{h}</h2>
            <p>{p}</p>
          </div>
        ))}
      </Section>
    </>
  );
}
