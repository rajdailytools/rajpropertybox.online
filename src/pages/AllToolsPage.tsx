import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Bookmark, Filter, Search, SlidersHorizontal, X } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { ToolCard } from '../components/ToolCard';
import { AdsterraBanner160x300, AdsterraBanner300x250 } from '../components/ads/AdsterraUnits';
import { COUNTRIES } from '../data/countries';
import { SITE_CONFIG, TOOL_CATEGORIES } from '../data/siteConfig';
import {
  PROPERTY_TOOLS,
  TOOL_COUNT,
  type PropertyPurpose,
  type ToolType,
} from '../data/toolsData';
import { useBookmarks } from '../hooks/useBookmarks';

type SortMode = 'relevance' | 'newest' | 'alphabetical';

const TOOL_TYPE_LABELS: Record<ToolType, string> = {
  calculator: 'Calculator',
  estimator: 'Estimator',
  converter: 'Converter',
  comparison: 'Comparison',
};

const PURPOSE_LABELS: Record<PropertyPurpose, string> = {
  buying: 'Buying',
  selling: 'Selling',
  renting: 'Renting',
  investing: 'Investing',
  building: 'Building',
  planning: 'Planning',
};

export function AllToolsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const { bookmarks, isBookmarked, toggleBookmark } = useBookmarks();

  const query = searchParams.get('q') ?? '';
  const selectedCategory = searchParams.get('category') ?? 'all';
  const selectedCountry = searchParams.get('country') ?? 'all';
  const selectedType = (searchParams.get('type') ?? 'all') as 'all' | ToolType;
  const selectedPurpose = (searchParams.get('purpose') ?? 'all') as 'all' | PropertyPurpose;
  const onlyPopular = searchParams.get('popular') === '1';
  const onlyRecent = searchParams.get('recent') === '1';
  const onlySaved = searchParams.get('saved') === '1';
  const rawSort = searchParams.get('sort') ?? 'relevance';
  const sortMode: SortMode =
    rawSort === 'alphabetical' || rawSort === 'newest'
      ? rawSort
      : rawSort === 'recent'
      ? 'newest'
      : 'relevance';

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
      if (selectedPurpose !== 'all' && tool.propertyPurpose !== selectedPurpose) return null;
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
          tool.propertyPurpose ?? '',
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
    } else if (sortMode === 'newest') {
      scored.sort((a, b) => b.tool.addedOrder - a.tool.addedOrder);
    } else {
      scored.sort((a, b) => b.score - a.score || a.tool.addedOrder - b.tool.addedOrder);
    }

    return scored.map((x) => x.tool);
  }, [
    query,
    selectedCategory,
    selectedCountry,
    selectedType,
    selectedPurpose,
    onlyPopular,
    onlyRecent,
    onlySaved,
    sortMode,
    bookmarks,
  ]);

  const activeChips: Array<{ key: string; label: string; onRemove: () => void }> = [];
  if (query.trim()) activeChips.push({ key: 'q', label: `Search: "${query.trim()}"`, onRemove: () => updateParam('q', null) });
  if (selectedCategory !== 'all') {
    const cat = TOOL_CATEGORIES.find((c) => c.id === selectedCategory);
    activeChips.push({ key: 'category', label: cat?.shortName ?? selectedCategory, onRemove: () => updateParam('category', null) });
  }
  if (selectedCountry !== 'all') {
    const c = COUNTRIES.find((x) => x.slug === selectedCountry);
    activeChips.push({ key: 'country', label: `${c?.flag ?? ''} ${c?.shortName ?? selectedCountry}`.trim(), onRemove: () => updateParam('country', null) });
  }
  if (selectedType !== 'all') activeChips.push({ key: 'type', label: `Type: ${TOOL_TYPE_LABELS[selectedType]}`, onRemove: () => updateParam('type', null) });
  if (selectedPurpose !== 'all') activeChips.push({ key: 'purpose', label: `Purpose: ${PURPOSE_LABELS[selectedPurpose]}`, onRemove: () => updateParam('purpose', null) });
  if (onlyPopular) activeChips.push({ key: 'popular', label: 'Popular', onRemove: () => updateParam('popular', null) });
  if (onlyRecent) activeChips.push({ key: 'recent', label: 'Recently Added', onRemove: () => updateParam('recent', null) });
  if (onlySaved) activeChips.push({ key: 'saved', label: 'Saved', onRemove: () => updateParam('saved', null) });

  const filterControls = (
    <div className="space-y-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        <label className="block space-y-1">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000]">
            Category
          </span>
          <select
            value={selectedCategory}
            onChange={(e) => updateParam('category', e.target.value)}
            className="w-full rounded-xl bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/30 px-3 py-2.5 text-sm font-medium text-[#071B3D] dark:text-white"
          >
            <option value="all">All Categories ({TOOL_CATEGORIES.length})</option>
            {TOOL_CATEGORIES.map((c) => (
              <option key={c.id} value={c.id}>{c.shortName}</option>
            ))}
          </select>
        </label>

        <label className="block space-y-1">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000]">
            Country
          </span>
          <select
            value={selectedCountry}
            onChange={(e) => updateParam('country', e.target.value)}
            className="w-full rounded-xl bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/30 px-3 py-2.5 text-sm font-medium text-[#071B3D] dark:text-white"
          >
            <option value="all">All Countries ({COUNTRIES.length})</option>
            {COUNTRIES.map((c) => (
              <option key={c.slug} value={c.slug}>{c.flag} {c.name}</option>
            ))}
          </select>
        </label>

        <label className="block space-y-1">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000]">
            Tool Type
          </span>
          <select
            value={selectedType}
            onChange={(e) => updateParam('type', e.target.value)}
            className="w-full rounded-xl bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/30 px-3 py-2.5 text-sm font-medium text-[#071B3D] dark:text-white"
          >
            <option value="all">All Types</option>
            <option value="calculator">Calculator</option>
            <option value="estimator">Estimator</option>
            <option value="converter">Converter</option>
            <option value="comparison">Comparison</option>
          </select>
        </label>

        <label className="block space-y-1">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000]">
            Property Purpose
          </span>
          <select
            value={selectedPurpose}
            onChange={(e) => updateParam('purpose', e.target.value)}
            className="w-full rounded-xl bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/30 px-3 py-2.5 text-sm font-medium text-[#071B3D] dark:text-white"
          >
            <option value="all">All Purposes</option>
            <option value="buying">Buying</option>
            <option value="selling">Selling</option>
            <option value="renting">Renting</option>
            <option value="investing">Investing</option>
            <option value="building">Building</option>
            <option value="planning">Planning</option>
          </select>
        </label>

        <label className="block space-y-1">
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000]">
            Sort By
          </span>
          <select
            value={sortMode}
            onChange={(e) => updateParam('sort', e.target.value === 'relevance' ? null : e.target.value)}
            className="w-full rounded-xl bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/30 px-3 py-2.5 text-sm font-medium text-[#071B3D] dark:text-white"
          >
            <option value="relevance">Relevance</option>
            <option value="newest">Newest</option>
            <option value="alphabetical">Alphabetical (A–Z)</option>
          </select>
        </label>
      </div>

      {/* Quick toggle filters */}
      <div className="flex flex-wrap items-center gap-2 pt-1">
        <button
          type="button"
          onClick={() => updateParam('popular', onlyPopular ? null : '1')}
          className={`px-4 py-1.5 rounded-full text-xs font-extrabold border transition-all ${
            onlyPopular
              ? 'bg-[#00B8FF] text-[#020817] border-[#00B8FF]'
              : 'bg-slate-100 dark:bg-[#071B3D] border-slate-200 dark:border-white/15 text-[#071B3D] dark:text-slate-200 hover:border-[#00B8FF]'
          }`}
        >
          Popular
        </button>
        <button
          type="button"
          onClick={() => updateParam('recent', onlyRecent ? null : '1')}
          className={`px-4 py-1.5 rounded-full text-xs font-extrabold border transition-all ${
            onlyRecent
              ? 'rpb-btn-emerald border-transparent'
              : 'bg-slate-100 dark:bg-[#071B3D] border-slate-200 dark:border-white/15 text-[#071B3D] dark:text-slate-200 hover:border-[#00D68F]'
          }`}
        >
          Recently Added
        </button>
        <button
          type="button"
          onClick={() => updateParam('saved', onlySaved ? null : '1')}
          className={`inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs font-extrabold border transition-all ${
            onlySaved
              ? 'rpb-btn-gold border-transparent'
              : 'bg-slate-100 dark:bg-[#071B3D] border-slate-200 dark:border-white/15 text-[#071B3D] dark:text-slate-200 hover:border-[#FFD000]'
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
        description={`Browse and filter all ${TOOL_COUNT} free online property calculators across ${TOOL_CATEGORIES.length} categories by country, tool type, property purpose, and saved bookmarks.`}
        canonicalPath="/tools"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-7">
        <Breadcrumbs items={[{ label: 'All Tools' }]} />

        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-xs font-extrabold tracking-[0.1em] uppercase text-[#0284C7] dark:text-[#FFD000] mb-1">
              Complete Tool Directory
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#071B3D] dark:text-white">
              All Property &amp; Real Estate Tools ({TOOL_COUNT})
            </h1>
          </div>
          <span className="text-sm font-bold text-slate-600 dark:text-slate-200">
            Showing <strong className="text-[#0284C7] dark:text-[#00F5D4]">{filteredTools.length}</strong> of {TOOL_COUNT} tools
          </span>
        </div>

        {/* Search & Combined Filter Panel */}
        <section className="rounded-3xl rpb-glass border border-[#00B8FF]/35 p-5 space-y-4">
          <div className="flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#0284C7] dark:text-[#00F5D4] absolute left-4 top-1/2 -translate-y-1/2" aria-hidden="true" />
              <input
                type="search"
                value={query}
                onChange={(e) => updateParam('q', e.target.value || null)}
                placeholder="Search property tools, calculators or categories..."
                aria-label="Filter property tools"
                className="w-full rounded-full bg-white dark:bg-[#020817] border border-slate-200 dark:border-[#00B8FF]/35 pl-11 pr-10 py-2.5 text-sm text-[#071B3D] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#FFD000]"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => updateParam('q', null)}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-white"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>

            <button
              type="button"
              onClick={() => setMobileFiltersOpen((prev) => !prev)}
              className="sm:hidden inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full rpb-btn-gold text-sm font-extrabold"
            >
              <SlidersHorizontal className="w-4 h-4" aria-hidden="true" />
              {mobileFiltersOpen ? 'Hide Filters' : 'Filters'}
            </button>
          </div>

          <div className={`${mobileFiltersOpen ? 'block' : 'hidden'} sm:block`}>
            {filterControls}
          </div>

          {activeChips.length > 0 && (
            <div className="pt-3 border-t border-slate-200/70 dark:border-white/10 flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-slate-500 dark:text-slate-300 mr-1">
                <Filter className="w-3.5 h-3.5" aria-hidden="true" />
                Active:
              </span>
              {activeChips.map((chip) => (
                <button
                  key={chip.key}
                  type="button"
                  onClick={chip.onRemove}
                  className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#00B8FF]/15 border border-[#00B8FF]/40 text-xs font-bold text-[#0284C7] dark:text-[#00F5D4] hover:border-[#FFD000]"
                >
                  <span>{chip.label}</span>
                  <X className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              ))}
              <button
                type="button"
                onClick={clearAll}
                className="text-xs font-extrabold text-[#B45309] dark:text-[#FFD000] hover:underline ml-1"
              >
                Clear All
              </button>
            </div>
          )}
        </section>

        {/* Circular 3D Results Grid + Desktop Sidebar Ad */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-7 items-start">
          <div className="xl:col-span-10 space-y-8">
            {filteredTools.length === 0 ? (
              <div className="rounded-3xl rpb-glass border border-[#00B8FF]/30 p-12 text-center space-y-3">
                <p className="text-lg font-extrabold text-[#071B3D] dark:text-white">
                  No property tools match your current filters
                </p>
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Try removing one or more filters or clearing your search query.
                </p>
                <button
                  type="button"
                  onClick={clearAll}
                  className="mt-2 px-6 py-2.5 rounded-full rpb-btn-gold text-sm font-extrabold"
                >
                  Clear All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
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

            <div className="flex justify-center pt-2">
              <AdsterraBanner300x250 />
            </div>
          </div>

          <aside className="hidden xl:flex xl:col-span-2 justify-center sticky top-24">
            <AdsterraBanner160x300 />
          </aside>
        </div>
      </div>
    </>
  );
}
