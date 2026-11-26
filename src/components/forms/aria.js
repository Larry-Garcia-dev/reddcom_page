/** Atributos ARIA compartidos por los controles */
export const ariaProps = (id, error, hint, required) => ({
  'aria-invalid': Boolean(error),
  'aria-required': required || undefined,
  'aria-describedby': error ? `${id}-error` : hint ? `${id}-hint` : undefined,
});
