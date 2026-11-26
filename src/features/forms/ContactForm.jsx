import { useMemo } from 'react';
import { useForm } from '@/hooks/useForm';
import { submitForm } from '@/services/submissionService';
import { CONTACT_AREAS, FILE_RULES, RELATIONSHIPS } from '@/data/formOptions';
import { fileRule, isEmail, isPhone, maxLength, minLength, mustBeChecked, required } from '@/utils/validators';
import { FileField, FormGrid, FormStack, Honeypot, SelectField, SuccessMessage, TextAreaField, TextField } from '@/components/forms';
import { Alert, Button } from '@/components/ui';
import DataConsent from './DataConsent';

const INITIAL = { name: '', relationship: '', email: '', phone: '', area: '', subject: '', description: '', attachment: null, consent: false, website: '' };

const SCHEMA = {
  name: [required(), minLength(3)],
  relationship: [required('Selecciona tu vínculo con Reddcom.')],
  email: [required(), isEmail()],
  phone: [required(), isPhone()],
  area: [required('Selecciona el área o motivo.')],
  subject: [required(), maxLength(120)],
  description: [required(), minLength(20, 'Describe tu solicitud (mínimo 20 caracteres).'), maxLength(2000)],
  attachment: [fileRule(FILE_RULES.document)],
  consent: [mustBeChecked('Debes autorizar el tratamiento de datos.')],
};

export default function ContactForm({ defaultArea = '' }) {
  const initial = useMemo(() => ({ ...INITIAL, area: defaultArea }), [defaultArea]);
  const form = useForm(initial, SCHEMA);
  const { status, result, serverError, handleSubmit, fieldProps, values, handleChange, reset } = form;

  if (status === 'success') {
    const area = CONTACT_AREAS.find((a) => a.value === values.area)?.label;
    return (
      <SuccessMessage code={result?.filingNumber} onReset={reset}>
        <p>
          Registramos tu solicitud y la enviamos al área de <strong>{area}</strong>. Guarda tu número de radicado para
          hacer seguimiento. También recibirás una confirmación en <strong>{values.email}</strong>.
        </p>
      </SuccessMessage>
    );
  }

  return (
    <FormStack onSubmit={handleSubmit((data) => submitForm('contact', data, { area: data.area }))}>
      <Honeypot value={values.website} onChange={handleChange} />
      <FormGrid>
        <TextField label="Nombre completo" required autoComplete="name" {...fieldProps('name')} />
        <SelectField label="Vínculo con Reddcom" required options={RELATIONSHIPS} {...fieldProps('relationship')} />
        <TextField label="Correo electrónico" type="email" required autoComplete="email" {...fieldProps('email')} />
        <TextField label="Teléfono" type="tel" required autoComplete="tel" {...fieldProps('phone')} />
        <SelectField label="Área o motivo" required options={CONTACT_AREAS} className="col-full" {...fieldProps('area')} />
        <TextField label="Asunto" required className="col-full" maxLength={120} {...fieldProps('subject')} />
        <TextAreaField label="Descripción" required className="col-full" maxLength={2000} {...fieldProps('description')} />
        <FileField label="Adjunto (opcional)" className="col-full" accept={FILE_RULES.document.accept} maxMB={FILE_RULES.document.maxMB} {...fieldProps('attachment')} value={values.attachment} />
      </FormGrid>
      <DataConsent form={form} />
      {status === 'error' && <Alert type="error" title="No pudimos enviar tu solicitud">{serverError} Verifica tu conexión e inténtalo de nuevo.</Alert>}
      <Button type="submit" size="lg" loading={status === 'submitting'}>Enviar solicitud</Button>
    </FormStack>
  );
}
