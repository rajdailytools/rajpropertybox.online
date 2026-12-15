import { useMemo, useState, type FormEvent } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  Layers,
  Search,
  ShieldCheck,
  Smartphone,
  Zap,
} from 'lucide-react';
import { SITE_CONFIG, TOOL_CATEGORIES } from '../data/siteConfig';
import { PROPERTY_TOOLS, getToolsByCategory } from '../data/toolsData';
import { PROPERTY_ARTICLES } from '../data/articlesData';
import { ToolCard } from '../components/ToolCard';
import { ToolIcon } from '../components/ToolIcon';
import { FaqAccordion, type FaqItem } from '../components/FaqAccordion';
import { SEOHead } from '../components/SEOHead';
import { useBookmarks } from '../hooks/useBookmarks';
import { AdsterraBanner320x50, AdsterraNativeBanner } from '../components/ads/AdsterraUnits';

const HOMEPAGE_FAQS: FaqItem[] = [
  {
    question: 'Are all 18 real estate calculators on RajPropertyBox free to use?',
    answer:
      'Yes. Every calculator and converter on RajPropertyBox is 100% free with no account signup, no paywalls, and no hidden usage limits.',
  },
  {
    question: 'Does RajPropertyBox store my loan amount or property value inputs?',
    answer:
      'No. All calculations execute locally in your web browser. Your financial figures stay strictly on your device, and your bookmarked tools are stored only in your browser’s local storage.',
  },
  {
    question: 'Why does the Land Area Converter require selecting a state for Bigha?',
    answer:
      'Traditional Indian units like Bigha and Biswa vary significantly across states and districts (for example, 27,225 sq ft in Uttar Pradesh vs. 14,400 sq ft in West Bengal vs. 12,000 sq ft in Madhya Pradesh). Requiring regional selection prevents inaccurate conversions.',
  },
  {
    question: 'Are Stamp Duty and Registration Cost estimates official government quotes?',
    answer:
      'No. State stamp duty, registration fee ceilings, female buyer concessions, and municipal property tax rules change through official state notifications. RajPropertyBox provides transparent reference baselines plus manual rate overrides so you can enter exact local Sub-Registrar rates.',
  },
  {
    question: 'Who built RajPropertyBox?',
    answer:
      'RajPropertyBox is founded by Raj Singh Sengar as part of the RajToolBox Network—bringing fast, privacy-focused browser utilities to homebuyers, homeowners, landlords, builders, and property investors.',
  },
];

