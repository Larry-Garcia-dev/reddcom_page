import { useMemo, useState } from 'react';
import { Download, Lock } from 'lucide-react';
import {
  FORM_TYPES, listEthicsReports, listSubmissions, updateEthicsReport, updateSubmission,
} from '@/services/submissionService';
import { AREA_LABELS, ROLES, canSeeArea } from '@/data/roles';
import { CASE_STATUSES, ETHICS_CATEGORIES } from '@/data/formOptions';
import { exportToCsv } from '@/utils/csv';
import { formatDate, labelOf } from '@/utils/format';
import { SelectField, TextField } from '@/components/forms';
import { Alert, Button } from '@/components/ui';
import CasesTable from './CasesTable';
import styles from './Admin.module.css';

const TYPE_OPTIONS = Object.entries(FORM_TYPES).map(([value, t]) => ({ value, label: t.label }));
const AREA_OPTIONS = Object.entries(AREA_LABELS).map(([value, label]) => ({ value, label }));

const SUBMISSION_COLUMNS = [
  { key: 'filing', label: 'Radicado', render: (s) => <code>{s.filingNumber}</code> },
  { key: 'type', label: 'Formulario', render: (s) => FORM_TYPES[s.type]?.label },
  { key: 'area', label: 'Área', render: (s) => AREA_LABELS[s.area] ?? s.area },
  { key: 'name', label: 'Solicitante', render: (s) => s.data.name || s.data.referrerName || '—' },
  { key: 'assignee', label: 'Responsable', render: (s) => s.assignee || <em>Sin asignar</em> },
];

const ETHICS_COLUMNS = [
  { key: 'code', label: 'Código', render: (r) => <code>{r.trackingCode}</code> },
  { key: 'mode', label: 'Tipo', render: (r) => (r.data.anonymous ? 'Anónimo' : 'Confidencial') },
  { key: 'category', label: 'Categoría', render: (r) => labelOf(ETHICS_CATEGORIES, r.data.category) },
];

function useFilters() {
  const [filters, setFilters] = useState({ type: '', area: '', status: '', q: '' });
  const onChange = (e) => setFilters((f) => ({ ...f, [e.target.name]: e.target.value }));
  return [filters, onChange];
}

export default function AdminPanel() {
  const [roleValue, setRoleValue] = useState('admin');
  const role = ROLES.find((r) => r.value === roleValue);
  const [submissions, setSubmissions] = useState(listSubmissions);
  const [ethics, setEthics] = useState(listEthicsReports);
  const [filters, onFilterChange] = useFilters();
  const [tab, setTab] = useState('solicitudes');
  const activeTab = role.ethics ? 'etica' : tab === 'etica' ? 'solicitudes' : tab;

  const visible = useMemo(() => {
    const q = filters.q.trim().toLowerCase();
    return submissions.filter((s) =>
      canSeeArea(role, s.area)
      && (!filters.type || s.type === filters.type)
      && (!filters.area || s.area === filters.area)
      && (!filters.status || s.status === filters.status)
      && (!q || JSON.stringify(s).toLowerCase().includes(q)));
  }, [submissions, filters, role]);

  const handleExport = () => exportToCsv(`solicitudes-${Date.now()}.csv`, visible, [
    { label: 'Radicado', get: (s) => s.filingNumber },
    { label: 'Formulario', get: (s) => FORM_TYPES[s.type]?.label },
    { label: 'Área', get: (s) => AREA_LABELS[s.area] },
    { label: 'Estado', get: (s) => labelOf(CASE_STATUSES, s.status) },
    { label: 'Responsable', get: (s) => s.assignee },
    { label: 'Nombre', get: (s) => s.data.name || s.data.referrerName },
    { label: 'Correo', get: (s) => s.data.email },
    { label: 'Teléfono', get: (s) => s.data.phone || s.data.referrerContact },
    { label: 'Fecha', get: (s) => formatDate(s.createdAt) },
  ]);

  const saveSubmission = (id, changes, note) => setSubmissions(updateSubmission(id, changes, note));
  const saveEthics = (id, changes, note) => setEthics(updateEthicsReport(id, { ...changes, publicNote: note }));

  return (
    <div className={styles.panel}>
      <Alert type="warning" title="Modo demostración">
        Los registros se guardan en este navegador. En producción, el panel se conecta al backend con autenticación,
        permisos por área, almacenamiento cifrado de adjuntos y notificaciones por correo.
      </Alert>

      <div className={styles.toolbar}>
        <SelectField id="role" label="Ingresar como (rol)" options={ROLES} value={roleValue} onChange={(e) => setRoleValue(e.target.value)} placeholder="Rol" />
        <div className={styles.tabs} role="tablist">
          {!role.ethics && (
            <button type="button" role="tab" aria-selected={activeTab === 'solicitudes'} className={activeTab === 'solicitudes' ? styles.tabActive : ''} onClick={() => setTab('solicitudes')}>
              Solicitudes ({visible.length})
            </button>
          )}
          {role.ethics && (
            <button type="button" role="tab" aria-selected className={styles.tabActive}>
              <Lock size={14} aria-hidden="true" /> Línea ética ({ethics.length})
            </button>
          )}
        </div>
      </div>

      {activeTab === 'solicitudes' && (
        <>
          <div className={styles.filters}>
            <SelectField id="f-type" name="type" label="Formulario" options={TYPE_OPTIONS} value={filters.type} onChange={onFilterChange} placeholder="Todos" />
            <SelectField id="f-area" name="area" label="Área" options={AREA_OPTIONS.filter((a) => canSeeArea(role, a.value))} value={filters.area} onChange={onFilterChange} placeholder="Todas" />
            <SelectField id="f-status" name="status" label="Estado" options={CASE_STATUSES} value={filters.status} onChange={onFilterChange} placeholder="Todos" />
            <TextField id="f-q" name="q" label="Buscar" value={filters.q} onChange={onFilterChange} placeholder="Radicado, nombre, correo…" />
            <Button variant="outline" size="sm" onClick={handleExport} disabled={!visible.length} icon={<Download size={16} aria-hidden="true" />}>Exportar CSV</Button>
          </div>
          <CasesTable items={visible} columns={SUBMISSION_COLUMNS} onSave={saveSubmission} />
        </>
      )}

      {activeTab === 'etica' && (
        <>
          <Alert type="info">
            Acceso exclusivo del Comité de Ética. La nota que guardes se mostrará al denunciante cuando consulte con su código.
          </Alert>
          <CasesTable items={ethics} columns={ETHICS_COLUMNS} onSave={saveEthics} emptyText="No hay reportes registrados." />
        </>
      )}
    </div>
  );
}
