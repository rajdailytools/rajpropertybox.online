import { Link } from 'react-router-dom';
import { Globe2, Mail, ShieldCheck } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { COUNTRIES } from '../data/countries';
import { SITE_CONFIG } from '../data/siteConfig';
import { TOOL_COUNT } from '../data/toolsData';

function TrustShell({
  title,
  seoTitle,
  description,
  canonicalPath,
  breadcrumb,
  children,
}: {
  title: string;
  seoTitle: string;
  description: string;
  canonicalPath: string;
  breadcrumb: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <SEOHead title={seoTitle} description={description} canonicalPath={canonicalPath} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-6">
        <Breadcrumbs items={[{ label: breadcrumb }]} />
        <article className="rounded-3xl bg-white dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-7 sm:p-10 space-y-5 shadow-[0_6px_24px_rgba(30,58,138,0.05)]">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
            {title}
          </h1>
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
            {children}
          </div>
        </article>
      </div>
    </>
  );
}

export function AboutPage() {
  return (
    <TrustShell
      title={`About ${SITE_CONFIG.brandName}`}
      seoTitle={`About Us — ${SITE_CONFIG.brandName}`}
      description={`Learn about ${SITE_CONFIG.brandName}, founded by ${SITE_CONFIG.owner} as part of the ${SITE_CONFIG.network}.`}
      canonicalPath="/about"
      breadcrumb="About Us"
    >
      <p>
        <strong>{SITE_CONFIG.brandName}</strong> ({SITE_CONFIG.domainDisplay}) is an international,
        tools-only real estate and property calculator platform built as part of the{' '}
        <a href={SITE_CONFIG.networkUrl} target="_blank" rel="noopener noreferrer" className="font-semibold text-[#1E3A8A] dark:text-[#60A5FA] underline">
          {SITE_CONFIG.network}
        </a>
        .
      </p>
      <p>
        Founded and owned by <strong>{SITE_CONFIG.owner}</strong>, our goal is simple:{' '}
        <em>&ldquo;{SITE_CONFIG.tagline}&rdquo;</em> We provide {TOOL_COUNT} free, fast,
        browser-based calculators covering property valuation, home loans and mortgages, rental
        income, land measurement, construction budgeting, and property transaction analysis.
      </p>
      <div className="rounded-2xl bg-[#F5F7FC] dark:bg-[#0E172A] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-5 space-y-2">
        <div className="flex items-center gap-2 font-bold text-[#1E3A8A] dark:text-[#D4A017]">
          <Globe2 className="w-4 h-4" aria-hidden="true" />
          10 Supported Countries &amp; 9 Currencies
        </div>
        <p className="text-sm">
          {COUNTRIES.map((c) => `${c.flag} ${c.shortName}`).join('  •  ')}
        </p>
      </div>
      <div className="rounded-2xl bg-[#F5F7FC] dark:bg-[#0E172A] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-5 space-y-2">
        <div className="flex items-center gap-2 font-bold text-[#15803D] dark:text-[#4ADE80]">
          <ShieldCheck className="w-4 h-4" aria-hidden="true" />
          Transparency First
        </div>
        <p className="text-sm">
          We never fabricate government stamp duty brackets, registration tariffs, live exchange
          rates, or regional builder quotes. Every sensitive rate stays clearly editable so your
          results always match official local figures.
        </p>
      </div>
      <p>
        Explore our full catalog on the{' '}
        <Link to="/tools" className="font-semibold text-[#1E3A8A] dark:text-[#60A5FA] underline">
          All Tools directory
        </Link>
        .
      </p>
    </TrustShell>
  );
}

export function ContactPage() {
  return (
    <TrustShell
      title="Contact Us"
      seoTitle={`Contact Us — ${SITE_CONFIG.brandName}`}
      description={`Contact ${SITE_CONFIG.brandName} for calculator feedback, formula corrections, or feature requests.`}
      canonicalPath="/contact"
      breadcrumb="Contact Us"
    >
      <p>
        Have feedback on a formula, noticed a unit conversion suggestion, or want to report a
        technical issue? We welcome clear, constructive messages from property buyers, homeowners,
        landlords, builders, and investors worldwide.
      </p>
      <div className="rounded-2xl bg-[#F5F7FC] dark:bg-[#0E172A] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-6 space-y-3">
        <div className="flex items-center gap-2.5 text-[#172554] dark:text-[#F8FAFC] font-bold">
          <Mail className="w-5 h-5 text-[#1E3A8A] dark:text-[#60A5FA]" aria-hidden="true" />
          Direct Email
        </div>
        <a
          href={`mailto:${SITE_CONFIG.email}`}
          className="inline-block text-lg font-bold text-[#1E3A8A] dark:text-[#60A5FA] underline underline-offset-4"
        >
          {SITE_CONFIG.email}
        </a>
        <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
          Founder &amp; Owner: {SITE_CONFIG.owner} • {SITE_CONFIG.network}
        </p>
      </div>
      <p className="text-sm">
        Please note that we cannot provide individualized legal, tax, mortgage underwriting, or
        financial investment advice via email.
      </p>
    </TrustShell>
  );
}

