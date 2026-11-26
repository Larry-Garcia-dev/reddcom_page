export default function Loader() {
  return (
    <div role="status" aria-live="polite" style={{ display: 'grid', placeItems: 'center', minHeight: '50vh' }}>
      <div style={{ width: 44, height: 44, borderRadius: '50%', border: '4px solid var(--color-border)', borderTopColor: 'var(--color-blue)', animation: 'spin 0.8s linear infinite' }} />
      <span className="visually-hidden">Cargando…</span>
      <style>{'@keyframes spin{to{transform:rotate(360deg)}}'}</style>
    </div>
  );
}
