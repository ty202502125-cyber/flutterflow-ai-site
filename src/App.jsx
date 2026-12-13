import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import PricingPage from './pages/PricingPage';

function RouteEffects() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    const titles = {
      '/': 'FlowSetup — AI for FlutterFlow, without the setup spiral',
      '/plans': 'Setup plans — FlowSetup',
    };
    document.title = titles[pathname] ?? titles['/'];

    const frame = window.requestAnimationFrame(() => {
      if (hash) {
        const target = document.getElementById(decodeURIComponent(hash.slice(1)));
        target?.scrollIntoView();
      } else {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      }
    });

    return () => window.cancelAnimationFrame(frame);
  }, [pathname, hash]);

  return null;
}

export default function App() {
  return (
    <>
      <RouteEffects />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/plans" element={<PricingPage />} />
        <Route path="/pricing.html" element={<Navigate to="/plans" replace />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </>
  );
}
