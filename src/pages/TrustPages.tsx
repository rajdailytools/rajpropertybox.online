import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { GUIDE_COUNT } from '../data/guidesData';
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
        <article className="rounded-3xl rpb-glass border border-[#00B8FF]/35 p-7 sm:p-10 space-y-5">
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#071B3D] dark:text-white">
            {title}
          </h1>
          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-200">
            {children}
          </div>
        </article>
      </div>
    </>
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
      <h2 className="text-lg font-extrabold text-[#071B3D] dark:text-white">1. Local Browser Calculations</h2>
      <p>
        All calculator inputs and outputs on {SITE_CONFIG.brandName} run locally inside your web
        browser. We do not require account registration and do not send your property prices, loan
        balances, incomes, or area measurements to an application database.
      </p>
      <h2 className="text-lg font-extrabold text-[#071B3D] dark:text-white">2. Browser Storage Preferences</h2>
      <p>
        We use optional browser <code>localStorage</code> strictly to remember your light/dark
        theme choice, saved/bookmarked tools, and optional calculator currency preference. You may
        clear these anytime via your browser settings.
      </p>
      <h2 className="text-lg font-extrabold text-[#071B3D] dark:text-white">3. Advertising &amp; Third-Party Services</h2>
      <p>
        To keep our {TOOL_COUNT} calculators and {GUIDE_COUNT} educational guides free, this site
        displays third-party advertisements (including Adsterra, Monetag, and HilltopAds). Those
        advertising networks may use cookies or device signals according to their own privacy
        policies to deliver and measure ads.
      </p>
      <h2 className="text-lg font-extrabold text-[#071B3D] dark:text-white">4. Contact</h2>
      <p>
        Privacy inquiries may be sent to{' '}
        <a href={`mailto:${SITE_CONFIG.email}`} className="font-bold text-[#0284C7] dark:text-[#00F5D4] underline">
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
      title="Terms and Conditions"
      seoTitle={`Terms and Conditions — ${SITE_CONFIG.brandName}`}
      description={`Terms of use for accessing and using ${SITE_CONFIG.brandName} property calculators and educational guides.`}
      canonicalPath="/terms"
      breadcrumb="Terms and Conditions"
    >
      <p>
        By accessing {SITE_CONFIG.domainDisplay}, you agree to use the calculators, conversion
        tools, and educational guides for lawful informational and planning purposes.
      </p>
      <h2 className="text-lg font-extrabold text-[#071B3D] dark:text-white">Informational Estimates Only</h2>
      <p>
        Tools and guides are provided &ldquo;as is&rdquo; without warranties of completeness or
        fitness for a specific legal, banking, or tax transaction. Always verify critical figures
        and legal rules with qualified professionals and official government sources.
      </p>
      <h2 className="text-lg font-extrabold text-[#071B3D] dark:text-white">Intellectual Property</h2>
      <p>
        Branding, layout, educational copy, and original source assets belong to{' '}
        {SITE_CONFIG.brandName} ({SITE_CONFIG.owner}, {SITE_CONFIG.network}). You are welcome to
        copy or download your own calculation results for personal or business planning.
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
        tax advisor, law firm, government authority, or real estate brokerage. Nothing on this
        website constitutes financial, investment, legal, or tax advice.
      </p>
      <h2 className="text-lg font-extrabold text-[#071B3D] dark:text-white">No Pre-Loaded Government Rates or Live Feeds</h2>
      <p>
        Property taxes, stamp duty, transfer duty, registration fees, notary charges, construction
        rates, regional land units (such as Bigha), and currency exchange rates vary by state, city,
        and regulation. All sensitive rate fields require user entry and reflect only your inputs.
      </p>
      <h2 className="text-lg font-extrabold text-[#071B3D] dark:text-white">No Legal Verification &amp; Market Risk</h2>
      <p>
        Processing property figures inside a calculator never verifies legal title or regulatory
        compliance. Real estate values, rental yields, vacancy levels, and interest rates
        fluctuate; illustrative projections never guarantee future returns.
      </p>
    </TrustShell>
  );
}
