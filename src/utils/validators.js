/**
 * Validadores reutilizables. Cada uno recibe (value, values) y devuelve
 * un mensaje de error o `null` si es válido.
 */
export const required = (message = 'Este campo es obligatorio.') => (value) => {
  if (value === undefined || value === null) return message;
  if (typeof value === 'string' && value.trim() === '') return message;
  return null;
};

export const isEmail = (message = 'Ingresa un correo válido.') => (value) =>
  !value || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value) ? null : message;

export const isPhone = (message = 'Ingresa un número válido (7 a 10 dígitos).') => (value) =>
  !value || /^\+?\d{7,13}$/.test(String(value).replace(/[\s-]/g, '')) ? null : message;

export const minLength = (min, message) => (value) =>
  !value || value.trim().length >= min ? null : message || `Mínimo ${min} caracteres.`;

export const maxLength = (max, message) => (value) =>
  !value || value.length <= max ? null : message || `Máximo ${max} caracteres.`;

export const mustBeChecked = (message = 'Debes aceptar para continuar.') => (value) =>
  value === true ? null : message;

export const requiredFile = (message = 'Adjunta un archivo.') => (value) => (value ? null : message);

/** Valida tamaño y extensión de un archivo adjunto */
export const fileRule = ({ maxMB, accept }) => (file) => {
  if (!file) return null;
  const ext = `.${file.name.split('.').pop().toLowerCase()}`;
  if (accept && !accept.includes(ext)) return `Formato no permitido. Usa: ${accept.join(', ')}.`;
  if (file.size > maxMB * 1024 * 1024) return `El archivo supera el máximo de ${maxMB} MB.`;
  return null;
};

/** Ejecuta un esquema { campo: [validadores] } y devuelve los errores */
export function validate(schema, values) {
  const errors = {};
  Object.entries(schema).forEach(([field, rules]) => {
    for (const rule of rules) {
      const error = rule(values[field], values);
      if (error) {
        errors[field] = error;
        break;
      }
    }
  });
  return errors;
}
