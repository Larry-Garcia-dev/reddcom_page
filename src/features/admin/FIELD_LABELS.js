export const FIELD_LABELS = {
  name: 'Nombre', relationship: 'Vínculo', email: 'Correo', phone: 'Teléfono', area: 'Área', subject: 'Asunto',
  description: 'Descripción', attachment: 'Adjunto', consent: 'Autoriza datos', option: 'Opción', city: 'Ciudad',
  position: 'Cargo', experience: 'Experiencia', cv: 'Hoja de vida', zone: 'Zona', commercialExperience: 'Experiencia comercial',
  referrerName: 'Quien refiere', referrerContact: 'Contacto de quien refiere', referredName: 'Referido',
  referredContact: 'Contacto del referido', referredCity: 'Ciudad del referido', referralAuthorized: 'Autorización del referido',
  profile: 'Perfil', product: 'Producto', contactMethod: 'Medio de contacto', message: 'Mensaje',
  mode: 'Tipo', category: 'Categoría', date: 'Fecha', place: 'Lugar', involved: 'Involucrados', evidence: 'Evidencia',
  truthful: 'Declaración de veracidad', anonymous: 'Anónimo',
};

export const displayValue = (v) => {
  if (v === true) return 'Sí';
  if (v === false) return 'No';
  if (v && typeof v === 'object' && v.name) return `${v.name} (${Math.round(v.size / 1024)} KB)`;
  return v || '—';
};
