import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import WhatsAppButton from './WhatsAppButton';
import ScrollToTop from './ScrollToTop';
import Loader from '../ui/Loader';
import styles from './Layout.module.css';

export default function Layout() {
  return (
    <>
      <a href="#contenido" className={styles.skip}>Saltar al contenido</a>
      <ScrollToTop />
      <Header />
      <main id="contenido" tabIndex={-1} className={styles.main}>
        <Suspense fallback={<Loader />}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}
