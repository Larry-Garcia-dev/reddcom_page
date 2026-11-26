import { useEffect } from 'react';
import { Briefcase, UserPlus, Share2 } from 'lucide-react';
import { useForm } from '@/hooks/useForm';
import { submitForm } from '@/services/submissionService';
import { FILE_RULES, WORK_OPTIONS } from '@/data/formOptions';
import { VACANCIES } from '@/data/vacancies';
import { fileRule, isEmail, isPhone, minLength, mustBeChecked, required, requiredFile } from '@/utils/validators';
import { CheckboxField, FileField, FormGrid, FormStack, Honeypot, RadioCards, SelectField, SuccessMessage, TextAreaField, TextField } from '@/components/forms';
import { Alert, Button } from '@/components/ui';
import DataConsent from './DataConsent';

const OPTION_META = {
  vacante: { icon: <Briefcase size={22} />, description: 'Envía tu hoja de vida a Recursos Humanos.' },
  asesor: { icon: <UserPlus size={22} />, description: 'Únete a nuestra red comercial.' },
  referido: { icon: <Share2 size={22} />, description: 'Recomienda a alguien para ser asesor.' },
};

const INITIAL = {
  option: 'vacante', name: '', city: '', phone: '', email: '', position: '', experience: '', cv: null,
  zone: '', commercialExperience: '',
  referrerName: '', referrerContact: '', referredName: '', referredContact: '', referredCity: '', referralAuthorized: false,
  consent: false, website: '',
};

const contactRules = { phone: [required(), isPhone()], email: [required(), isEmail()] };

/** Esquema condicional según la opción elegida */
const schemaFor = ({ option }) => {
  const base = { option: [required('Selecciona una opción.')], consent: [mustBeChecked('Debes autorizar el tratamiento de datos.')] };
  if (option === 'vacante') {
    return {
      ...base, name: [required(), minLength(3)], city: [required()], ...contactRules,
      position: [required('Selecciona el cargo de interés.')], experience: [required(), minLength(10)],
      cv: [requiredFile('Adjunta tu hoja de vida.'), fileRule(FILE_RULES.cv)],
    };
  }
  if (option === 'asesor') {
    return { ...base, name: [required(), minLength(3)], zone: [required()], ...contactRules, commercialExperience: [required(), minLength(10)] };
  }
  return {
    ...base,
    referrerName: [required()], referrerContact: [required(), isPhone()],
    referredName: [required()], referredContact: [required(), isPhone()], referredCity: [required()],
    referralAuthorized: [mustBeChecked('Confirma que cuentas con autorización del referido.')],
  };
};

const SUCCESS_TEXT = {
  vacante: 'Tu postulación fue enviada a Recursos Humanos. Si tu perfil se ajusta a la vacante, te contactaremos.',
  asesor: 'Tu solicitud fue enviada al responsable comercial. Pronto nos comunicaremos contigo.',
  referido: 'Recibimos tu referido. El responsable comercial se pondrá en contacto con la persona referida.',
};

export default function WorkWithUsForm({ preselectedOption, preselectedPosition }) {
  const form = useForm(INITIAL, schemaFor);
  const { status, result, serverError, handleSubmit, fieldProps, values, handleChange, setField, reset } = form;

  useEffect(() => {
    if (preselectedOption) setField('option', preselectedOption);
    if (preselectedPosition) setField('position', preselectedPosition);
  }, [preselectedOption, preselectedPosition, setField]);

  if (status === 'success') {
    return (
      <SuccessMessage code={result?.filingNumber} onReset={reset}>
        <p>{SUCCESS_TEXT[values.option]}</p>
      </SuccessMessage>
    );
  }

  const destination = WORK_OPTIONS.find((o) => o.value === values.option)?.destination;
  const options = WORK_OPTIONS.map((o) => ({ ...o, ...OPTION_META[o.value] }));
  const positions = [...VACANCIES.map((v) => ({ value: v.title, label: `${v.title} – ${v.city}` })), { value: 'otro', label: 'Otro cargo' }];

  return (
    <FormStack onSubmit={handleSubmit((data) => submitForm('work', data, { area: destination }))}>
      <Honeypot value={values.website} onChange={handleChange} />
      <RadioCards name="option" legend="¿Qué deseas hacer?" options={options} value={values.option} onChange={handleChange} />

      {values.option === 'vacante' && (
        <FormGrid>
          <TextField label="Nombre completo" required autoComplete="name" {...fieldProps('name')} />
          <TextField label="Ciudad" required autoComplete="address-level2" {...fieldProps('city')} />
          <TextField label="Celular" type="tel" required {...fieldProps('phone')} />
          <TextField label="Correo electrónico" type="email" required {...fieldProps('email')} />
          <SelectField label="Cargo de interés" required options={positions} className="col-full" {...fieldProps('position')} />
          <TextAreaField label="Experiencia" required className="col-full" maxLength={1000} placeholder="Cuéntanos brevemente tu experiencia laboral" {...fieldProps('experience')} />
          <FileField label="Hoja de vida" required className="col-full" accept={FILE_RULES.cv.accept} maxMB={FILE_RULES.cv.maxMB} {...fieldProps('cv')} value={values.cv} />
        </FormGrid>
      )}

      {values.option === 'asesor' && (
        <FormGrid>
          <TextField label="Nombre completo" required autoComplete="name" {...fieldProps('name')} />
          <TextField label="Ciudad o zona de operación" required {...fieldProps('zone')} />
          <TextField label="Celular" type="tel" required {...fieldProps('phone')} />
          <TextField label="Correo electrónico" type="email" required {...fieldProps('email')} />
          <TextAreaField label="Experiencia comercial o financiera" required className="col-full" maxLength={1000} {...fieldProps('commercialExperience')} />
        </FormGrid>
      )}

      {values.option === 'referido' && (
        <>
          <FormGrid>
            <TextField label="Tu nombre" required {...fieldProps('referrerName')} />
            <TextField label="Tu celular" type="tel" required {...fieldProps('referrerContact')} />
            <TextField label="Nombre del referido" required {...fieldProps('referredName')} />
            <TextField label="Celular del referido" type="tel" required {...fieldProps('referredContact')} />
            <TextField label="Ciudad del referido" required className="col-full" {...fieldProps('referredCity')} />
          </FormGrid>
          <CheckboxField
            {...fieldProps('referralAuthorized')} checked={values.referralAuthorized} required
            label="Confirmo que la persona referida me autorizó a compartir sus datos con Reddcom Group."
          />
        </>
      )}

      <DataConsent form={form} />
      {status === 'error' && <Alert type="error" title="No pudimos enviar tu solicitud">{serverError}</Alert>}
      <Button type="submit" size="lg" loading={status === 'submitting'}>Enviar</Button>
    </FormStack>
  );
}
