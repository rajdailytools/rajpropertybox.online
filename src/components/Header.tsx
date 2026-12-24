import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { BookOpen, Heart, LayoutGrid, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { GUIDE_CATEGORIES } from '../data/guidesData';
import { TOOL_CATEGORIES } from '../data/siteConfig';
import { useBookmarks } from '../hooks/useBookmarks';
import type { ThemeMode } from '../hooks/useTheme';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

const DESKTOP_LINKS = [
  { label: 'Home', to: '/', match: (p: string) => p === '/' },
  { label: 'Tools', to: '/tools', match: (p: string) => p.startsWith('/tools') },
  {
    label: 'Categories',
    to: '/categories',
    match: (p: string) => p.startsWith('/categories') || p.startsWith('/category/'),
  },
  { label: 'Guides', to: '/guides/', match: (p: string) => p.startsWith('/guides') },
  {
    label: 'About',
    to: '/about/',
    match: (p: string) => p.startsWith('/about'),
  },
  { label: 'Saved Tools', to: '/saved', match: (p: string) => p.startsWith('/saved') },
];

export function Header({ theme, onToggleTheme, onOpenSearch }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { bookmarks } = useBookmarks();
  const location = useLocation();

  useEffect(() => {
    setDrawerOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (!drawerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen]);

  return (
    <>
      <header className="sticky top-0 z-40 w-full h-16 bg-white/90 dark:bg-[#020817]/88 backdrop-blur-xl border-b border-slate-200/80 dark:border-[#00B8FF]/22 shadow-[0_6px_28px_rgba(2,8,23,0.12)] dark:shadow-[0_8px_32px_rgba(2,8,23,0.65)]">
        <div className="max-w-7xl mx-auto h-full px-3 sm:px-6 lg:px-8 flex items-center justify-between gap-2">
          {/* Left: Hamburger + 3D House Logo + Brand Name & Subtitle */}
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl border border-slate-200 dark:border-white/15 bg-slate-100/70 dark:bg-[#071B3D]/70 text-[#071B3D] dark:text-white hover:border-[#00B8FF] inline-flex items-center justify-center transition-colors shrink-0"
            >
              <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>

            <Link
              to="/"
              className="min-w-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B8FF] rounded-lg"
              aria-label="RajPropertyBox home"
            >
              <BrandLogo size="md" showSubtitle />
            </Link>
          </div>

          {/* Center desktop navigation — Exact 6 requested items */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-5 xl:gap-6 shrink-0">
            {DESKTOP_LINKS.map((item) => {
              const active = item.match(location.pathname);
              return (
                <Link
                  key={item.to}
                  to={item.to}
                  aria-current={active ? 'page' : undefined}
                  className={`text-sm font-bold whitespace-nowrap transition-colors ${
                    active
                      ? 'text-[#0284C7] dark:text-[#FFD000]'
                      : 'text-slate-700 dark:text-slate-200 hover:text-[#00B8FF]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Right: Search, Favourite, Light/Dark Toggle (always visible on 320px+) */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search property tools and guides"
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200 dark:border-[#00B8FF]/30 bg-slate-100/70 dark:bg-[#071B3D]/80 text-[#071B3D] dark:text-white hover:border-[#00B8FF] hover:shadow-[0_0_14px_rgba(0,184,255,0.4)] inline-flex items-center justify-center transition-all shrink-0"
            >
              <Search className="w-[17px] h-[17px]" aria-hidden="true" />
            </button>

            <Link
              to="/saved"
              aria-label={`Saved property tools (${bookmarks.length})`}
              className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full border border-slate-200 dark:border-[#8B35FF]/40 bg-slate-100/70 dark:bg-[#071B3D]/80 text-[#071B3D] dark:text-white hover:border-[#F000D8] hover:shadow-[0_0_14px_rgba(240,0,216,0.4)] inline-flex items-center justify-center transition-all shrink-0"
            >
              <Heart
                className={`w-[17px] h-[17px] ${bookmarks.length > 0 ? 'fill-[#F000D8] text-[#F000D8]' : ''}`}
                aria-hidden="true"
              />
              {bookmarks.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#F000D8] text-white text-[9px] font-extrabold flex items-center justify-center leading-none">
                  {bookmarks.length > 9 ? '9+' : bookmarks.length}
                </span>
              )}
            </Link>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-2 border-[#FFD000]/80 bg-gradient-to-br from-[#FFD000]/25 to-[#071B3D]/90 dark:from-[#FFD000]/25 dark:to-[#020817] text-[#B45309] dark:text-[#FFD000] shadow-[0_0_16px_rgba(255,208,0,0.35)] hover:shadow-[0_0_24px_rgba(255,208,0,0.6)] inline-flex items-center justify-center transition-all shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-[17px] h-[17px]" aria-hidden="true" />
              ) : (
                <Moon className="w-[17px] h-[17px]" aria-hidden="true" />
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Slide-over Navigation Drawer */}
      {drawerOpen && (
        <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <div
            className="fixed inset-0 bg-[#020817]/75 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="fixed top-0 left-0 bottom-0 w-full max-w-[300px] bg-white dark:bg-[#040D22] border-r border-slate-200 dark:border-[#00B8FF]/25 shadow-2xl flex flex-col overflow-y-auto">
            <div className="h-16 px-4 border-b border-slate-200 dark:border-[#00B8FF]/20 flex items-center justify-between shrink-0">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close navigation menu"
                className="w-9 h-9 rounded-xl border border-slate-200 dark:border-white/15 inline-flex items-center justify-center text-[#071B3D] dark:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-6 pb-8">
              <div className="space-y-1">
                <p className="text-[11px] font-extrabold tracking-[0.08em] uppercase text-[#0284C7] dark:text-[#FFD000] px-3 mb-2">
                  Platform
                </p>
                {[
                  { label: 'Home', to: '/' },
                  { label: 'Tools', to: '/tools' },
                  { label: 'Categories', to: '/categories' },
                  { label: 'Guides', to: '/guides/' },
                  { label: 'About', to: '/about/' },
                  { label: 'About Founder', to: '/about-founder/' },
                  { label: 'Contact', to: '/contact/' },
                  { label: `Saved Tools (${bookmarks.length})`, to: '/saved' },
                ].map((item) => (
                  <Link
                    key={item.to}
                    to={item.to}
                    className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#0F172A] dark:text-white hover:bg-[#00B8FF]/12 hover:text-[#0284C7] dark:hover:text-[#00F5D4]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="space-y-1">
                <p className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-[0.08em] uppercase text-[#0284C7] dark:text-[#FFD000] px-3 mb-2">
                  <BookOpen className="w-3.5 h-3.5" aria-hidden="true" />
                  Property Guide Topics
                </p>
                {GUIDE_CATEGORIES.map((gc) => (
                  <Link
                    key={gc.id}
                    to={`/guides/?topic=${gc.id}`}
                    className="block px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-[#00D68F]/12 hover:text-[#0284C7] dark:hover:text-[#00F5D4]"
                  >
                    {gc.name}
                  </Link>
                ))}
              </div>

              <div className="space-y-1">
                <p className="flex items-center gap-1.5 text-[11px] font-extrabold tracking-[0.08em] uppercase text-[#0284C7] dark:text-[#FFD000] px-3 mb-2">
                  <LayoutGrid className="w-3.5 h-3.5" aria-hidden="true" />
                  15 Tool Categories
                </p>
                {TOOL_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.slug}
                    to={`/category/${cat.slug}/`}
                    className="block px-3 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-[#8B35FF]/12 hover:text-[#0284C7] dark:hover:text-[#00F5D4]"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
