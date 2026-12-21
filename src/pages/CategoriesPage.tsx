import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CircularIconBadge } from '../components/CircularIconBadge';
import { SEOHead } from '../components/SEOHead';
import { NEON_ACCENT_STYLES, SITE_CONFIG, TOOL_CATEGORIES } from '../data/siteConfig';
import { getToolsByCategory, TOOL_COUNT } from '../data/toolsData';

export function CategoriesPage() {
  const [query, setQuery] = useState('');

  const categoriesWithCounts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return TOOL_CATEGORIES.map((cat) => ({
      ...cat,
      count: getToolsByCategory(cat.slug).length,
    })).filter((cat) => {
      if (!q) return true;
      return (
        cat.name.toLowerCase().includes(q) ||
        cat.shortName.toLowerCase().includes(q) ||
        cat.description.toLowerCase().includes(q)
      );
    });
  }, [query]);

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `All ${TOOL_CATEGORIES.length} Property Tool Categories — ${SITE_CONFIG.brandName}`,
      description: `Browse ${TOOL_CATEGORIES.length} real estate calculator categories covering ${TOOL_COUNT} free online property tools.`,
      url: `${SITE_CONFIG.domain}/categories`,
    },
  ];

  return (
    <>
      <SEOHead
        title={`Property Tool Categories (${TOOL_CATEGORIES.length}) — ${SITE_CONFIG.brandName}`}
        description={`Explore all ${TOOL_CATEGORIES.length} real estate calculator categories including Home Loans, Investment, Rental Yield, Valuation, Tax, Land Area, and Construction.`}
        canonicalPath="/categories"
        schemas={schemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        <Breadcrumbs items={[{ label: 'Categories' }]} />

        <header className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-2 max-w-2xl">
            <p className="text-xs font-extrabold tracking-[0.1em] uppercase text-[#0284C7] dark:text-[#FFD000]">
              Complete Category Hub
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#071B3D] dark:text-white">
              All {TOOL_CATEGORIES.length} Property Tool Categories
            </h1>
            <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300">
              Select a category below to open every calculator in that domain with consistent 3D
              navigation across all {TOOL_COUNT} tools.
            </p>
          </div>

          <div className="relative w-full md:w-80">
            <Search
              className="w-4 h-4 text-[#0284C7] dark:text-[#00F5D4] absolute left-3.5 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search categories..."
              aria-label="Search property tool categories"
              className="w-full rounded-full rpb-glass border border-[#00B8FF]/40 pl-10 pr-9 py-2.5 text-sm text-[#071B3D] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FFD000]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </header>

        {categoriesWithCounts.length === 0 ? (
          <div className="rounded-3xl rpb-glass border border-[#00B8FF]/30 p-10 text-center space-y-2">
            <p className="text-base font-extrabold text-[#071B3D] dark:text-white">
              No categories match &ldquo;{query}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-extrabold text-[#0284C7] dark:text-[#FFD000] hover:underline"
            >
              Show all {TOOL_CATEGORIES.length} categories
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {categoriesWithCounts.map((cat) => {
              const style = NEON_ACCENT_STYLES[cat.accent];
              return (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}/`}
                  className={`group flex flex-col items-center text-center rounded-3xl rpb-glass border ${style.border} p-6 ${style.glowShadow} transition-all duration-250 hover:-translate-y-1`}
                >
                  <div className="mb-4">
                    <CircularIconBadge iconName={cat.iconName} accent={cat.accent} size="xl" />
                  </div>
                  <span className={`text-[10px] font-extrabold tracking-[0.1em] uppercase mb-1 ${style.pillText}`}>
                    {cat.count} {cat.count === 1 ? 'Tool' : 'Tools'}
                  </span>
                  <h2 className="text-base sm:text-lg font-extrabold text-[#071B3D] dark:text-white mb-2 leading-snug group-hover:text-[#0284C7] dark:group-hover:text-[#00F5D4] transition-colors">
                    {cat.name}
                  </h2>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300 mb-5 flex-1">
                    {cat.description}
                  </p>
                  <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B45309] dark:text-[#FFD000]">
                    Explore Category
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                  </span>
                </Link>
              );
            })}
          </div>
        )}
      </div>
    </>
  );
}
