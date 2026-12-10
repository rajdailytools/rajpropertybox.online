import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search, X } from 'lucide-react';
import { PROPERTY_TOOLS } from '../data/toolsData';
import { PROPERTY_ARTICLES } from '../data/articlesData';
import { TOOL_CATEGORIES } from '../data/siteConfig';
import { ToolIcon } from './ToolIcon';

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
}

export function SearchModal({ open, onClose }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const timer = window.setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [open, onClose]);

  const normalized = query.trim().toLowerCase();

  const matchingTools = useMemo(() => {
    if (!normalized) return PROPERTY_TOOLS.slice(0, 6);
    return PROPERTY_TOOLS.filter(
      (t) =>
        t.name.toLowerCase().includes(normalized) ||
        t.shortDescription.toLowerCase().includes(normalized) ||
        t.categoryShort.toLowerCase().includes(normalized)
    ).slice(0, 8);
  }, [normalized]);

  const matchingArticles = useMemo(() => {
    if (!normalized) return PROPERTY_ARTICLES.slice(0, 4);
    return PROPERTY_ARTICLES.filter(
      (a) =>
        a.title.toLowerCase().includes(normalized) ||
        a.category.toLowerCase().includes(normalized) ||
        a.intro.toLowerCase().includes(normalized)
    ).slice(0, 6);
  }, [normalized]);

  const matchingCategories = useMemo(() => {
    if (!normalized) return [];
    return TOOL_CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(normalized) ||
        c.description.toLowerCase().includes(normalized)
    );
  }, [normalized]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Search RajPropertyBox tools and guides"
      className="fixed inset-0 z-50 bg-[#101F1A]/60 backdrop-blur-xs flex items-start justify-center p-4 sm:pt-20"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/12 dark:border-[#84A98C]/20 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Row */}
        <div className="flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[#172D25]/10 dark:border-[#84A98C]/15">
          <Search className="w-5 h-5 text-[#064E3B] dark:text-[#C5A059] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search 18 calculators, 8 categories, or 30 property guides..."
            className="w-full bg-transparent text-sm sm:text-base text-[#172D25] dark:text-[#F3F7F4] placeholder:text-[#7A9188] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-1.5 rounded-lg text-[#526B61] dark:text-[#A8BEB5] hover:bg-[#064E3B]/5 dark:hover:bg-white/5"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Results Body */}
        <div className="max-h-[70vh] overflow-y-auto p-4 sm:p-5 space-y-5">
          {matchingCategories.length > 0 && (
            <div>
              <div className="text-[11px] font-bold tracking-wider uppercase text-[#064E3B] dark:text-[#C5A059] mb-2">
                Categories
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {matchingCategories.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/category/${cat.id}`}
                    onClick={onClose}
                    className="flex items-center gap-2.5 p-2.5 rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] hover:bg-[#064E3B]/[0.07] dark:hover:bg-white/[0.06] transition-colors"
                  >
                    <ToolIcon name={cat.iconName} className="w-4 h-4 text-[#064E3B] dark:text-[#C5A059]" />
                    <span className="text-sm font-semibold text-[#172D25] dark:text-[#EEF3F0]">
                      {cat.name}
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#064E3B] dark:text-[#C5A059] mb-2">
              {normalized ? `Property Calculators (${matchingTools.length})` : 'Popular Calculators'}
            </div>
            {matchingTools.length > 0 ? (
              <div className="space-y-1.5">
                {matchingTools.map((tool) => (
                  <Link
                    key={tool.slug}
                    to={`/${tool.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-[#F7F8F5] dark:hover:bg-[#101F1A] transition-colors group"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-9 h-9 rounded-lg bg-[#064E3B]/[0.07] dark:bg-[#C5A059]/12 text-[#064E3B] dark:text-[#C5A059] flex items-center justify-center shrink-0">
                        <ToolIcon name={tool.iconName} className="w-4 h-4" />
                      </span>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-[#172D25] dark:text-[#F3F7F4] truncate">
                          {tool.name}
                        </div>
                        <div className="text-xs text-[#647D73] dark:text-[#9BB3A9] truncate">
                          {tool.shortDescription}
                        </div>
                      </div>
                    </div>
                    <ArrowRight className="w-4 h-4 text-[#84A98C] group-hover:text-[#064E3B] dark:group-hover:text-[#C5A059] shrink-0" />
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#647D73] dark:text-[#9BB3A9] py-2">
                No calculators match &ldquo;{query}&rdquo;.
              </p>
            )}
          </div>

          <div>
            <div className="text-[11px] font-bold tracking-wider uppercase text-[#064E3B] dark:text-[#C5A059] mb-2">
              {normalized ? `Real Estate Guides (${matchingArticles.length})` : 'Featured Guides'}
            </div>
            {matchingArticles.length > 0 ? (
              <div className="space-y-1.5">
                {matchingArticles.map((article) => (
                  <Link
                    key={article.slug}
                    to={`/guides/${article.slug}`}
                    onClick={onClose}
                    className="flex items-center justify-between gap-3 p-2.5 rounded-xl hover:bg-[#F7F8F5] dark:hover:bg-[#101F1A] transition-colors"
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <BookOpen className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                      <span className="text-sm font-medium text-[#172D25] dark:text-[#EEF3F0] truncate">
                        {article.title}
                      </span>
                    </div>
                    <span className="text-xs text-[#647D73] dark:text-[#8CA39A] whitespace-nowrap">
                      {article.readTime}
                    </span>
                  </Link>
                ))}
              </div>
            ) : (
              <p className="text-sm text-[#647D73] dark:text-[#9BB3A9] py-2">
                No guides match &ldquo;{query}&rdquo;.
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
