export const formatDate = (iso) =>
  new Intl.DateTimeFormat('es-CO', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(iso));

export const labelOf = (options, value) => options.find((o) => o.value === value)?.label ?? value ?? '—';

export const whatsappUrl = (number, message) =>
  `https://wa.me/${number}?text=${encodeURIComponent(message)}`;
