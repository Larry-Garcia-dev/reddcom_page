// Portafolio de servicios (pendiente de validación del portafolio vigente).
export const SERVICES = [
  {
    slug: 'credito-libranza',
    icon: 'Briefcase',
    title: 'Crédito de libranza',
    summary: 'Asesoría para acceder a créditos con descuento directo de nómina a través de entidades aliadas.',
    audience: ['Empleados de empresas con convenio', 'Servidores públicos', 'Docentes y personal de las fuerzas'],
    features: ['Cuota descontada directamente de la nómina', 'Acompañamiento durante todo el trámite', 'Orientación sobre plazos y condiciones'],
    requirements: ['Documento de identidad', 'Últimos desprendibles de nómina', 'Certificado laboral vigente'],
  },
  {
    slug: 'credito-pensionados',
    icon: 'UserRoundCheck',
    title: 'Crédito para pensionados',
    summary: 'Soluciones pensadas para pensionados, con asesoría cercana y trámite acompañado.',
    audience: ['Pensionados por vejez, invalidez o sobrevivencia', 'Pensionados de fondos públicos y privados'],
    features: ['Descuento por mesada pensional', 'Asesoría personalizada', 'Acompañamiento en la radicación ante la entidad'],
    requirements: ['Documento de identidad', 'Desprendibles de pago de la mesada', 'Resolución de pensión'],
  },
  {
    slug: 'compra-de-cartera',
    icon: 'RefreshCcw',
    title: 'Compra de cartera',
    summary: 'Te orientamos para unificar tus obligaciones y organizar mejor tus finanzas.',
    audience: ['Personas con varias obligaciones financieras', 'Empleados y pensionados'],
    features: ['Análisis de tus obligaciones actuales', 'Orientación para unificar deudas', 'Acompañamiento en el proceso'],
    requirements: ['Documento de identidad', 'Certificados de deuda vigentes', 'Soportes de ingresos'],
  },
  {
    slug: 'asesoria-financiera',
    icon: 'LineChart',
    title: 'Asesoría financiera',
    summary: 'Orientación profesional para tomar decisiones financieras informadas.',
    audience: ['Empleados', 'Pensionados', 'Independientes'],
    features: ['Diagnóstico de tu situación', 'Recomendaciones claras', 'Seguimiento por un asesor asignado'],
    requirements: ['Documento de identidad', 'Información básica de ingresos y obligaciones'],
  },
];

export const ACCOMPANIMENT_STEPS = [
  { title: 'Solicitud', text: 'Déjanos tus datos o escríbenos por WhatsApp.' },
  { title: 'Asesoría', text: 'Un asesor analiza tu perfil y te orienta.' },
  { title: 'Documentación', text: 'Te ayudamos a reunir y radicar los documentos.' },
  { title: 'Estudio', text: 'La entidad financiera realiza el estudio de la solicitud.' },
  { title: 'Seguimiento', text: 'Te acompañamos hasta la respuesta de la entidad.' },
];

export const FAQS = [
  {
    q: '¿Reddcom aprueba o desembolsa los créditos?',
    a: 'No. Reddcom brinda asesoría y acompañamiento. La aprobación, las condiciones y el desembolso dependen exclusivamente de la entidad financiera y de su estudio.',
  },
  {
    q: '¿La asesoría tiene algún costo?',
    a: 'Consulta con tu asesor las condiciones del acompañamiento. Nunca te pediremos dinero por fuera de los canales oficiales.',
  },
  {
    q: '¿Cuánto tiempo tarda el proceso?',
    a: 'Depende de la entidad financiera y de la documentación. Tu asesor te informará los tiempos estimados en cada etapa.',
  },
  {
    q: '¿Cómo sé que estoy hablando con un asesor autorizado?',
    a: 'Puedes verificarlo comunicándote por nuestros canales oficiales publicados en este sitio.',
  },
];
