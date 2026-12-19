import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SITE_CONFIG } from '../data/siteConfig';

export function NotFoundPage() {
  return (
    <>
      <SEOHead
        title={`Page Not Found — ${SITE_CONFIG.brandName}`}
        description="The requested page could not be found. Browse all 36 free online property and real estate calculators."
        canonicalPath="/404"
        noindex
      />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
        <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#1E3A8A] dark:text-[#D4A017] mb-3">
          Error 404
        </p>
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC] mb-4">
          Page Not Found
        </h1>
        <p className="text-base text-[#475569] dark:text-[#CBD5E1] max-w-xl mx-auto mb-8">
          The URL you opened does not match any active property calculator or country hub on{' '}
          {SITE_CONFIG.domainDisplay}.
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#1E3A8A] hover:bg-[#172554] text-white text-sm font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to Homepage
          </Link>
          <Link
            to="/tools"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/15 dark:border-[#60A5FA]/25 text-[#1E293B] dark:text-[#F1F5F9] text-sm font-bold hover:border-[#1E3A8A]/40 transition-colors"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
            Browse All 36 Tools
          </Link>
        </div>
      </section>
    </>
  );
}
