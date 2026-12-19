import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Globe2, Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COUNTRIES } from '../data/countries';
import { TOOL_CATEGORIES } from '../data/siteConfig';
import { useCountry } from '../context/CountryContext';
import type { ThemeMode } from '../hooks/useTheme';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
}

const NAV_LINKS = [
  { label: 'All Tools', to: '/tools' },
  { label: 'Countries', to: '/#countries' },
  { label: 'Categories', to: '/#categories' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header({ theme, onToggleTheme, onOpenSearch }: HeaderProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const { selectedCountry } = useCountry();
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
      <header className="sticky top-0 z-40 w-full h-16 bg-white/95 dark:bg-[#0B1220]/95 backdrop-blur-md border-b border-[#1E293B]/10 dark:border-[#60A5FA]/15">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <Link
            to="/"
            className="shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] rounded-lg"
            aria-label="RajPropertyBox home"
          >
            <BrandLogo size="md" />
          </Link>

          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.to === '/tools'
                  ? location.pathname === '/tools'
                  : item.to === location.pathname;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`text-sm font-semibold whitespace-nowrap shrink-0 transition-colors ${
                    isActive
                      ? 'text-[#1E3A8A] dark:text-[#60A5FA]'
                      : 'text-[#475569] dark:text-[#CBD5E1] hover:text-[#1E3A8A] dark:hover:text-[#60A5FA]'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Exact RajToolBox rounded-square action buttons */}
          <div className="flex items-center gap-2 shrink-0">
            {selectedCountry && (
              <Link
                to={`/country/${selectedCountry.slug}/`}
                title={`Active country preference: ${selectedCountry.name}`}
                className="hidden sm:inline-flex items-center gap-1.5 h-10 px-3 rounded-xl border border-[#1E293B]/12 dark:border-[#60A5FA]/20 bg-[#F5F7FC] dark:bg-[#111C31] text-xs font-bold text-[#1E3A8A] dark:text-[#60A5FA] hover:border-[#1E3A8A]/40 transition-colors whitespace-nowrap"
              >
                <span aria-hidden="true">{selectedCountry.flag}</span>
                <span>{selectedCountry.currency}</span>
              </Link>
            )}

            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search property tools"
              className="w-10 h-10 rounded-xl border border-[#1E293B]/12 dark:border-[#60A5FA]/20 bg-white dark:bg-[#111C31] text-[#1E3A8A] dark:text-[#60A5FA] hover:border-[#1E3A8A]/40 dark:hover:border-[#60A5FA]/50 hover:bg-[#F5F7FC] dark:hover:bg-[#16233B] inline-flex items-center justify-center transition-colors shrink-0"
            >
              <Search className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="w-10 h-10 rounded-xl border border-[#1E293B]/12 dark:border-[#60A5FA]/20 bg-white dark:bg-[#111C31] text-[#1E293B] dark:text-[#D4A017] hover:border-[#1E3A8A]/40 dark:hover:border-[#D4A017]/50 hover:bg-[#F5F7FC] dark:hover:bg-[#16233B] inline-flex items-center justify-center transition-colors shrink-0"
            >
              {theme === 'dark' ? (
                <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
              ) : (
                <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              aria-label="Open menu"
              aria-expanded={drawerOpen}
              className="w-10 h-10 rounded-xl border border-[#1E293B]/12 dark:border-[#60A5FA]/20 bg-white dark:bg-[#111C31] text-[#1E293B] dark:text-[#E2E8F0] hover:border-[#1E3A8A]/40 hover:bg-[#F5F7FC] dark:hover:bg-[#16233B] inline-flex items-center justify-center transition-colors shrink-0 lg:hidden"
            >
              <Menu className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile slide-over drawer */}
      {drawerOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation menu"
        >
          <div
            className="fixed inset-0 bg-[#0B1220]/60 backdrop-blur-xs"
            onClick={() => setDrawerOpen(false)}
          />
          <aside className="fixed top-0 right-0 bottom-0 w-full max-w-xs bg-white dark:bg-[#0B1220] border-l border-[#1E293B]/10 dark:border-[#60A5FA]/15 shadow-2xl flex flex-col overflow-y-auto">
            <div className="h-16 px-5 border-b border-[#1E293B]/10 dark:border-[#60A5FA]/15 flex items-center justify-between shrink-0">
              <BrandLogo size="sm" />
              <button
                type="button"
                onClick={() => setDrawerOpen(false)}
                aria-label="Close menu"
                className="w-9 h-9 rounded-xl border border-[#1E293B]/12 dark:border-[#60A5FA]/20 inline-flex items-center justify-center text-[#1E293B] dark:text-[#E2E8F0]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-5 space-y-6">
              <div className="space-y-1">
                <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#1E3A8A] dark:text-[#D4A017] px-3 mb-2">
                  Navigation
                </p>
                {NAV_LINKS.map((item) => (
                  <Link
                    key={item.label}
                    to={item.to}
                    className="block px-3 py-2.5 rounded-xl text-sm font-semibold text-[#1E293B] dark:text-[#F1F5F9] hover:bg-[#F5F7FC] dark:hover:bg-[#111C31]"
                  >
                    {item.label}
                  </Link>
                ))}
              </div>

              <div className="space-y-1">
                <p className="text-[11px] font-bold tracking-[0.08em] uppercase text-[#1E3A8A] dark:text-[#D4A017] px-3 mb-2">
                  Categories
                </p>
                {TOOL_CATEGORIES.map((cat) => (
                  <Link
                    key={cat.id}
                    to={`/tools?category=${cat.id}`}
                    className="block px-3 py-2 rounded-xl text-sm text-[#475569] dark:text-[#94A3B8] hover:text-[#1E3A8A] dark:hover:text-[#60A5FA] hover:bg-[#F5F7FC] dark:hover:bg-[#111C31]"
                  >
                    {cat.name}
                  </Link>
                ))}
              </div>

              <div className="space-y-2">
                <p className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.08em] uppercase text-[#1E3A8A] dark:text-[#D4A017] px-3">
                  <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
                  Countries (10)
                </p>
                <div className="grid grid-cols-2 gap-1.5 px-1">
                  {COUNTRIES.map((c) => (
                    <Link
                      key={c.slug}
                      to={`/country/${c.slug}/`}
                      className="flex items-center gap-2 px-2.5 py-2 rounded-xl text-xs font-semibold text-[#1E293B] dark:text-[#E2E8F0] bg-[#F5F7FC] dark:bg-[#111C31] hover:border-[#1E3A8A]/40 border border-transparent"
                    >
                      <span aria-hidden="true">{c.flag}</span>
                      <span className="truncate">{c.shortName}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </>
  );
}
