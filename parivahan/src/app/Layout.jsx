import { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import Header from '../components/layout/Header.jsx';
import Footer from '../components/layout/Footer.jsx';
import ScrollToTop from '../components/layout/ScrollToTop.jsx';
import GuidedModeLauncher from '../features/guided-mode/GuidedModeLauncher.jsx';
import GuidedModeEngine from '../features/guided-mode/GuidedModeEngine.jsx';

export default function Layout() {
  return (
    <>
      <ScrollToTop />
      <a className="skip-link" href="#main">Skip to main content</a>
      <div className="prototype-notice">
        <span>Concept prototype</span>
        <p>Independent project, not an official Government of India website. All records and payments are mock data.</p>
      </div>
      <Header />
      <main id="main">
        <Suspense fallback={<div style={{ padding: '40px', textAlign: 'center' }}>Loading...</div>}>
          <Outlet />
        </Suspense>
      </main>
      <Footer />
      <GuidedModeEngine />
      <GuidedModeLauncher />
    </>
  );
}
