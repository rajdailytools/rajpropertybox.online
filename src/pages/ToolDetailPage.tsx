import { useMemo } from 'react';
import { Bookmark, CheckCircle2, Info, Sigma } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { FaqAccordion } from '../components/FaqAccordion';
import { SEOHead } from '../components/SEOHead';
import { ToolCard } from '../components/ToolCard';
import { CALCULATOR_REGISTRY } from '../components/calculators';
import {
  AdsterraBanner160x300,
  AdsterraBanner300x250,
  AdsterraBanner320x50,
} from '../components/ads/AdsterraUnits';
import { getCategoryById, SITE_CONFIG } from '../data/siteConfig';
import { getToolBySlug, PROPERTY_TOOLS } from '../data/toolsData';
import { useBookmarks } from '../hooks/useBookmarks';
import { NotFoundPage } from './NotFoundPage';

interface ToolDetailPageProps {
  slug: string;
}

export function ToolDetailPage({ slug }: ToolDetailPageProps) {
  const tool = getToolBySlug(slug);
  const { isBookmarked, toggleBookmark } = useBookmarks();

  const relatedTools = useMemo(() => {
    if (!tool) return [];
    const mapped = tool.relatedToolSlugs
      .map((s) => PROPERTY_TOOLS.find((t) => t.slug === s))
      .filter((t): t is (typeof PROPERTY_TOOLS)[number] => Boolean(t));
    if (mapped.length >= 3) return mapped.slice(0, 6);
    const fallback = PROPERTY_TOOLS.filter(
      (t) => t.slug !== tool.slug && t.categoryId === tool.categoryId && !mapped.some((m) => m.slug === t.slug)
    );
    return [...mapped, ...fallback].slice(0, 6);
  }, [tool]);

  if (!tool) {
    return <NotFoundPage />;
  }

  const category = getCategoryById(tool.categoryId);
  const CalculatorComponent = CALCULATOR_REGISTRY[tool.slug];
  const saved = isBookmarked(tool.slug);

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'WebApplication',
      name: tool.name,
      url: `${SITE_CONFIG.domain}/${tool.slug}`,
      description: tool.seoDescription,
      applicationCategory: 'FinanceApplication',
      operatingSystem: 'All',
      isAccessibleForFree: true,
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
      provider: { '@type': 'Organization', name: SITE_CONFIG.brandName, url: SITE_CONFIG.domain },
    },
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'Tools', item: `${SITE_CONFIG.domain}/tools` },
        ...(category
          ? [{ '@type': 'ListItem', position: 3, name: category.name, item: `${SITE_CONFIG.domain}/tools?category=${category.id}` }]
          : []),
        { '@type': 'ListItem', position: category ? 4 : 3, name: tool.name, item: `${SITE_CONFIG.domain}/${tool.slug}` },
      ],
    },
    ...(tool.faqs.length > 0
      ? [
          {
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: tool.faqs.map((faq) => ({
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
        title={tool.seoTitle}
        description={tool.seoDescription}
        canonicalPath={`/${tool.slug}`}
        schemas={schemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-10">
        {/* Breadcrumb */}
        <div className="mb-5">
          <Breadcrumbs
            items={[
              { label: 'All Tools', to: '/tools' },
              ...(category ? [{ label: category.name, to: `/tools?category=${category.id}` }] : []),
              { label: tool.name },
            ]}
          />
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          <div className="xl:col-span-10 space-y-10">
            {/* Title & Short Description */}
            <header className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
              <div className="space-y-2 max-w-3xl">
                <p className="text-xs font-extrabold tracking-[0.08em] uppercase text-[#1E3A8A] dark:text-[#D4A017]">
                  {tool.categoryShort}
                </p>
                <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
                  {tool.name}
                </h1>
                <p className="text-base leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {tool.shortDescription}
                </p>
              </div>
              <button
                type="button"
                onClick={() => toggleBookmark(tool.slug)}
                aria-pressed={saved}
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border transition-colors shrink-0 self-start ${
                  saved
                    ? 'bg-[#D4A017]/15 border-[#D4A017] text-[#92400E] dark:text-[#FDE68A]'
                    : 'bg-white dark:bg-[#111C31] border-[#1E293B]/15 dark:border-[#60A5FA]/20 text-[#1E293B] dark:text-[#F1F5F9] hover:border-[#1E3A8A]/40'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
                {saved ? 'Saved' : 'Save Tool'}
              </button>
            </header>

            {/* Mobile-only Adsterra 320x50 Banner */}
            <div className="md:hidden flex justify-center">
              <AdsterraBanner320x50 />
            </div>

            {/* Main Interactive Calculator */}
            <section aria-label={`${tool.name} interactive calculator`}>
              {CalculatorComponent ? (
                <CalculatorComponent />
              ) : (
                <div className="rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/10 p-8 text-center text-sm text-[#64748B]">
                  Calculator component unavailable.
                </div>
              )}
            </section>

            {/* In-Content Adsterra 300x250 */}
            <div className="flex justify-center">
              <AdsterraBanner300x250 />
            </div>

            {/* How It Works & How to Use */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-6 space-y-4">
                <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">How It Works</h2>
                <ul className="space-y-3 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {tool.howItWorks.map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#15803D] dark:text-[#4ADE80] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-6 space-y-4">
                <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">How to Use</h2>
                <ol className="space-y-3 text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                  {tool.howToUse.map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-lg bg-[#1E3A8A]/[0.08] dark:bg-[#60A5FA]/15 text-[#1E3A8A] dark:text-[#60A5FA] font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* Formula & Methodology */}
            <section className="rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <Sigma className="w-5 h-5 text-[#1E3A8A] dark:text-[#D4A017]" aria-hidden="true" />
                <h2 className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">
                  Formula &amp; Methodology: {tool.formulaTitle}
                </h2>
              </div>
              <div className="rounded-xl bg-[#F5F7FC] dark:bg-[#0B1220] border border-[#1E3A8A]/15 dark:border-[#60A5FA]/20 px-4 py-3 font-mono text-sm font-semibold text-[#172554] dark:text-[#93C5FD] overflow-x-auto">
                {tool.formulaExpression}
              </div>
              <p className="text-sm leading-relaxed text-[#475569] dark:text-[#CBD5E1]">
                {tool.formulaExplanation}
              </p>
            </section>

            {/* Example Calculation(s) */}
            {tool.examples.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#172554] dark:text-[#F8FAFC]">
                  Example Calculation{tool.examples.length > 1 ? 's' : ''}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {tool.examples.map((ex, i) => (
                    <div
                      key={i}
                      className="rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-5 space-y-2.5"
                    >
                      <h3 className="text-sm font-bold text-[#1E3A8A] dark:text-[#60A5FA]">{ex.title}</h3>
                      <p className="text-xs text-[#475569] dark:text-[#CBD5E1]">
                        <strong className="text-[#1E293B] dark:text-[#F8FAFC]">Inputs:</strong> {ex.inputs}
                      </p>
                      <p className="text-sm font-bold font-numeric text-[#15803D] dark:text-[#4ADE80]">
                        {ex.result}
                      </p>
                      <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">{ex.note}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Assumptions & Limitations */}
            {tool.assumptions.length > 0 && (
              <section className="rounded-2xl bg-[#FEF3C7]/40 dark:bg-[#78350F]/18 border border-[#D4A017]/35 p-6 space-y-3">
                <div className="flex items-center gap-2 text-[#92400E] dark:text-[#FDE68A]">
                  <Info className="w-5 h-5" aria-hidden="true" />
                  <h2 className="text-lg font-bold">Assumptions &amp; Limitations</h2>
                </div>
                <ul className="space-y-2 text-sm leading-relaxed text-[#78350F] dark:text-[#FDE68A]/90 list-disc pl-5">
                  {tool.assumptions.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* FAQs */}
            {tool.faqs.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xl font-bold text-[#172554] dark:text-[#F8FAFC]">
                  Frequently Asked Questions
                </h2>
                <FaqAccordion items={tool.faqs} />
              </section>
            )}

            {/* Related Property Tools */}
            {relatedTools.length > 0 && (
              <section className="space-y-5 pt-4 border-t border-[#1E293B]/10 dark:border-[#60A5FA]/15">
                <h2 className="text-xl font-bold text-[#172554] dark:text-[#F8FAFC]">
                  Related Property Tools
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                  {relatedTools.map((rel) => (
                    <ToolCard
                      key={rel.slug}
                      tool={rel}
                      bookmarked={isBookmarked(rel.slug)}
                      onToggleBookmark={toggleBookmark}
                    />
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Desktop Sidebar Adsterra 160x300 */}
          <aside className="hidden xl:flex xl:col-span-2 justify-center sticky top-24">
            <AdsterraBanner160x300 />
          </aside>
        </div>
      </div>
    </>
  );
}
