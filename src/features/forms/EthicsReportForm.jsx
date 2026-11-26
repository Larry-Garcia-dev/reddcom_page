import { EyeOff, UserCheck } from 'lucide-react';
import { useForm } from '@/hooks/useForm';
import { submitEthicsReport } from '@/services/submissionService';
import { ETHICS_CATEGORIES, FILE_RULES } from '@/data/formOptions';
import { fileRule, isEmail, isPhone, minLength, maxLength, mustBeChecked, required } from '@/utils/validators';
import { CheckboxField, FileField, FormGrid, FormStack, Honeypot, RadioCards, SelectField, SuccessMessage, TextAreaField, TextField } from '@/components/forms';
import { Alert, Button } from '@/components/ui';

const INITIAL = {
  mode: 'anonimo', name: '', email: '', phone: '', category: '', date: '', place: '', involved: '',
  description: '', evidence: null, truthful: false, website: '',
};

const schemaFor = ({ mode }) => ({
  mode: [required()],
  category: [required('Selecciona el tipo de situación.')],
  date: [],
  place: [],
  involved: [maxLength(300)],
  description: [required(), minLength(30, 'Describe los hechos con el mayor detalle posible (mínimo 30 caracteres).'), maxLength(4000)],
  evidence: [fileRule(FILE_RULES.document)],
  truthful: [mustBeChecked('Debes confirmar esta declaración.')],
  ...(mode === 'confidencial' && { name: [required()], email: [required(), isEmail()], phone: [isPhone()] }),
});

const MODES = [
  { value: 'anonimo', label: 'Reporte anónimo', icon: <EyeOff size={22} />, description: 'No se solicitan datos personales.' },
  { value: 'confidencial', label: 'Reporte confidencial', icon: <UserCheck size={22} />, description: 'Te identificas; tus datos se mantienen en reserva.' },
];

export default function EthicsReportForm() {
  const form = useForm(INITIAL, schemaFor);
  const { status, result, serverError, handleSubmit, fieldProps, values, handleChange, reset } = form;

  if (status === 'success') {
    return (
      <SuccessMessage title="Reporte recibido" code={result?.trackingCode} codeLabel="Código de consulta" onReset={reset} resetLabel="Hacer otro reporte">
        <p>
          <strong>Guarda este código ahora.</strong> Es la única forma de consultar el estado de tu reporte en la sección
          “Consultar reporte”. Por seguridad no podremos recuperarlo ni mostrar el contenido del caso.
        </p>
      </SuccessMessage>
    );
  }

  const onSubmit = (data) => submitEthicsReport({ ...data, anonymous: data.mode === 'anonimo' });

  return (
    <FormStack onSubmit={handleSubmit(onSubmit)}>
      <Honeypot value={values.website} onChange={handleChange} />
      <RadioCards name="mode" legend="Tipo de reporte" options={MODES} value={values.mode} onChange={handleChange} />

      {values.mode === 'confidencial' && (
        <FormGrid>
          <TextField label="Nombre" required {...fieldProps('name')} />
          <TextField label="Correo electrónico" type="email" required {...fieldProps('email')} />
          <TextField label="Teléfono (opcional)" type="tel" className="col-full" {...fieldProps('phone')} />
        </FormGrid>
      )}
      {values.mode === 'anonimo' && (
        <Alert type="info">No incluyas en la descripción datos que puedan identificarte si deseas conservar el anonimato.</Alert>
      )}

      <FormGrid>
        <SelectField label="Tipo de situación" required options={ETHICS_CATEGORIES} className="col-full" {...fieldProps('category')} />
        <TextField label="Fecha aproximada (opcional)" type="date" {...fieldProps('date')} />
        <TextField label="Lugar o área (opcional)" {...fieldProps('place')} />
        <TextField label="Personas involucradas (opcional)" className="col-full" {...fieldProps('involved')} />
        <TextAreaField label="Descripción de los hechos" required className="col-full" maxLength={4000} {...fieldProps('description')} />
        <FileField label="Evidencia (opcional)" className="col-full" accept={FILE_RULES.document.accept} maxMB={FILE_RULES.document.maxMB} {...fieldProps('evidence')} value={values.evidence} />
      </FormGrid>
      <CheckboxField {...fieldProps('truthful')} checked={values.truthful} required label="Declaro que la información suministrada es veraz y la reporto de buena fe." />
      {status === 'error' && <Alert type="error" title="No pudimos registrar el reporte">{serverError}</Alert>}
      <Button type="submit" size="lg" loading={status === 'submitting'}>Enviar reporte</Button>
    </FormStack>
  );
}
