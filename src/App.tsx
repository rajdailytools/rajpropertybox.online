import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { HomePage } from './pages/HomePage';
import { AllToolsPage } from './pages/AllToolsPage';
import { ToolDetailPage } from './pages/ToolDetailPage';
import { ArticlesListPage } from './pages/ArticlesListPage';
import { ArticleDetailPage } from './pages/ArticleDetailPage';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
  TermsPage,
} from './pages/TrustPages';
import { NotFoundPage } from './pages/NotFoundPage';
import { PROPERTY_TOOLS } from './data/toolsData';

export default function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/tools" element={<AllToolsPage />} />
          <Route path="/category/:categoryId" element={<AllToolsPage />} />

          {/* All 18 explicit property calculator routes */}
          {PROPERTY_TOOLS.map((tool) => (
            <Route
              key={tool.slug}
              path={`/${tool.slug}`}
              element={<ToolDetailPage explicitSlug={tool.slug} />}
            />
          ))}

          {/* 30 Real Estate SEO Guides */}
          <Route path="/guides" element={<ArticlesListPage />} />
          <Route path="/guides/:slug" element={<ArticleDetailPage />} />

          {/* Trust & Branding Pages */}
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/disclaimer" element={<DisclaimerPage />} />

          {/* Proper 404 Route */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}
