import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowRight, Check, Info, Ruler, Wallet } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { ToolCard } from '../components/ToolCard';
import { NotFoundPage } from './NotFoundPage';
import { COUNTRIES, getCountryBySlug } from '../data/countries';
import { SITE_CONFIG } from '../data/siteConfig';
import { PROPERTY_TOOLS } from '../data/toolsData';
import { useCountry } from '../context/CountryContext';
import { useBookmarks } from '../hooks/useBookmarks';

export function CountryPage() {
  const { countrySlug = '' } = useParams<{ countrySlug: string }>();
  const country = getCountryBySlug(countrySlug);
  const { selectedCountry, setCountrySlug } = useCountry();
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const featuredTools = useMemo(() => {
    if (!country) return [];
    return country.featuredToolSlugs
      .map((slug) => PROPERTY_TOOLS.find((t) => t.slug === slug))
      .filter((t): t is (typeof PROPERTY_TOOLS)[number] => Boolean(t));
  }, [country]);

  const otherTools = useMemo(() => {
    if (!country) return [];
    const featuredSet = new Set(country.featuredToolSlugs);
    return PROPERTY_TOOLS.filter((t) => !featuredSet.has(t.slug)).slice(0, 6);
  }, [country]);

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
        { '@type': 'ListItem', position: 2, name: `${country.name} Property Tools`, item: `${SITE_CONFIG.domain}/country/${country.slug}/` },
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
        <Breadcrumbs items={[{ label: 'Countries', to: '/#countries' }, { label: country.name }]} />

        {/* Country Hero */}
        <section className="rounded-3xl bg-white dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-6 sm:p-10 shadow-[0_6px_28px_rgba(30,58,138,0.06)]">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="space-y-3 max-w-3xl">
              <div className="flex items-center gap-3">
                <span className="text-4xl sm:text-5xl leading-none" aria-hidden="true">
                  {country.flag}
                </span>
                <div>
                  <p className="text-xs font-extrabold tracking-[0.1em] uppercase text-[#1E3A8A] dark:text-[#D4A017]">
                    Regional Property Hub
                  </p>
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
                    {country.name} Property &amp; Real Estate Calculators
                  </h1>
                </div>
              </div>
              <p className="text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {country.marketNote}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-3 shrink-0">
              <button
                type="button"
                onClick={() => setCountrySlug(country.slug)}
                className={`inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl text-sm font-bold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'bg-[#15803D] text-white'
                    : 'bg-[#1E3A8A] hover:bg-[#172554] text-white'
                }`}
              >
                {isActive ? (
                  <>
                    <Check className="w-4 h-4" aria-hidden="true" />
                    Active Preference ({country.currency})
                  </>
                ) : (
                  <>Use {country.currency} as My Preference</>
                )}
              </button>
              <Link
                to={`/tools?country=${country.slug}`}
                className="inline-flex items-center justify-center gap-1.5 px-5 py-3 rounded-2xl border border-[#1E293B]/15 dark:border-[#60A5FA]/25 text-sm font-bold text-[#1E293B] dark:text-[#F1F5F9] hover:border-[#1E3A8A]/40 transition-colors whitespace-nowrap"
              >
                Browse All 36 Tools
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#1E293B]/8 dark:border-[#60A5FA]/12 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
            <div className="rounded-2xl bg-[#F5F7FC] dark:bg-[#0E172A] p-4 border border-[#1E293B]/8 dark:border-[#60A5FA]/12">
              <div className="inline-flex items-center gap-2 font-bold text-[#1E3A8A] dark:text-[#60A5FA] mb-1">
                <Wallet className="w-4 h-4" aria-hidden="true" />
                Currency
              </div>
              <p className="text-[#1E293B] dark:text-[#F1F5F9] font-semibold">{country.currencyLabel}</p>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8] mt-1">
                Manual FX converter included inside every money tool.
              </p>
            </div>

            <div className="rounded-2xl bg-[#F5F7FC] dark:bg-[#0E172A] p-4 border border-[#1E293B]/8 dark:border-[#60A5FA]/12">
              <div className="inline-flex items-center gap-2 font-bold text-[#1E3A8A] dark:text-[#60A5FA] mb-1">
                <Ruler className="w-4 h-4" aria-hidden="true" />
                Supported Area Units
              </div>
              <p className="text-xs leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {country.supportedAreaUnits.join(', ')}
              </p>
            </div>

            <div className="rounded-2xl bg-[#FEF3C7]/45 dark:bg-[#78350F]/20 p-4 border border-[#D4A017]/35">
              <div className="inline-flex items-center gap-2 font-bold text-[#92400E] dark:text-[#FDE68A] mb-1">
                <Info className="w-4 h-4" aria-hidden="true" />
                Local Tax &amp; Fee Transparency
              </div>
              <p className="text-xs leading-relaxed text-[#78350F] dark:text-[#FDE68A]/90">
                {country.taxDisclosure}
              </p>
            </div>
          </div>
        </section>

        {/* Recommended tools for this country */}
        <section className="space-y-6">
          <div>
            <p className="text-xs font-extrabold tracking-[0.08em] uppercase text-[#1E3A8A] dark:text-[#D4A017] mb-1">
              Recommended for {country.shortName}
            </p>
            <h2 className="text-2xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
              Top Calculators in {country.name}
            </h2>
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
        </section>

        {/* More international calculators */}
        <section className="space-y-6">
          <div className="flex items-end justify-between gap-4">
            <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
              More Property Tools
            </h2>
            <Link to="/tools" className="text-sm font-bold text-[#1E3A8A] dark:text-[#60A5FA] hover:underline whitespace-nowrap">
              View all 36 →
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {otherTools.map((tool) => (
              <ToolCard
                key={tool.slug}
                tool={tool}
                bookmarked={isBookmarked(tool.slug)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        </section>

        {/* Switch country */}
        <section className="rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-6">
          <h2 className="text-sm font-extrabold tracking-[0.08em] uppercase text-[#1E3A8A] dark:text-[#D4A017] mb-4">
            Explore Other Countries
          </h2>
          <div className="flex flex-wrap gap-2">
            {COUNTRIES.map((c) => (
              <Link
                key={c.slug}
                to={`/country/${c.slug}/`}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                  c.slug === country.slug
                    ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                    : 'bg-[#F5F7FC] dark:bg-[#0E172A] border-[#1E293B]/10 dark:border-[#60A5FA]/20 text-[#1E293B] dark:text-[#E2E8F0] hover:border-[#1E3A8A]/40'
                }`}
              >
                <span aria-hidden="true">{c.flag}</span>
                <span>{c.shortName}</span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
