import { useState } from 'react';
import { Search } from 'lucide-react';
import { getEthicsReportStatus } from '@/services/submissionService';
import { CASE_STATUSES } from '@/data/formOptions';
import { formatDate, labelOf } from '@/utils/format';
import { FormStack, TextField } from '@/components/forms';
import { Alert, Badge, Button } from '@/components/ui';

/** Consulta anónima: muestra solo estado y nota pública, nunca el contenido */
export default function EthicsTrackForm() {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [report, setReport] = useState(undefined);

  const onSubmit = async (e) => {
    e.preventDefault();
    if (!/^[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/i.test(code.trim())) {
      setError('Ingresa un código válido con el formato XXXX-XXXX-XXXX.');
      return;
    }
    setError('');
    setLoading(true);
    try {
      setReport(await getEthicsReportStatus(code));
    } catch {
      setReport(undefined);
      setError('No fue posible realizar la consulta. Intenta más tarde.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <FormStack onSubmit={onSubmit}>
      <TextField
        id="trackingCode" name="trackingCode" label="Código de consulta" required placeholder="XXXX-XXXX-XXXX"
        value={code} onChange={(e) => setCode(e.target.value.toUpperCase())} error={error} autoComplete="off"
      />
      <Button type="submit" variant="outline" loading={loading} icon={<Search size={18} aria-hidden="true" />}>Consultar estado</Button>
      {report === null && <Alert type="warning">No encontramos un reporte con ese código. Verifica que esté bien escrito.</Alert>}
      {report && (
        <Alert type="success" title="Estado del reporte">
          <p>
            <Badge tone="blue">{labelOf(CASE_STATUSES, report.status)}</Badge> · Recibido el {formatDate(report.createdAt)}
          </p>
          <p>{report.publicNote}</p>
        </Alert>
      )}
    </FormStack>
  );
}
