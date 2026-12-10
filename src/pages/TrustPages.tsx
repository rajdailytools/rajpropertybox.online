import { useState, type FormEvent } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Mail, ShieldCheck } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { INPUT_CLASS } from '../components/calculators/CalculatorShell';

export function AboutPage() {
  return (
    <>
      <SEOHead
        title="About Us – RajPropertyBox | Founded by Raj Singh Sengar"
        description="Learn about RajPropertyBox, part of the RajToolBox Network founded by Raj Singh Sengar, offering 18 free browser-based real estate and property calculators."
        canonicalPath="/about"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'About Us' }]} />

        <div className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-6 sm:p-10 space-y-6">
          <div>
            <p className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#064E3B] dark:text-[#C5A059] mb-2">
              {SITE_CONFIG.network}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172D25] dark:text-[#F3F7F4]">
              About {SITE_CONFIG.brandName}
            </h1>
          </div>

          <p className="text-base leading-relaxed text-[#3C564C] dark:text-[#C3D4CD]">
            <strong>{SITE_CONFIG.brandName}</strong> ({SITE_CONFIG.domainDisplay}) is a dedicated
            real estate and property calculation platform founded by{' '}
            <strong>{SITE_CONFIG.owner}</strong> under the{' '}
            <strong>{SITE_CONFIG.network}</strong>. Built on the same clean, fast, privacy-first
            browser utility architecture as RajToolBox, RajPropertyBox equips homebuyers, sellers,
            homeowners, landlords, civil planners, and real estate investors with 18 mathematically
            transparent online calculators and 30 practical property guides.
          </p>

          <h2 className="text-xl font-bold text-[#172D25] dark:text-[#F3F7F4] pt-2">
            Our Guiding Principles
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] p-4 border border-[#172D25]/8 dark:border-[#84A98C]/15">
              <h3 className="text-sm font-bold text-[#172D25] dark:text-[#F3F7F4] mb-1">
                Mathematical Transparency
              </h3>
              <p className="text-sm text-[#4F685E] dark:text-[#A4B9B0]">
                Every calculator displays its exact formula, rounding rules, and clear scope
                disclosures—never hidden black-box estimates.
              </p>
            </div>
            <div className="rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] p-4 border border-[#172D25]/8 dark:border-[#84A98C]/15">
              <h3 className="text-sm font-bold text-[#172D25] dark:text-[#F3F7F4] mb-1">
                Regional Indian Precision
              </h3>
              <p className="text-sm text-[#4F685E] dark:text-[#A4B9B0]">
                Whether converting regional Bigha or modeling state-specific stamp duty and
                registration ceilings, our tools respect real regional variations.
              </p>
            </div>
            <div className="rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] p-4 border border-[#172D25]/8 dark:border-[#84A98C]/15">
              <h3 className="text-sm font-bold text-[#172D25] dark:text-[#F3F7F4] mb-1">
                Privacy-First Execution
              </h3>
              <p className="text-sm text-[#4F685E] dark:text-[#A4B9B0]">
                Every tool executes locally inside your browser without account walls, lead-capture
                phone popups, or server-side tracking of your budgets.
              </p>
            </div>
            <div className="rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] p-4 border border-[#172D25]/8 dark:border-[#84A98C]/15">
              <h3 className="text-sm font-bold text-[#172D25] dark:text-[#F3F7F4] mb-1">
                Accessible Everywhere
              </h3>
              <p className="text-sm text-[#4F685E] dark:text-[#A4B9B0]">
                Designed to work effortlessly on mobile phones during on-site property visits as
                well as desktop monitors during financial planning.
              </p>
            </div>
          </div>

          <div className="pt-4 border-t border-[#172D25]/10 dark:border-[#84A98C]/15 flex flex-wrap items-center justify-between gap-4 text-sm">
            <div className="flex items-center gap-2 text-[#3C564C] dark:text-[#C7D7D0]">
              <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
              <span>
                Owner &amp; Founder: <strong>{SITE_CONFIG.owner}</strong> ({SITE_CONFIG.network})
              </span>
            </div>
            <Link
              to="/tools"
              className="font-bold text-[#064E3B] dark:text-[#C5A059] hover:underline"
            >
              Explore All 18 Property Tools &rarr;
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Calculator Feedback');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Please enter your name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (message.trim().length < 10) {
      setError('Please enter a message of at least 10 characters.');
      return;
    }
    setError(null);
    setSubmitted(true);
  };

  return (
    <>
      <SEOHead
        title="Contact Us – RajPropertyBox | Support & Feedback"
        description="Contact RajPropertyBox founder Raj Singh Sengar for calculator suggestions, formula feedback, or regional rate inquiries."
        canonicalPath="/contact"
      />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Contact Us' }]} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-6 space-y-5">
            <div>
              <p className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#064E3B] dark:text-[#C5A059] mb-1.5">
                Get In Touch
              </p>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#172D25] dark:text-[#F3F7F4]">
                Contact {SITE_CONFIG.brandName}
              </h1>
            </div>

            <p className="text-sm leading-relaxed text-[#4F685E] dark:text-[#B1C5BC]">
              Have a suggestion for a new real estate calculator, spotted a regional land unit you
              would like added, or want to report an issue? Reach out directly.
            </p>

            <div className="space-y-3 pt-2 border-t border-[#172D25]/8 dark:border-[#84A98C]/12 text-sm">
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-[#064E3B] dark:text-[#C5A059]" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="font-semibold text-[#172D25] dark:text-[#F3F7F4] hover:text-[#064E3B] dark:hover:text-[#C5A059]"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[#4F685E] dark:text-[#B1C5BC]">
                <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                <span>
                  Founder: {SITE_CONFIG.owner} &middot; {SITE_CONFIG.network}
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-6 sm:p-8">
            {submitted ? (
              <div className="py-8 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#064E3B] dark:text-[#84A98C] mx-auto" />
                <h2 className="text-xl font-bold text-[#172D25] dark:text-[#F3F7F4]">
                  Message Prepared Successfully
                </h2>
                <p className="text-sm text-[#4F685E] dark:text-[#B1C5BC] max-w-md mx-auto">
                  Thank you, {name}. Your inquiry regarding <strong>{topic}</strong> has been
                  validated. You can also email us directly at{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.email}?subject=${encodeURIComponent(
                      `[RajPropertyBox] ${topic}`
                    )}&body=${encodeURIComponent(message)}`}
                    className="font-semibold text-[#064E3B] dark:text-[#C5A059] underline"
                  >
                    {SITE_CONFIG.email}
                  </a>
                  .
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="mt-2 px-5 py-2.5 rounded-xl bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#053E2F]"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {error && (
                  <div
                    role="alert"
                    className="px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300/60 text-amber-900 dark:text-amber-200 text-sm"
                  >
                    {error}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label htmlFor="c-name" className="block text-sm font-semibold">
                      Your Name
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className={INPUT_CLASS}
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label htmlFor="c-email" className="block text-sm font-semibold">
                      Email Address
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={INPUT_CLASS}
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="c-topic" className="block text-sm font-semibold">
                    Topic
                  </label>
                  <select
                    id="c-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/15 dark:border-[#84A98C]/22 px-3.5 py-2.5 text-sm font-medium text-[#172D25] dark:text-[#F3F7F4]"
                  >
                    <option value="Calculator Feedback">Calculator Feedback</option>
                    <option value="Regional Unit / Rate Suggestion">Regional Unit / Rate Suggestion</option>
                    <option value="Content / Guide Inquiry">Content / Guide Inquiry</option>
                    <option value="General Support">General Support</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="c-msg" className="block text-sm font-semibold">
                    Message
                  </label>
                  <textarea
                    id="c-msg"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your feedback, formula question, or feature request..."
                    className="w-full rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/15 dark:border-[#84A98C]/22 px-3.5 py-2.5 text-sm text-[#172D25] dark:text-[#F3F7F4] focus:outline-none focus:border-[#064E3B] dark:focus:border-[#C5A059]"
                  />
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#064E3B] hover:bg-[#053E2F] text-white text-sm font-bold transition-colors"
                >
                  Submit Message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </>
  );
}

function PolicyLayout({
  title,
  seoTitle,
  description,
  canonicalPath,
  sections,
}: {
  title: string;
  seoTitle: string;
  description: string;
  canonicalPath: string;
  sections: Array<{ heading: string; paragraphs: string[] }>;
}) {
  return (
    <>
      <SEOHead title={seoTitle} description={description} canonicalPath={canonicalPath} />
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: title }]} />
        <div className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-6 sm:p-10 space-y-6">
          <div className="pb-4 border-b border-[#172D25]/10 dark:border-[#84A98C]/15">
            <h1 className="text-3xl font-extrabold tracking-tight text-[#172D25] dark:text-[#F3F7F4]">
              {title}
            </h1>
            <p className="mt-2 text-xs text-[#647D73] dark:text-[#9BB3A9]">
              {SITE_CONFIG.brandName} ({SITE_CONFIG.domainDisplay}) &middot; Founder:{' '}
              {SITE_CONFIG.owner} &middot; {SITE_CONFIG.network}
            </p>
          </div>
          {sections.map((sec) => (
            <section key={sec.heading} className="space-y-2.5">
              <h2 className="text-lg font-bold text-[#172D25] dark:text-[#F3F7F4]">
                {sec.heading}
              </h2>
              {sec.paragraphs.map((p) => (
                <p
                  key={p}
                  className="text-sm sm:text-[15px] leading-relaxed text-[#455E54] dark:text-[#B9CCC4]"
                >
                  {p}
                </p>
              ))}
            </section>
          ))}
        </div>
      </div>
    </>
  );
}

export function PrivacyPolicyPage() {
  return (
    <PolicyLayout
      title="Privacy Policy"
      seoTitle="Privacy Policy – RajPropertyBox"
      description="Privacy Policy for RajPropertyBox explaining client-side browser processing, local storage preferences, and zero server collection of calculator inputs."
      canonicalPath="/privacy-policy"
      sections={[
        {
          heading: '1. Local Browser-First Processing',
          paragraphs: [
            'RajPropertyBox is engineered so that all 18 real estate calculators execute strictly inside your web browser. Property values, loan amounts, rental figures, and construction budgets entered into our calculators are not transmitted to or stored on external servers.',
          ],
        },
        {
          heading: '2. Local Storage Preferences',
          paragraphs: [
            'We use standard browser localStorage solely to remember your Light/Dark mode theme selection and any calculators you explicitly bookmark for quick access. You may clear this data at any time through your browser settings.',
          ],
        },
        {
          heading: '3. External Links & Contact Inquiries',
          paragraphs: [
            `If you email ${SITE_CONFIG.email} directly, your message is used solely to respond to your inquiry or improve our tools and is never sold to third-party brokers or telemarketers.`,
          ],
        },
      ]}
    />
  );
}

export function TermsPage() {
  return (
    <PolicyLayout
      title="Terms and Conditions"
      seoTitle="Terms and Conditions – RajPropertyBox"
      description="Terms and conditions governing use of RajPropertyBox online real estate calculators and property guides."
      canonicalPath="/terms-and-conditions"
      sections={[
        {
          heading: '1. Acceptance of Terms',
          paragraphs: [
            `By accessing ${SITE_CONFIG.domainDisplay} (${SITE_CONFIG.brandName}, part of the ${SITE_CONFIG.network} founded by ${SITE_CONFIG.owner}), you agree to use our calculators and articles for lawful informational and planning purposes.`,
          ],
        },
        {
          heading: '2. Educational & Estimation Purpose',
          paragraphs: [
            'All calculators, tables, formulas, and articles are provided strictly as general mathematical planning aids. Users are responsible for verifying statutory stamp duty rates, municipal property taxes, bank loan terms, and revenue land conversions with authorized professionals or official portals.',
          ],
        },
        {
          heading: '3. Intellectual Property',
          paragraphs: [
            'Original guides, interface design, branding, and custom calculator implementations published on RajPropertyBox belong to Raj Singh Sengar / RajToolBox Network and may not be scraped or republished without written consent.',
          ],
        },
      ]}
    />
  );
}

export function DisclaimerPage() {
  return (
    <PolicyLayout
      title="Disclaimer"
      seoTitle="Disclaimer – RajPropertyBox Real Estate Calculators"
      description="Important financial, valuation, legal, and regional data disclaimer for RajPropertyBox calculators and real estate guides."
      canonicalPath="/disclaimer"
      sections={[
        {
          heading: '1. Not a Certified Property Valuation or Financial Advice',
          paragraphs: [
            'RajPropertyBox provides mathematical estimation utilities for homebuyers, landlords, builders, and investors. Outputs from our Property Value, Investment Return, Rental Yield, and Construction Cost calculators are illustrative estimates—never certified appraisals, guaranteed contractor quotes, or promises of future real estate returns.',
          ],
        },
        {
          heading: '2. Government Taxes, Stamp Duty & Municipal Rules',
          paragraphs: [
            'Stamp duty rates, property registration fee caps, female buyer rebates, local cesses, GST thresholds, and municipal property tax assessments are set by central, state, and local authorities and change periodically. Always confirm final payable duties on official state Inspector General of Registration (IGR) or municipal portals.',
          ],
        },
        {
          heading: '3. Regional Land Measurement Variations',
          paragraphs: [
            'Traditional Indian land units such as Bigha and Biswa differ across states and districts. Always verify plot measurements in standard Square Metres, Hectares, Acres, or Square Feet on certified revenue records and consult a licensed surveyor or real estate advocate before signing binding property deeds.',
          ],
        },
      ]}
    />
  );
}
