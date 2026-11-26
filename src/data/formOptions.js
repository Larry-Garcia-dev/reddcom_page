/**
 * Opciones de formularios y enrutamiento por área.
 * `restricted: true` => solo visible para usuarios con permiso del área.
 */
export const CONTACT_AREAS = [
  { value: 'general', label: 'Información general', restricted: false },
  { value: 'nomina', label: 'Nómina', restricted: true },
  { value: 'rrhh', label: 'Recursos Humanos', restricted: true },
  { value: 'control-interno', label: 'Control Interno', restricted: true },
  { value: 'comercial', label: 'Área Comercial', restricted: false },
  { value: 'pqrs', label: 'Peticiones, Quejas, Reclamos o Sugerencias', restricted: false },
];

export const RELATIONSHIPS = [
  { value: 'cliente', label: 'Cliente' },
  { value: 'colaborador', label: 'Colaborador' },
  { value: 'asesor', label: 'Asesor' },
  { value: 'empresa', label: 'Empresa' },
  { value: 'otro', label: 'Otro' },
];

export const PROFILES = [
  { value: 'empleado', label: 'Empleado' },
  { value: 'pensionado', label: 'Pensionado' },
  { value: 'independiente', label: 'Independiente' },
  { value: 'otro', label: 'Otro' },
];

export const CONTACT_METHODS = [
  { value: 'whatsapp', label: 'WhatsApp' },
  { value: 'llamada', label: 'Llamada' },
  { value: 'correo', label: 'Correo electrónico' },
];

export const WORK_OPTIONS = [
  { value: 'vacante', label: 'Postularme a una vacante', destination: 'rrhh' },
  { value: 'asesor', label: 'Vincularme como asesor comercial', destination: 'comercial' },
  { value: 'referido', label: 'Referir un asesor', destination: 'comercial' },
];

export const ETHICS_CATEGORIES = [
  { value: 'fraude', label: 'Fraude o corrupción' },
  { value: 'conflicto', label: 'Conflicto de interés' },
  { value: 'acoso', label: 'Acoso laboral o sexual' },
  { value: 'datos', label: 'Uso indebido de información' },
  { value: 'otro', label: 'Otra posible irregularidad' },
];

export const CASE_STATUSES = [
  { value: 'recibido', label: 'Recibido' },
  { value: 'asignado', label: 'Asignado' },
  { value: 'en-proceso', label: 'En proceso' },
  { value: 'respondido', label: 'Respondido' },
  { value: 'cerrado', label: 'Cerrado' },
];

/** Restricciones de adjuntos */
export const FILE_RULES = {
  document: { maxMB: 5, accept: ['.pdf', '.jpg', '.jpeg', '.png', '.doc', '.docx'] },
  cv: { maxMB: 5, accept: ['.pdf', '.doc', '.docx'] },
};
