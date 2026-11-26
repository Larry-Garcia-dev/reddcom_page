import { Fragment, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { CASE_STATUSES } from '@/data/formOptions';
import { formatDate, labelOf } from '@/utils/format';
import { Badge } from '@/components/ui';
import CaseDetail from './CaseDetail';
import styles from './Admin.module.css';

const STATUS_TONE = { recibido: 'orange', asignado: 'blue', 'en-proceso': 'blue', respondido: 'teal', cerrado: 'gray' };

/** Tabla reutilizable de casos. columns: [{ key, label, render(item) }] */
export default function CasesTable({ items, columns, onSave, emptyText = 'No hay registros con los filtros seleccionados.' }) {
  const [openId, setOpenId] = useState(null);
  if (items.length === 0) return <p className={styles.empty}>{emptyText}</p>;

  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            {columns.map((c) => <th key={c.key} scope="col">{c.label}</th>)}
            <th scope="col">Estado</th>
            <th scope="col">Fecha</th>
            <th scope="col"><span className="visually-hidden">Acciones</span></th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => {
            const open = openId === item.id;
            return (
              <Fragment key={item.id}>
                <tr className={open ? styles.rowOpen : ''}>
                  {columns.map((c) => <td key={c.key} data-label={c.label}>{c.render(item)}</td>)}
                  <td data-label="Estado"><Badge tone={STATUS_TONE[item.status]}>{labelOf(CASE_STATUSES, item.status)}</Badge></td>
                  <td data-label="Fecha">{formatDate(item.createdAt)}</td>
                  <td>
                    <button type="button" className={styles.expand} aria-expanded={open} onClick={() => setOpenId(open ? null : item.id)}>
                      {open ? 'Cerrar' : 'Gestionar'} <ChevronDown size={16} aria-hidden="true" />
                    </button>
                  </td>
                </tr>
                {open && (
                  <tr className={styles.detailRow}>
                    <td colSpan={columns.length + 3}><CaseDetail item={item} onSave={onSave} /></td>
                  </tr>
                )}
              </Fragment>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
