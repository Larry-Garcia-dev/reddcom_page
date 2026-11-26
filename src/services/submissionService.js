/**
 * Servicio de envíos de formularios.
 *
 * Si VITE_API_URL está definido, los envíos se hacen al backend real
 * (que debe registrar, radicar, notificar y enrutar). Sin él, funciona en
 * MODO DEMOSTRACIÓN guardando en localStorage para poder probar el flujo
 * completo (radicado, panel, estados, asignación, exportación).
 */
import { storage } from './storage';
import { createFilingNumber, createTrackingCode } from '@/utils/codes';
import { trackEvent } from './analytics';

const API_URL = import.meta.env.VITE_API_URL;
const KEY = 'reddcom_submissions';
const ETHICS_KEY = 'reddcom_ethics_reports';

export const FORM_TYPES = {
  contact: { label: 'Contáctenos', prefix: 'RAD' },
  work: { label: 'Trabaja con nosotros', prefix: 'TCN' },
  credit: { label: 'Solicitud de crédito', prefix: 'SOL' },
};

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/** Los archivos no se guardan en modo demo: solo sus metadatos. */
function serialize(values) {
  const out = {};
  Object.entries(values).forEach(([k, v]) => {
    out[k] = v instanceof File ? { name: v.name, size: v.size, type: v.type } : v;
  });
  return out;
}

function toFormData(values) {
  const fd = new FormData();
  Object.entries(values).forEach(([k, v]) => {
    if (v !== undefined && v !== null && v !== '') fd.append(k, v);
  });
  return fd;
}

async function postToApi(path, values) {
  const response = await fetch(`${API_URL}${path}`, { method: 'POST', body: toFormData(values) });
  if (!response.ok) throw new Error('No fue posible registrar la solicitud.');
  return response.json();
}

/**
 * Registra un formulario. Solo resuelve si el registro fue exitoso,
 * por lo que la confirmación al usuario se muestra después de guardar.
 */
export async function submitForm(type, values, { area } = {}) {
  const { website, ...clean } = values; // `website` = honeypot anti-spam
  if (website) throw new Error('Solicitud rechazada.');

  let result;
  if (API_URL) {
    result = await postToApi(`/forms/${type}`, clean);
  } else {
    await wait(700);
    const record = {
      id: crypto.randomUUID(),
      filingNumber: createFilingNumber(FORM_TYPES[type].prefix),
      type,
      area: area ?? clean.area ?? 'general',
      status: 'recibido',
      assignee: '',
      createdAt: new Date().toISOString(),
      data: serialize(clean),
      history: [{ at: new Date().toISOString(), status: 'recibido', note: 'Solicitud registrada' }],
    };
    const all = storage.get(KEY, []);
    if (!storage.set(KEY, [record, ...all])) throw new Error('No fue posible guardar la solicitud.');
    result = { filingNumber: record.filingNumber };
  }
  trackEvent('form_submit_success', { form_type: type });
  return result;
}

export function listSubmissions() {
  return storage.get(KEY, []);
}

export function updateSubmission(id, changes, note) {
  const all = storage.get(KEY, []).map((s) =>
    s.id === id
      ? {
          ...s,
          ...changes,
          history: [...s.history, { at: new Date().toISOString(), status: changes.status ?? s.status, note }],
        }
      : s,
  );
  storage.set(KEY, all);
  return all;
}

/* ---------- Línea ética (almacenamiento separado y restringido) ---------- */

export async function submitEthicsReport(values) {
  const { website, ...clean } = values;
  if (website) throw new Error('Solicitud rechazada.');

  if (API_URL) return postToApi('/ethics/reports', clean);

  await wait(700);
  const trackingCode = createTrackingCode();
  const report = {
    id: crypto.randomUUID(),
    trackingCode,
    status: 'recibido',
    createdAt: new Date().toISOString(),
    publicNote: 'Tu reporte fue recibido y será revisado por el Comité de Ética.',
    data: serialize(clean.anonymous ? { ...clean, name: '', email: '', phone: '' } : clean),
  };
  const all = storage.get(ETHICS_KEY, []);
  if (!storage.set(ETHICS_KEY, [report, ...all])) throw new Error('No fue posible guardar el reporte.');
  return { trackingCode };
}

/** Consulta pública: solo devuelve estado y nota pública, nunca el contenido. */
export async function getEthicsReportStatus(code) {
  if (API_URL) {
    const r = await fetch(`${API_URL}/ethics/reports/${encodeURIComponent(code)}/status`);
    if (!r.ok) return null;
    return r.json();
  }
  await wait(400);
  const report = storage.get(ETHICS_KEY, []).find((r) => r.trackingCode === code.trim().toUpperCase());
  return report ? { status: report.status, publicNote: report.publicNote, createdAt: report.createdAt } : null;
}

export function listEthicsReports() {
  return storage.get(ETHICS_KEY, []);
}

export function updateEthicsReport(id, changes) {
  const all = storage.get(ETHICS_KEY, []).map((r) => (r.id === id ? { ...r, ...changes } : r));
  storage.set(ETHICS_KEY, all);
  return all;
}
