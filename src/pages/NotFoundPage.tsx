import { Link } from 'react-router-dom';
import { ArrowLeft, Search } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { SITE_CONFIG } from '../data/siteConfig';
import { TOOL_COUNT } from '../data/toolsData';

export function NotFoundPage() {
  return (
    <>
      <SEOHead
        title={`Page Not Found — ${SITE_CONFIG.brandName}`}
        description={`The requested page could not be found. Browse all ${TOOL_COUNT} free online property and real estate calculators.`}
        canonicalPath="/404"
        noindex
      />
      <section className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 text-center">
        <div className="rounded-3xl rpb-glass border border-[#00B8FF]/35 p-8 sm:p-12 space-y-5">
          <p className="text-xs font-extrabold tracking-[0.14em] uppercase text-[#0284C7] dark:text-[#FFD000]">
            Error 404
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#071B3D] dark:text-white">
            Page Not Found
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-200 max-w-xl mx-auto">
            The URL you opened does not match any active property calculator, category, or country
            hub on {SITE_CONFIG.domainDisplay}.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
            <Link
              to="/"
              className="rpb-btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              Back to Homepage
            </Link>
            <Link
              to="/tools"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full rpb-glass border border-[#00B8FF]/45 text-[#071B3D] dark:text-white text-sm font-bold hover:border-[#FFD000] transition-colors"
            >
              <Search className="w-4 h-4" aria-hidden="true" />
              Browse All {TOOL_COUNT} Tools
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
