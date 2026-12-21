import { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Search, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { CircularIconBadge } from '../components/CircularIconBadge';
import { SEOHead } from '../components/SEOHead';
import { ToolCard } from '../components/ToolCard';
import { NotFoundPage } from './NotFoundPage';
import {
  getCategoryById,
  NEON_ACCENT_STYLES,
  SITE_CONFIG,
  TOOL_CATEGORIES,
} from '../data/siteConfig';
import { getToolsByCategory } from '../data/toolsData';
import { useBookmarks } from '../hooks/useBookmarks';
import { AdsterraBanner300x250 } from '../components/ads/AdsterraUnits';

export function CategoryDetailPage() {
  const { categorySlug = '' } = useParams<{ categorySlug: string }>();
  const category = getCategoryById(categorySlug);
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const [query, setQuery] = useState('');

  const allCategoryTools = useMemo(() => {
    if (!category) return [];
    return getToolsByCategory(category.slug);
  }, [category]);

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return allCategoryTools;
    return allCategoryTools.filter(
      (t) =>
        t.name.toLowerCase().includes(q) ||
        t.shortDescription.toLowerCase().includes(q) ||
        t.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [allCategoryTools, query]);

  if (!category) {
    return <NotFoundPage />;
  }

  const style = NEON_ACCENT_STYLES[category.accent];

  const schemas = [
    {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_CONFIG.domain}/` },
        { '@type': 'ListItem', position: 2, name: 'Categories', item: `${SITE_CONFIG.domain}/categories` },
        {
          '@type': 'ListItem',
          position: 3,
          name: category.name,
          item: `${SITE_CONFIG.domain}/category/${category.slug}/`,
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: `${category.name} — ${SITE_CONFIG.brandName}`,
      description: category.description,
      url: `${SITE_CONFIG.domain}/category/${category.slug}/`,
    },
  ];

  return (
    <>
      <SEOHead
        title={`${category.name} (${allCategoryTools.length} Free Tools) — ${SITE_CONFIG.brandName}`}
        description={category.description}
        canonicalPath={`/category/${category.slug}/`}
        schemas={schemas}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-9">
        <Breadcrumbs
          items={[
            { label: 'Categories', to: '/categories' },
            { label: category.name },
          ]}
        />

        {/* Circular 3D Category Hero */}
        <section className={`rounded-3xl rpb-glass border ${style.border} ${style.glowShadow} p-6 sm:p-10`}>
          <div className="flex flex-col md:flex-row items-center md:items-start gap-6 text-center md:text-left">
            <CircularIconBadge iconName={category.iconName} accent={category.accent} size="xl" active />
            <div className="space-y-2.5 flex-1 min-w-0">
              <p className={`text-xs font-extrabold tracking-[0.1em] uppercase ${style.pillText}`}>
                {category.shortLabel} • {allCategoryTools.length}{' '}
                {allCategoryTools.length === 1 ? 'Tool' : 'Tools'}
              </p>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-tight text-[#071B3D] dark:text-white">
                {category.name}
              </h1>
              <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-200 max-w-2xl mx-auto md:mx-0">
                {category.description}
              </p>
            </div>
          </div>

          <div className="mt-6 pt-5 border-t border-slate-200/70 dark:border-white/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search
                className="w-4 h-4 text-[#0284C7] dark:text-[#00F5D4] absolute left-3.5 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={`Search in ${category.shortName}...`}
                aria-label={`Search tools in ${category.name}`}
                className="w-full rounded-full bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/35 pl-10 pr-9 py-2.5 text-sm text-[#071B3D] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FFD000]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
            <span className="text-xs font-bold text-slate-500 dark:text-slate-300">
              Showing {filteredTools.length} of {allCategoryTools.length} tools
            </span>
          </div>
        </section>

        {/* Circular 3D Tools Grid (strict category-to-tool circular icon consistency) */}
        <section aria-label={`${category.name} calculators`}>
          {filteredTools.length === 0 ? (
            <div className="rounded-3xl rpb-glass border border-[#00B8FF]/30 p-10 text-center space-y-2">
              <p className="text-base font-extrabold text-[#071B3D] dark:text-white">
                No tools in {category.shortName} match &ldquo;{query}&rdquo;
              </p>
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs font-extrabold text-[#0284C7] dark:text-[#FFD000] hover:underline"
              >
                Reset search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {filteredTools.map((tool) => (
                <ToolCard
                  key={tool.slug}
                  tool={tool}
                  variant="circle"
                  bookmarked={isBookmarked(tool.slug)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
          )}
        </section>

        {/* Switch to other categories */}
        <section className="rounded-3xl rpb-glass border border-[#00B8FF]/25 p-5 sm:p-6 space-y-4">
          <h2 className="text-xs font-extrabold tracking-[0.09em] uppercase text-[#0284C7] dark:text-[#FFD000]">
            Explore Other Categories
          </h2>
          <div className="flex flex-wrap gap-2">
            {TOOL_CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                to={`/category/${cat.slug}/`}
                className={`px-3.5 py-2 rounded-full text-xs font-bold border transition-all ${
                  cat.slug === category.slug
                    ? 'rpb-btn-gold border-transparent'
                    : 'bg-slate-100 dark:bg-[#071B3D] border-slate-200 dark:border-white/15 text-[#071B3D] dark:text-slate-200 hover:border-[#00B8FF]'
                }`}
              >
                {cat.shortName}
              </Link>
            ))}
          </div>
        </section>

        {/* Lower-page ad slot safely clear of controls and bottom nav */}
        <div className="flex justify-center pt-2">
          <AdsterraBanner300x250 />
        </div>
      </div>
    </>
  );
}
