import { Link } from 'react-router-dom';
import { CheckboxField } from '@/components/forms';

/** Autorización de tratamiento de datos reutilizable */
export default function DataConsent({ form, name = 'consent', extra = '' }) {
  return (
    <CheckboxField
      {...form.fieldProps(name)}
      checked={form.values[name]}
      required
      label={
        <>
          Autorizo a Reddcom Group el tratamiento de mis datos personales conforme a la{' '}
          <Link to="/politica-de-datos" target="_blank">Política de tratamiento de datos</Link>{extra}.
        </>
      }
    />
  );
}
