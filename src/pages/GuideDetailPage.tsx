import { useMemo } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle2, Clock, Info, Lightbulb } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CircularIconBadge } from '../components/CircularIconBadge';
import { FaqAccordion } from '../components/FaqAccordion';
import { SEOHead } from '../components/SEOHead';
import { ToolCard } from '../components/ToolCard';
import { AdsterraBanner300x250, AdsterraNativeBanner } from '../components/ads/AdsterraUnits';
import {
  getGuideBySlug,
  getGuideCategoryById,
  PROPERTY_GUIDES,
} from '../data/guidesData';
import { NEON_ACCENT_STYLES, SITE_CONFIG } from '../data/siteConfig';
import { getToolBySlug } from '../data/toolsData';
import { useBookmarks } from '../hooks/useBookmarks';
import { NotFoundPage } from './NotFoundPage';

export function GuideDetailPage() {
  const { guideSlug = '' } = useParams<{ guideSlug: string }>();
  const guide = getGuideBySlug(guideSlug);
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const relatedTools = useMemo(() => {
    if (!guide) return [];
    return guide.relatedToolSlugs
      .map((slug) => getToolBySlug(slug))
      .filter((t): t is NonNullable<typeof t> => Boolean(t));
  }, [guide]);

  const relatedGuides = useMemo(() => {
    if (!guide) return [];
    const mapped = guide.relatedGuideSlugs
      .map((s) => getGuideBySlug(s))
      .filter((g): g is NonNullable<typeof g> => Boolean(g));
    if (mapped.length >= 3) return mapped.slice(0, 6);
    const sameCat = PROPERTY_GUIDES.filter(
      (g) => g.categoryId === guide.categoryId && g.slug !== guide.slug && !mapped.some((m) => m.slug === g.slug)
    );
    return [...mapped, ...sameCat].slice(0, 6);
  }, [guide]);

  if (!guide) {
    return <NotFoundPage />;
  }

  const category = getGuideCategoryById(guide.categoryId);
  const style = NEON_ACCENT_STYLES[category?.accent ?? 'blue'];

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: guide.title,
      description: guide.seoDescription,
      url: `${SITE_CONFIG.domain}/guides/${guide.slug}/`,
      author: {
        '@type': 'Person',
        name: SITE_CONFIG.owner,
        url: `${SITE_CONFIG.domain}/about-founder/`,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.brandName,
        url: `${SITE_CONFIG.domain}/`,
      },
      mainEntityOfPage: `${SITE_CONFIG.domain}/guides/${guide.slug}/`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'Guides', item: `${SITE_CONFIG.domain}/guides/` },
        {
          '@type': 'ListItem',
          position: 3,
          name: guide.title,
          item: `${SITE_CONFIG.domain}/guides/${guide.slug}/`,
        },
      ],
    },
    ...(guide.faqs.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: guide.faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.question,
              acceptedAnswer: { '@type': 'Answer', text: faq.answer },
            })),
          },
        ]
      : []),
  ];

  return (
    <>
      <SEOHead
        title={`${guide.seoTitle} — ${SITE_CONFIG.brandName}`}
        description={guide.seoDescription}
        canonicalPath={`/guides/${guide.slug}/`}
        type="article"
        schemas={schemas}
      />

      <article className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        <Breadcrumbs
          items={[
            { label: 'Guides', to: '/guides/' },
            ...(category ? [{ label: category.shortName, to: `/guides/?topic=${category.id}` }] : []),
            { label: guide.title },
          ]}
        />

        {/* Guide Header */}
        <header className={`rounded-3xl rpb-glass border ${style.border} p-6 sm:p-10 space-y-4`}>
          <div className="flex flex-wrap items-center gap-3">
            {category && (
              <CircularIconBadge iconName={category.iconName} accent={category.accent} size="sm" />
            )}
            <div>
              <Link
                to={category ? `/guides/?topic=${category.id}` : '/guides/'}
                className={`text-xs font-extrabold uppercase tracking-[0.1em] hover:underline ${style.pillText}`}
              >
                {category?.name ?? 'Property Guide'}
              </Link>
              <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {guide.readTimeMinutes} min read
                </span>
                <span>•</span>
                <Link to="/about-founder/" className="hover:text-[#00F5D4] hover:underline">
                  By {SITE_CONFIG.owner}
                </Link>
              </div>
            </div>
          </div>

          <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#071B3D] dark:text-white leading-tight">
            {guide.title}
          </h1>

          <p className="text-base leading-relaxed text-slate-700 dark:text-slate-200">
            {guide.intro}
          </p>
        </header>

        {/* Jurisdiction-aware note if present */}
        {guide.jurisdictionNote && (
          <aside className="rounded-3xl bg-amber-50/90 dark:bg-[#2E1A06]/55 border border-[#FFD000]/45 p-5 sm:p-6 flex items-start gap-3 text-sm leading-relaxed text-amber-900 dark:text-amber-100">
            <Info className="w-5 h-5 text-amber-700 dark:text-[#FFD000] shrink-0 mt-0.5" aria-hidden="true" />
            <div>
              <strong className="font-extrabold text-amber-800 dark:text-[#FFD000]">
                Jurisdiction &amp; Legal Awareness:{' '}
              </strong>
              {guide.jurisdictionNote}
            </div>
          </aside>
        )}

        {/* Content Sections (Proper H2 / H3 hierarchy) */}
        <div className="rounded-3xl rpb-glass border border-[#00B8FF]/30 p-6 sm:p-9 space-y-8">
          {guide.sections.map((section) => (
            <section key={section.heading} className="space-y-3.5">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#071B3D] dark:text-white">
                {section.heading}
              </h2>
              {section.paragraphs.map((p, idx) => (
                <p key={idx} className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-200">
                  {p}
                </p>
              ))}
              {section.bullets && section.bullets.length > 0 && (
                <ul className="space-y-2.5 pt-1">
                  {section.bullets.map((item, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2.5 text-sm sm:text-[15px] leading-relaxed text-slate-700 dark:text-slate-200"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#059669] dark:text-[#00D68F] shrink-0 mt-1" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
              {section.subheadings && section.subheadings.length > 0 && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  {section.subheadings.map((sub) => (
                    <div
                      key={sub.title}
                      className="rounded-2xl bg-slate-100/80 dark:bg-[#071B3D]/70 border border-slate-200 dark:border-[#00B8FF]/20 p-4 space-y-1.5"
                    >
                      <h3 className="text-sm sm:text-base font-extrabold text-[#0284C7] dark:text-[#00F5D4]">
                        {sub.title}
                      </h3>
                      <p className="text-xs sm:text-sm leading-relaxed text-slate-600 dark:text-slate-200">
                        {sub.body}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </section>
          ))}

          {/* Worked Example */}
          {guide.example && (
            <section className="rounded-2xl bg-[#00D68F]/10 border border-[#00D68F]/40 p-5 space-y-2">
              <div className="flex items-center gap-2 text-[#059669] dark:text-[#00F5D4]">
                <Lightbulb className="w-5 h-5" aria-hidden="true" />
                <h2 className="text-base sm:text-lg font-extrabold">{guide.example.title}</h2>
              </div>
              <p className="text-sm leading-relaxed text-slate-700 dark:text-slate-200">
                {guide.example.details}
              </p>
            </section>
          )}

          {/* Key Takeaways */}
          <section className="pt-6 border-t border-slate-200/70 dark:border-white/10 space-y-3">
            <h2 className="text-lg font-extrabold text-[#071B3D] dark:text-white">Key Takeaways</h2>
            <ul className="space-y-2 text-sm text-slate-700 dark:text-slate-200">
              {guide.keyTakeaways.map((item, i) => (
                <li key={i} className="flex items-start gap-2.5">
                  <span className="w-5 h-5 rounded-full rpb-btn-gold text-[11px] font-extrabold flex items-center justify-center shrink-0 mt-0.5">
                    {i + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {/* FAQs */}
        {guide.faqs.length > 0 && (
          <section className="space-y-4">
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#071B3D] dark:text-white">
              Frequently Asked Questions
            </h2>
            <FaqAccordion items={guide.faqs} />
          </section>
        )}

        {/* Related Property Calculators */}
        {relatedTools.length > 0 && (
          <section className="space-y-5 pt-4">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-xl sm:text-2xl font-extrabold text-[#071B3D] dark:text-white">
                Try Related Property Calculators
              </h2>
              <Link
                to="/tools"
                className="text-xs sm:text-sm font-extrabold text-[#B45309] dark:text-[#FFD000] hover:underline whitespace-nowrap"
              >
                All Tools →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedTools.map((tool) => (
                <ToolCard
                  key={tool.slug}
                  tool={tool}
                  variant="circle"
                  bookmarked={isBookmarked(tool.slug)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
          </section>
        )}

        {/* Related Guides */}
        {relatedGuides.length > 0 && (
          <section className="space-y-4 pt-6 border-t border-slate-200/70 dark:border-[#00B8FF]/20">
            <h2 className="text-xl font-extrabold text-[#071B3D] dark:text-white">Related Guides</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedGuides.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/guides/${rel.slug}/`}
                  className="group rounded-2xl rpb-glass border border-[#00B8FF]/30 p-4 hover:border-[#FFD000] transition-colors flex flex-col gap-2"
                >
                  <h3 className="text-sm font-extrabold text-[#071B3D] dark:text-white group-hover:text-[#0284C7] dark:group-hover:text-[#00F5D4] leading-snug">
                    {rel.title}
                  </h3>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#B45309] dark:text-[#FFD000] mt-auto">
                    Read Guide
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        <div className="pt-2">
          <Link
            to="/guides/"
            className="inline-flex items-center gap-2 text-sm font-extrabold text-[#0284C7] dark:text-[#00F5D4] hover:underline"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            Back to All Property Guides
          </Link>
        </div>

        {/* Lower-page ad slots clear of reading flow and bottom nav */}
        <section aria-label="Sponsored content" className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-8">
            <AdsterraNativeBanner />
          </div>
          <div className="lg:col-span-4 flex justify-center">
            <AdsterraBanner300x250 />
          </div>
        </section>
      </article>
    </>
  );
}
