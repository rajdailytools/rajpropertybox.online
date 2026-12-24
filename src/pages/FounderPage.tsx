import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, GraduationCap, Mail, UserRound } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { NetworkSection } from '../components/NetworkSection';
import { SEOHead } from '../components/SEOHead';
import { SITE_CONFIG } from '../data/siteConfig';
import { RAJTOOLBOX_NETWORK_SITES } from '../data/networkSites';

/**
 * Dedicated Founder Profile Page (/about-founder/).
 * Uses the exact real photograph uploaded by the founder at /assets/aistudio/1798105788942_f4e31304.jpg.
 * Biography contains strictly verified facts supplied by the user — zero invented credentials,
 * employment history, experience years, awards, partnerships, or unverified sameAs URLs.
 */
export function FounderPage() {
  const founderPhotoAbsolute = `${SITE_CONFIG.domain}${SITE_CONFIG.founderPhoto}`;

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: SITE_CONFIG.owner,
      jobTitle: SITE_CONFIG.founderRole,
      description:
        'Raj Singh Sengar is a B.Sc. Physics graduate and founder of RajToolBox Network, building useful digital platforms, technology tools, and online resources.',
      image: founderPhotoAbsolute,
      email: `mailto:${SITE_CONFIG.email}`,
      url: `${SITE_CONFIG.domain}/about-founder/`,
      alumniOf: {
        '@type': 'EducationalOccupationalCredential',
        credentialCategory: 'degree',
        name: SITE_CONFIG.founderQualification,
      },
      worksFor: {
        '@type': 'Organization',
        name: SITE_CONFIG.network,
        url: SITE_CONFIG.networkUrl,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'ProfilePage',
      name: 'Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics',
      description:
        'Learn about Raj Singh Sengar, B.Sc. Physics graduate and founder of RajToolBox Network, building useful digital platforms, technology tools and online resources.',
      url: `${SITE_CONFIG.domain}/about-founder/`,
      mainEntity: {
        '@type': 'Person',
        name: SITE_CONFIG.owner,
        image: founderPhotoAbsolute,
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'Organization',
      name: SITE_CONFIG.network,
      url: SITE_CONFIG.networkUrl,
      founder: {
        '@type': 'Person',
        name: SITE_CONFIG.owner,
      },
      email: SITE_CONFIG.email,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      name: SITE_CONFIG.brandName,
      url: `${SITE_CONFIG.domain}/`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'About', item: `${SITE_CONFIG.domain}/about/` },
        {
          '@type': 'ListItem',
          position: 3,
          name: 'About Founder',
          item: `${SITE_CONFIG.domain}/about-founder/`,
        },
      ],
    },
  ];

  return (
    <>
      <SEOHead
        title="Raj Singh Sengar – Founder of RajToolBox Network | B.Sc. Physics"
        description="Learn about Raj Singh Sengar, B.Sc. Physics graduate and founder of RajToolBox Network, building useful digital platforms, technology tools and online resources."
        canonicalPath="/about-founder/"
        image={founderPhotoAbsolute}
        type="website"
        schemas={schemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-10">
        <Breadcrumbs
          items={[
            { label: 'About', to: '/about/' },
            { label: 'About Founder' },
          ]}
        />

        {/* Hero Profile Card */}
        <article className="rounded-3xl rpb-glass border border-[#FFD000]/45 shadow-[0_0_36px_rgba(255,208,0,0.14)] p-6 sm:p-10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            {/* Exact uploaded founder photograph */}
            <div className="md:col-span-4 flex justify-center">
              <div className="relative rounded-3xl p-[3px] bg-gradient-to-br from-[#FFD000] via-[#00B8FF] to-[#8B35FF] shadow-[0_14px_38px_rgba(0,184,255,0.28)] max-w-[290px] w-full">
                <div className="rounded-[22px] overflow-hidden bg-[#020817] aspect-[4/5]">
                  <img
                    src={SITE_CONFIG.founderPhoto}
                    alt="Raj Singh Sengar, B.Sc. Physics graduate and Founder of RajToolBox Network"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
              </div>
            </div>

            {/* Verified profile details */}
            <div className="md:col-span-8 space-y-5 text-center md:text-left">
              <div className="space-y-2">
                <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.12em] uppercase text-[#0284C7] dark:text-[#FFD000]">
                  <UserRound className="w-4 h-4" aria-hidden="true" />
                  Founder Profile
                </p>
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-[#071B3D] dark:text-white leading-tight">
                  {SITE_CONFIG.owner}
                </h1>
                <p className="text-base sm:text-lg font-bold text-[#0284C7] dark:text-[#00F5D4]">
                  {SITE_CONFIG.founderRole} • {SITE_CONFIG.founderQualification}
                </p>
              </div>

              <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200 max-w-2xl mx-auto md:mx-0">
                Raj Singh Sengar holds a <strong>{SITE_CONFIG.founderQualification}</strong> degree
                and is the founder of the{' '}
                <a
                  href={SITE_CONFIG.networkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0284C7] dark:text-[#00F5D4] hover:underline"
                >
                  {SITE_CONFIG.network}
                </a>{' '}
                — a collection of focused digital platforms, calculators, technology tools, and
                educational resources designed to make everyday tasks simpler and clearer.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1 text-left">
                <div className="rounded-2xl bg-slate-100/80 dark:bg-[#071B3D]/75 border border-slate-200 dark:border-[#00B8FF]/25 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000] mb-1">
                    <GraduationCap className="w-4 h-4" aria-hidden="true" />
                    Qualification
                  </div>
                  <p className="text-sm font-bold text-[#071B3D] dark:text-white">
                    {SITE_CONFIG.founderQualification}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-100/80 dark:bg-[#071B3D]/75 border border-slate-200 dark:border-[#00B8FF]/25 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000] mb-1">
                    <Globe2 className="w-4 h-4" aria-hidden="true" />
                    Role
                  </div>
                  <p className="text-sm font-bold text-[#071B3D] dark:text-white">
                    Founder, {SITE_CONFIG.network}
                  </p>
                </div>

                <div className="rounded-2xl bg-slate-100/80 dark:bg-[#071B3D]/75 border border-slate-200 dark:border-[#00B8FF]/25 p-4">
                  <div className="flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000] mb-1">
                    <Mail className="w-4 h-4" aria-hidden="true" />
                    Contact
                  </div>
                  <a
                    href={`mailto:${SITE_CONFIG.email}`}
                    className="text-xs sm:text-sm font-bold text-[#0284C7] dark:text-[#00F5D4] hover:underline break-all"
                  >
                    {SITE_CONFIG.email}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 pt-2">
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="rpb-btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold"
                >
                  <Mail className="w-4 h-4" aria-hidden="true" />
                  Email Founder
                </a>
                <Link
                  to="/contact/"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full rpb-glass border border-[#00B8FF]/45 text-sm font-bold text-[#071B3D] dark:text-white hover:border-[#FFD000]"
                >
                  Contact Page
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </article>

        {/* Biography & Vision */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="rounded-3xl rpb-glass border border-[#00B8FF]/30 p-6 sm:p-8 space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#071B3D] dark:text-white">
              About the Vision
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-200">
              Through the {SITE_CONFIG.network}, Raj Singh Sengar builds topic-focused web platforms
              covering practical calculators, digital utilities, and organized reference guides.
              Each platform emphasizes clear formulas, straightforward navigation, and honest
              information without unnecessary complexity.
            </p>
          </div>

          <div className="rounded-3xl rpb-glass border border-[#8B35FF]/35 p-6 sm:p-8 space-y-3">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#071B3D] dark:text-white">
              Building {SITE_CONFIG.brandName}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-200">
              As part of the {RAJTOOLBOX_NETWORK_SITES.length}-website{' '}
              {SITE_CONFIG.network}, <strong>{SITE_CONFIG.brandName}</strong> is dedicated to
              property and real estate calculations—paired with educational guides on buying,
              selling, land measurement, home loans, rental yield, investment analysis, and legal
              awareness.
            </p>
          </div>
        </section>

        <NetworkSection id="founder-network" />
      </div>
    </>
  );
}
