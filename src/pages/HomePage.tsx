import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  Calculator,
  Globe2,
  Layers,
  Search,
  ShieldCheck,
  Smartphone,
  Zap,
} from 'lucide-react';
import { SEOHead } from '../components/SEOHead';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { AdsterraBanner320x50, AdsterraNativeBanner } from '../components/ads/AdsterraUnits';
import { COUNTRIES } from '../data/countries';
import { SITE_CONFIG, TOOL_CATEGORIES } from '../data/siteConfig';
import { PROPERTY_TOOLS, TOOL_COUNT } from '../data/toolsData';
import { useBookmarks } from '../hooks/useBookmarks';

export function HomePage() {
  const [heroQuery, setHeroQuery] = useState('');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [activeIdx, setActiveIdx] = useState(0);
  const searchBoxRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const popularTools = useMemo(() => PROPERTY_TOOLS.filter((t) => t.popular).slice(0, 6), []);
  const featuredTools = useMemo(() => PROPERTY_TOOLS.filter((t) => t.featured).slice(0, 6), []);
  const recentTools = useMemo(
    () =>
      [...PROPERTY_TOOLS]
        .filter((t) => t.recentlyAdded)
        .sort((a, b) => b.addedOrder - a.addedOrder)
        .slice(0, 6),
    []
  );

  const heroSuggestions = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return [];
    const terms = q.split(/\s+/).filter(Boolean);
    return PROPERTY_TOOLS.filter((tool) => {
      const hay = [tool.name, tool.shortDescription, tool.categoryShort, ...tool.keywords, ...tool.supportedCountries]
        .join(' ')
        .toLowerCase();
      return terms.every((t) => hay.includes(t));
    }).slice(0, 6);
  }, [heroQuery]);

  useEffect(() => {
    const onOutside = (e: MouseEvent) => {
      if (searchBoxRef.current && !searchBoxRef.current.contains(e.target as Node)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener('mousedown', onOutside);
    return () => document.removeEventListener('mousedown', onOutside);
  }, []);

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (dropdownOpen && heroSuggestions[activeIdx]) {
      navigate(`/${heroSuggestions[activeIdx].slug}`);
      return;
    }
    const trimmed = heroQuery.trim();
    navigate(trimmed ? `/tools?q=${encodeURIComponent(trimmed)}` : '/tools');
  };

  const schemas = useMemo(
    () => [
      {
        '@context': 'https://schema.org',
        '@type': 'Organization',
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.domain,
        founder: { '@type': 'Person', name: SITE_CONFIG.owner },
        parentOrganization: { '@type': 'Organization', name: SITE_CONFIG.network, url: SITE_CONFIG.networkUrl },
        email: SITE_CONFIG.email,
      },
      {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        name: SITE_CONFIG.brandName,
        url: SITE_CONFIG.domain,
        description: SITE_CONFIG.description,
        potentialAction: {
          '@type': 'SearchAction',
          target: `${SITE_CONFIG.domain}/tools?q={search_term_string}`,
          'query-input': 'required name=search_term_string',
        },
      },
    ],
    []
  );

  return (
    <>
      <SEOHead
        title={`${SITE_CONFIG.brandName} — Free Online Property & Real Estate Calculators`}
        description="36 free international property, mortgage, home loan EMI, rental yield, land area, and construction cost calculators across 10 countries. Instant browser calculations."
        canonicalPath="/"
        schemas={schemas}
      />

      {/* (2) Hero Section — Exact RajToolBox Split Architecture */}
      <section className="relative bg-white dark:bg-[#0B1220] border-b border-[#1E293B]/8 dark:border-[#60A5FA]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Left content column */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <p className="text-[11px] sm:text-xs font-extrabold tracking-[0.14em] uppercase text-[#1E3A8A] dark:text-[#D4A017] mb-3">
                {SITE_CONFIG.heroKicker}
              </p>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold tracking-tight leading-[1.08] text-[#172554] dark:text-[#F8FAFC] mb-5">
                {SITE_CONFIG.heroHeadingPrimary}{' '}
                <span className="text-[#1E3A8A] dark:text-[#60A5FA]">{SITE_CONFIG.heroHeadingAccent}</span>
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#475569] dark:text-[#CBD5E1] max-w-2xl mx-auto lg:mx-0 mb-8">
                {SITE_CONFIG.heroSubtitle}
              </p>

              {/* Pill search bar matching RajToolBox */}
              <div ref={searchBoxRef} className="relative max-w-xl mx-auto lg:mx-0 mb-6">
                <form
                  onSubmit={handleHeroSubmit}
                  className="flex items-center gap-2 rounded-full bg-white dark:bg-[#111C31] border border-[#1E293B]/15 dark:border-[#60A5FA]/25 p-1.5 pl-4 shadow-[0_6px_24px_rgba(30,58,138,0.08)] focus-within:border-[#1E3A8A] dark:focus-within:border-[#60A5FA] focus-within:ring-2 focus-within:ring-[#1E3A8A]/15"
                >
                  <Search className="w-5 h-5 text-[#1E3A8A] dark:text-[#60A5FA] shrink-0" aria-hidden="true" />
                  <input
                    type="search"
                    value={heroQuery}
                    onFocus={() => setDropdownOpen(true)}
                    onChange={(e) => {
                      setHeroQuery(e.target.value);
                      setDropdownOpen(true);
                      setActiveIdx(0);
                    }}
                    onKeyDown={(e) => {
                      if (!dropdownOpen || heroSuggestions.length === 0) return;
                      if (e.key === 'ArrowDown') {
                        e.preventDefault();
                        setActiveIdx((i) => (i + 1) % heroSuggestions.length);
                      } else if (e.key === 'ArrowUp') {
                        e.preventDefault();
                        setActiveIdx((i) => (i - 1 + heroSuggestions.length) % heroSuggestions.length);
                      } else if (e.key === 'Escape') {
                        setDropdownOpen(false);
                      }
                    }}
                    placeholder={`Search ${TOOL_COUNT} free property tools...`}
                    aria-label="Search property calculators"
                    className="w-full bg-transparent text-sm sm:text-base text-[#1E293B] dark:text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none py-1.5"
                  />
                  <button
                    type="submit"
                    className="px-5 py-2.5 rounded-full bg-[#1E3A8A] hover:bg-[#172554] dark:bg-[#60A5FA] dark:hover:bg-[#93C5FD] text-white dark:text-[#0B1220] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                  >
                    Search
                  </button>
                </form>

                {dropdownOpen && heroQuery.trim().length > 0 && (
                  <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/15 dark:border-[#60A5FA]/25 shadow-xl overflow-hidden z-30 text-left">
                    {heroSuggestions.length === 0 ? (
                      <div className="p-4 text-xs text-[#64748B] dark:text-[#94A3B8]">
                        No matching calculators for &ldquo;{heroQuery}&rdquo;. Press Enter to browse all tools.
                      </div>
                    ) : (
                      <ul role="listbox" className="divide-y divide-[#1E293B]/6 dark:divide-[#60A5FA]/10">
                        {heroSuggestions.map((tool, idx) => (
                          <li key={tool.slug}>
                            <Link
                              to={`/${tool.slug}`}
                              onClick={() => setDropdownOpen(false)}
                              className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                                idx === activeIdx
                                  ? 'bg-[#1E3A8A]/[0.08] dark:bg-[#60A5FA]/15'
                                  : 'hover:bg-[#F5F7FC] dark:hover:bg-[#16233B]'
                              }`}
                            >
                              <ToolIcon name={tool.iconName} className="w-4 h-4 text-[#1E3A8A] dark:text-[#60A5FA] shrink-0" />
                              <span className="font-semibold text-[#1E293B] dark:text-[#F8FAFC] truncate flex-1">
                                {tool.name}
                              </span>
                              <span className="text-[10px] font-bold text-[#1E3A8A] dark:text-[#D4A017] shrink-0">
                                {tool.categoryShort}
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                )}
              </div>

              {/* Dual CTAs matching RajToolBox */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-9">
                <Link
                  to="/tools"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-2xl bg-[#1E3A8A] hover:bg-[#172554] text-white text-sm font-bold shadow-[0_6px_18px_rgba(30,58,138,0.22)] transition-colors whitespace-nowrap"
                >
                  Explore All Tools ({TOOL_COUNT})
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href="#popular"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/15 dark:border-[#60A5FA]/25 hover:border-[#1E3A8A]/40 text-[#1E293B] dark:text-[#F1F5F9] text-sm font-bold transition-colors whitespace-nowrap"
                >
                  Popular Tools
                </a>
              </div>

              {/* 4-item trust strip matching RajToolBox */}
              <div className="pt-6 border-t border-[#1E293B]/10 dark:border-[#60A5FA]/15 grid grid-cols-2 sm:flex sm:flex-wrap justify-center lg:justify-start gap-x-6 gap-y-3 text-xs sm:text-sm font-semibold text-[#475569] dark:text-[#CBD5E1]">
                <span className="inline-flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#15803D] dark:text-[#4ADE80]" aria-hidden="true" />
                  100% In-Browser
                </span>
                <span className="inline-flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#D4A017]" aria-hidden="true" />
                  Instant Results
                </span>
                <span className="inline-flex items-center gap-2">
                  <Smartphone className="w-4 h-4 text-[#1E3A8A] dark:text-[#60A5FA]" aria-hidden="true" />
                  Mobile Optimized
                </span>
                <span className="inline-flex items-center gap-2">
                  <Layers className="w-4 h-4 text-[#1E3A8A] dark:text-[#60A5FA]" aria-hidden="true" />
                  {TOOL_CATEGORIES.length} Categories • 10 Countries
                </span>
              </div>
            </div>

            {/* Right Hero Estate Image */}
            <div className="lg:col-span-5">
              <div className="relative rounded-3xl overflow-hidden border border-[#1E293B]/12 dark:border-[#60A5FA]/20 shadow-[0_18px_45px_rgba(23,37,84,0.16)] bg-[#172554]">
                <img
                  src={SITE_CONFIG.images.heroEstate}
                  alt="Modern luxury residential property at dusk representing global real estate valuation and mortgage planning"
                  className="w-full h-[270px] sm:h-[360px] lg:h-[420px] object-cover"
                  loading="eager"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1220]/90 via-[#0B1220]/45 to-transparent p-5 sm:p-6">
                  <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#FDE68A] mb-1">
                    {SITE_CONFIG.network}
                  </p>
                  <p className="text-sm sm:text-base font-bold text-white leading-snug">
                    {SITE_CONFIG.tagline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile-only Adsterra 320x50 Banner */}
      <div className="md:hidden py-4 px-4 flex justify-center">
        <AdsterraBanner320x50 />
      </div>

      {/* (3) Popular Property Tools */}
      <section id="popular" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold tracking-[0.08em] uppercase text-[#1E3A8A] dark:text-[#D4A017] mb-1.5">
              Most Used Calculators
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
              Popular Property Tools
            </h2>
          </div>
          <Link
            to="/tools?popular=1"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
          >
            View all popular tools
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {popularTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      </section>

      {/* (4) 10 Visible Country Cards with Flags */}
      <section
        id="countries"
        className="bg-white dark:bg-[#0E172A] border-y border-[#1E293B]/8 dark:border-[#60A5FA]/12 py-14 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.08em] uppercase text-[#1E3A8A] dark:text-[#D4A017] mb-1.5">
                <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
                International Markets
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
                Explore Tools by Country
              </h2>
              <p className="text-sm text-[#475569] dark:text-[#94A3B8] mt-1.5 max-w-2xl">
                Choose your market to view local currencies, area units, and relevant calculators. No automatic redirects or forced geolocation.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {COUNTRIES.map((country) => (
              <Link
                key={country.slug}
                to={`/country/${country.slug}/`}
                className="group rounded-2xl bg-[#F5F7FC] dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-4 hover:border-[#1E3A8A]/45 dark:hover:border-[#D4A017]/50 hover:shadow-[0_10px_24px_rgba(30,58,138,0.08)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-3xl leading-none" aria-hidden="true">
                      {country.flag}
                    </span>
                    <span className="text-[11px] font-bold tracking-wider text-[#1E3A8A] dark:text-[#D4A017]">
                      {country.currency}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-[#172554] dark:text-[#F8FAFC] group-hover:text-[#1E3A8A] dark:group-hover:text-[#60A5FA] leading-tight">
                    {country.name}
                  </h3>
                  <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">
                    {country.defaultAreaUnit === 'sqm' ? 'Metric (sq m)' : 'sq ft & acres'}
                  </p>
                </div>
                <span className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-[#1E3A8A] dark:text-[#60A5FA]">
                  Open Hub
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* (5) 5 Property Tool Categories */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="mb-8">
          <p className="text-xs font-extrabold tracking-[0.08em] uppercase text-[#1E3A8A] dark:text-[#D4A017] mb-1.5">
            Structured Directory
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
            Property Tool Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {TOOL_CATEGORIES.map((category) => {
            const count = PROPERTY_TOOLS.filter((t) => t.categoryId === category.id).length;
            return (
              <Link
                key={category.id}
                to={`/tools?category=${category.id}`}
                className="group rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-6 hover:border-[#1E3A8A]/40 dark:hover:border-[#60A5FA]/45 hover:shadow-[0_12px_28px_rgba(30,58,138,0.09)] transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="w-12 h-12 rounded-xl bg-[#1E3A8A]/[0.08] dark:bg-[#60A5FA]/15 text-[#1E3A8A] dark:text-[#60A5FA] flex items-center justify-center">
                      <ToolIcon name={category.iconName} className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-[#15803D] dark:text-[#4ADE80]">
                      {count} Tools
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC] group-hover:text-[#1E3A8A] dark:group-hover:text-[#60A5FA] mb-2">
                    {category.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8]">
                    {category.description}
                  </p>
                </div>
                <span className="mt-5 pt-4 border-t border-[#1E293B]/8 dark:border-[#60A5FA]/12 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] dark:text-[#60A5FA]">
                  Browse Category
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* (6) Featured Tools */}
      <section className="bg-white dark:bg-[#0E172A] border-y border-[#1E293B]/8 dark:border-[#60A5FA]/12 py-14 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <p className="text-xs font-extrabold tracking-[0.08em] uppercase text-[#1E3A8A] dark:text-[#D4A017] mb-1.5">
                Editor Picks
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
                Featured Tools
              </h2>
            </div>
            <Link
              to="/tools"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
            >
              Open full directory
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {featuredTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        </div>
      </section>

      {/* (7) Recently Added Tools */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold tracking-[0.08em] uppercase text-[#15803D] dark:text-[#4ADE80] mb-1.5">
              Expanded Platform
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
              Recently Added Tools
            </h2>
          </div>
          <Link
            to="/tools?recent=1"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#1E3A8A] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
          >
            View recently added
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {recentTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>

        {/* Non-intrusive Native Ad Unit */}
        <div className="mt-12">
          <AdsterraNativeBanner />
        </div>
      </section>

      {/* (8) Why Choose RajPropertyBox */}
      <section className="bg-[#172554] text-white py-14 sm:py-16 border-t border-[#D4A017]/25">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#FDE68A] mb-2">
              Transparent Math. Zero Guesswork.
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Why Choose {SITE_CONFIG.brandName}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: Calculator,
                title: '36 Verified Calculators',
                desc: 'Clean, auditable formulas covering valuation, mortgages, rental yields, land area, construction, and transaction costs.',
              },
              {
                icon: Globe2,
                title: 'Built for 10 Countries',
                desc: 'Supports INR, USD, GBP, CAD, AUD, EUR, AED, SGD, and JPY with metric and imperial unit flexibility.',
              },
              {
                icon: ShieldCheck,
                title: 'No Fabricated Tax Rates',
                desc: 'Stamp duties, registration charges, and construction costs always use your entered local rates—never outdated guesses.',
              },
              {
                icon: Zap,
                title: 'Private & Fast',
                desc: 'Every calculation runs locally in your browser with zero sign-up required, bookmark saving, and downloadable reports.',
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl bg-white/[0.06] border border-white/12 p-6"
              >
                <div className="w-11 h-11 rounded-xl bg-[#D4A017]/20 text-[#FDE68A] flex items-center justify-center mb-4">
                  <item.icon className="w-5 h-5" aria-hidden="true" />
                </div>
                <h3 className="text-base font-bold mb-2">{item.title}</h3>
                <p className="text-sm leading-relaxed text-blue-100/85">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
