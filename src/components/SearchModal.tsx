import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Globe2, Search, X } from 'lucide-react';
import { PROPERTY_TOOLS, getToolsByCategory } from '../data/toolsData';
import { COUNTRIES } from '../data/countries';
import { TOOL_CATEGORIES, type NeonAccent } from '../data/siteConfig';
import { CircularIconBadge } from './CircularIconBadge';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const SUGGESTED_SEARCHES = [
  'Mortgage Calculator',
  'Home Loan EMI',
  'Rental Yield',
  'Stamp Duty',
  'Cap Rate',
  'LTV Ratio',
  'Acre to Hectare',
  'Renovation Cost',
];

interface SearchResultItem {
  id: string;
  kind: 'tool' | 'category' | 'country';
  title: string;
  subtitle: string;
  badge: string;
  to: string;
  iconName?: string;
  accent?: NeonAccent;
  flag?: string;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      window.setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  const results = useMemo<SearchResultItem[]>(() => {
    const q = query.trim().toLowerCase();
    const categoryNameMap = new Map(TOOL_CATEGORIES.map((c) => [c.id, c.name.toLowerCase()]));

    if (!q) {
      return PROPERTY_TOOLS.filter((t) => t.popular)
        .slice(0, 6)
        .map((tool) => ({
          id: `tool-${tool.slug}`,
          kind: 'tool' as const,
          title: tool.name,
          subtitle: tool.shortDescription,
          badge: tool.categoryShort,
          to: `/${tool.slug}`,
          iconName: tool.iconName,
          accent: tool.accent ?? 'blue',
        }));
    }

    const terms = q.split(/\s+/).filter(Boolean);

    const matchedCategories: SearchResultItem[] = TOOL_CATEGORIES.filter((cat) => {
      const hay = [cat.name, cat.shortName, cat.shortLabel, cat.description]
        .join(' ')
        .toLowerCase();
      return terms.every((term) => hay.includes(term));
    })
      .slice(0, 3)
      .map((cat) => ({
        id: `cat-${cat.slug}`,
        kind: 'category' as const,
        title: cat.name,
        subtitle: `${getToolsByCategory(cat.slug).length} tools • ${cat.description}`,
        badge: 'CATEGORY',
        to: `/category/${cat.slug}/`,
        iconName: cat.iconName,
        accent: cat.accent,
      }));

    const matchedCountries: SearchResultItem[] = COUNTRIES.filter((c) => {
      const haystack = [c.name, c.shortName, c.currency, c.currencyLabel, ...c.keywords]
        .join(' ')
        .toLowerCase();
      return terms.every((term) => haystack.includes(term));
    })
      .slice(0, 3)
      .map((c) => ({
        id: `country-${c.slug}`,
        kind: 'country' as const,
        title: `${c.name} Property Tools`,
        subtitle: `Default currency ${c.currencyLabel} • ${c.defaultAreaUnit === 'sqm' ? 'Metric (sq m)' : 'sq ft'}`,
        badge: 'COUNTRY',
        to: `/country/${c.slug}/`,
        flag: c.flag,
      }));

    const matchedTools: SearchResultItem[] = PROPERTY_TOOLS.map((tool) => {
      const catName = categoryNameMap.get(tool.categoryId) ?? '';
      const haystack = [
        tool.name,
        tool.shortDescription,
        tool.categoryShort,
        catName,
        tool.toolType,
        tool.propertyPurpose ?? '',
        ...tool.keywords,
        ...tool.supportedCountries,
      ]
        .join(' ')
        .toLowerCase();

      const allMatch = terms.every((term) => haystack.includes(term));
      if (!allMatch) return null;

      let score = 0;
      const lowerName = tool.name.toLowerCase();
      if (lowerName === q) score += 100;
      else if (lowerName.startsWith(q)) score += 60;
      else if (lowerName.includes(q)) score += 40;
      if (tool.keywords.some((k) => k.toLowerCase().includes(q))) score += 25;
      if (catName.includes(q)) score += 15;
      if (tool.popular) score += 5;
      return { tool, score };
    })
      .filter((item): item is { tool: (typeof PROPERTY_TOOLS)[number]; score: number } => item !== null)
      .sort((a, b) => b.score - a.score)
      .slice(0, 9)
      .map(({ tool }) => ({
        id: `tool-${tool.slug}`,
        kind: 'tool' as const,
        title: tool.name,
        subtitle: tool.shortDescription,
        badge: tool.categoryShort,
        to: `/${tool.slug}`,
        iconName: tool.iconName,
        accent: tool.accent ?? 'blue',
      }));

    return [...matchedCategories, ...matchedCountries, ...matchedTools];
  }, [query]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length > 0 ? (prev + 1) % results.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) => (results.length > 0 ? (prev - 1 + results.length) % results.length : 0));
      } else if (e.key === 'Enter' && results[activeIndex]) {
        e.preventDefault();
        navigate(results[activeIndex].to);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, results, activeIndex, navigate, onClose]);

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-10 sm:pt-20 px-3 sm:px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Global property tool search"
    >
      <div className="fixed inset-0 bg-[#020817]/75 backdrop-blur-sm" onClick={onClose} />

      <div className="relative w-full max-w-2xl rounded-3xl bg-white dark:bg-[#06132B] border border-slate-200 dark:border-[#00B8FF]/40 shadow-[0_24px_60px_rgba(2,8,23,0.65)] overflow-hidden">
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-slate-200/80 dark:border-[#00B8FF]/20">
          <Search className="w-5 h-5 text-[#0284C7] dark:text-[#00F5D4] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search property tools, calculators, categories, or countries..."
            aria-label="Search property tools, calculators, categories, or countries"
            className="w-full bg-transparent text-sm sm:text-base text-[#071B3D] dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="p-1.5 rounded-full text-slate-400 hover:text-[#071B3D] dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="px-2.5 py-1 rounded-full text-xs font-bold border border-slate-200 dark:border-[#00B8FF]/30 text-slate-600 dark:text-slate-200 hover:border-[#FFD000]"
          >
            Esc
          </button>
        </div>

        {/* Quick suggestions */}
        {!query && (
          <div className="px-4 sm:px-5 py-3 border-b border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-[#020817]/60">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000] mb-2">
              Suggested Searches
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="px-3 py-1 rounded-full text-xs font-bold bg-white dark:bg-[#071B3D] border border-slate-200 dark:border-[#00B8FF]/30 text-[#071B3D] dark:text-[#00F5D4] hover:border-[#FFD000] transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="max-h-[60vh] overflow-y-auto p-2 sm:p-3">
          <div className="px-3 py-1.5 text-[11px] font-extrabold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {query ? `${results.length} matching result${results.length === 1 ? '' : 's'}` : 'Popular Calculators'}
          </div>

          {results.length === 0 ? (
            <div className="px-5 py-10 text-center space-y-2">
              <p className="text-sm font-bold text-[#071B3D] dark:text-white">
                No tools, categories, or countries found for &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Try searching for EMI, mortgage, yield, cap rate, stamp duty, land area, renovation, or a country name.
              </p>
            </div>
          ) : (
            <ul role="listbox" className="space-y-1">
              {results.map((item, idx) => {
                const active = idx === activeIndex;
                return (
                  <li key={item.id} role="option" aria-selected={active}>
                    <button
                      type="button"
                      onMouseEnter={() => setActiveIndex(idx)}
                      onClick={() => {
                        navigate(item.to);
                        onClose();
                      }}
                      className={`group w-full text-left flex items-center gap-3 px-3 py-2.5 rounded-2xl transition-colors ${
                        active
                          ? 'bg-[#00B8FF]/12 dark:bg-[#00B8FF]/18'
                          : 'hover:bg-slate-100 dark:hover:bg-white/5'
                      }`}
                    >
                      {item.kind === 'country' ? (
                        <span className="w-12 h-12 rounded-full bg-gradient-to-br from-[#00B8FF]/30 to-[#071B3D] border border-[#00B8FF]/50 flex items-center justify-center shrink-0 text-xl">
                          {item.flag ?? <Globe2 className="w-5 h-5 text-[#00F5D4]" />}
                        </span>
                      ) : (
                        <CircularIconBadge
                          iconName={item.iconName ?? 'Calculator'}
                          accent={item.accent ?? 'blue'}
                          size="sm"
                        />
                      )}
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-extrabold text-[#071B3D] dark:text-white truncate">
                            {item.title}
                          </span>
                          <span className="text-[10px] font-extrabold tracking-wider text-[#B45309] dark:text-[#FFD000] shrink-0">
                            {item.badge}
                          </span>
                        </div>
                        <p className="text-xs text-slate-500 dark:text-slate-300 truncate">
                          {item.subtitle}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#0284C7] dark:text-[#00F5D4] shrink-0" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="px-4 sm:px-5 py-2.5 border-t border-slate-200/80 dark:border-white/10 bg-slate-50/80 dark:bg-[#020817]/60 flex items-center justify-between gap-2 text-[11px] text-slate-500 dark:text-slate-400">
          <span className="hidden sm:inline">Use ↑ ↓ arrows and Enter to open</span>
          <button
            type="button"
            onClick={() => {
              const target = query ? `/tools?q=${encodeURIComponent(query)}` : '/tools';
              navigate(target);
              onClose();
            }}
            className="font-extrabold text-[#0284C7] dark:text-[#FFD000] hover:underline ml-auto"
          >
            Open full tool directory →
          </button>
        </div>
      </div>
    </div>
  );
}