export function HomePage() {
  const navigate = useNavigate();
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [heroQuery, setHeroQuery] = useState('');
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('all');

  const featuredTools = useMemo(
    () => PROPERTY_TOOLS.filter((tool) => tool.featured),
    []
  );

  const popularTools = useMemo(() => {
    if (activeCategoryFilter === 'all') {
      return PROPERTY_TOOLS.filter((tool) => tool.popular);
    }
    return PROPERTY_TOOLS.filter((tool) => tool.categoryId === activeCategoryFilter);
  }, [activeCategoryFilter]);

  const recentTools = useMemo(
    () => PROPERTY_TOOLS.filter((tool) => tool.recentlyAdded),
    []
  );

  const quickSearchMatches = useMemo(() => {
    const q = heroQuery.trim().toLowerCase();
    if (!q) return [];
    return PROPERTY_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.categoryShort.toLowerCase().includes(q)
    ).slice(0, 5);
  }, [heroQuery]);

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    const q = heroQuery.trim();
    if (!q) {
      navigate('/tools');
      return;
    }
    if (quickSearchMatches.length === 1) {
      navigate(`/${quickSearchMatches[0].slug}`);
      return;
    }
    navigate(`/tools?q=${encodeURIComponent(q)}`);
  };

  const homepageJsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_CONFIG.brandName,
      url: `${SITE_CONFIG.domain}/`,
      description: SITE_CONFIG.description,
      potentialAction: {
        '@type': 'SearchAction',
        target: `${SITE_CONFIG.domain}/tools?q={search_term_string}`,
        'query-input': 'required name=search_term_string',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: HOMEPAGE_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: {
          '@type': 'Answer',
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <>
      <SEOHead
        title="RajPropertyBox – Smart Online Real Estate & Property Calculators"
        description="Calculate property value, home loan EMI, land area, stamp duty, construction costs, rental yield and real estate investment returns with 18 free online calculators."
        canonicalPath="/"
        jsonLd={homepageJsonLd}
      />

      {/* =========================================================
          1. HERO SECTION (RajToolBox Structure + Mandatory Real Estate Hero Image)
         ========================================================= */}
      <section className="relative bg-white dark:bg-[#13241E] border-b border-[#172D25]/8 dark:border-[#84A98C]/12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 lg:py-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* Hero Text, Search Bar, CTAs & Trust Row (Exact RajToolBox Anatomy) */}
            <div className="lg:col-span-7 text-center lg:text-left">
              <p className="text-xs font-extrabold tracking-[0.14em] text-[#064E3B] dark:text-[#C5A059] uppercase mb-3">
                {SITE_CONFIG.heroKicker}
              </p>

              <h1 className="text-[2.15rem] sm:text-[2.85rem] lg:text-[3.25rem] font-extrabold tracking-tight leading-[1.12] text-[#172D25] dark:text-[#F3F7F4] mb-4">
                {SITE_CONFIG.heroHeadingPrimary}{' '}
                <span className="rpb-hero-gradient-text block sm:inline">
                  {SITE_CONFIG.heroHeadingAccent}
                </span>
              </h1>

              <p className="text-[15px] sm:text-base lg:text-[17px] leading-relaxed text-[#4F685E] dark:text-[#B1C5BC] max-w-2xl mx-auto lg:mx-0 mb-7">
                {SITE_CONFIG.heroSubtitle}
              </p>

              {/* Signature RajToolBox Rounded Search Bar */}
              <div className="relative max-w-xl mx-auto lg:mx-0 mb-6">
                <form
                  onSubmit={handleHeroSearch}
                  role="search"
                  className="flex items-center rounded-full bg-white dark:bg-[#101F1A] border border-[#172D25]/15 dark:border-[#84A98C]/25 shadow-[0_6px_24px_rgba(6,78,59,0.08)] dark:shadow-[0_6px_24px_rgba(0,0,0,0.3)] p-1.5 pl-4 focus-within:border-[#064E3B] dark:focus-within:border-[#C5A059] transition-colors"
                >
                  <Search
                    className="w-5 h-5 text-[#064E3B] dark:text-[#C5A059] shrink-0 mr-2.5"
                    aria-hidden="true"
                  />
                  <input
                    type="search"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Search 18+ property calculators & guides..."
                    aria-label="Search property calculators"
                    className="w-full bg-transparent text-sm sm:text-[15px] text-[#172D25] dark:text-[#F3F7F4] placeholder:text-[#7A9188] focus:outline-none py-2 pr-2"
                  />
                  <button
                    type="submit"
                    className="px-5 sm:px-6 py-2.5 rounded-full bg-[#064E3B] hover:bg-[#053E2F] dark:bg-[#C5A059] dark:hover:bg-[#B89249] text-white dark:text-[#101F1A] text-sm font-bold transition-colors whitespace-nowrap shrink-0"
                  >
                    Search
                  </button>
                </form>

                {quickSearchMatches.length > 0 && (
                  <div className="absolute left-0 right-0 top-full mt-2 z-30 rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/12 dark:border-[#84A98C]/20 shadow-xl p-2 text-left">
                    {quickSearchMatches.map((tool) => (
                      <Link
                        key={tool.slug}
                        to={`/${tool.slug}`}
                        className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl hover:bg-[#F7F8F5] dark:hover:bg-[#101F1A] transition-colors"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <ToolIcon
                            name={tool.iconName}
                            className="w-4 h-4 text-[#064E3B] dark:text-[#C5A059] shrink-0"
                          />
                          <span className="text-sm font-semibold text-[#172D25] dark:text-[#EEF3F0] truncate">
                            {tool.name}
                          </span>
                        </span>
                        <span className="text-[11px] font-bold text-[#064E3B] dark:text-[#C5A059] whitespace-nowrap">
                          {tool.categoryShort}
                        </span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              {/* RajToolBox Primary & Secondary CTA Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 mb-8">
                <Link
                  to="/tools"
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-2xl bg-[#064E3B] hover:bg-[#053E2F] text-white text-[15px] font-bold shadow-[0_10px_24px_rgba(6,78,59,0.25)] transition-all whitespace-nowrap"
                >
                  Explore All Tools ({PROPERTY_TOOLS.length})
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <a
                  href="#popular-tools"
                  className="w-full sm:w-auto inline-flex items-center justify-center px-7 py-3.5 rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/15 dark:border-[#84A98C]/25 text-[#172D25] dark:text-[#EEF3F0] hover:border-[#064E3B]/40 dark:hover:border-[#C5A059]/50 text-[15px] font-bold transition-colors whitespace-nowrap"
                >
                  Popular Tools
                </a>
              </div>

              {/* RajToolBox 4-item Feature Trust Grid */}
              <div className="pt-6 border-t border-[#172D25]/10 dark:border-[#84A98C]/15 grid grid-cols-2 sm:grid-cols-4 gap-y-3 gap-x-4 text-left max-w-xl mx-auto lg:mx-0">
                <div className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-[#3C564C] dark:text-[#C7D7D0]">
                  <ShieldCheck className="w-4 h-4 text-[#064E3B] dark:text-[#84A98C] shrink-0" aria-hidden="true" />
                  <span>100% In-Browser</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-[#3C564C] dark:text-[#C7D7D0]">
                  <Zap className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                  <span>Zero Waiting Time</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-[#3C564C] dark:text-[#C7D7D0]">
                  <Smartphone className="w-4 h-4 text-[#064E3B] dark:text-[#84A98C] shrink-0" aria-hidden="true" />
                  <span>Mobile Optimized</span>
                </div>
                <div className="flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-[#3C564C] dark:text-[#C7D7D0]">
                  <Layers className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                  <span>{TOOL_CATEGORIES.length} Categories</span>
                </div>
              </div>
            </div>

            {/* Mandatory Premium Real Estate Hero Image */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl overflow-hidden bg-[#064E3B] border border-[#172D25]/12 dark:border-[#C5A059]/25 shadow-[0_18px_45px_rgba(6,78,59,0.16)] dark:shadow-[0_18px_45px_rgba(0,0,0,0.45)]">
                <img
                  src={SITE_CONFIG.images.heroVilla}
                  alt="Modern luxury contemporary residential villa with limestone facade, warm architectural gold lighting, floor-to-ceiling glass, and manicured emerald green landscaping"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/10] lg:aspect-[4/3] object-cover block"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#101F1A]/90 via-[#101F1A]/45 to-transparent p-5 text-white">
                  <p className="text-[11px] font-bold tracking-[0.1em] uppercase text-[#E2C686]">
                    {SITE_CONFIG.brandName} &middot; {SITE_CONFIG.network}
                  </p>
                  <p className="text-sm sm:text-[15px] font-semibold mt-0.5 leading-snug">
                    {SITE_CONFIG.tagline}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          2. FEATURED TOOLS
         ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#064E3B] dark:text-[#C5A059] mb-1.5">
              Essential Real Estate Utilities
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172D25] dark:text-[#F3F7F4]">
              Featured Property Calculators
            </h2>
          </div>
          <Link
            to="/tools"
            className="inline-flex items-center gap-1.5 text-sm font-bold text-[#064E3B] dark:text-[#C5A059] hover:underline underline-offset-4 whitespace-nowrap"
          >
            View All 18 Tools
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      </section>

      {/* Mobile-only 320x50 Banner cleanly between homepage sections */}
      <AdsterraBanner320x50 className="pb-8 px-4 md:hidden" />

      {/* =========================================================
          3. POPULAR TOOLS WITH INTERACTIVE CATEGORY FILTER
         ========================================================= */}
      <section
        id="popular-tools"
        className="bg-white dark:bg-[#13241E] border-y border-[#172D25]/8 dark:border-[#84A98C]/12 py-12 sm:py-16"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 mb-8">
            <div>
              <p className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#064E3B] dark:text-[#C5A059] mb-1.5">
                Most Used By Buyers &amp; Investors
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172D25] dark:text-[#F3F7F4]">
                Popular Property Tools
              </h2>
            </div>

            <div
              role="tablist"
              aria-label="Filter tools by category"
              className="flex flex-wrap items-center gap-1.5 p-1 rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15"
            >
              <button
                type="button"
                role="tab"
                aria-selected={activeCategoryFilter === 'all'}
                onClick={() => setActiveCategoryFilter('all')}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  activeCategoryFilter === 'all'
                    ? 'bg-[#064E3B] text-white'
                    : 'text-[#4F685E] dark:text-[#A8BEB5] hover:text-[#172D25] dark:hover:text-white'
                }`}
              >
                Popular
              </button>
              {TOOL_CATEGORIES.slice(0, 5).map((cat) => (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={activeCategoryFilter === cat.id}
                  onClick={() => setActiveCategoryFilter(cat.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                    activeCategoryFilter === cat.id
                      ? 'bg-[#064E3B] text-white'
                      : 'text-[#4F685E] dark:text-[#A8BEB5] hover:text-[#172D25] dark:hover:text-white'
                  }`}
                >
                  {cat.shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {popularTools.map((tool) => (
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

      {/* =========================================================
          4. TOOL CATEGORIES (All 8 Required Categories)
         ========================================================= */}
      <section id="categories" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="mb-8">
          <p className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#064E3B] dark:text-[#C5A059] mb-1.5">
            Browse By Real Estate Discipline
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172D25] dark:text-[#F3F7F4]">
            Property Tool Categories
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {TOOL_CATEGORIES.map((category) => {
            const count = getToolsByCategory(category.id).length;
            return (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className="group rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-5 shadow-[0_2px_10px_rgba(6,78,59,0.03)] hover:shadow-[0_10px_24px_rgba(6,78,59,0.08)] hover:border-[#064E3B]/30 dark:hover:border-[#C5A059]/40 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="w-11 h-11 rounded-xl bg-[#064E3B]/[0.07] dark:bg-[#C5A059]/12 text-[#064E3B] dark:text-[#C5A059] flex items-center justify-center">
                      <ToolIcon name={category.iconName} className="w-5 h-5" />
                    </span>
                    <span className="font-numeric text-xs font-bold text-[#647D73] dark:text-[#9BB3A9]">
                      {count} {count === 1 ? 'Tool' : 'Tools'}
                    </span>
                  </div>
                  <h3 className="text-base font-bold text-[#172D25] dark:text-[#F3F7F4] group-hover:text-[#064E3B] dark:group-hover:text-[#D9BA7C] transition-colors mb-1.5">
                    {category.name}
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-[#526B61] dark:text-[#A4B9B0]">
                    {category.description}
                  </p>
                </div>
                <div className="mt-4 pt-3 border-t border-[#172D25]/8 dark:border-[#84A98C]/12 flex items-center gap-1.5 text-xs font-bold text-[#064E3B] dark:text-[#C5A059]">
                  Explore Category
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* =========================================================
          5. RECENTLY ADDED TOOLS
         ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#064E3B] dark:text-[#C5A059] mb-1.5">
              Latest Releases
            </p>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172D25] dark:text-[#F3F7F4]">
              Recently Added Tools
            </h2>
          </div>
          <Link
            to="/tools"
            className="text-sm font-bold text-[#064E3B] dark:text-[#C5A059] hover:underline underline-offset-4"
          >
            Browse Full Catalog
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {recentTools.map((tool) => (
            <ToolCard
              key={tool.slug}
              tool={tool}
              bookmarked={isBookmarked(tool.slug)}
              onToggleBookmark={toggleBookmark}
            />
          ))}
        </div>
      </section>

      {/* =========================================================
          6. HOW RAJPROPERTYBOX WORKS (With Construction Blueprint Image)
         ========================================================= */}
      <section className="bg-white dark:bg-[#13241E] border-y border-[#172D25]/8 dark:border-[#84A98C]/12 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#064E3B] dark:text-[#C5A059] mb-1.5">
                  Transparent Property Workflow
                </p>
                <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172D25] dark:text-[#F3F7F4]">
                  How RajPropertyBox Works
                </h2>
              </div>

              <div className="space-y-5">
                <div className="flex gap-4">
                  <span className="font-numeric text-sm font-bold text-[#064E3B] dark:text-[#C5A059] pt-0.5 shrink-0">
                    01.
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#172D25] dark:text-[#F3F7F4] mb-1">
                      Select Your Real Estate Calculator
                    </h3>
                    <p className="text-sm leading-relaxed text-[#526B61] dark:text-[#A4B9B0]">
                      Pick from 18 specialized calculators covering home loan EMIs, carpet &amp;
                      super built-up areas, regional land units, stamp duty, construction budgets,
                      and rental yields.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="font-numeric text-sm font-bold text-[#064E3B] dark:text-[#C5A059] pt-0.5 shrink-0">
                    02.
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#172D25] dark:text-[#F3F7F4] mb-1">
                      Enter Verified Local Numbers
                    </h3>
                    <p className="text-sm leading-relaxed text-[#526B61] dark:text-[#A4B9B0]">
                      Customize area units, state registration presets, regional Bigha definitions,
                      or contractor quotes. Inputs validate automatically so impossible or negative
                      values never skew results.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <span className="font-numeric text-sm font-bold text-[#064E3B] dark:text-[#C5A059] pt-0.5 shrink-0">
                    03.
                  </span>
                  <div>
                    <h3 className="text-base font-bold text-[#172D25] dark:text-[#F3F7F4] mb-1">
                      Review Formulas, Copy &amp; Download Reports
                    </h3>
                    <p className="text-sm leading-relaxed text-[#526B61] dark:text-[#A4B9B0]">
                      Inspect transparent mathematical formulas, year-by-year amortization or
                      comparison tables, copy instant summaries, or download CSV/text reports for
                      your records.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-2xl overflow-hidden border border-[#172D25]/10 dark:border-[#84A98C]/15 bg-[#064E3B]/5 shadow-[0_12px_32px_rgba(6,78,59,0.08)]">
                <img
                  src={SITE_CONFIG.images.constructionPlan}
                  alt="Residential house architectural floor plan with brass scale ruler, marble tile sample, and timber swatch on stone desk"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[4/3] object-cover block"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          7. WHY USE RAJPROPERTYBOX? (With Modern Apartment & Planned Estate Imagery)
         ========================================================= */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 order-2 lg:order-1">
            <div className="rounded-2xl overflow-hidden border border-[#172D25]/10 dark:border-[#84A98C]/15 bg-[#064E3B]/5 shadow-[0_12px_32px_rgba(6,78,59,0.08)]">
              <img
                src={SITE_CONFIG.images.apartmentExterior}
                alt="Contemporary residential apartment building with warm limestone facade, bronze railings, and deep emerald terrace landscaping"
                referrerPolicy="no-referrer"
                className="w-full aspect-[4/3] object-cover block"
              />
            </div>
          </div>

          <div className="lg:col-span-7 order-1 lg:order-2 space-y-6">
            <div>
              <p className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#064E3B] dark:text-[#C5A059] mb-1.5">
                Built On RajToolBox Precision Standards
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172D25] dark:text-[#F3F7F4]">
                Why Use RajPropertyBox?
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-5">
                <h3 className="text-base font-bold text-[#172D25] dark:text-[#F3F7F4] mb-1.5">
                  Honest Formulas &amp; Disclosures
                </h3>
                <p className="text-sm leading-relaxed text-[#526B61] dark:text-[#A4B9B0]">
                  Every tool displays its exact formula, rounding behavior, and clear distinction
                  between mathematical estimates and certified statutory valuations.
                </p>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-5">
                <h3 className="text-base font-bold text-[#172D25] dark:text-[#F3F7F4] mb-1.5">
                  Regional Indian Accuracy
                </h3>
                <p className="text-sm leading-relaxed text-[#526B61] dark:text-[#A4B9B0]">
                  Never guesses one universal Bigha or one universal stamp duty rate—always lets you
                  select regional rules or enter exact Sub-Registrar rates.
                </p>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-5">
                <h3 className="text-base font-bold text-[#172D25] dark:text-[#F3F7F4] mb-1.5">
                  100% Private Browser Execution
                </h3>
                <p className="text-sm leading-relaxed text-[#526B61] dark:text-[#A4B9B0]">
                  No logins, no broker spam calls, and no server storage of your property budget or
                  loan figures. Everything runs locally at zero latency.
                </p>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-5">
                <h3 className="text-base font-bold text-[#172D25] dark:text-[#F3F7F4] mb-1.5">
                  30 Companion Property Guides
                </h3>
                <p className="text-sm leading-relaxed text-[#526B61] dark:text-[#A4B9B0]">
                  Every calculator links directly to plain-English real estate guides covering RERA
                  carpet area, home loan math, land documents, and buying checks.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================================================
          8. PROPERTY INFORMATION & SEO GUIDES SHOWCASE
         ========================================================= */}
      <section className="bg-white dark:bg-[#13241E] border-y border-[#172D25]/8 dark:border-[#84A98C]/12 py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center mb-10">
            <div className="lg:col-span-7">
              <p className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#064E3B] dark:text-[#C5A059] mb-1.5">
                Real Estate Knowledge Library
              </p>
              <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172D25] dark:text-[#F3F7F4] mb-3">
                Property Guides, Formulas &amp; Buyer Checklists
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#526B61] dark:text-[#A4B9B0] max-w-2xl">
                Explore 30 in-depth real estate guides explaining carpet vs. super built-up area,
                state-wise Bigha standards, home loan amortization, stamp duty rules, construction
                budgeting, and rental yield analysis.
              </p>
            </div>
            <div className="lg:col-span-5">
              <div className="rounded-2xl overflow-hidden border border-[#172D25]/10 dark:border-[#84A98C]/15 bg-[#064E3B]/5">
                <img
                  src={SITE_CONFIG.images.plannedEstate}
                  alt="Aerial view of planned residential estate plots, modern courtyard homes, and lush emerald green landscaping"
                  referrerPolicy="no-referrer"
                  className="w-full aspect-[16/9] object-cover block"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {PROPERTY_ARTICLES.slice(0, 6).map((article) => (
              <article
                key={article.slug}
                className="group rounded-2xl bg-[#F7F8F5] dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-5 hover:border-[#064E3B]/35 dark:hover:border-[#C5A059]/40 transition-colors flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-2 text-xs font-semibold text-[#064E3B] dark:text-[#C5A059] mb-2">
                    <span>{article.category}</span>
                    <span aria-hidden="true">&middot;</span>
                    <span className="text-[#647D73] dark:text-[#9BB3A9]">{article.readTime}</span>
                  </div>
                  <h3 className="text-base font-bold text-[#172D25] dark:text-[#F3F7F4] group-hover:text-[#064E3B] dark:group-hover:text-[#D9BA7C] transition-colors mb-2 leading-snug">
                    <Link to={`/guides/${article.slug}`}>{article.title}</Link>
                  </h3>
                  <p className="text-sm text-[#526B61] dark:text-[#A4B9B0] line-clamp-2 mb-4">
                    {article.intro}
                  </p>
                </div>
                <Link
                  to={`/guides/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064E3B] dark:text-[#C5A059]"
                >
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  Read Guide
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          <div className="mt-8 text-center">
            <Link
              to="/guides"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-2xl bg-[#064E3B] hover:bg-[#053E2F] text-white text-sm font-bold transition-colors whitespace-nowrap"
            >
              Browse All {PROPERTY_ARTICLES.length} Real Estate Guides
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Adsterra Native Banner below Property Guides Showcase */}
          <AdsterraNativeBanner className="mt-10" />
        </div>
      </section>

      {/* =========================================================
          9. HOMEPAGE FAQs
         ========================================================= */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="text-center mb-8">
          <p className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#064E3B] dark:text-[#C5A059] mb-1.5">
            Common Questions
          </p>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172D25] dark:text-[#F3F7F4]">
            Frequently Asked Questions
          </h2>
        </div>

        <FaqAccordion items={HOMEPAGE_FAQS} />
      </section>
    </>
  );
}
