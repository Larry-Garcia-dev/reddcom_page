import { useEffect } from 'react';
import { SITE } from '@/config/site';

function setMeta(name, content) {
  let tag = document.querySelector(`meta[name="${name}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute('name', name);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', content);
}

/** Título, descripción e indexación por página (SEO básico) */
export function usePageMeta({ title, description, noindex = false }) {
  useEffect(() => {
    document.title = title ? `${title} | ${SITE.name}` : `${SITE.name} | Asesoría financiera y crédito`;
    setMeta('description', description || SITE.description);
    setMeta('robots', noindex ? 'noindex, nofollow' : 'index, follow');
  }, [title, description, noindex]);
}
