import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bookmark, Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { ToolCard } from '../components/ToolCard';
import { AdsterraBanner160x300 } from '../components/ads/AdsterraUnits';
import { COUNTRIES } from '../data/countries';
import { SITE_CONFIG, TOOL_CATEGORIES } from '../data/siteConfig';
import { PROPERTY_TOOLS, TOOL_COUNT, type ToolType } from '../data/toolsData';
import { useBookmarks } from '../hooks/useBookmarks';

type SortMode = 'relevance' | 'alphabetical' | 'recent';

const TOOL_TYPE_LABELS: Record<ToolType, string> = {
  calculator: 'Calculator',
  estimator: 'Estimator',
  converter: 'Converter',
  comparison: 'Comparison',
};

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const { bookmarks, isBookmarked, toggleBookmark } = useBookmarks();

  const query = searchParams.get('q') ?? '';
  const selectedCategory = searchParams.get('category') ?? 'all';
  const selectedCountry = searchParams.get('country') ?? 'all';
  const selectedType = (searchParams.get('type') ?? 'all') as 'all' | ToolType;
  const onlyPopular = searchParams.get('popular') === '1';
  const onlyRecent = searchParams.get('recent') === '1';
  const onlySaved = searchParams.get('saved') === '1';
  const sortMode = (searchParams.get('sort') ?? 'relevance') as SortMode;

  const updateParam = (key: string, value: string | null) => {
    const next = new URLSearchParams(searchParams);
    if (!value || value === 'all' || value === '0') next.delete(key);
    else next.set(key, value);
    setSearchParams(next, { replace: true });
  };

  const clearAll = () => {
    setSearchParams(new URLSearchParams(), { replace: true });
  };

  const filteredTools = useMemo(() => {
    const q = query.trim().toLowerCase();
    const terms = q ? q.split(/\s+/).filter(Boolean) : [];
    const catNameMap = new Map(TOOL_CATEGORIES.map((c) => [c.id, c.name.toLowerCase()]));

    const scored = PROPERTY_TOOLS.map((tool) => {
      if (selectedCategory !== 'all' && tool.categoryId !== selectedCategory) return null;
      if (selectedCountry !== 'all' && !tool.supportedCountries.includes(selectedCountry)) return null;
      if (selectedType !== 'all' && tool.toolType !== selectedType) return null;
      if (onlyPopular && !tool.popular) return null;
      if (onlyRecent && !tool.recentlyAdded) return null;
      if (onlySaved && !bookmarks.includes(tool.slug)) return null;

      let score = tool.popular ? 10 : 0;
      if (tool.featured) score += 6;
      if (terms.length > 0) {
        const hay = [
          tool.name,
          tool.shortDescription,
          tool.categoryShort,
          catNameMap.get(tool.categoryId) ?? '',
          tool.toolType,
          ...tool.keywords,
          ...tool.supportedCountries,
        ]
          .join(' ')
          .toLowerCase();
        if (!terms.every((t) => hay.includes(t))) return null;
        if (tool.name.toLowerCase().includes(q)) score += 50;
        if (tool.keywords.some((k) => k.toLowerCase().includes(q))) score += 25;
      }
      return { tool, score };
    }).filter((x): x is { tool: (typeof PROPERTY_TOOLS)[number]; score: number } => x !== null);

    if (sortMode === 'alphabetical') {
      scored.sort((a, b) => a.tool.name.localeCompare(b.tool.name));
    } else if (sortMode === 'recent') {
      scored.sort((a, b) => b.tool.addedOrder - a.tool.addedOrder);
    } else {
      scored.sort((a, b) => b.score - a.score || a.tool.addedOrder - b.tool.addedOrder);
    }

    return scored.map((x) => x.tool);
  }, [query, selectedCategory, selectedCountry, selectedType, onlyPopular, onlyRecent, onlySaved, sortMode, bookmarks]);

  const activeChips: Array<{ key: string; label: string; onRemove: () => void }> = [];
  if (query.trim()) activeChips.push({ key: 'q', label: `Search: "${query.trim()}"`, onRemove: () => updateParam('q', null) });
  if (selectedCategory !== 'all') {
    const cat = TOOL_CATEGORIES.find((c) => c.id === selectedCategory);
    activeChips.push({ key: 'category', label: cat?.name ?? selectedCategory, onRemove: () => updateParam('category', null) });
  }
  if (selectedCountry !== 'all') {
    const c = COUNTRIES.find((x) => x.slug === selectedCountry);
    activeChips.push({ key: 'country', label: `${c?.flag ?? ''} ${c?.shortName ?? selectedCountry}`.trim(), onRemove: () => updateParam('country', null) });
  }
  if (selectedType !== 'all') activeChips.push({ key: 'type', label: `Type: ${TOOL_TYPE_LABELS[selectedType]}`, onRemove: () => updateParam('type', null) });
  if (onlyPopular) activeChips.push({ key: 'popular', label: 'Popular', onRemove: () => updateParam('popular', null) });
  if (onlyRecent) activeChips.push({ key: 'recent', label: 'Recently Added', onRemove: () => updateParam('recent', null) });
  if (onlySaved) activeChips.push({ key: 'saved', label: 'Saved', onRemove: () => updateParam('saved', null) });

  const filterControls = (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <label className="block space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
            Category
          </span>
          <select
            value={selectedCategory}
            onChange={(e) => updateParam('category', e.target.value)}
            className="w-full rounded-xl bg-[#F5F7FC] dark:bg-[#0B1220] border border-[#1E293B]/15 dark:border-[#60A5FA]/25 px-3 py-2.5 text-sm font-medium text-[#1E293B] dark:text-[#F1F5F9]"
          >
            <option value="all">All Categories (5)</option>
            {TOOL_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.name}</option>
            ))}
          </select>
        </label>

        <label className="block space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
            Country
          </span>
          <select
            value={selectedCountry}
            onChange={(e) => updateParam('country', e.target.value)}
            className="w-full rounded-xl bg-[#F5F7FC] dark:bg-[#0B1220] border border-[#1E293B]/15 dark:border-[#60A5FA]/25 px-3 py-2.5 text-sm font-medium text-[#1E293B] dark:text-[#F1F5F9]"
          >
            <option value="all">All Countries (10)</option>
            {COUNTRIES.map((c) => (
              <option key={c.slug} value={c.slug}>{c.flag} {c.name}</option>
            ))}
          </select>
        </label>

        <label className="block space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
            Tool Type
          </span>
          <select
            value={selectedType}
            onChange={(e) => updateParam('type', e.target.value)}
            className="w-full rounded-xl bg-[#F5F7FC] dark:bg-[#0B1220] border border-[#1E293B]/15 dark:border-[#60A5FA]/25 px-3 py-2.5 text-sm font-medium text-[#1E293B] dark:text-[#F1F5F9]"
          >
            <option value="all">All Types</option>
            <option value="calculator">Calculator</option>
            <option value="estimator">Estimator</option>
            <option value="converter">Converter</option>
            <option value="comparison">Comparison</option>
          </select>
        </label>

        <label className="block space-y-1">
          <span className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
            Sort By
          </span>
          <select
            value={sortMode}
            onChange={(e) => updateParam('sort', e.target.value === 'relevance' ? null : e.target.value)}
            className="w-full rounded-xl bg-[#F5F7FC] dark:bg-[#0B1220] border border-[#1E293B]/15 dark:border-[#60A5FA]/25 px-3 py-2.5 text-sm font-medium text-[#1E293B] dark:text-[#F1F5F9]"
          >
            <option value="relevance">Relevance</option>
            <option value="alphabetical">Alphabetical (A–Z)</option>
            <option value="recent">Recently Added</option>
          </select>
        </label>
      </div>

      {/* Quick toggle filters */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => updateParam('popular', onlyPopular ? null : '1')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
            onlyPopular
              ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
              : 'bg-white dark:bg-[#0B1220] border-[#1E293B]/15 dark:border-[#60A5FA]/20 text-[#475569] dark:text-[#CBD5E1] hover:border-[#1E3A8A]/40'
          }`}
        >
          Popular
        </button>
        <button
          type="button"
          onClick={() => updateParam('recent', onlyRecent ? null : '1')}
          className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
            onlyRecent
              ? 'bg-[#15803D] text-white border-[#15803D]'
              : 'bg-white dark:bg-[#0B1220] border-[#1E293B]/15 dark:border-[#60A5FA]/20 text-[#475569] dark:text-[#CBD5E1] hover:border-[#15803D]/40'
          }`}
        >
          Recently Added
        </button>
        <button
          type="button"
          onClick={() => updateParam('saved', onlySaved ? null : '1')}
          className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
            onlySaved
              ? 'bg-[#D4A017] text-[#172554] border-[#D4A017]'
              : 'bg-white dark:bg-[#0B1220] border-[#1E293B]/15 dark:border-[#60A5FA]/20 text-[#475569] dark:text-[#CBD5E1] hover:border-[#D4A017]/60'
          }`}
        >
          <Bookmark className="w-3.5 h-3.5" aria-hidden="true" />
          Saved ({bookmarks.length})
        </button>
      </div>
    </div>
  );

  return (
    <>
      <SEOHead
        title={`All ${TOOL_COUNT} Property & Real Estate Calculators — ${SITE_CONFIG.brandName}`}
        description={`Browse and filter all ${TOOL_COUNT} free online property calculators by country, category, tool type, popularity, and saved bookmarks.`}
        canonicalPath="/tools"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-7">
        <Breadcrumbs items={[{ label: 'All Tools' }]} />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold tracking-[0.08em] uppercase text-[#1E3A8A] dark:text-[#D4A017] mb-1">
              Complete Tool Directory
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172554] dark:text-[#F8FAFC]">
              All Property &amp; Real Estate Tools ({TOOL_COUNT})
            </h1>
          </div>
          <span className="text-sm font-semibold text-[#475569] dark:text-[#CBD5E1]">
            Showing <strong className="text-[#1E3A8A] dark:text-[#60A5FA]">{filteredTools.length}</strong> of {TOOL_COUNT} tools
          </span>
        </div>

        {/* Search & Combined Filter Panel */}
        <section className="rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#1E3A8A] dark:text-[#60A5FA] absolute left-3.5 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => updateParam('q', e.target.value || null)}
                placeholder="Filter by tool name, keyword, category, or country..."
                aria-label="Filter property tools"
                className="w-full rounded-xl bg-[#F5F7FC] dark:bg-[#0B1220] border border-[#1E293B]/15 dark:border-[#60A5FA]/25 pl-10 pr-9 py-2.5 text-sm text-[#1E293B] dark:text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none focus:border-[#1E3A8A] focus:ring-2 focus:ring-[#1E3A8A]/15"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => updateParam('q', null)}
                  aria-label="Clear search"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#64748B] hover:text-[#1E293B] dark:hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="sm:hidden inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-bold"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              {mobileFiltersOpen ? 'Hide Filters' : 'Filters'}
            </button>
          </div>

          <div className={`${mobileFiltersOpen ? 'block' : 'hidden'} sm:block`}>
            {filterControls}
          </div>

          {/* Active removable filter chips */}
          {activeChips.length > 0 && (
            <div className="pt-3 border-t border-[#1E293B]/8 dark:border-[#60A5FA]/12 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#64748B] dark:text-[#94A3B8] mr-1">
                <Filter className="w-3.5 h-3.5" aria-hidden="true" />
                Active:
              </span>
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#1E3A8A]/[0.08] dark:bg-[#60A5FA]/15 text-xs font-semibold text-[#1E3A8A] dark:text-[#93C5FD] hover:bg-[#1E3A8A]/15"
                >
                  <span>{chip.label}</span>
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-bold text-[#B45309] dark:text-[#D4A017] hover:underline ml-1"
              >
                Clear All
              </button>
            </div>
          )}
        </section>

        {/* Results Grid + Desktop Sidebar Ad */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-start">
          <div className="xl:col-span-10">
            {filteredTools.length === 0 ? (
              <div className="rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-12 text-center space-y-3">
                <p className="text-lg font-bold text-[#172554] dark:text-[#F8FAFC]">
                  No property tools match your current filters
                </p>
                <p className="text-sm text-[#64748B] dark:text-[#94A3B8]">
                  Try removing one or more filters or clearing your search query.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-2 px-5 py-2.5 rounded-xl bg-[#1E3A8A] text-white text-sm font-bold hover:bg-[#172554]"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredTools.map((tool) => (
                  <ToolCard
                    key={tool.slug}
                    tool={tool}
                    bookmarked={isBookmarked(tool.slug)}
                    onToggleBookmark={toggleBookmark}
                  />
                ))}
              </div>
            )}
          </div>

          <aside className="hidden xl:flex xl:col-span-2 justify-center sticky top-24">
            <AdsterraBanner160x300 />
          </aside>
        </div>
      </div>
    </>
  );
}
