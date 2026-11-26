/**
 * Medición de visitas, clics en WhatsApp y envíos exitosos.
 * Usa Google Analytics 4 si VITE_GA_ID está configurado (cuenta de Reddcom).
 */
const GA_ID = import.meta.env.VITE_GA_ID;

export function initAnalytics() {
  if (!GA_ID || window.gtag) return;
  const script = document.createElement('script');
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA_ID}`;
  document.head.appendChild(script);
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag('js', new Date());
  window.gtag('config', GA_ID, { send_page_view: false });
}

export function trackEvent(name, params = {}) {
  if (window.gtag) window.gtag('event', name, params);
  else if (import.meta.env.DEV) console.info('[analytics]', name, params);
}

export const trackPageView = (path) => trackEvent('page_view', { page_path: path });
