import { Link, useParams } from 'react-router-dom';
import { ArrowRight, BookOpen, Bookmark, Calculator } from 'lucide-react';
import { getToolBySlug, PROPERTY_TOOLS } from '../data/toolsData';
import { getCategoryById, SITE_CONFIG } from '../data/siteConfig';
import { getArticleBySlug } from '../data/articlesData';
import { CALCULATOR_REGISTRY } from '../components/calculators';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { ToolIcon } from '../components/ToolIcon';
import { ToolCard } from '../components/ToolCard';
import { FaqAccordion } from '../components/FaqAccordion';
import { SEOHead } from '../components/SEOHead';
import { useBookmarks } from '../hooks/useBookmarks';
import {
  AdsterraBanner160x300,
  AdsterraBanner300x250,
  AdsterraBanner320x50,
} from '../components/ads/AdsterraUnits';
import { NotFoundPage } from './NotFoundPage';

interface ToolDetailPageProps {
  explicitSlug?: string;
}

export function ToolDetailPage({ explicitSlug }: ToolDetailPageProps) {
  const params = useParams();
  const slug = explicitSlug ?? params.slug ?? '';
  const tool = getToolBySlug(slug);
  const { isBookmarked, toggleBookmark } = useBookmarks();

  if (!tool) {
    return <NotFoundPage />;
  }

  const category = getCategoryById(tool.categoryId);
  const CalculatorComponent = CALCULATOR_REGISTRY[tool.slug];
  const relatedTools = tool.relatedToolSlugs
    .map((s) => getToolBySlug(s))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));
  const relatedArticles = tool.relatedArticleSlugs
    .map((s) => getArticleBySlug(s))
    .filter((a): a is NonNullable<typeof a> => Boolean(a));

  const saved = isBookmarked(tool.slug);

  const jsonLd = [
    {
      '@context': 'https://schema.org',
      '@type': 'SoftwareApplication',
      name: tool.name,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'Web Browser',
      description: tool.seoDescription,
      url: `${SITE_CONFIG.domain}/${tool.slug}`,
      offers: {
        '@type': 'Offer',
        price: '0',
        priceCurrency: 'INR',
      },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        {
          '@type': 'ListItem',
          position: 1,
          name: 'Home',
          item: `${SITE_CONFIG.domain}/`,
        },
        {
          '@type': 'ListItem',
          position: 2,
          name: category?.name ?? 'Tools',
          item: `${SITE_CONFIG.domain}/category/${tool.categoryId}`,
        },
        {
          '@type': 'ListItem',
          position: 3,
          name: tool.name,
          item: `${SITE_CONFIG.domain}/${tool.slug}`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: tool.faqs.map((faq) => ({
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
        title={tool.seoTitle}
        description={tool.seoDescription}
        canonicalPath={`/${tool.slug}`}
        jsonLd={jsonLd}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* 1. Breadcrumbs (Exact RajToolBox Detail Header) */}
        <Breadcrumbs
          items={[
            { label: 'Home', to: '/' },
            { label: category?.name ?? 'All Tools', to: `/category/${tool.categoryId}` },
            { label: tool.name },
          ]}
        />

        {/* 2. Tool Title & Description Section */}
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
          <div className="flex items-start gap-4">
            <div className="w-14 h-14 rounded-2xl bg-[#064E3B]/[0.08] dark:bg-[#C5A059]/14 text-[#064E3B] dark:text-[#C5A059] flex items-center justify-center shrink-0">
              <ToolIcon name={tool.iconName} className="w-7 h-7" />
            </div>
            <div>
              <div className="flex items-center gap-2 text-xs font-bold tracking-[0.06em] text-[#064E3B] dark:text-[#C5A059] mb-1">
                <span>{tool.categoryShort}</span>
                <span aria-hidden="true">&middot;</span>
                <span className="text-[#647D73] dark:text-[#8CA39A]">100% FREE IN-BROWSER</span>
              </div>
              <h1 className="text-2xl sm:text-3xl lg:text-4xl font-extrabold tracking-tight text-[#172D25] dark:text-[#F3F7F4]">
                {tool.name}
              </h1>
              <p className="mt-2 text-sm sm:text-base leading-relaxed text-[#4F685E] dark:text-[#B1C5BC] max-w-3xl">
                {tool.shortDescription}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => toggleBookmark(tool.slug)}
            aria-pressed={saved}
            className={`self-start inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 ${
              saved
                ? 'bg-[#064E3B] text-white border-[#064E3B]'
                : 'bg-white dark:bg-[#162B24] border-[#172D25]/12 dark:border-[#84A98C]/20 text-[#172D25] dark:text-[#EEF3F0] hover:border-[#064E3B]/40'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} />
            {saved ? 'Saved Tool' : 'Save Tool'}
          </button>
        </div>

        {/* 3. Main Interactive Tool Interface (Full Width — Unobstructed) */}
        <section aria-label={`${tool.name} Interface`} className="mb-10">
          {CalculatorComponent ? <CalculatorComponent /> : null}
        </section>

        {/* Mobile-only 320x50 Banner safely below calculator results */}
        <AdsterraBanner320x50 key={`${tool.slug}-m320`} className="mb-10 md:hidden" />

        {/* Lower Editorial Content + Dedicated Desktop Sidebar (160x300) */}
        <div className="flex flex-col xl:flex-row xl:items-start gap-8 mb-12">
          <div className="flex-1 min-w-0 space-y-12">
            {/* 4. Formula Explanation & How to Use Cards */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-extrabold tracking-wider uppercase text-[#064E3B] dark:text-[#C5A059]">
                  <Calculator className="w-4 h-4" aria-hidden="true" />
                  <span>{tool.formulaTitle}</span>
                </div>
                <div className="rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4 font-numeric text-xs sm:text-sm font-semibold text-[#064E3B] dark:text-[#D9BA7C] leading-relaxed">
                  {tool.formulaExpression}
                </div>
                <p className="text-sm leading-relaxed text-[#455E54] dark:text-[#B1C5BC]">
                  {tool.formulaExplanation}
                </p>
              </div>

              <div className="lg:col-span-6 rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-6">
                <h2 className="text-lg font-bold text-[#172D25] dark:text-[#F3F7F4] mb-4">
                  How to Use This {tool.name}
                </h2>
                <ol className="space-y-3 text-sm text-[#455E54] dark:text-[#B1C5BC]">
                  {tool.howToUse.map((step, idx) => (
                    <li key={step} className="flex items-start gap-3">
                      <span className="font-numeric text-xs font-bold text-[#064E3B] dark:text-[#C5A059] pt-0.5 shrink-0">
                        0{idx + 1}.
                      </span>
                      <span className="leading-relaxed">{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* 5. Practical Worked Examples */}
            <section>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#172D25] dark:text-[#F3F7F4] mb-4">
                Practical Examples
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {tool.examples.map((ex) => (
                  <div
                    key={ex.title}
                    className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-5 space-y-2.5"
                  >
                    <h3 className="text-base font-bold text-[#172D25] dark:text-[#F3F7F4]">
                      {ex.title}
                    </h3>
                    <p className="text-xs sm:text-sm font-numeric text-[#4F685E] dark:text-[#A4B9B0]">
                      Inputs: {ex.inputs}
                    </p>
                    <p className="text-sm font-numeric font-bold text-[#064E3B] dark:text-[#D9BA7C]">
                      {ex.result}
                    </p>
                    <p className="text-xs leading-relaxed text-[#647D73] dark:text-[#9BB3A9]">
                      {ex.note}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* In-Content 300x250 Banner between Examples and Detailed SEO Guide */}
            <AdsterraBanner300x250 key={`${tool.slug}-b300`} className="py-1" />

            {/* 6. Detailed SEO Content Sections */}
            <section className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-6 sm:p-8 space-y-6">
              {tool.seoSections.map((section) => (
                <div key={section.heading} className="space-y-3">
                  <h2 className="text-xl font-bold tracking-tight text-[#172D25] dark:text-[#F3F7F4]">
                    {section.heading}
                  </h2>
                  {section.body.map((paragraph) => (
                    <p
                      key={paragraph}
                      className="text-sm sm:text-[15px] leading-relaxed text-[#455E54] dark:text-[#B9CCC4]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              ))}
              <div className="pt-4 border-t border-[#172D25]/8 dark:border-[#84A98C]/12 text-xs leading-relaxed text-[#647D73] dark:text-[#8CA39A]">
                {tool.disclaimer}
              </div>
            </section>

            {/* 7. Tool FAQs */}
            <section>
              <FaqAccordion items={tool.faqs} title={`${tool.name} – Frequently Asked Questions`} />
            </section>
          </div>

          {/* Dedicated Desktop Sidebar (160x300 Banner — xl >= 1280px only) */}
          <aside
            aria-label="Sidebar advertisement"
            className="hidden xl:block w-[180px] shrink-0"
          >
            <div className="sticky top-24">
              <AdsterraBanner160x300 key={`${tool.slug}-s160x300`} />
            </div>
          </aside>
        </div>

        {/* 8. Related Property Guides */}
        {relatedArticles.length > 0 && (
          <section className="mb-12">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#172D25] dark:text-[#F3F7F4] mb-4">
              Recommended Reading &amp; Property Guides
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {relatedArticles.map((art) => (
                <Link
                  key={art.slug}
                  to={`/guides/${art.slug}`}
                  className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-5 hover:border-[#064E3B]/35 dark:hover:border-[#C5A059]/45 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs font-semibold text-[#064E3B] dark:text-[#C5A059] mb-1.5">
                      {art.category} &middot; {art.readTime}
                    </div>
                    <h3 className="text-base font-bold text-[#172D25] dark:text-[#F3F7F4] mb-2">
                      {art.title}
                    </h3>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#064E3B] dark:text-[#C5A059] mt-2">
                    <BookOpen className="w-3.5 h-3.5" />
                    Read Guide
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </Link>
              ))}
            </div>
          </section>
        )}

        {/* 9. Related Tools */}
        <section>
          <div className="flex items-center justify-between gap-4 mb-5">
            <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-[#172D25] dark:text-[#F3F7F4]">
              Related Property Calculators
            </h2>
            <Link
              to="/tools"
              className="text-sm font-bold text-[#064E3B] dark:text-[#C5A059] hover:underline"
            >
              All {PROPERTY_TOOLS.length} Tools
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedTools.map((relTool) => (
              <ToolCard
                key={relTool.slug}
                tool={relTool}
                bookmarked={isBookmarked(relTool.slug)}
                onToggleBookmark={toggleBookmark}
              />
            ))}
          </div>
        </section>
      </div>
    </>
  );
}
