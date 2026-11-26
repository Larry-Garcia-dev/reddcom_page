import { useState } from 'react';
import { CASE_STATUSES } from '@/data/formOptions';
import { formatDate, labelOf } from '@/utils/format';
import { SelectField, TextAreaField, TextField } from '@/components/forms';
import { Button } from '@/components/ui';
import { FIELD_LABELS, displayValue } from './FIELD_LABELS';
import styles from './Admin.module.css';

/** Detalle de un caso: datos, estado, responsable, respuesta e historial */
export default function CaseDetail({ item, onSave, showHistory = true, assigneeLabel = 'Responsable asignado' }) {
  const [status, setStatus] = useState(item.status);
  const [assignee, setAssignee] = useState(item.assignee ?? '');
  const [note, setNote] = useState('');

  const save = (e) => {
    e.preventDefault();
    onSave(item.id, { status, assignee }, note || `Estado: ${labelOf(CASE_STATUSES, status)}`);
    setNote('');
  };

  return (
    <div className={styles.detail}>
      <dl className={styles.dataList}>
        {Object.entries(item.data).filter(([k]) => FIELD_LABELS[k]).map(([k, v]) => (
          <div key={k}><dt>{FIELD_LABELS[k]}</dt><dd>{displayValue(v)}</dd></div>
        ))}
      </dl>
      <form className={styles.manage} onSubmit={save}>
        <SelectField id={`st-${item.id}`} label="Estado" options={CASE_STATUSES} value={status} onChange={(e) => setStatus(e.target.value)} placeholder="Estado" />
        <TextField id={`as-${item.id}`} label={assigneeLabel} value={assignee} onChange={(e) => setAssignee(e.target.value)} placeholder="Nombre del responsable" />
        <TextAreaField id={`nt-${item.id}`} label="Respuesta / nota interna" value={note} onChange={(e) => setNote(e.target.value)} rows={3} />
        <Button type="submit" size="sm">Guardar cambios</Button>
      </form>
      {showHistory && item.history && (
        <ol className={styles.history}>
          {item.history.map((h, i) => (
            <li key={i}><time>{formatDate(h.at)}</time> · <strong>{labelOf(CASE_STATUSES, h.status)}</strong> — {h.note}</li>
          ))}
        </ol>
      )}
    </div>
  );
}
