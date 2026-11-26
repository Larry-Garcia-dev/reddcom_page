/**
 * Configuración general del sitio.
 * NOTA: los datos marcados como "pendiente" deben ser validados por Reddcom
 * (número de WhatsApp, redes oficiales, correos, etc.). En producción estos
 * valores provienen del panel de administración / API.
 */
export const SITE = {
  name: 'Reddcom Group',
  shortName: 'Reddcom',
  url: 'https://www.reddcom.com.co',
  tagline: 'Confianza · Innovación · Conexión · Crecimiento',
  description:
    'Acompañamos a empleados, pensionados e independientes en la búsqueda de soluciones de crédito y asesoría financiera con entidades aliadas.',
  email: 'contacto@reddcom.com.co', // pendiente de validación
  phone: '+57 601 000 0000', // pendiente de validación
  address: 'Bogotá D.C., Colombia', // pendiente de validación
  schedule: 'Lunes a viernes de 8:00 a.m. a 5:00 p.m.',
  frontComercialUrl: '', // Se muestra solo si Reddcom aprueba el enlace
};

export const WHATSAPP = {
  number: '573000000000', // pendiente: número corporativo
  defaultMessage: 'Hola Reddcom, quiero recibir información sobre sus servicios.',
};

export const SOCIAL_LINKS = [
  { id: 'facebook', label: 'Facebook', url: 'https://facebook.com/' },
  { id: 'instagram', label: 'Instagram', url: 'https://instagram.com/' },
  { id: 'linkedin', label: 'LinkedIn', url: 'https://linkedin.com/' },
  { id: 'youtube', label: 'YouTube', url: 'https://youtube.com/' },
];

/** Menú principal con submenús */
export const NAVIGATION = [
  { label: 'Inicio', to: '/' },
  { label: 'Sobre Reddcom', to: '/sobre-reddcom' },
  {
    label: 'Servicios',
    to: '/servicios',
    children: [
      { label: 'Todos los servicios', to: '/servicios' },
      { label: 'Aliados', to: '/aliados' },
      { label: 'Cobertura', to: '/cobertura' },
    ],
  },
  { label: 'Trabaja con nosotros', to: '/trabaja-con-nosotros' },
  {
    label: 'Atención',
    to: '/contacto',
    children: [
      { label: 'Contáctenos / PQRS', to: '/contacto' },
      { label: 'Solicita tu crédito', to: '/solicita-tu-credito' },
      { label: 'Línea ética', to: '/linea-etica' },
    ],
  },
];

export const LEGAL_LINKS = [
  { label: 'Política de tratamiento de datos', to: '/politica-de-datos' },
  { label: 'Términos y condiciones', to: '/terminos' },
  { label: 'Línea ética', to: '/linea-etica' },
];
