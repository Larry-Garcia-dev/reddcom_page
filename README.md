# Reddcom Group – Sitio web institucional

React 18 + Vite 5 (JavaScript). Construido según el documento *Requerimientos_Web_REDDCOM_GROUP.pdf*.

## Scripts
```bash
npm install
npm run dev      # desarrollo en http://localhost:5173
npm run build    # producción en /dist
npm run preview  # previsualizar build
npm run lint
```

## Estructura
```
src/
├── assets/            Logo (extraído de la imagen corporativa)
├── config/site.js     Datos generales, WhatsApp, redes, menú
├── data/              Contenido administrable (servicios, aliados, sedes, vacantes, opciones de formularios, roles)
├── components/
│   ├── ui/            Button, Card, Section, SectionHeader, Grid, Accordion, Alert, Badge, Icon…
│   ├── forms/         TextField, SelectField, TextAreaField, FileField, CheckboxField, RadioCards, Honeypot…
│   ├── layout/        Header (submenús + menú móvil), Footer, PageHero, WhatsAppButton, Layout
│   └── sections/      HomeHero, StatsBar, ServicesGrid, StepsTimeline, CtaBanner, AllyCard, OfficeCard…
├── features/
│   ├── forms/         Contáctenos, Trabaja con nosotros, Solicita tu crédito, Línea ética (reporte y consulta)
│   └── admin/         Panel de solicitudes (filtros, estados, responsables, exportación CSV, roles)
├── hooks/             useForm (validación + campos condicionales), usePageMeta (SEO), useReveal
├── services/          submissionService (API o modo demo), analytics (GA4)
├── utils/             validadores, radicados/códigos, CSV, formato
└── pages/             Una página por ruta (carga diferida)
```

## Rutas
`/` · `/sobre-reddcom` · `/servicios` · `/servicios/:slug` · `/aliados` · `/cobertura` · `/trabaja-con-nosotros` ·
`/contacto` (`?area=pqrs`) · `/solicita-tu-credito` (`?producto=slug`) · `/linea-etica` · `/politica-de-datos` · `/terminos` · `/admin` (noindex)

## Backend
Sin `VITE_API_URL` el sitio funciona en **modo demostración**: los envíos se guardan en `localStorage`,
generan número de radicado y pueden gestionarse en `/admin`. Para producción, definir `VITE_API_URL`
(ver `.env.example`) con un backend que implemente:

- `POST /forms/{contact|work|credit}` (multipart) → `{ filingNumber }` + correo de confirmación y enrutamiento por área
- `POST /ethics/reports` → `{ trackingCode }` (almacenamiento separado y restringido)
- `GET /ethics/reports/{code}/status` → `{ status, publicNote, createdAt }`
- Autenticación, permisos por área, almacenamiento de adjuntos, copias de seguridad y HTTPS.

## Pendiente de validación por Reddcom
Portafolio vigente, cifras, sedes y cobertura, destinatarios por área, políticas legales, logos de aliados,
redes oficiales, número de WhatsApp (`src/config/site.js`) y fotografías reales (`PhotoPlaceholder`).
