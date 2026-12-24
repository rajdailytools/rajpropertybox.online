import { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { CountryProvider } from './context/CountryContext';
import { HomePage } from './pages/HomePage';
import { AllToolsPage } from './pages/AllToolsPage';
import { CategoriesPage } from './pages/CategoriesPage';
import { CategoryDetailPage } from './pages/CategoryDetailPage';
import { GuidesPage } from './pages/GuidesPage';
import { GuideDetailPage } from './pages/GuideDetailPage';
import { AboutPage } from './pages/AboutPage';
import { FounderPage } from './pages/FounderPage';
import { ContactPage } from './pages/ContactPage';
import { SavedToolsPage } from './pages/SavedToolsPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import {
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

            {/* Dedicated Categories & 15 Category Detail Pages */}
            <Route path="/categories" element={<CategoriesPage />} />
            <Route path="/categories/" element={<CategoriesPage />} />
            <Route path="/category/:categorySlug" element={<CategoryDetailPage />} />
            <Route path="/category/:categorySlug/" element={<CategoryDetailPage />} />

            {/* Dedicated Property Guides Hub & 66 Guide Detail Pages */}
            <Route path="/guides" element={<GuidesPage />} />
            <Route path="/guides/" element={<GuidesPage />} />
            <Route path="/guides/:guideSlug" element={<GuideDetailPage />} />
            <Route path="/guides/:guideSlug/" element={<GuideDetailPage />} />

            {/* Dedicated Saved Tools Page */}
            <Route path="/saved" element={<SavedToolsPage />} />
            <Route path="/saved/" element={<SavedToolsPage />} />

            {/* Exact 54 Canonical Property Tool Pages */}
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

            {/* About, Founder, Contact & Legal Pages */}
            <Route path="/about" element={<AboutPage />} />
            <Route path="/about/" element={<AboutPage />} />
            <Route path="/about-founder" element={<FounderPage />} />
            <Route path="/about-founder/" element={<FounderPage />} />
            <Route path="/contact" element={<ContactPage />} />
            <Route path="/contact/" element={<ContactPage />} />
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
