const ALPHABET = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

function randomChunk(length) {
  const bytes = new Uint8Array(length);
  crypto.getRandomValues(bytes);
  return Array.from(bytes, (b) => ALPHABET[b % ALPHABET.length]).join('');
}

/** Número de radicado legible: PREFIJO-AAAAMMDD-XXXX */
export function createFilingNumber(prefix) {
  const d = new Date();
  const date = `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}`;
  return `${prefix}-${date}-${randomChunk(4)}`;
}

/** Código de consulta anónimo para la línea ética (no revela datos del caso) */
export function createTrackingCode() {
  return `${randomChunk(4)}-${randomChunk(4)}-${randomChunk(4)}`;
}
