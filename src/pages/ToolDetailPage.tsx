import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, CheckCircle2, Info, Share2, Sigma } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CircularIconBadge } from '../components/CircularIconBadge';
import { FaqAccordion } from '../components/FaqAccordion';
import { SEOHead } from '../components/SEOHead';
import { ToolCard } from '../components/ToolCard';
import { CALCULATOR_REGISTRY } from '../components/calculators';
import {
  AdsterraBanner160x300,
  AdsterraBanner300x250,
  AdsterraBanner320x50,
} from '../components/ads/AdsterraUnits';
import { getCategoryById, NEON_ACCENT_STYLES, SITE_CONFIG } from '../data/siteConfig';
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
    if (mapped.length >= 4) return mapped.slice(0, 6);
    const fallback = PROPERTY_TOOLS.filter(
      (t) => t.slug !== tool.slug && t.categoryId === tool.categoryId && !mapped.some((m) => m.slug === t.slug)
    );
    return [...mapped, ...fallback].slice(0, 6);
  }, [tool]);

  if (!tool) {
    return <NotFoundPage />;
  }

  const category = getCategoryById(tool.categoryId);
  const accent = tool.accent ?? category?.accent ?? 'blue';
  const style = NEON_ACCENT_STYLES[accent];
  const CalculatorComponent = CALCULATOR_REGISTRY[tool.slug];
  const saved = isBookmarked(tool.slug);

  const handleShare = async () => {
    const shareUrl = `${SITE_CONFIG.domain}/${tool.slug}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: tool.name, text: tool.shortDescription, url: shareUrl });
        return;
      }
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(shareUrl);
      }
    } catch {
      // User dismissed share sheet
    }
  };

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
        { '@type': 'ListItem', position: 2, name: 'Categories', item: `${SITE_CONFIG.domain}/categories` },
        ...(category
          ? [
              {
                '@type': 'ListItem',
                position: 3,
                name: category.name,
                item: `${SITE_CONFIG.domain}/category/${category.slug}/`,
              },
            ]
          : []),
        {
          '@type': 'ListItem',
          position: category ? 4 : 3,
          name: tool.name,
          item: `${SITE_CONFIG.domain}/${tool.slug}`,
        },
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

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-7 sm:py-10">
        <Breadcrumbs
          items={[
            { label: 'Categories', to: '/categories' },
            ...(category ? [{ label: category.shortName, to: `/category/${category.slug}/` }] : []),
            { label: tool.name },
          ]}
        />

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8 items-start">
          <div className="xl:col-span-10 space-y-9">
            {/* Circular 3D Neon Tool Header */}
            <header className={`rounded-3xl rpb-glass border ${style.border} p-5 sm:p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-5`}>
              <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4 text-center sm:text-left min-w-0">
                <CircularIconBadge iconName={tool.iconName} accent={accent} size="lg" active />
                <div className="space-y-1.5 min-w-0">
                  {category ? (
                    <Link
                      to={`/category/${category.slug}/`}
                      className={`inline-block text-[11px] font-extrabold tracking-[0.1em] uppercase hover:underline ${style.pillText}`}
                    >
                      {category.shortLabel}
                    </Link>
                  ) : (
                    <p className={`text-[11px] font-extrabold tracking-[0.1em] uppercase ${style.pillText}`}>
                      {tool.categoryShort}
                    </p>
                  )}
                  <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#071B3D] dark:text-white leading-tight">
                    {tool.name}
                  </h1>
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-200 max-w-2xl">
                    {tool.shortDescription}
                  </p>
                </div>
              </div>

              <div className="flex items-center justify-center sm:justify-end gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleShare}
                  aria-label={`Share ${tool.name}`}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full rpb-glass border border-[#00B8FF]/45 text-xs sm:text-sm font-bold text-[#071B3D] dark:text-[#00F5D4] hover:border-[#FFD000] transition-colors"
                >
                  <Share2 className="w-4 h-4" aria-hidden="true" />
                  Share
                </button>
                <button
                  type="button"
                  onClick={() => toggleBookmark(tool.slug)}
                  aria-pressed={saved}
                  className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs sm:text-sm font-extrabold border transition-all ${
                    saved
                      ? 'rpb-btn-gold border-transparent'
                      : 'rpb-glass border-[#FFD000]/55 text-[#071B3D] dark:text-[#FFD000] hover:border-[#FFD000]'
                  }`}
                >
                  <Bookmark className={`w-4 h-4 ${saved ? 'fill-current' : ''}`} aria-hidden="true" />
                  {saved ? 'Saved' : 'Save'}
                </button>
              </div>
            </header>

            {/* Main Interactive Calculator */}
            <section aria-label={`${tool.name} interactive calculator`}>
              {CalculatorComponent ? (
                <CalculatorComponent />
              ) : (
                <div className="rounded-3xl rpb-glass border border-[#00B8FF]/30 p-8 text-center text-sm text-slate-500">
                  Calculator component unavailable.
                </div>
              )}
            </section>

            {/* How It Works & How to Use */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-3xl rpb-glass border border-[#00B8FF]/30 p-6 space-y-4">
                <h2 className="text-lg font-extrabold text-[#071B3D] dark:text-white">How It Works</h2>
                <ul className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-200">
                  {tool.howItWorks.map((step, i) => (
                    <li key={i} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-[#059669] dark:text-[#00D68F] shrink-0 mt-0.5" aria-hidden="true" />
                      <span>{step}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-3xl rpb-glass border border-[#8B35FF]/35 p-6 space-y-4">
                <h2 className="text-lg font-extrabold text-[#071B3D] dark:text-white">How to Use</h2>
                <ol className="space-y-3 text-sm leading-relaxed text-slate-600 dark:text-slate-200">
                  {tool.howToUse.map((step, i) => (
                    <li key={i} className="flex items-start gap-3">
                      <span className="w-6 h-6 rounded-full rpb-btn-gold font-extrabold text-xs flex items-center justify-center shrink-0 mt-0.5">
                        {i + 1}
                      </span>
                      <span>{step}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </section>

            {/* Formula & Methodology */}
            <section className="rounded-3xl rpb-glass border border-[#00F5D4]/35 p-6 space-y-4">
              <div className="flex items-center gap-2.5">
                <Sigma className="w-5 h-5 text-[#0284C7] dark:text-[#FFD000]" aria-hidden="true" />
                <h2 className="text-lg font-extrabold text-[#071B3D] dark:text-white">
                  Formula &amp; Methodology: {tool.formulaTitle}
                </h2>
              </div>
              <div className="rounded-2xl bg-slate-100 dark:bg-[#020817] border border-[#00B8FF]/30 px-4 py-3 font-mono text-sm font-semibold text-[#071B3D] dark:text-[#00F5D4] overflow-x-auto">
                {tool.formulaExpression}
              </div>
              <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-200">
                {tool.formulaExplanation}
              </p>
            </section>

            {/* Example Calculation(s) */}
            {tool.examples.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xl font-extrabold text-[#071B3D] dark:text-white">
                  Example Calculation{tool.examples.length > 1 ? 's' : ''}
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                  {tool.examples.map((ex, i) => (
                    <div
                      key={i}
                      className="rounded-3xl rpb-glass border border-[#00B8FF]/30 p-5 space-y-2.5"
                    >
                      <h3 className="text-sm font-extrabold text-[#0284C7] dark:text-[#FFD000]">{ex.title}</h3>
                      <p className="text-xs text-slate-600 dark:text-slate-200">
                        <strong className="text-[#071B3D] dark:text-white">Inputs:</strong> {ex.inputs}
                      </p>
                      <p className="text-sm font-extrabold font-numeric text-[#059669] dark:text-[#00F5D4]">
                        {ex.result}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-300">{ex.note}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Assumptions & Limitations */}
            {tool.assumptions.length > 0 && (
              <section className="rounded-3xl bg-amber-50/90 dark:bg-[#2E1A06]/55 border border-[#FFD000]/45 p-6 space-y-3">
                <div className="flex items-center gap-2 text-amber-800 dark:text-[#FFD000]">
                  <Info className="w-5 h-5" aria-hidden="true" />
                  <h2 className="text-lg font-extrabold">Assumptions &amp; Limitations</h2>
                </div>
                <ul className="space-y-2 text-sm leading-relaxed text-amber-900 dark:text-amber-100 list-disc pl-5">
                  {tool.assumptions.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>
            )}

            {/* FAQs */}
            {tool.faqs.length > 0 && (
              <section className="space-y-4">
                <h2 className="text-xl font-extrabold text-[#071B3D] dark:text-white">
                  Frequently Asked Questions
                </h2>
                <FaqAccordion items={tool.faqs} />
              </section>
            )}

            {/* Lower-page designated ad slots — safely clear of calculator inputs and bottom nav */}
            <div className="flex flex-col items-center gap-4 pt-2">
              <div className="md:hidden">
                <AdsterraBanner320x50 />
              </div>
              <AdsterraBanner300x250 />
            </div>

            {/* Related Property Tools (circular 3D style) */}
            {relatedTools.length > 0 && (
              <section className="space-y-5 pt-6 border-t border-slate-200/70 dark:border-[#00B8FF]/20">
                <h2 className="text-xl font-extrabold text-[#071B3D] dark:text-white">
                  Related Property Tools
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {relatedTools.map((rel) => (
                    <ToolCard
                      key={rel.slug}
                      tool={rel}
                      variant="circle"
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
