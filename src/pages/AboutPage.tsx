import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Calculator, Globe2, Info, ShieldCheck, UserRound } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NetworkSection } from '../components/NetworkSection';
import { SEOHead } from '../components/SEOHead';
import { GUIDE_COUNT } from '../data/guidesData';
import { SITE_CONFIG, TOOL_CATEGORIES } from '../data/siteConfig';
import { TOOL_COUNT } from '../data/toolsData';

export function AboutPage() {
  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'AboutPage',
      name: `About ${SITE_CONFIG.brandName}`,
      description: `Learn about ${SITE_CONFIG.brandName}, its mission, transparent property calculators, educational guides, and role within the ${SITE_CONFIG.network}.`,
      url: `${SITE_CONFIG.domain}/about/`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.brandName,
      url: `${SITE_CONFIG.domain}/`,
      email: SITE_CONFIG.email,
      founder: {
        '@type': 'Person',
        name: SITE_CONFIG.owner,
        url: `${SITE_CONFIG.domain}/about-founder/`,
      },
      parentOrganization: {
        '@type': 'Organization',
        name: SITE_CONFIG.network,
        url: SITE_CONFIG.networkUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_CONFIG.domain}/about/` },
      ],
    },
  ];

  return (
    <>
      <SEOHead
        title={`About ${SITE_CONFIG.brandName} — Property Tools & Educational Guides`}
        description={`Discover what ${SITE_CONFIG.brandName} is, our mission for transparent property calculations, ${TOOL_COUNT} free tools, ${GUIDE_COUNT} guides, and our role inside the ${SITE_CONFIG.network}.`}
        canonicalPath="/about/"
        schemas={schemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        <Breadcrumbs items={[{ label: 'About' }]} />

        <article className="rounded-3xl rpb-glass border border-[#00B8FF]/35 p-6 sm:p-10 space-y-8">
          <header className="space-y-3 max-w-3xl">
            <p className="text-xs font-extrabold tracking-[0.1em] uppercase text-[#0284C7] dark:text-[#FFD000]">
              About the Platform
            </p>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#071B3D] dark:text-white leading-tight">
              About {SITE_CONFIG.brandName}
            </h1>
            <p className="text-base sm:text-lg leading-relaxed text-slate-600 dark:text-slate-200">
              <strong>{SITE_CONFIG.brandName}</strong> ({SITE_CONFIG.domainDisplay}) is an online
              real estate calculator and educational guides platform built to help buyers, sellers,
              landlords, homeowners, and investors make clearer, better-informed property decisions.
            </p>
          </header>

          <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="rounded-2xl bg-slate-100/80 dark:bg-[#071B3D]/70 border border-slate-200 dark:border-[#00B8FF]/25 p-5 space-y-2">
              <Calculator className="w-6 h-6 text-[#0284C7] dark:text-[#00B8FF]" aria-hidden="true" />
              <h2 className="text-base font-extrabold text-[#071B3D] dark:text-white">
                {TOOL_COUNT} Working Calculators
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Browser-based calculators organized across {TOOL_CATEGORIES.length} categories for
                home loans, EMI, affordability, valuation, rental yield, land area conversions,
                construction budgeting, and ROI analysis.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-100/80 dark:bg-[#071B3D]/70 border border-slate-200 dark:border-[#00D68F]/25 p-5 space-y-2">
              <BookOpen className="w-6 h-6 text-[#059669] dark:text-[#00F5D4]" aria-hidden="true" />
              <h2 className="text-base font-extrabold text-[#071B3D] dark:text-white">
                {GUIDE_COUNT} Property Guides
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                Structured, plain-language educational articles covering real estate fundamentals,
                buying and selling steps, land records, housing area definitions, investing, legal
                basics, and rental management.
              </p>
            </div>

            <div className="rounded-2xl bg-slate-100/80 dark:bg-[#071B3D]/70 border border-slate-200 dark:border-[#FFD000]/30 p-5 space-y-2">
              <ShieldCheck className="w-6 h-6 text-[#D97706] dark:text-[#FFD000]" aria-hidden="true" />
              <h2 className="text-base font-extrabold text-[#071B3D] dark:text-white">
                Transparent Calculations
              </h2>
              <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                We never fabricate government stamp duty slabs, live property rates, or universal
                regional land unit factors. Sensitive tax, fee, and exchange-rate fields remain
                editable so estimates reflect your verified local figures.
              </p>
            </div>
          </section>

          <section className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-200 max-w-4xl">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#071B3D] dark:text-white">
              Our Purpose &amp; Mission
            </h2>
            <p>
              Real estate decisions involve large sums of money, unfamiliar legal terminology, and
              regional differences that vary widely from city to city. Our mission is straightforward:{' '}
              <em className="text-[#0284C7] dark:text-[#FFD000] font-semibold">
                &ldquo;{SITE_CONFIG.tagline}&rdquo;
              </em>{' '}
              By pairing instant browser-side math with clear educational guides, we help users
              evaluate costs, ask sharper questions, and organize numbers before consulting lenders,
              surveyors, or legal professionals.
            </p>
          </section>

          <section className="space-y-3 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-200 max-w-4xl">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#071B3D] dark:text-white flex items-center gap-2">
              <Globe2 className="w-5 h-5 text-[#0284C7] dark:text-[#00B8FF]" aria-hidden="true" />
              Part of the RajToolBox Network
            </h2>
            <p>
              {SITE_CONFIG.brandName} operates within the{' '}
              <a
                href={SITE_CONFIG.networkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-[#0284C7] dark:text-[#00F5D4] hover:underline"
              >
                {SITE_CONFIG.network}
              </a>
              , founded by{' '}
              <Link
                to="/about-founder/"
                className="font-bold text-[#0284C7] dark:text-[#FFD000] hover:underline"
              >
                {SITE_CONFIG.owner}
              </Link>{' '}
              ({SITE_CONFIG.founderQualification}). The network brings together focused,
              practical web platforms designed to keep everyday calculations and reference guides
              fast and accessible.
            </p>
          </section>

          <aside className="rounded-2xl bg-amber-50/90 dark:bg-[#2E1A06]/55 border border-[#FFD000]/45 p-5 flex items-start gap-3 text-xs sm:text-sm leading-relaxed text-amber-900 dark:text-amber-100">
            <Info className="w-5 h-5 text-amber-700 dark:text-[#FFD000] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <strong className="font-extrabold text-amber-800 dark:text-[#FFD000]">
                Important Clarification:{' '}
              </strong>
              {SITE_CONFIG.brandName} is an independent digital tools and educational resource
              website. It is <strong>not</strong> a real estate agency, property broker, licensed
              valuer, government authority, bank, or registered real estate consultancy, and does not
              verify property titles or provide legal/financial advice.
            </div>
          </aside>

          <div className="flex flex-wrap gap-3 pt-1">
            <Link
              to="/tools"
              className="rpb-btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold"
            >
              Explore {TOOL_COUNT} Tools
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
            <Link
              to="/guides/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full rpb-glass border border-[#00B8FF]/45 text-sm font-bold text-[#071B3D] dark:text-white hover:border-[#FFD000]"
            >
              Read {GUIDE_COUNT} Guides
            </Link>
            <Link
              to="/about-founder/"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full rpb-glass border border-[#8B35FF]/50 text-sm font-bold text-[#071B3D] dark:text-white hover:border-[#FFD000]"
            >
              <UserRound className="w-4 h-4" aria-hidden="true" />
              About the Founder
            </Link>
          </div>
        </article>

        <NetworkSection />
      </div>
    </>
  );
}
