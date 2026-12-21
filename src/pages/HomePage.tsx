import { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Globe2,
  Home,
  Layers,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Star,
  Users,
  X,
  Zap,
} from 'lucide-react';
import { Hero3DVisual } from '../components/Hero3DVisual';
import { CategoryCarousel } from '../components/CategoryCarousel';
import { CircularIconBadge } from '../components/CircularIconBadge';
import { ToolCard } from '../components/ToolCard';
import { SEOHead } from '../components/SEOHead';
import { AdsterraBanner300x250, AdsterraNativeBanner } from '../components/ads/AdsterraUnits';
import { COUNTRIES } from '../data/countries';
import {
  NEON_ACCENT_STYLES,
  QUICK_SHORTCUT_CATEGORIES,
  SITE_CONFIG,
  TOOL_CATEGORIES,
} from '../data/siteConfig';
import {
  PROPERTY_TOOLS,
  TOOL_COUNT,
  type PropertyPurpose,
  type ToolType,
} from '../data/toolsData';
import { useBookmarks } from '../hooks/useBookmarks';
import { useCountry } from '../context/CountryContext';

type SortMode = 'relevance' | 'newest' | 'alphabetical';

export function HomePage() {
  const navigate = useNavigate();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const { selectedCountry } = useCountry();

  // Main Search & Combined Filter state (Section 4)
  const [query, setQuery] = useState('');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterCountry, setFilterCountry] = useState('all');
  const [filterType, setFilterType] = useState<'all' | ToolType>('all');
  const [filterPurpose, setFilterPurpose] = useState<'all' | PropertyPurpose>('all');
  const [sortMode, setSortMode] = useState<SortMode>('relevance');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const hasActiveFilter =
    query.trim().length > 0 ||
    filterCategory !== 'all' ||
    filterCountry !== 'all' ||
    filterType !== 'all' ||
    filterPurpose !== 'all' ||
    sortMode !== 'relevance';

  const filteredResults = useMemo(() => {
    if (!hasActiveFilter) return [];
    const q = query.trim().toLowerCase();
    const terms = q ? q.split(/\s+/).filter(Boolean) : [];
    const catNameMap = new Map(TOOL_CATEGORIES.map((c) => [c.id, c.name.toLowerCase()]));

    const matches = PROPERTY_TOOLS.map((tool) => {
      if (filterCategory !== 'all' && tool.categoryId !== filterCategory) return null;
      if (filterCountry !== 'all' && !tool.supportedCountries.includes(filterCountry)) return null;
      if (filterType !== 'all' && tool.toolType !== filterType) return null;
      if (filterPurpose !== 'all' && tool.propertyPurpose !== filterPurpose) return null;

      let score = tool.popular ? 10 : 0;
      if (tool.featured) score += 5;

      if (terms.length > 0) {
        const hay = [
          tool.name,
          tool.shortDescription,
          tool.categoryShort,
          catNameMap.get(tool.categoryId) ?? '',
          tool.toolType,
          tool.propertyPurpose ?? '',
          ...tool.keywords,
          ...tool.supportedCountries,
        ]
          .join(' ')
          .toLowerCase();
        if (!terms.every((t) => hay.includes(t))) return null;
        if (tool.name.toLowerCase().includes(q)) score += 50;
        if (tool.keywords.some((k) => k.toLowerCase().includes(q))) score += 25;
      }

      return { tool, score };
    }).filter((x): x is { tool: (typeof PROPERTY_TOOLS)[number]; score: number } => x !== null);

    if (sortMode === 'alphabetical') {
      matches.sort((a, b) => a.tool.name.localeCompare(b.tool.name));
    } else if (sortMode === 'newest') {
      matches.sort((a, b) => b.tool.addedOrder - a.tool.addedOrder);
    } else {
      matches.sort((a, b) => b.score - a.score || a.tool.addedOrder - b.tool.addedOrder);
    }

    return matches.map((m) => m.tool);
  }, [hasActiveFilter, query, filterCategory, filterCountry, filterType, filterPurpose, sortMode]);

  const autocompleteItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PROPERTY_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    ).slice(0, 6);
  }, [query]);

  const featuredTools = useMemo(
    () => PROPERTY_TOOLS.filter((t) => t.featured).slice(0, 8),
    []
  );
  const popularTools = useMemo(
    () => PROPERTY_TOOLS.filter((t) => t.popular).slice(0, 8),
    []
  );
  const recentTools = useMemo(
    () => [...PROPERTY_TOOLS].sort((a, b) => b.addedOrder - a.addedOrder).slice(0, 8),
    []
  );

  const resetSearchFilters = () => {
    setQuery('');
    setFilterCategory('all');
    setFilterCountry('all');
    setFilterType('all');
    setFilterPurpose('all');
    setSortMode('relevance');
  };

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_CONFIG.brandName,
      url: `${SITE_CONFIG.domain}/`,
      description: SITE_CONFIG.description,
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.network,
        url: SITE_CONFIG.networkUrl,
        founder: { '@type': 'Person', name: SITE_CONFIG.owner },
      },
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_CONFIG.domain}/tools?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
  ];

  return (
    <>
      <SEOHead
        title={`${SITE_CONFIG.brandName} — ${TOOL_COUNT} Free Property & Real Estate Calculators`}
        description={`Calculate home loan EMI, mortgage payments, rental yield, property valuation, ROI, land area, and construction costs with ${TOOL_COUNT} free tools across ${TOOL_CATEGORIES.length} categories and ${COUNTRIES.length} countries.`}
        canonicalPath="/"
        schemas={schemas}
      />

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8 space-y-10 sm:space-y-14 overflow-x-clip">
        {/* SECTION 2: Hero Section */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center pt-1">
          <div className="lg:col-span-6 space-y-4 sm:space-y-5 text-center lg:text-left">
            <p className="text-[11px] sm:text-xs font-extrabold tracking-[0.12em] uppercase text-[#0284C7] dark:text-[#00F5D4]">
              {SITE_CONFIG.heroKicker}
            </p>
            <h1 className="text-3xl sm:text-5xl xl:text-[54px] font-extrabold tracking-tight leading-[1.08] text-[#071B3D] dark:text-white">
              {SITE_CONFIG.heroHeadingPrimary}{' '}
              <span className="bg-gradient-to-r from-[#D97706] via-[#FFD000] to-[#F59E0B] bg-clip-text text-transparent">
                {SITE_CONFIG.heroHeadingAccent}
              </span>
            </h1>
            <p className="text-sm sm:text-base lg:text-lg leading-relaxed text-slate-600 dark:text-slate-200 max-w-xl mx-auto lg:mx-0">
              Property Loan, EMI, Investment, Rental Yield, Valuation and {TOOL_COUNT} Free Real
              Estate Calculators across {TOOL_CATEGORIES.length} categories and {COUNTRIES.length}{' '}
              countries.
            </p>
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3 pt-1">
              <Link
                to="/tools"
                className="rpb-btn-gold inline-flex items-center gap-2 px-6 sm:px-7 py-3 sm:py-3.5 rounded-full text-sm sm:text-base font-extrabold transition-transform hover:scale-[1.03]"
              >
                Explore Property Tools
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              </Link>
              <Link
                to="/categories"
                className="inline-flex items-center gap-2 px-5 sm:px-6 py-3 sm:py-3.5 rounded-full rpb-glass border border-[#00B8FF]/50 text-[#071B3D] dark:text-white text-sm font-bold hover:border-[#FFD000] transition-colors"
              >
                Browse {TOOL_CATEGORIES.length} Categories
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <Hero3DVisual />
          </div>
        </section>

        {/* SECTION 3: Four Quick Category Shortcuts */}
        <section aria-label="Quick category shortcuts" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {QUICK_SHORTCUT_CATEGORIES.map((sc) => {
            const style = NEON_ACCENT_STYLES[sc.accent];
            return (
              <Link
                key={sc.categorySlug}
                to={`/category/${sc.categorySlug}/`}
                className={`group flex items-center gap-3 rounded-2xl ${style.shortcutBg} p-3 sm:p-3.5 text-white border border-white/25 ${style.glowShadow} transition-transform duration-200 hover:-translate-y-0.5`}
              >
                <div className="rounded-full bg-white/15 backdrop-blur-sm p-1 shrink-0">
                  <CircularIconBadge iconName={sc.iconName} accent={sc.accent} size="sm" className="shadow-none" />
                </div>
                <span className="text-sm sm:text-[15px] font-extrabold leading-tight flex-1 min-w-0">
                  {sc.title}
                </span>
                <ArrowRight className="w-4 h-4 opacity-90 shrink-0 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            );
          })}
        </section>

        {/* SECTION 4: Main Search and Filter */}
        <section aria-label="Search and filter property tools" className="space-y-4">
          <div className="flex items-center gap-2 sm:gap-3">
            <div className="relative flex-1 min-w-0">
              <div className="flex items-center gap-2.5 rounded-full rpb-glass border border-[#8B35FF]/55 dark:border-[#8B35FF]/70 px-4 sm:px-5 py-2.5 sm:py-3 shadow-[0_0_24px_rgba(139,53,255,0.2)] focus-within:border-[#00F5D4] focus-within:shadow-[0_0_28px_rgba(0,245,212,0.3)] transition-all">
                <Search className="w-5 h-5 text-[#0284C7] dark:text-[#00F5D4] shrink-0" aria-hidden="true" />
                <input
                  type="search"
                  value={query}
                  onFocus={() => setShowSuggestions(true)}
                  onBlur={() => window.setTimeout(() => setShowSuggestions(false), 160)}
                  onChange={(e) => setQuery(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && query.trim()) {
                      setShowSuggestions(false);
                    }
                  }}
                  placeholder="Search property tools, calculators or categories..."
                  aria-label="Search property tools, calculators or categories"
                  className="w-full min-w-0 bg-transparent text-sm sm:text-base text-[#071B3D] dark:text-white placeholder:text-slate-500 dark:placeholder:text-slate-300 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    onClick={() => setQuery('')}
                    aria-label="Clear search query"
                    className="p-1 rounded-full text-slate-400 hover:text-[#071B3D] dark:hover:text-white shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>

              {/* Instant Autocomplete Dropdown */}
              {showSuggestions && autocompleteItems.length > 0 && (
                <div className="absolute left-0 right-0 top-full mt-2 z-30 rounded-2xl bg-white dark:bg-[#06132B] border border-[#00B8FF]/40 shadow-[0_18px_40px_rgba(2,8,23,0.55)] overflow-hidden p-1.5">
                  {autocompleteItems.map((item) => (
                    <button
                      key={item.slug}
                      type="button"
                      onMouseDown={(e) => {
                        e.preventDefault();
                        navigate(`/${item.slug}`);
                      }}
                      className="w-full text-left flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-[#00B8FF]/12 transition-colors"
                    >
                      <CircularIconBadge iconName={item.iconName} accent={item.accent} size="sm" className="w-9 h-9 p-[1.5px]" />
                      <div className="min-w-0 flex-1">
                        <div className="text-sm font-bold text-[#071B3D] dark:text-white truncate">{item.name}</div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-300 truncate">{item.categoryShort}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#0284C7] dark:text-[#FFD000] shrink-0" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setFiltersOpen((o) => !o)}
              aria-expanded={filtersOpen}
              aria-label="Toggle search filters"
              className={`shrink-0 h-11 sm:h-12 px-4 sm:px-5 rounded-full inline-flex items-center gap-2 font-extrabold text-sm border transition-all ${
                filtersOpen || hasActiveFilter
                  ? 'rpb-btn-gold border-transparent'
                  : 'rpb-glass border-[#FFD000]/65 text-[#071B3D] dark:text-[#FFD000] shadow-[0_0_20px_rgba(255,208,0,0.25)] hover:border-[#FFD000]'
              }`}
            >
              <SlidersHorizontal className="w-4 h-4 sm:w-5 sm:h-5" aria-hidden="true" />
              <span className="hidden sm:inline">Filter</span>
            </button>
          </div>

          {/* Combined Filter Drawer */}
          {filtersOpen && (
            <div className="rounded-3xl rpb-glass border border-[#00B8FF]/35 p-4 sm:p-5 space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                <label className="block space-y-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000]">
                    Country
                  </span>
                  <select
                    value={filterCountry}
                    onChange={(e) => setFilterCountry(e.target.value)}
                    className="w-full rounded-xl bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/30 px-3 py-2 text-sm text-[#071B3D] dark:text-white"
                  >
                    <option value="all">All Countries (10)</option>
                    {COUNTRIES.map((c) => (
                      <option key={c.slug} value={c.slug}>
                        {c.flag} {c.name}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000]">
                    Category
                  </span>
                  <select
                    value={filterCategory}
                    onChange={(e) => setFilterCategory(e.target.value)}
                    className="w-full rounded-xl bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/30 px-3 py-2 text-sm text-[#071B3D] dark:text-white"
                  >
                    <option value="all">All Categories ({TOOL_CATEGORIES.length})</option>
                    {TOOL_CATEGORIES.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.shortName}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000]">
                    Tool Type
                  </span>
                  <select
                    value={filterType}
                    onChange={(e) => setFilterType(e.target.value as 'all' | ToolType)}
                    className="w-full rounded-xl bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/30 px-3 py-2 text-sm text-[#071B3D] dark:text-white"
                  >
                    <option value="all">All Types</option>
                    <option value="calculator">Calculator</option>
                    <option value="estimator">Estimator</option>
                    <option value="converter">Converter</option>
                    <option value="comparison">Comparison</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000]">
                    Property Purpose
                  </span>
                  <select
                    value={filterPurpose}
                    onChange={(e) => setFilterPurpose(e.target.value as 'all' | PropertyPurpose)}
                    className="w-full rounded-xl bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/30 px-3 py-2 text-sm text-[#071B3D] dark:text-white"
                  >
                    <option value="all">All Purposes</option>
                    <option value="buying">Buying</option>
                    <option value="selling">Selling</option>
                    <option value="renting">Renting</option>
                    <option value="investing">Investing</option>
                    <option value="building">Building</option>
                    <option value="planning">Planning</option>
                  </select>
                </label>

                <label className="block space-y-1">
                  <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000]">
                    Sort
                  </span>
                  <select
                    value={sortMode}
                    onChange={(e) => setSortMode(e.target.value as SortMode)}
                    className="w-full rounded-xl bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/30 px-3 py-2 text-sm text-[#071B3D] dark:text-white"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="newest">Newest</option>
                    <option value="alphabetical">Alphabetical (A–Z)</option>
                  </select>
                </label>
              </div>
              <div className="flex items-center justify-between gap-3 text-xs">
                <span className="text-slate-600 dark:text-slate-300">
                  {hasActiveFilter
                    ? `${filteredResults.length} matching tool${filteredResults.length === 1 ? '' : 's'}`
                    : `Showing all ${TOOL_COUNT} tools when browsing directory`}
                </span>
                {hasActiveFilter && (
                  <button
                    type="button"
                    onClick={resetSearchFilters}
                    className="font-extrabold text-[#B45309] dark:text-[#FFD000] hover:underline"
                  >
                    Clear All Filters
                  </button>
                )}
              </div>
            </div>
          )}

          {/* Real-time filtered results directly below search */}
          {hasActiveFilter && (
            <div className="space-y-4 pt-1">
              <div className="flex items-center justify-between gap-3">
                <p className="text-sm font-bold text-[#071B3D] dark:text-white">
                  {filteredResults.length} matching tool{filteredResults.length === 1 ? '' : 's'}
                </p>
                <button
                  type="button"
                  onClick={resetSearchFilters}
                  className="text-xs font-extrabold text-[#0284C7] dark:text-[#00F5D4] hover:underline"
                >
                  Clear Search &amp; Filters
                </button>
              </div>
              {filteredResults.length === 0 ? (
                <div className="rounded-3xl rpb-glass border border-[#00B8FF]/30 p-8 text-center space-y-2">
                  <p className="text-base font-extrabold text-[#071B3D] dark:text-white">
                    No matching property tools found
                  </p>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                    Try a broader keyword (e.g., EMI, yield, LTV, cap rate, acre, renovation) or clear one of your filters.
                  </p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                  {filteredResults.slice(0, 8).map((tool) => (
                    <ToolCard
                      key={tool.slug}
                      tool={tool}
                      bookmarked={isBookmarked(tool.slug)}
                      onToggleBookmark={toggleBookmark}
                    />
                  ))}
                </div>
              )}
              {filteredResults.length > 8 && (
                <div className="text-center">
                  <Link
                    to={`/tools${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`}
                    className="inline-flex items-center gap-1.5 text-sm font-extrabold text-[#B45309] dark:text-[#FFD000] hover:underline"
                  >
                    View all {filteredResults.length} results in directory
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              )}
            </div>
          )}
        </section>

        {/* SECTION 5: Popular Property Tool Categories (Circular Animated Carousel) */}
        <section aria-label="Popular property tool categories" className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#FFD000] to-[#F59E0B] text-[#020817] flex items-center justify-center shadow-[0_0_16px_rgba(255,208,0,0.45)] shrink-0">
                <Home className="w-5 h-5" aria-hidden="true" />
              </span>
              <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#071B3D] dark:text-white truncate">
                Popular Property Tool Categories
              </h2>
            </div>
            <Link
              to="/categories"
              className="shrink-0 text-xs sm:text-sm font-extrabold text-[#B45309] dark:text-[#FFD000] hover:underline inline-flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <CategoryCarousel />
        </section>

        {/* SECTION 6: Explore Property Tools by Country (10 cards) */}
        <section id="countries" aria-label="Explore property tools by country" className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Globe2 className="w-6 h-6 text-[#0284C7] dark:text-[#00B8FF] shrink-0" aria-hidden="true" />
              <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#071B3D] dark:text-white truncate">
                Explore Property Tools by Country
              </h2>
            </div>
            <Link
              to="/countries"
              className="shrink-0 text-xs sm:text-sm font-extrabold text-[#B45309] dark:text-[#FFD000] hover:underline inline-flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2.5 sm:gap-3">
            {COUNTRIES.map((country) => {
              const active = selectedCountry?.slug === country.slug;
              return (
                <Link
                  key={country.slug}
                  to={`/country/${country.slug}/`}
                  className={`group flex flex-col items-center justify-center text-center gap-1.5 rounded-2xl rpb-glass border py-3 px-2 transition-all duration-200 hover:-translate-y-0.5 ${
                    active
                      ? 'border-[#FFD000] shadow-[0_0_20px_rgba(255,208,0,0.4)]'
                      : 'border-slate-200/90 dark:border-white/15 hover:border-[#00B8FF] hover:shadow-[0_0_18px_rgba(0,184,255,0.3)]'
                  }`}
                >
                  <span
                    className="w-11 h-11 rounded-full bg-slate-100 dark:bg-[#071B3D] border border-slate-200 dark:border-white/20 flex items-center justify-center text-2xl transition-transform group-hover:scale-110"
                    aria-hidden="true"
                  >
                    {country.flag}
                  </span>
                  <span className="text-xs font-extrabold text-[#071B3D] dark:text-white leading-tight">
                    {country.shortName}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* SECTIONS 7 & 8: Promotional Panels */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Section 7: Property Purchase Planning */}
          <div className="group relative overflow-hidden rounded-3xl rpb-glass border border-[#8B35FF]/60 shadow-[0_0_30px_rgba(139,53,255,0.22)] p-5 sm:p-7 flex flex-col sm:flex-row items-center gap-5">
            <img
              src={SITE_CONFIG.images.heroVilla}
              alt="Modern home representing property purchase and mortgage planning"
              className="w-full sm:w-44 h-36 sm:h-40 rounded-2xl object-cover border border-white/20 shrink-0 shadow-lg"
              loading="lazy"
            />
            <div className="space-y-3 text-center sm:text-left">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#071B3D] dark:text-white leading-tight">
                Plan Your Property Purchase
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-200 leading-relaxed">
                Calculate loan, EMI, affordability, down payment, and total purchase cost with ease.
              </p>
              <Link
                to="/category/home-loan-mortgage/"
                className="rpb-btn-gold inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-extrabold transition-transform hover:scale-[1.03]"
              >
                Start Planning
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          {/* Section 8: Real Estate Investment */}
          <div className="group relative overflow-hidden rounded-3xl rpb-glass border border-[#00D68F]/60 shadow-[0_0_30px_rgba(0,214,143,0.22)] p-5 sm:p-7 flex flex-col sm:flex-row items-center gap-5">
            <img
              src={SITE_CONFIG.images.apartmentExterior}
              alt="Commercial and residential buildings representing real estate investment growth"
              className="w-full sm:w-44 h-36 sm:h-40 rounded-2xl object-cover border border-white/20 shrink-0 shadow-lg"
              loading="lazy"
            />
            <div className="space-y-3 text-center sm:text-left">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#071B3D] dark:text-white leading-tight">
                Grow Your Real Estate Wealth
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-200 leading-relaxed">
                Analyze investment returns, rental yield, cap rate, cash flow, and property value.
              </p>
              <Link
                to="/category/property-investment/"
                className="rpb-btn-emerald inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-extrabold transition-transform hover:scale-[1.03]"
              >
                Explore Investment
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* SECTION 9: Platform Benefits Strip (5 items, accurate real tool count) */}
        <section
          aria-label="Platform benefits"
          className="rounded-3xl rpb-glass border border-[#00B8FF]/35 px-4 py-5 sm:px-6 sm:py-6"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {[
              { icon: Zap, label: `${TOOL_COUNT} Real Tools`, sub: 'No fakes or stubs', color: 'text-[#FFD000]' },
              { icon: ShieldCheck, label: 'Accurate & Easy', sub: 'Local browser math', color: 'text-[#00D68F]' },
              { icon: Layers, label: `${TOOL_CATEGORIES.length} Categories`, sub: 'Complete lifecycle', color: 'text-[#C084FC]' },
              { icon: Users, label: 'Buyers & Investors', sub: 'Personal & business', color: 'text-[#F59E0B]' },
              { icon: Globe2, label: 'Global Support', sub: '10 countries • 9 FX', color: 'text-[#00B8FF]' },
            ].map((b) => {
              const Icon = b.icon;
              return (
                <div key={b.label} className="flex items-center gap-2.5 justify-start sm:justify-center">
                  <span className={`w-10 h-10 rounded-full bg-slate-100 dark:bg-[#071B3D] border border-slate-200 dark:border-white/15 flex items-center justify-center shrink-0 ${b.color}`}>
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <div className="leading-tight min-w-0">
                    <div className="text-xs sm:text-sm font-extrabold text-[#071B3D] dark:text-white truncate">
                      {b.label}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-300 truncate">{b.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* SECTION 10: Featured Property Tools (pill variant) */}
        <section aria-label="Featured property tools" className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Star className="w-6 h-6 text-[#FFD000] fill-[#FFD000]/30 shrink-0" aria-hidden="true" />
              <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#071B3D] dark:text-white">
                Featured Property Tools
              </h2>
            </div>
            <Link
              to="/tools"
              className="shrink-0 text-xs sm:text-sm font-extrabold text-[#B45309] dark:text-[#FFD000] hover:underline inline-flex items-center gap-1"
            >
              View All
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
            {featuredTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                variant="pill"
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        </section>

        {/* SECTION 11: Popular Tools (circle variant) */}
        <section aria-label="Popular property tools" className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#071B3D] dark:text-white">
              Popular Tools
            </h2>
            <Link
              to="/tools?popular=1"
              className="shrink-0 text-xs sm:text-sm font-extrabold text-[#B45309] dark:text-[#FFD000] hover:underline inline-flex items-center gap-1"
            >
              All Popular
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {popularTools.map((tool) => (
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

        {/* SECTION 12: Recently Added Tools (circle variant) */}
        <section aria-label="Recently added property tools" className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <Sparkles className="w-5 h-5 text-[#0284C7] dark:text-[#00F5D4]" aria-hidden="true" />
              <h2 className="text-lg sm:text-2xl font-extrabold tracking-tight text-[#071B3D] dark:text-white">
                Recently Added Tools
              </h2>
            </div>
            <Link
              to="/tools?sort=newest"
              className="shrink-0 text-xs sm:text-sm font-extrabold text-[#B45309] dark:text-[#FFD000] hover:underline inline-flex items-center gap-1"
            >
              Newest First
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {recentTools.map((tool) => (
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

        {/* SECTION 13: Related Tools and Categories */}
        <section aria-label="Browse all categories" className="rounded-3xl rpb-glass border border-[#00B8FF]/30 p-5 sm:p-7 space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
            <div>
              <p className="text-xs font-extrabold tracking-[0.09em] uppercase text-[#0284C7] dark:text-[#FFD000] mb-1">
                Complete Taxonomy
              </p>
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#071B3D] dark:text-white">
                All {TOOL_CATEGORIES.length} Property Tool Categories
              </h2>
            </div>
            <Link
              to="/categories"
              className="text-sm font-extrabold text-[#0284C7] dark:text-[#00F5D4] hover:underline inline-flex items-center gap-1 shrink-0"
            >
              Open Categories Hub
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
            {TOOL_CATEGORIES.map((cat) => {
              const count = PROPERTY_TOOLS.filter((t) => t.categoryId === cat.slug).length;
              return (
                <Link
                  key={cat.slug}
                  to={`/category/${cat.slug}/`}
                  className="group flex flex-col items-center text-center gap-2 rounded-2xl bg-slate-50/90 dark:bg-[#071B3D]/70 border border-slate-200/80 dark:border-white/10 p-3.5 hover:border-[#00B8FF] hover:shadow-[0_0_20px_rgba(0,184,255,0.28)] transition-all"
                >
                  <CircularIconBadge iconName={cat.iconName} accent={cat.accent} size="sm" />
                  <span className="text-xs font-extrabold text-[#071B3D] dark:text-white leading-tight line-clamp-2">
                    {cat.shortName}
                  </span>
                  <span className="text-[10px] font-bold text-[#B45309] dark:text-[#FFD000]">
                    {count} {count === 1 ? 'Tool' : 'Tools'}
                  </span>
                </Link>
              );
            })}
          </div>
        </section>

        {/* Lower-page designated ad slots — safely clear of hero, search, categories, controls, and bottom nav */}
        <section aria-label="Sponsored content" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start pt-2">
          <div className="lg:col-span-8">
            <AdsterraNativeBanner />
          </div>
          <div className="lg:col-span-4 flex justify-center">
            <AdsterraBanner300x250 />
          </div>
        </section>
      </div>
    </>
  );
}
