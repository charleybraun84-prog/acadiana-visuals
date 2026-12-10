import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CommercialPage } from './pages/CommercialPage';
import { CulturalPage } from './pages/CulturalPage';
import { EntryDetailPage } from './pages/EntryDetailPage';
import { HomePage } from './pages/HomePage';
import { LandmarksPage } from './pages/LandmarksPage';
import { NotFoundPage } from './pages/NotFoundPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return null;
}

export function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/landmarks" element={<LandmarksPage />} />
          <Route path="/cultural-destinations" element={<CulturalPage />} />
          <Route path="/commercial-development" element={<CommercialPage />} />
          <Route
            path="/lake-martin"
            element={<Navigate to="/cultural-destinations/lake-martin" replace />}
          />
          <Route path="/:category/:slug" element={<EntryDetailPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