export function PrivacyPolicyPage() {
  return (
    <TrustShell
      title="Privacy Policy"
      seoTitle={`Privacy Policy — ${SITE_CONFIG.brandName}`}
      description={`Privacy policy explaining how ${SITE_CONFIG.brandName} handles browser-local calculations, preferences, and third-party advertising.`}
      canonicalPath="/privacy-policy"
      breadcrumb="Privacy Policy"
    >
      <p>
        <strong>Last updated:</strong> December 2026
      </p>
      <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">1. Local Browser Calculations</h2>
      <p>
        All calculator inputs and outputs on {SITE_CONFIG.brandName} run locally inside your web
        browser. We do not require account registration and do not send your property prices, loan
        balances, incomes, or area measurements to an application database.
      </p>
      <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">2. Browser Storage Preferences</h2>
      <p>
        We use optional browser <code>localStorage</code> strictly to remember your light/dark
        theme choice, saved/bookmarked tools, and optional country or currency preference. You may
        clear these anytime via your browser settings.
      </p>
      <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">3. Advertising &amp; Third-Party Services</h2>
      <p>
        To keep our {TOOL_COUNT} calculators free, this site displays third-party advertisements
        (including Adsterra, Monetag, and HilltopAds). Those advertising networks may use cookies
        or device signals according to their own privacy policies to deliver and measure ads.
      </p>
      <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">4. Contact</h2>
      <p>
        Privacy inquiries may be sent to{' '}
        <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-[#1E3A8A] dark:text-[#60A5FA] underline">
          {SITE_CONFIG.email}
        </a>
        .
      </p>
    </TrustShell>
  );
}

export function TermsPage() {
  return (
    <TrustShell
      title="Terms & Conditions"
      seoTitle={`Terms & Conditions — ${SITE_CONFIG.brandName}`}
      description={`Terms of use for accessing and using ${SITE_CONFIG.brandName} property calculators and tools.`}
      canonicalPath="/terms"
      breadcrumb="Terms & Conditions"
    >
      <p>
        By accessing {SITE_CONFIG.domainDisplay}, you agree to use the calculators and conversion
        tools for lawful informational and planning purposes.
      </p>
      <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">Informational Estimates Only</h2>
      <p>
        Tools are provided &ldquo;as is&rdquo; without warranties of completeness or fitness for a
        specific legal, banking, or tax transaction. Always double-check critical calculations with
        qualified professionals and official government sources.
      </p>
      <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">Intellectual Property</h2>
      <p>
        Branding, layout, and original source assets belong to {SITE_CONFIG.brandName} ({SITE_CONFIG.owner}, {SITE_CONFIG.network}).
        You are welcome to copy or download your own calculation results for personal or business planning.
      </p>
    </TrustShell>
  );
}

export function DisclaimerPage() {
  return (
    <TrustShell
      title="Financial & Property Disclaimer"
      seoTitle={`Disclaimer — ${SITE_CONFIG.brandName}`}
      description={`Important financial, tax, legal, and real estate calculation disclaimer for ${SITE_CONFIG.brandName}.`}
      canonicalPath="/disclaimer"
      breadcrumb="Disclaimer"
    >
      <p>
        <strong>{SITE_CONFIG.brandName}</strong> is not a bank, mortgage broker, licensed appraiser,
        tax advisor, law firm, or real estate brokerage. Nothing on this website constitutes
        financial, investment, legal, or tax advice.
      </p>
      <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">No Pre-Loaded Government Rates or Live Feeds</h2>
      <p>
        Property taxes, stamp duty, transfer duty, registration fees, notary charges, construction
        rates, and currency exchange rates change frequently and differ by jurisdiction. All tax,
        cost, growth, and exchange-rate fields require user entry and reflect only your inputs.
      </p>
      <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">Market Risk</h2>
      <p>
        Real estate values, rental yields, vacancy levels, and interest rates fluctuate. Hypothetical
        appreciation and ROI projections are illustrative only and never guarantee future returns.
      </p>
    </TrustShell>
  );
}
