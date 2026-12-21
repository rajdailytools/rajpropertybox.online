import { Link } from 'react-router-dom';
import { ArrowRight, Check, Globe2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { COUNTRIES } from '../data/countries';
import { SITE_CONFIG } from '../data/siteConfig';
import { TOOL_COUNT } from '../data/toolsData';
import { useCountry } from '../context/CountryContext';

export function CountriesPage() {
  const { selectedCountry } = useCountry();

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `International Property Tools by Country — ${SITE_CONFIG.brandName}`,
      description: `Explore regional real estate calculator hubs across ${COUNTRIES.length} countries with local currencies and area units.`,
      url: `${SITE_CONFIG.domain}/countries`,
    },
  ];

  return (
    <>
      <SEOHead
        title={`Property Tools by Country (${COUNTRIES.length} Markets) — ${SITE_CONFIG.brandName}`}
        description={`Select your country to configure default currency and area units across ${TOOL_COUNT} free real estate calculators.`}
        canonicalPath="/countries"
        schemas={schemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        <Breadcrumbs items={[{ label: 'Countries' }]} />

        <header className="space-y-2 max-w-3xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.1em] uppercase text-[#0284C7] dark:text-[#FFD000]">
            <Globe2 className="w-4 h-4" aria-hidden="true" />
            International Hubs
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#071B3D] dark:text-white">
            Explore Property Tools by Country
          </h1>
          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed">
            Choose any of our {COUNTRIES.length} supported countries for tailored currency
            formatting and default area units. No automatic redirects — every calculator always lets
            you enter local tax, stamp duty, and exchange rates manually.
          </p>
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-5">
          {COUNTRIES.map((country) => {
            const active = selectedCountry?.slug === country.slug;
            return (
              <Link
                key={country.slug}
                to={`/country/${country.slug}/`}
                className={`group relative flex flex-col items-center text-center rounded-3xl rpb-glass border p-6 transition-all duration-250 hover:-translate-y-1 ${
                  active
                    ? 'border-[#FFD000] shadow-[0_0_28px_rgba(255,208,0,0.4)]'
                    : 'border-slate-200/80 dark:border-[#00B8FF]/35 hover:border-[#00F5D4] hover:shadow-[0_0_26px_rgba(0,245,212,0.3)]'
                }`}
              >
                {active && (
                  <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#00D68F]/20 border border-[#00D68F]/60 text-[10px] font-extrabold text-[#059669] dark:text-[#00F5D4]">
                    <Check className="w-3 h-3" aria-hidden="true" />
                    Active
                  </span>
                )}
                <span
                  className="w-20 h-20 rounded-full bg-gradient-to-br from-[#00B8FF]/25 via-[#071B3D] to-[#020817] border-2 border-[#00B8FF]/55 flex items-center justify-center text-4xl mb-4 shadow-[0_0_22px_rgba(0,184,255,0.28)] transition-transform group-hover:scale-105"
                  aria-hidden="true"
                >
                  {country.flag}
                </span>
                <h2 className="text-lg font-extrabold text-[#071B3D] dark:text-white mb-1">
                  {country.name}
                </h2>
                <p className="text-xs font-bold text-[#0284C7] dark:text-[#00F5D4] mb-2">
                  {country.currencyLabel} •{' '}
                  {country.defaultAreaUnit === 'sqm' ? 'Metric (sq m)' : 'sq ft'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-300 line-clamp-2 mb-4 flex-1">
                  {country.marketNote}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B45309] dark:text-[#FFD000]">
                  Open Hub
                  <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </span>
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
}
