import { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Trash2 } from 'lucide-react';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { ToolCard } from '../components/ToolCard';
import { SITE_CONFIG } from '../data/siteConfig';
import { PROPERTY_TOOLS } from '../data/toolsData';
import { useBookmarks } from '../hooks/useBookmarks';

export function SavedToolsPage() {
  const { bookmarks, isBookmarked, toggleBookmark } = useBookmarks();

  const savedTools = useMemo(
    () => PROPERTY_TOOLS.filter((tool) => bookmarks.includes(tool.slug)),
    [bookmarks]
  );

  const handleClearAll = () => {
    try {
      window.localStorage.removeItem('rpb-bookmarked-tools');
      window.dispatchEvent(new Event('rpb-bookmarks-updated'));
    } catch {
      // Fallback via toggling
      savedTools.forEach((t) => toggleBookmark(t.slug));
    }
  };

  return (
    <>
      <SEOHead
        title={`Saved Property Tools — ${SITE_CONFIG.brandName}`}
        description="Access your locally bookmarked property and real estate calculators."
        canonicalPath="/saved"
        noindex
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
        <Breadcrumbs items={[{ label: 'Saved Tools' }]} />

        <header className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.1em] uppercase text-[#B45309] dark:text-[#FFD000]">
              <Bookmark className="w-4 h-4 fill-current" aria-hidden="true" />
              Local Browser Bookmarks
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#071B3D] dark:text-white">
              Saved Tools ({savedTools.length})
            </h1>
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Bookmarks are saved privately inside your browser — no login or account required.
            </p>
          </div>

          {savedTools.length > 0 && (
            <button
              type="button"
              onClick={handleClearAll}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full rpb-glass border border-rose-500/45 text-rose-600 dark:text-rose-300 text-xs font-extrabold hover:bg-rose-500/10 transition-colors self-start sm:self-auto"
            >
              <Trash2 className="w-4 h-4" aria-hidden="true" />
              Clear Saved
            </button>
          )}
        </header>

        {savedTools.length === 0 ? (
          <div className="rounded-3xl rpb-glass border border-[#00B8FF]/35 p-12 text-center space-y-4">
            <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-[#FFD000]/25 to-[#071B3D] border-2 border-[#FFD000]/60 flex items-center justify-center shadow-[0_0_24px_rgba(255,208,0,0.3)]">
              <Bookmark className="w-9 h-9 text-[#FFD000]" aria-hidden="true" />
            </div>
            <h2 className="text-xl font-extrabold text-[#071B3D] dark:text-white">
              No saved calculators yet
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 max-w-md mx-auto">
              Tap the bookmark icon on any property calculator to pin it here for instant access.
            </p>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
              <Link
                to="/tools"
                className="rpb-btn-gold inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold"
              >
                Explore All Tools
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
              <Link
                to="/categories"
                className="px-5 py-3 rounded-full rpb-glass border border-[#00B8FF]/45 text-sm font-bold text-[#071B3D] dark:text-white hover:border-[#FFD000]"
              >
                Browse Categories
              </Link>
            </div>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {savedTools.map((tool) => (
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
      </div>
    </>
  );
}
