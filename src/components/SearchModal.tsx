import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowRight, Globe2, Search, X } from 'lucide-react';
import { PROPERTY_TOOLS } from '../data/toolsData';
import { COUNTRIES } from '../data/countries';
import { TOOL_CATEGORIES } from '../data/siteConfig';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

const SUGGESTED_SEARCHES = [
  'Mortgage Calculator',
  'Home Loan EMI',
  'Rental Yield',
  'Stamp Duty',
  'Land Area',
  'Sq Ft to Sq M',
  'Construction Cost',
  'Rent vs Buy',
];

interface SearchResultItem {
  id: string;
  kind: 'tool' | 'country';
  title: string;
  subtitle: string;
  badge: string;
  to: string;
  iconName?: string;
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
        }));
    }

    const terms = q.split(/\s+/).filter(Boolean);

    const matchedTools = PROPERTY_TOOLS.map((tool) => {
      const catName = categoryNameMap.get(tool.categoryId) ?? '';
      const haystack = [
        tool.name,
        tool.shortDescription,
        tool.categoryShort,
        catName,
        tool.toolType,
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
      .slice(0, 8)
      .map(({ tool }) => ({
        id: `tool-${tool.slug}`,
        kind: 'tool' as const,
        title: tool.name,
        subtitle: tool.shortDescription,
        badge: tool.categoryShort,
        to: `/${tool.slug}`,
        iconName: tool.iconName,
      }));

    const matchedCountries = COUNTRIES.filter((c) => {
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

    return [...matchedCountries, ...matchedTools];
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
      className="fixed inset-0 z-50 flex items-start justify-center pt-12 sm:pt-20 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Global property tool search"
    >
      <div className="fixed inset-0 bg-[#0B1220]/65 backdrop-blur-xs" onClick={onClose} />

      <div className="relative w-full max-w-2xl rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/15 dark:border-[#60A5FA]/25 shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[#1E293B]/10 dark:border-[#60A5FA]/15">
          <Search className="w-5 h-5 text-[#1E3A8A] dark:text-[#60A5FA] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search calculators, keywords, categories, or countries..."
            aria-label="Search calculators, keywords, categories, or countries"
            className="w-full bg-transparent text-sm sm:text-base text-[#1E293B] dark:text-[#F8FAFC] placeholder:text-[#64748B] focus:outline-none"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              aria-label="Clear search"
              className="p-1.5 rounded-lg text-[#64748B] hover:text-[#1E293B] dark:hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="px-2.5 py-1 rounded-lg text-xs font-semibold border border-[#1E293B]/15 dark:border-[#60A5FA]/20 text-[#475569] dark:text-[#CBD5E1] hover:bg-[#F5F7FC] dark:hover:bg-[#16233B]"
          >
            Esc
          </button>
        </div>

        {/* Quick suggestions */}
        {!query && (
          <div className="px-4 sm:px-5 py-3 border-b border-[#1E293B]/8 dark:border-[#60A5FA]/12 bg-[#F5F7FC] dark:bg-[#0E172A]">
            <p className="text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8] mb-2">
              Suggested Searches
            </p>
            <div className="flex flex-wrap gap-1.5">
              {SUGGESTED_SEARCHES.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => setQuery(term)}
                  className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-white dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/20 text-[#1E3A8A] dark:text-[#93C5FD] hover:border-[#1E3A8A]/40 transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          </div>
        )}

        <div className="max-h-[60vh] overflow-y-auto p-2 sm:p-3">
          <div className="px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
            {query ? `${results.length} matching result${results.length === 1 ? '' : 's'}` : 'Popular Calculators'}
          </div>

          {results.length === 0 ? (
            <div className="px-5 py-10 text-center space-y-2">
              <p className="text-sm font-semibold text-[#1E293B] dark:text-[#F1F5F9]">
                No tools found for &ldquo;{query}&rdquo;
              </p>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                Try searching for EMI, mortgage, yield, stamp duty, land area, construction, or a country name.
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
                      className={`w-full text-left flex items-center gap-3.5 px-3 py-2.5 rounded-xl transition-colors ${
                        active
                          ? 'bg-[#1E3A8A]/[0.08] dark:bg-[#60A5FA]/15'
                          : 'hover:bg-[#F5F7FC] dark:hover:bg-[#16233B]'
                      }`}
                    >
                      <span className="w-10 h-10 rounded-xl bg-[#1E3A8A]/[0.08] dark:bg-[#60A5FA]/15 text-[#1E3A8A] dark:text-[#60A5FA] flex items-center justify-center shrink-0 text-lg">
                        {item.kind === 'country' ? (
                          <span aria-hidden="true">{item.flag ?? <Globe2 className="w-5 h-5" />}</span>
                        ) : (
                          <ToolIcon name={item.iconName ?? 'Calculator'} className="w-5 h-5" />
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-2">
                          <span className="text-sm font-bold text-[#1E293B] dark:text-[#F8FAFC] truncate">
                            {item.title}
                          </span>
                          <span className="text-[10px] font-bold tracking-wider text-[#1E3A8A] dark:text-[#D4A017] shrink-0">
                            {item.badge}
                          </span>
                        </div>
                        <p className="text-xs text-[#64748B] dark:text-[#94A3B8] truncate">
                          {item.subtitle}
                        </p>
                      </div>
                      <ArrowRight className="w-4 h-4 text-[#64748B] shrink-0" aria-hidden="true" />
                    </button>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="px-4 sm:px-5 py-2.5 border-t border-[#1E293B]/8 dark:border-[#60A5FA]/12 bg-[#F5F7FC] dark:bg-[#0E172A] flex items-center justify-between text-[11px] text-[#64748B] dark:text-[#94A3B8]">
          <span>Use ↑ ↓ arrows and Enter to open</span>
          <button
            type="button"
            onClick={() => {
              const target = query ? `/tools?q=${encodeURIComponent(query)}` : '/tools';
              navigate(target);
              onClose();
            }}
            className="font-semibold text-[#1E3A8A] dark:text-[#60A5FA] hover:underline"
          >
            Open full tool directory →
          </button>
        </div>
      </div>
    </div>
  );
}
