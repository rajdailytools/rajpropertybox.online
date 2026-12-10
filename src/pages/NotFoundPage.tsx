import { Link } from 'react-router-dom';
import { ArrowLeft, Compass } from 'lucide-react';
import { SEOHead } from '../components/SEOHead';

export function NotFoundPage() {
  return (
    <>
      <SEOHead
        title="Page Not Found (404) – RajPropertyBox"
        description="The page you requested could not be found on RajPropertyBox. Explore our 18 free property calculators and 30 real estate guides."
        canonicalPath="/404"
      />
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 text-center">
        <div className="w-16 h-16 rounded-2xl bg-[#064E3B]/[0.08] dark:bg-[#C5A059]/14 text-[#064E3B] dark:text-[#C5A059] flex items-center justify-center mx-auto mb-6">
          <Compass className="w-8 h-8" aria-hidden="true" />
        </div>
        <p className="font-numeric text-xs font-extrabold tracking-[0.14em] uppercase text-[#064E3B] dark:text-[#C5A059] mb-2">
          Error 404
        </p>
        <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172D25] dark:text-[#F3F7F4] mb-3">
          Page Not Found
        </h1>
        <p className="text-sm sm:text-base text-[#526B61] dark:text-[#A4B9B0] max-w-md mx-auto mb-8">
          The property calculator or guide URL you visited does not exist or may have moved.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#064E3B] hover:bg-[#053E2F] text-white text-sm font-bold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Homepage
          </Link>
          <Link
            to="/tools"
            className="inline-flex items-center px-6 py-3 rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/15 dark:border-[#84A98C]/25 text-sm font-bold text-[#172D25] dark:text-[#EEF3F0]"
          >
            Browse All 18 Tools
          </Link>
        </div>
      </div>
    </>
  );
}
