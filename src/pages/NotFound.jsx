import { usePageMeta } from '@/hooks/usePageMeta';
import { Button, Section } from '@/components/ui';

export default function NotFound() {
  usePageMeta({ title: 'Página no encontrada', noindex: true });
  return (
    <Section narrow>
      <div style={{ textAlign: 'center', padding: '3rem 0' }}>
        <p style={{ fontSize: '5rem', fontWeight: 800, margin: 0, color: 'var(--color-blue)', fontFamily: 'var(--font-heading)' }}>404</p>
        <h1 style={{ fontSize: '1.8rem' }}>No encontramos esta página</h1>
        <p>Es posible que la dirección haya cambiado o no exista.</p>
        <Button to="/">Volver al inicio</Button>
      </div>
    </Section>
  );
}
