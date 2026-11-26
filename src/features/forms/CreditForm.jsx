import { useEffect } from 'react';
import { useForm } from '@/hooks/useForm';
import { submitForm } from '@/services/submissionService';
import { CONTACT_METHODS, PROFILES } from '@/data/formOptions';
import { SERVICES } from '@/data/services';
import { isEmail, isPhone, maxLength, minLength, mustBeChecked, required } from '@/utils/validators';
import { FormGrid, FormStack, Honeypot, SelectField, SuccessMessage, TextAreaField, TextField } from '@/components/forms';
import { Alert, Button } from '@/components/ui';
import DataConsent from './DataConsent';

const INITIAL = { name: '', phone: '', email: '', city: '', profile: '', product: '', contactMethod: '', message: '', consent: false, website: '' };

const SCHEMA = {
  name: [required(), minLength(3)],
  phone: [required(), isPhone()],
  email: [required(), isEmail()],
  city: [required()],
  profile: [required('Selecciona tu perfil.')],
  product: [required('Selecciona el producto o servicio.')],
  contactMethod: [required('Selecciona cómo prefieres que te contactemos.')],
  message: [maxLength(1000)],
  consent: [mustBeChecked('Debes autorizar el tratamiento de datos y el contacto.')],
};

const PRODUCTS = SERVICES.map((s) => ({ value: s.slug, label: s.title }));

export default function CreditForm({ defaultProduct = '' }) {
  const form = useForm(INITIAL, SCHEMA);
  const { status, result, serverError, handleSubmit, fieldProps, values, handleChange, setField, reset } = form;

  useEffect(() => {
    if (defaultProduct) setField('product', defaultProduct);
  }, [defaultProduct, setField]);

  if (status === 'success') {
    return (
      <SuccessMessage code={result?.filingNumber} codeLabel="Número de solicitud" onReset={reset}>
        <p>
          ¡Gracias, {values.name.split(' ')[0]}! Registramos tu solicitud de asesoría. Un asesor te contactará por{' '}
          <strong>{CONTACT_METHODS.find((m) => m.value === values.contactMethod)?.label}</strong>.
        </p>
        <p><small>Recuerda: la aprobación, condiciones y desembolso dependen de la entidad financiera y de su estudio.</small></p>
      </SuccessMessage>
    );
  }

  return (
    <FormStack onSubmit={handleSubmit((data) => submitForm('credit', data, { area: 'comercial' }))}>
      <Honeypot value={values.website} onChange={handleChange} />
      <Alert type="info">
        Esta es una <strong>solicitud de asesoría</strong>. La aprobación, condiciones y desembolso del crédito dependen
        exclusivamente de la entidad financiera y de su estudio.
      </Alert>
      <FormGrid>
        <TextField label="Nombre completo" required autoComplete="name" {...fieldProps('name')} />
        <TextField label="Celular" type="tel" required autoComplete="tel" {...fieldProps('phone')} />
        <TextField label="Correo electrónico" type="email" required autoComplete="email" {...fieldProps('email')} />
        <TextField label="Ciudad" required autoComplete="address-level2" {...fieldProps('city')} />
        <SelectField label="Perfil" required options={PROFILES} {...fieldProps('profile')} />
        <SelectField label="Producto o servicio de interés" required options={PRODUCTS} {...fieldProps('product')} />
        <SelectField label="Medio de contacto preferido" required options={CONTACT_METHODS} className="col-full" {...fieldProps('contactMethod')} />
        <TextAreaField label="Mensaje (opcional)" className="col-full" maxLength={1000} {...fieldProps('message')} />
      </FormGrid>
      <DataConsent form={form} extra=" y autorizo ser contactado(a) por los medios indicados" />
      {status === 'error' && <Alert type="error" title="No pudimos enviar tu solicitud">{serverError}</Alert>}
      <Button type="submit" size="lg" loading={status === 'submitting'}>Solicitar asesoría</Button>
    </FormStack>
  );
}
