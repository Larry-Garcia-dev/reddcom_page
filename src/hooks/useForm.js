import { useCallback, useState } from 'react';
import { validate } from '@/utils/validators';

/**
 * Hook genérico de formularios.
 * @param {object} initialValues
 * @param {object|function} schema  Esquema o función (values) => esquema (campos condicionales)
 */
export function useForm(initialValues, schema) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // idle | submitting | success | error
  const [serverError, setServerError] = useState('');
  const [result, setResult] = useState(null);

  const getSchema = useCallback((v) => (typeof schema === 'function' ? schema(v) : schema), [schema]);

  const setField = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
    setErrors((prev) => (prev[name] ? { ...prev, [name]: undefined } : prev));
  }, []);

  const handleChange = useCallback(
    (event) => {
      const { name, type, value, checked, files } = event.target;
      if (type === 'checkbox') setField(name, checked);
      else if (type === 'file') setField(name, files?.[0] ?? null);
      else setField(name, value);
    },
    [setField],
  );

  const handleBlur = useCallback(
    (event) => {
      const { name } = event.target;
      const rules = getSchema(values)[name];
      if (!rules) return;
      const fieldErrors = validate({ [name]: rules }, values);
      setErrors((prev) => ({ ...prev, [name]: fieldErrors[name] }));
    },
    [getSchema, values],
  );

  const reset = useCallback(() => {
    setValues(initialValues);
    setErrors({});
    setStatus('idle');
    setServerError('');
    setResult(null);
  }, [initialValues]);

  const handleSubmit = (onSubmit) => async (event) => {
    event.preventDefault();
    const activeSchema = getSchema(values);
    const nextErrors = validate(activeSchema, values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      const first = Object.keys(nextErrors)[0];
      document.getElementById(first)?.focus();
      return;
    }
    // Solo se envían los campos activos del esquema (+ honeypot).
    // Los campos opcionales se declaran en el esquema con `[]`.
    const payload = Object.fromEntries(
      Object.entries(values).filter(([k]) => k in activeSchema || k === 'website'),
    );
    setStatus('submitting');
    setServerError('');
    try {
      const response = await onSubmit(payload);
      setResult(response);
      setStatus('success');
    } catch (error) {
      setServerError(error.message || 'Ocurrió un error al enviar. Intenta nuevamente.');
      setStatus('error');
    }
  };

  /** Props listas para pasar a los componentes de campo */
  const fieldProps = (name) => ({
    id: name,
    name,
    value: values[name] ?? '',
    error: errors[name],
    onChange: handleChange,
    onBlur: handleBlur,
  });

  return { values, errors, status, serverError, result, setField, handleChange, handleSubmit, fieldProps, reset };
}
