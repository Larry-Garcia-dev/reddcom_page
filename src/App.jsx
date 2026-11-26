import { lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import Layout from '@/components/layout/Layout';
import Home from '@/pages/Home';

// Carga diferida por página para mejorar el rendimiento inicial
const About = lazy(() => import('@/pages/About'));
const Services = lazy(() => import('@/pages/Services'));
const ServiceDetail = lazy(() => import('@/pages/ServiceDetail'));
const Allies = lazy(() => import('@/pages/Allies'));
const Coverage = lazy(() => import('@/pages/Coverage'));
const WorkWithUs = lazy(() => import('@/pages/WorkWithUs'));
const Contact = lazy(() => import('@/pages/Contact'));
const CreditRequest = lazy(() => import('@/pages/CreditRequest'));
const EthicsLine = lazy(() => import('@/pages/EthicsLine'));
const Legal = lazy(() => import('@/pages/Legal'));
const Admin = lazy(() => import('@/pages/Admin'));
const NotFound = lazy(() => import('@/pages/NotFound'));

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="sobre-reddcom" element={<About />} />
          <Route path="servicios" element={<Services />} />
          <Route path="servicios/:slug" element={<ServiceDetail />} />
          <Route path="aliados" element={<Allies />} />
          <Route path="cobertura" element={<Coverage />} />
          <Route path="trabaja-con-nosotros" element={<WorkWithUs />} />
          <Route path="contacto" element={<Contact />} />
          <Route path="solicita-tu-credito" element={<CreditRequest />} />
          <Route path="linea-etica" element={<EthicsLine />} />
          <Route path="politica-de-datos" element={<Legal type="privacy" />} />
          <Route path="terminos" element={<Legal type="terms" />} />
          <Route path="admin" element={<Admin />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
