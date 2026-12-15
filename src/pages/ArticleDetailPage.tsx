import { Link, useParams } from 'react-router-dom';
import { AlertCircle, ArrowRight, Calculator } from 'lucide-react';
import { getArticleBySlug } from '../data/articlesData';
import { getToolBySlug } from '../data/toolsData';
import { SITE_CONFIG } from '../data/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolCard } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { SEOHead } from '../components/SEOHead';
import { useBookmarks } from '../hooks/useBookmarks';
import {
  AdsterraBanner160x600,
  AdsterraBanner300x250,
  AdsterraBanner320x50,
  AdsterraNativeBanner,
} from '../components/ads/AdsterraUnits';
import { NotFoundPage } from './NotFoundPage';

export function ArticleDetailPage() {
  const { slug = '' } = useParams();
  const article = getArticleBySlug(slug);
  const { isBookmarked, toggleBookmark } = useBookmarks();

  if (!article) {
    return <NotFoundPage />;
  }

  const relatedTools = article.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const relatedArticles = article.relatedArticleSlugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'Article',
      headline: article.title,
      description: article.seoDescription,
      datePublished: article.publishedDate,
      dateModified: article.publishedDate,
      author: {
        '@type': 'Person',
        name: SITE_CONFIG.owner,
      },
      publisher: {
        '@type': 'Organization',
        name: SITE_CONFIG.brandName,
        url: `${SITE_CONFIG.domain}/`,
      },
      mainEntityOfPage: `${SITE_CONFIG.domain}/guides/${article.slug}`,
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'Property Guides', item: `${SITE_CONFIG.domain}/guides` },
        {
          '@type': 'ListItem',
          position: 3,
          name: article.title,
          item: `${SITE_CONFIG.domain}/guides/${article.slug}`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: article.faqs.map((faq) => ({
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
        title={article.seoTitle}
        description={article.seoDescription}
        canonicalPath={`/guides/${article.slug}`}
        ogType="article"
        jsonLd={jsonLd}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="flex flex-col xl:flex-row xl:items-start gap-10">
          <article className="flex-1 min-w-0 max-w-5xl">
            <Breadcrumbs
              items={[
                { label: 'Home', to: '/' },
                { label: 'Property Guides', to: '/guides' },
                { label: article.title },
              ]}
            />

            {/* Article Header */}
            <header className="mb-8 pb-6 border-b border-[#172D25]/10 dark:border-[#84A98C]/15">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#526B61] dark:text-[#9BB3A9] mb-3">
                <span className="text-[#064E3B] dark:text-[#C5A059] font-bold">{article.category}</span>
                <span aria-hidden="true">&middot;</span>
                <span>{article.readTime}</span>
                <span aria-hidden="true">&middot;</span>
                <span>By {SITE_CONFIG.owner}</span>
                <span aria-hidden="true">&middot;</span>
                <time dateTime={article.publishedDate}>{article.publishedDate}</time>
              </div>

              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172D25] dark:text-[#F3F7F4] leading-tight mb-4">
                {article.title}
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#455E54] dark:text-[#B9CCC4]">
                {article.intro}
              </p>
            </header>

            {/* Mobile-only 320x50 Banner below article header */}
            <AdsterraBanner320x50 key={`${article.slug}-m320`} className="mb-6 md:hidden" />

            {/* Main Article Body with Mid-Content 300x250 Banner */}
            <div className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-6 sm:p-9 space-y-8 mb-10">
              {article.sections.map((section, idx) => (
                <div key={section.heading} className="space-y-8">
                  <section className="space-y-4">
                    <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#172D25] dark:text-[#F3F7F4]">
                      {section.heading}
                    </h2>

                    {section.paragraphs.map((p) => (
                      <p
                        key={p}
                        className="text-[15px] sm:text-base leading-relaxed text-[#3C564C] dark:text-[#C3D4CD]"
                      >
                        {p}
                      </p>
                    ))}

                    {section.subsections && (
                      <div className="space-y-4 pt-1">
                        {section.subsections.map((sub) => (
                          <div
                            key={sub.subheading}
                            className="rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/8 dark:border-[#84A98C]/15 p-4 sm:p-5"
                          >
                            <h3 className="text-base font-bold text-[#172D25] dark:text-[#F3F7F4] mb-1.5">
                              {sub.subheading}
                            </h3>
                            <p className="text-sm sm:text-[15px] leading-relaxed text-[#455E54] dark:text-[#B9CCC4]">
                              {sub.body}
                            </p>
                          </div>
                        ))}
                      </div>
                    )}

                    {section.formula && (
                      <div className="rounded-xl bg-[#064E3B]/[0.05] dark:bg-[#0B3C2E]/45 border border-[#064E3B]/15 dark:border-[#C5A059]/25 p-4 sm:p-5">
                        <div className="flex items-center gap-2 text-xs font-extrabold tracking-wider uppercase text-[#064E3B] dark:text-[#C5A059] mb-2">
                          <Calculator className="w-4 h-4" aria-hidden="true" />
                          <span>{section.formula.label}</span>
                        </div>
                        <p className="font-numeric text-xs sm:text-sm font-semibold text-[#172D25] dark:text-[#F3F7F4] leading-relaxed">
                          {section.formula.expression}
                        </p>
                      </div>
                    )}

                    {section.example && (
                      <div className="rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4 sm:p-5">
                        <h3 className="text-sm font-bold text-[#064E3B] dark:text-[#D9BA7C] mb-1.5">
                          Practical Example: {section.example.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-[#3C564C] dark:text-[#C3D4CD]">
                          {section.example.detail}
                        </p>
                      </div>
                    )}
                  </section>

                  {/* In-Content 300x250 Banner after first article section */}
                  {idx === 0 && (
                    <AdsterraBanner300x250 key={`${article.slug}-b300`} className="py-2" />
                  )}
                </div>
              ))}

              {article.legalNote && (
                <div className="rounded-xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-300/60 dark:border-amber-700/40 p-4 sm:p-5 flex items-start gap-3">
                  <AlertCircle
                    className="w-5 h-5 text-amber-800 dark:text-amber-300 shrink-0 mt-0.5"
                    aria-hidden="true"
                  />
                  <p className="text-xs sm:text-sm leading-relaxed text-amber-950 dark:text-amber-200">
                    <strong className="font-bold">State &amp; Regulatory Notice: </strong>
                    {article.legalNote}
                  </p>
                </div>
              )}
            </div>

            {/* Adsterra Native Banner cleanly below main article content */}
            <AdsterraNativeBanner key={article.slug} className="mb-10" />

            {/* Article FAQs */}
            <section className="mb-12">
              <FaqAccordion items={article.faqs} title="Frequently Asked Questions" />
            </section>

        {/* Related Calculators */}
        {relatedTools.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#172D25] dark:text-[#F3F7F4] mb-4">
              Try the Related Calculators
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedTools.map((tool) => (
                <ToolCard
                  key={tool.slug}
                  tool={tool}
                  bookmarked={isBookmarked(tool.slug)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
          </section>
        )}

        {/* Related Guides */}
        {relatedArticles.length > 0 && (
          <section>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#172D25] dark:text-[#F3F7F4]">
                Continue Reading
              </h2>
              <Link
                to="/guides"
                className="text-sm font-bold text-[#064E3B] dark:text-[#C5A059] hover:underline"
              >
                All 30 Guides
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  to={`/guides/${rel.slug}`}
                  className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-5 hover:border-[#064E3B]/35 dark:hover:border-[#C5A059]/45 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#064E3B] dark:text-[#C5A059] mb-1.5">
                      {rel.category} &middot; {rel.readTime}
                    </div>
                    <h3 className="text-base font-bold text-[#172D25] dark:text-[#F3F7F4] mb-2">
                      {rel.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#064E3B] dark:text-[#C5A059] mt-2">
                    Read Article <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}
          </article>

          {/* Dedicated Tall Desktop Sidebar (160x600 Banner — xl >= 1280px only) */}
          <aside
            aria-label="Sidebar advertisement"
            className="hidden xl:block w-[180px] shrink-0 pt-10"
          >
            <div className="sticky top-24">
              <AdsterraBanner160x600 key={`${article.slug}-s160x600`} />
            </div>
          </aside>
        </div>
      </div>
    </>
  );
}
