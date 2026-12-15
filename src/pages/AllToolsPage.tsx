import { useMemo, useState } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import { Bookmark, Search } from 'lucide-react';
import { PROPERTY_TOOLS } from '../data/toolsData';
import { getCategoryById, SITE_CONFIG, TOOL_CATEGORIES } from '../data/siteConfig';
import { ToolCard } from '../components/ToolCard';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { useBookmarks } from '../hooks/useBookmarks';
import { AdsterraBanner160x300 } from '../components/ads/AdsterraUnits';
import { NotFoundPage } from './NotFoundPage';

export function AllToolsPage() {
  const { categoryId } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const { bookmarks, isBookmarked, toggleBookmark } = useBookmarks();

  const initialQuery = searchParams.get('q') ?? '';
  const initialSaved = searchParams.get('saved') === '1';

  const [query, setQuery] = useState(initialQuery);
  const [onlySaved, setOnlySaved] = useState(initialSaved);

  const activeCategory = categoryId ? getCategoryById(categoryId) : undefined;
  if (categoryId && !activeCategory) {
    return <NotFoundPage />;
  }

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROPERTY_TOOLS.filter((tool) => {
      if (categoryId && tool.categoryId !== categoryId) return false;
      if (onlySaved && !bookmarks.includes(tool.slug)) return false;
      if (!q) return true;
      return (
        tool.name.toLowerCase().includes(q) ||
        tool.shortDescription.toLowerCase().includes(q) ||
        tool.categoryShort.toLowerCase().includes(q)
      );
    });
  }, [categoryId, onlySaved, bookmarks, query]);

  const pageTitle = activeCategory
    ? `${activeCategory.name} – Free Real Estate Calculators | RajPropertyBox`
    : 'All 18 Real Estate & Property Calculators | RajPropertyBox';

  const pageDesc = activeCategory
    ? activeCategory.description
    : 'Browse all 18 free client-side real estate calculators: Home Loan EMI, Property Value, Stamp Duty, Registration Cost, Carpet Area, Land Converter, Rental Yield, and Construction Cost.';

  const canonicalPath = activeCategory ? `/category/${activeCategory.id}` : '/tools';

  return (
    <>
      <SEOHead
        title={pageTitle}
        description={pageDesc}
        canonicalPath={canonicalPath}
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'WebPage',
          name: activeCategory ? activeCategory.name : 'All Property Calculators',
          description: pageDesc,
          url: `${SITE_CONFIG.domain}${canonicalPath}`,
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <Breadcrumbs
          items={
            activeCategory
              ? [
                  { label: 'Home', to: '/' },
                  { label: 'All Tools', to: '/tools' },
                  { label: activeCategory.name },
                ]
              : [{ label: 'Home', to: '/' }, { label: 'All Tools' }]
          }
        />

        <div className="mb-8">
          <p className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#064E3B] dark:text-[#C5A059] mb-1.5">
            {activeCategory ? activeCategory.shortLabel : 'COMPLETE TOOL DIRECTORY'}
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172D25] dark:text-[#F3F7F4] mb-3">
            {activeCategory ? activeCategory.name : 'All 18 Real Estate & Property Calculators'}
          </h1>
          <p className="text-sm sm:text-base text-[#4F685E] dark:text-[#B1C5BC] max-w-3xl">
            {pageDesc}
          </p>
        </div>

        {/* Search & Saved Filter Bar */}
        <div className="flex flex-col sm:flex-row gap-3 mb-6">
          <div className="relative flex-1">
            <Search
              className="w-4 h-4 text-[#064E3B] dark:text-[#C5A059] absolute left-4 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => {
                setQuery(e.target.value);
                const next = new URLSearchParams(searchParams);
                if (e.target.value.trim()) next.set('q', e.target.value.trim());
                else next.delete('q');
                setSearchParams(next, { replace: true });
              }}
              placeholder="Filter property calculators by name or keyword..."
              className="w-full rounded-xl bg-white dark:bg-[#162B24] border border-[#172D25]/12 dark:border-[#84A98C]/20 pl-10 pr-4 py-3 text-sm text-[#172D25] dark:text-[#F3F7F4] placeholder:text-[#7A9188] focus:outline-none focus:border-[#064E3B] dark:focus:border-[#C5A059]"
            />
          </div>

          <button
            type="button"
            onClick={() => setOnlySaved((prev) => !prev)}
            aria-pressed={onlySaved}
            className={`inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold border transition-colors whitespace-nowrap ${
              onlySaved
                ? 'bg-[#064E3B] text-white border-[#064E3B]'
                : 'bg-white dark:bg-[#162B24] border-[#172D25]/12 dark:border-[#84A98C]/20 text-[#172D25] dark:text-[#EEF3F0]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${onlySaved ? 'fill-current' : ''}`} />
            Saved Tools ({bookmarks.length})
          </button>
        </div>

        {/* Category Navigation Bar */}
        <div className="flex flex-wrap items-center gap-2 mb-8">
          <Link
            to="/tools"
            className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
              !activeCategory
                ? 'bg-[#064E3B] text-white border-[#064E3B]'
                : 'bg-white dark:bg-[#162B24] border-[#172D25]/10 dark:border-[#84A98C]/15 text-[#455E54] dark:text-[#B9CCC4] hover:border-[#064E3B]/40'
            }`}
          >
            All ({PROPERTY_TOOLS.length})
          </Link>
          {TOOL_CATEGORIES.map((cat) => (
            <Link
              key={cat.id}
              to={`/category/${cat.id}`}
              className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                activeCategory?.id === cat.id
                  ? 'bg-[#064E3B] text-white border-[#064E3B]'
                  : 'bg-white dark:bg-[#162B24] border-[#172D25]/10 dark:border-[#84A98C]/15 text-[#455E54] dark:text-[#B9CCC4] hover:border-[#064E3B]/40'
              }`}
            >
              {cat.name}
            </Link>
          ))}
        </div>

        {/* Results Grid + Desktop-only 160x300 Sidebar */}
        {filteredTools.length > 0 ? (
          <div className="flex flex-col xl:flex-row xl:items-start gap-8">
            <div className="flex-1 min-w-0 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTools.map((tool) => (
                <ToolCard
                  key={tool.slug}
                  tool={tool}
                  bookmarked={isBookmarked(tool.slug)}
                  onToggleBookmark={toggleBookmark}
                />
              ))}
            </div>
            {filteredTools.length >= 3 && (
              <aside
                aria-label="Sidebar advertisement"
                className="hidden xl:block w-[180px] shrink-0"
              >
                <div className="sticky top-24">
                  <AdsterraBanner160x300 />
                </div>
              </aside>
            )}
          </div>
        ) : (
          <div className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-10 text-center space-y-3">
            <p className="text-base font-bold text-[#172D25] dark:text-[#F3F7F4]">
              No matching property calculators found
            </p>
            <p className="text-sm text-[#526B61] dark:text-[#A4B9B0]">
              Try clearing your search keyword or turning off the Saved Tools filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setOnlySaved(false);
              }}
              className="px-5 py-2.5 rounded-xl bg-[#064E3B] text-white text-sm font-semibold hover:bg-[#053E2F] transition-colors"
            >
              Show All Calculators
            </button>
          </div>
        )}
      </div>
    </>
  );
}
