import { usePageMeta } from '@/hooks/usePageMeta';
import { Container } from '@/components/ui';
import AdminPanel from '@/features/admin/AdminPanel';

export default function Admin() {
  usePageMeta({ title: 'Panel de administración', noindex: true });
  return (
    <div style={{ background: 'var(--color-bg-soft)', padding: '2.5rem 0 4rem' }}>
      <Container>
        <h1 style={{ fontSize: '1.8rem' }}>Panel de solicitudes</h1>
        <AdminPanel />
      </Container>
    </div>
  );
}
