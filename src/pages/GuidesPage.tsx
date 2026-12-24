import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Clock, Search, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CircularIconBadge } from '../components/CircularIconBadge';
import { SEOHead } from '../components/SEOHead';
import { AdsterraBanner300x250, AdsterraNativeBanner } from '../components/ads/AdsterraUnits';
import {
  GUIDE_CATEGORIES,
  GUIDE_COUNT,
  PROPERTY_GUIDES,
  type GuideCategoryId,
} from '../data/guidesData';
import { NEON_ACCENT_STYLES, SITE_CONFIG } from '../data/siteConfig';

export function GuidesPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTopic = (searchParams.get('topic') ?? 'all') as 'all' | GuideCategoryId;
  const [query, setQuery] = useState(searchParams.get('q') ?? '');

  const setTopic = (topic: 'all' | GuideCategoryId) => {
    const next = new URLSearchParams(searchParams);
    if (topic === 'all') next.delete('topic');
    else next.set('topic', topic);
    setSearchParams(next, { replace: true });
  };

  const filteredGuides = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROPERTY_GUIDES.filter((guide) => {
      if (activeTopic !== 'all' && guide.categoryId !== activeTopic) return false;
      if (!q) return true;
      const cat = GUIDE_CATEGORIES.find((c) => c.id === guide.categoryId);
      return (
        guide.title.toLowerCase().includes(q) ||
        guide.intro.toLowerCase().includes(q) ||
        (cat?.name.toLowerCase().includes(q) ?? false)
      );
    });
  }, [activeTopic, query]);

  const groupedSections = useMemo(() => {
    if (activeTopic !== 'all' || query.trim()) return null;
    return GUIDE_CATEGORIES.map((cat) => ({
      category: cat,
      guides: PROPERTY_GUIDES.filter((g) => g.categoryId === cat.id),
    }));
  }, [activeTopic, query]);

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `Property & Real Estate Guides (${GUIDE_COUNT}) — ${SITE_CONFIG.brandName}`,
      description: `Read ${GUIDE_COUNT} clear, educational real estate guides covering property fundamentals, buying, selling, land measurement, housing, investing, finance, legal awareness, and renting.`,
      url: `${SITE_CONFIG.domain}/guides/`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_CONFIG.domain}/guides/` },
      ],
    },
  ];

  return (
    <>
      <SEOHead
        title={`Property & Real Estate Guides (${GUIDE_COUNT} Topics) — ${SITE_CONFIG.brandName}`}
        description={`Explore ${GUIDE_COUNT} educational real estate guides across 8 topics: fundamentals, buying, selling, land measurement, housing, investing, legal basics, and rentals.`}
        canonicalPath="/guides/"
        schemas={schemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-9">
        <Breadcrumbs items={[{ label: 'Property Guides' }]} />

        {/* Header */}
        <header className="rounded-3xl rpb-glass border border-[#00B8FF]/35 p-6 sm:p-10 space-y-5">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
            <div className="space-y-2.5 max-w-3xl">
              <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.1em] uppercase text-[#0284C7] dark:text-[#FFD000]">
                <BookOpen className="w-4 h-4" aria-hidden="true" />
                Educational Resource Library
              </p>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#071B3D] dark:text-white leading-tight">
                Property &amp; Real Estate Guides ({GUIDE_COUNT})
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-200">
                Practical, jurisdiction-aware educational guides explaining real estate concepts,
                buying &amp; selling checklists, land measurement units, home loans, investment
                metrics, legal documents, and rental management — paired directly with our working
                calculators.
              </p>
            </div>

            <div className="relative w-full lg:w-80 shrink-0">
              <Search
                className="w-4 h-4 text-[#0284C7] dark:text-[#00F5D4] absolute left-4 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search property guides..."
                aria-label="Search property guides"
                className="w-full rounded-full bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/40 pl-10 pr-9 py-2.5 text-sm text-[#071B3D] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FFD000]"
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
          </div>

          {/* Topic Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-slate-200/70 dark:border-white/10">
            <button
              type="button"
              onClick={() => setTopic('all')}
              className={`px-4 py-2 rounded-full text-xs font-extrabold border transition-all ${
                activeTopic === 'all'
                  ? 'rpb-btn-gold border-transparent'
                  : 'bg-slate-100 dark:bg-[#071B3D] border-slate-200 dark:border-white/15 text-[#071B3D] dark:text-slate-200 hover:border-[#00B8FF]'
              }`}
            >
              All Topics ({GUIDE_COUNT})
            </button>
            {GUIDE_CATEGORIES.map((cat) => {
              const count = PROPERTY_GUIDES.filter((g) => g.categoryId === cat.id).length;
              const active = activeTopic === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setTopic(cat.id)}
                  className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                    active
                      ? 'rpb-btn-gold border-transparent'
                      : 'bg-slate-100 dark:bg-[#071B3D] border-slate-200 dark:border-white/15 text-[#071B3D] dark:text-slate-200 hover:border-[#00B8FF]'
                  }`}
                >
                  {cat.shortName} ({count})
                </button>
              );
            })}
          </div>
        </header>

        {/* Grouped view by all 8 categories */}
        {groupedSections ? (
          <div className="space-y-12">
            {groupedSections.map(({ category, guides }) => {
              const style = NEON_ACCENT_STYLES[category.accent];
              return (
                <section key={category.id} id={category.id} className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      <CircularIconBadge iconName={category.iconName} accent={category.accent} size="sm" />
                      <div>
                        <h2 className="text-xl sm:text-2xl font-extrabold text-[#071B3D] dark:text-white">
                          {category.name}
                        </h2>
                        <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300">
                          {category.description}
                        </p>
                      </div>
                    </div>
                    <span className={`text-xs font-extrabold uppercase tracking-wider shrink-0 ${style.pillText}`}>
                      {guides.length} Guides
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                    {guides.map((guide) => (
                      <Link
                        key={guide.slug}
                        to={`/guides/${guide.slug}/`}
                        className={`group flex flex-col rounded-3xl rpb-glass border ${style.border} p-5 hover:-translate-y-0.5 ${style.glowShadow} transition-all duration-200`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-2 text-[11px] font-bold">
                          <span className={`uppercase tracking-wider ${style.pillText}`}>
                            {category.shortName}
                          </span>
                          <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                            <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                            {guide.readTimeMinutes} min read
                          </span>
                        </div>
                        <h3 className="text-base font-extrabold text-[#071B3D] dark:text-white leading-snug mb-2 group-hover:text-[#0284C7] dark:group-hover:text-[#00F5D4] transition-colors">
                          {guide.title}
                        </h3>
                        <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3 mb-4 flex-1">
                          {guide.intro}
                        </p>
                        <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B45309] dark:text-[#FFD000]">
                          Read Guide
                          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                        </span>
                      </Link>
                    ))}
                  </div>
                </section>
              );
            })}
          </div>
        ) : (
          /* Filtered view */
          <section className="space-y-5">
            <div className="flex items-center justify-between gap-3">
              <p className="text-sm font-bold text-[#071B3D] dark:text-white">
                Showing {filteredGuides.length} matching guide{filteredGuides.length === 1 ? '' : 's'}
              </p>
              <button
                type="button"
                onClick={() => {
                  setQuery('');
                  setTopic('all');
                }}
                className="text-xs font-extrabold text-[#B45309] dark:text-[#FFD000] hover:underline"
              >
                Show All {GUIDE_COUNT} Guides
              </button>
            </div>

            {filteredGuides.length === 0 ? (
              <div className="rounded-3xl rpb-glass border border-[#00B8FF]/30 p-10 text-center space-y-2">
                <p className="text-base font-extrabold text-[#071B3D] dark:text-white">
                  No property guides match your search
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-300">
                  Try searching for EMI, stamp duty, RERA, carpet area, rental yield, or Bigha.
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredGuides.map((guide) => {
                  const cat = GUIDE_CATEGORIES.find((c) => c.id === guide.categoryId);
                  const style = NEON_ACCENT_STYLES[cat?.accent ?? 'blue'];
                  return (
                    <Link
                      key={guide.slug}
                      to={`/guides/${guide.slug}/`}
                      className={`group flex flex-col rounded-3xl rpb-glass border ${style.border} p-5 hover:-translate-y-0.5 ${style.glowShadow} transition-all duration-200`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2 text-[11px] font-bold">
                        <span className={`uppercase tracking-wider ${style.pillText}`}>
                          {cat?.shortName ?? 'Guide'}
                        </span>
                        <span className="inline-flex items-center gap-1 text-slate-500 dark:text-slate-400">
                          <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                          {guide.readTimeMinutes} min read
                        </span>
                      </div>
                      <h3 className="text-base font-extrabold text-[#071B3D] dark:text-white leading-snug mb-2 group-hover:text-[#0284C7] dark:group-hover:text-[#00F5D4] transition-colors">
                        {guide.title}
                      </h3>
                      <p className="text-xs sm:text-[13px] leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-3 mb-4 flex-1">
                        {guide.intro}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B45309] dark:text-[#FFD000]">
                        Read Guide
                        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                      </span>
                    </Link>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* Educational disclaimer */}
        <section className="rounded-3xl bg-amber-50/90 dark:bg-[#2E1A06]/55 border border-[#FFD000]/45 p-5 sm:p-6 text-xs sm:text-sm leading-relaxed text-amber-900 dark:text-amber-100">
          <strong className="font-extrabold text-amber-800 dark:text-[#FFD000]">
            Educational Notice:{' '}
          </strong>
          All guides on {SITE_CONFIG.brandName} provide general educational information — not legal,
          tax, mortgage underwriting, or financial investment advice. Property regulations, stamp
          duty, registration fees, and land unit definitions vary across jurisdictions and Indian
          states. Always verify official local requirements with government authorities or qualified
          professionals.
        </section>

        {/* Lower-page ad slots clear of navigation and controls */}
        <section aria-label="Sponsored content" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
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
