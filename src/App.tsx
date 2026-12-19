import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CountryProvider } from './context/CountryContext';
import { HomePage } from './pages/HomePage';
import { AllToolsPage } from './pages/AllToolsPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { CountryPage } from './pages/CountryPage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/TrustPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { LEGACY_TOOL_REDIRECTS, PROPERTY_TOOLS } from './data/toolsData';

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const target = document.getElementById(hash.slice(1));
      if (target) {
        target.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, [pathname, hash]);
  return null;
}

export default function App() {
  return (
    <CountryProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Layout>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/tools" element={<AllToolsPage />} />
            <Route path="/tools/" element={<AllToolsPage />} />

            {/* 10 Individual Country Pages */}
            <Route path="/country/:countrySlug" element={<CountryPage />} />
            <Route path="/country/:countrySlug/" element={<CountryPage />} />

            {/* Exact 36 Canonical Property Tool Pages */}
            {PROPERTY_TOOLS.map((tool) => (
              <Route
                key={tool.slug}
                path={`/${tool.slug}`}
                element={<ToolDetailPage slug={tool.slug} />}
              />
            ))}

            {/* Legacy slug redirects so older bookmarks never 404 */}
            {Object.entries(LEGACY_TOOL_REDIRECTS).map(([oldSlug, newSlug]) => (
              <Route
                key={oldSlug}
                path={`/${oldSlug}`}
                element={<Navigate to={`/${newSlug}`} replace />}
              />
            ))}

            {/* Trust & Legal Pages */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
            <Route path="/terms" element={<TermsPage />} />
            <Route path="/disclaimer" element={<DisclaimerPage />} />

            {/* Genuine 404 Fallback */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Layout>
      </BrowserRouter>
    </CountryProvider>
  );
}
