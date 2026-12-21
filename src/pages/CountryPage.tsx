import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Info, Ruler, Search, Wallet, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { ToolCard } from '../components/ToolCard';
import { AdsterraBanner300x250 } from '../components/ads/AdsterraUnits';
import { NotFoundPage } from './NotFoundPage';
import { COUNTRIES, getCountryBySlug } from '../data/countries';
import { SITE_CONFIG, TOOL_CATEGORIES } from '../data/siteConfig';
import { PROPERTY_TOOLS, TOOL_COUNT } from '../data/toolsData';
import { useCountry } from '../context/CountryContext';
import { useBookmarks } from '../hooks/useBookmarks';

export function CountryPage() {
  const { countrySlug = '' } = useParams<{ countrySlug: string }>();
  const country = getCountryBySlug(countrySlug);
  const { selectedCountry, setCountrySlug, clearCountry } = useCountry();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');

  const hasFilter = query.trim().length > 0 || categoryFilter !== 'all';

  const featuredTools = useMemo(() => {
    if (!country) return [];
    return country.featuredToolSlugs
      .map((slug) => PROPERTY_TOOLS.find((t) => t.slug === slug))
      .filter((t): t is (typeof PROPERTY_TOOLS)[number] => Boolean(t));
  }, [country]);

  const filteredTools = useMemo(() => {
    if (!country) return [];
    const q = query.trim().toLowerCase();
    const featuredSet = new Set(country.featuredToolSlugs);

    const pool = hasFilter
      ? PROPERTY_TOOLS
      : PROPERTY_TOOLS.filter((t) => !featuredSet.has(t.slug)).slice(0, 8);

    return pool.filter((tool) => {
      if (categoryFilter !== 'all' && tool.categoryId !== categoryFilter) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.categoryShort.toLowerCase().includes(q) ||
        tool.keywords.some((k) => k.toLowerCase().includes(q))
      );
    });
  }, [country, query, categoryFilter, hasFilter]);

  if (!country) {
    return <NotFoundPage />;
  }

  const isActive = selectedCountry?.slug === country.slug;

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'Countries', item: `${SITE_CONFIG.domain}/countries` },
        {
          '@type': 'ListItem',
          position: 3,
          name: `${country.name} Property Tools`,
          item: `${SITE_CONFIG.domain}/country/${country.slug}/`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${country.name} Property & Real Estate Calculators`,
      description: `Free online property, mortgage, rental yield, land area, and construction calculators configured for ${country.name} (${country.currencyLabel}).`,
      url: `${SITE_CONFIG.domain}/country/${country.slug}/`,
    },
  ];

  return (
    <>
      <SEOHead
        title={`${country.name} Property Calculators (${country.currency}) — ${SITE_CONFIG.brandName}`}
        description={`Use free property, home loan, mortgage, rental yield, land area, and stamp duty calculators tailored for ${country.name} in ${country.currencyLabel}.`}
        canonicalPath={`/country/${country.slug}/`}
        schemas={schemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        <Breadcrumbs items={[{ label: 'Countries', to: '/countries' }, { label: country.name }]} />

        {/* Country Hero */}
        <section className="rounded-3xl rpb-glass border border-[#00B8FF]/40 p-6 sm:p-10 shadow-[0_0_32px_rgba(0,184,255,0.16)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex items-center gap-4">
                <span
                  className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#00B8FF]/30 via-[#071B3D] to-[#020817] border-2 border-[#00B8FF]/60 flex items-center justify-center text-4xl sm:text-5xl leading-none shrink-0"
                  aria-hidden="true"
                >
                  {country.flag}
                </span>
                <div>
                  <p className="text-xs font-extrabold tracking-[0.1em] uppercase text-[#0284C7] dark:text-[#FFD000]">
                    Regional Property Hub
                  </p>
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#071B3D] dark:text-white">
                    {country.name} Property &amp; Real Estate Calculators
                  </h1>
                </div>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-200">
                {country.marketNote}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={() => (isActive ? clearCountry() : setCountrySlug(country.slug))}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-extrabold transition-all whitespace-nowrap ${
                  isActive
                    ? 'rpb-btn-emerald'
                    : 'rpb-btn-gold'
                }`}
              >
                {isActive ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    Remembered ({country.currency}) — Clear
                  </>
                ) : (
                  <>Remember My Country ({country.currency})</>
                )}
              </button>
              <Link
                to={`/tools?country=${country.slug}`}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-full rpb-glass border border-[#00B8FF]/45 text-sm font-bold text-[#071B3D] dark:text-white hover:border-[#FFD000] transition-colors whitespace-nowrap"
              >
                Browse All {TOOL_COUNT} Tools
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-200/70 dark:border-white/10 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="rounded-2xl bg-slate-100/80 dark:bg-[#071B3D]/70 p-4 border border-slate-200 dark:border-[#00B8FF]/25">
              <div className="inline-flex items-center gap-2 font-extrabold text-[#0284C7] dark:text-[#00F5D4] mb-1">
                <Wallet className="w-4 h-4" aria-hidden="true" />
                Currency
              </div>
              <p className="text-[#071B3D] dark:text-white font-bold">{country.currencyLabel}</p>
              <p className="text-xs text-slate-500 dark:text-slate-300 mt-1">
                Manual FX converter included inside every money tool.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-100/80 dark:bg-[#071B3D]/70 p-4 border border-slate-200 dark:border-[#00B8FF]/25">
              <div className="inline-flex items-center gap-2 font-extrabold text-[#0284C7] dark:text-[#00F5D4] mb-1">
                <Ruler className="w-4 h-4" aria-hidden="true" />
                Supported Area Units
              </div>
              <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-200">
                {country.supportedAreaUnits.join(', ')}
              </p>
            </div>

            <div className="rounded-2xl bg-amber-50/90 dark:bg-[#2E1A06]/55 p-4 border border-[#FFD000]/45">
              <div className="inline-flex items-center gap-2 font-extrabold text-amber-800 dark:text-[#FFD000] mb-1">
                <Info className="w-4 h-4" aria-hidden="true" />
                Local Tax &amp; Fee Transparency
              </div>
              <p className="text-xs leading-relaxed text-amber-900 dark:text-amber-100">
                {country.taxDisclosure}
              </p>
            </div>
          </div>
        </section>

        {/* Search & Category Filter inside Country Page */}
        <section className="rounded-3xl rpb-glass border border-[#8B35FF]/40 p-4 sm:p-5 flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#0284C7] dark:text-[#00F5D4] absolute left-4 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={`Search calculators for ${country.shortName}...`}
              aria-label={`Search property calculators for ${country.name}`}
              className="w-full rounded-full bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/30 pl-10 pr-9 py-2.5 text-sm text-[#071B3D] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FFD000]"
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

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            aria-label="Filter by category"
            className="rounded-full bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/30 px-4 py-2.5 text-sm font-semibold text-[#071B3D] dark:text-white"
          >
            <option value="all">All Categories ({TOOL_CATEGORIES.length})</option>
            {TOOL_CATEGORIES.map((cat) => (
              <option key={cat.slug} value={cat.slug}>
                {cat.shortName}
              </option>
            ))}
          </select>

          {hasFilter && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setCategoryFilter('all');
              }}
              className="px-4 py-2.5 rounded-full text-xs font-extrabold text-[#B45309] dark:text-[#FFD000] hover:underline shrink-0"
            >
              Reset
            </button>
          )}
        </section>

        {/* Recommended tools for this country (shown when not filtering) */}
        {!hasFilter && (
          <section className="space-y-5">
            <div>
              <p className="text-xs font-extrabold tracking-[0.09em] uppercase text-[#0284C7] dark:text-[#FFD000] mb-1">
                Recommended for {country.shortName}
              </p>
              <h2 className="text-2xl font-extrabold tracking-tight text-[#071B3D] dark:text-white">
                Top Calculators in {country.name}
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {featuredTools.map((tool) => (
                <ToolCard
                  key={tool.slug}
                  tool={tool}
                  variant="circle"
                  bookmarked={isBookmarked(tool.slug)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
          </section>
        )}

        {/* Filtered or Additional Tools */}
        <section className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#071B3D] dark:text-white">
              {hasFilter
                ? `Matching Calculators (${filteredTools.length})`
                : 'More Property Tools'}
            </h2>
            <Link
              to="/tools"
              className="text-sm font-extrabold text-[#B45309] dark:text-[#FFD000] hover:underline whitespace-nowrap"
            >
              View all {TOOL_COUNT} →
            </Link>
          </div>
          {filteredTools.length === 0 ? (
            <div className="rounded-3xl rpb-glass border border-[#00B8FF]/30 p-10 text-center space-y-2">
              <p className="text-base font-extrabold text-[#071B3D] dark:text-white">
                No calculators match your current filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setCategoryFilter('all');
                }}
                className="text-xs font-extrabold text-[#0284C7] dark:text-[#FFD000] hover:underline"
              >
                Reset search &amp; category
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {filteredTools.map((tool) => (
                <ToolCard
                  key={tool.slug}
                  tool={tool}
                  variant="circle"
                  bookmarked={isBookmarked(tool.slug)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
          )}
        </section>

        {/* Switch country */}
        <section className="rounded-3xl rpb-glass border border-[#00B8FF]/25 p-5 sm:p-6 space-y-4">
          <h2 className="text-xs font-extrabold tracking-[0.09em] uppercase text-[#0284C7] dark:text-[#FFD000]">
            Explore Other Countries
          </h2>
          <div className="flex flex-wrap gap-2">
            {COUNTRIES.map((c) => (
              <Link
                key={c.slug}
                to={`/country/${c.slug}/`}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                  c.slug === country.slug
                    ? 'rpb-btn-gold border-transparent'
                    : 'bg-slate-100 dark:bg-[#071B3D] border-slate-200 dark:border-white/15 text-[#071B3D] dark:text-slate-200 hover:border-[#00B8FF]'
                }`}
              >
                <span aria-hidden="true">{c.flag}</span>
                <span>{c.shortName}</span>
              </Link>
            ))}
          </div>
        </section>

        {/* Lower-page ad slot clear of controls and bottom nav */}
        <div className="flex justify-center pt-2">
          <AdsterraBanner300x250 />
        </div>
      </div>
    </>
  );
}
