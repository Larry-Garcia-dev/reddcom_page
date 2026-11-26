/**
 * Roles y permisos por área (modo demostración).
 * En producción la autenticación y autorización se validan en el backend.
 */
export const ROLES = [
  { value: 'admin', label: 'Administrador', areas: '*', ethics: false },
  { value: 'atencion', label: 'Atención al cliente', areas: ['general', 'pqrs'], ethics: false },
  { value: 'comercial', label: 'Responsable comercial', areas: ['comercial'], ethics: false },
  { value: 'rrhh', label: 'Recursos Humanos', areas: ['rrhh', 'nomina'], ethics: false },
  { value: 'control-interno', label: 'Control Interno', areas: ['control-interno'], ethics: false },
  { value: 'etica', label: 'Comité de Ética', areas: [], ethics: true },
];

export const AREA_LABELS = {
  general: 'Información general',
  nomina: 'Nómina',
  rrhh: 'Recursos Humanos',
  'control-interno': 'Control Interno',
  comercial: 'Área Comercial',
  pqrs: 'PQRS',
};

export const canSeeArea = (role, area) => role.areas === '*' || role.areas.includes(area);
