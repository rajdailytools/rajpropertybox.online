import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Moon, Search, Sun, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import type { ThemeMode } from '../hooks/useTheme';

interface HeaderProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
  onOpenSearch: () => void;
  savedCount: number;
}

const NAV_ITEMS = [
  { label: 'All Tools', to: '/tools' },
  { label: 'Categories', to: '/#categories' },
  { label: 'Guides', to: '/guides' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

export function Header({ theme, onToggleTheme, onOpenSearch, savedCount }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 dark:bg-[#101F1A]/95 backdrop-blur-md border-b border-[#172D25]/10 dark:border-[#84A98C]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-[70px] flex items-center justify-between gap-6">
        {/* Zone 1: Brand Wordmark */}
        <Link
          to="/"
          aria-label="RajPropertyBox Home"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B] dark:focus-visible:ring-[#C5A059] rounded-lg"
        >
          <BrandLogo />
        </Link>

        {/* Zone 2: Desktop Single-line Nav Links */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {NAV_ITEMS.map((item) =>
            item.to.startsWith('/#') ? (
              <Link
                key={item.to}
                to={item.to}
                className="text-sm font-semibold text-[#3C564C] dark:text-[#B9CCC4] hover:text-[#064E3B] dark:hover:text-[#C5A059] transition-colors whitespace-nowrap shrink-0"
              >
                {item.label}
              </Link>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
                    isActive
                      ? 'text-[#064E3B] dark:text-[#C5A059]'
                      : 'text-[#3C564C] dark:text-[#B9CCC4] hover:text-[#064E3B] dark:hover:text-[#C5A059]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        {/* Zone 3: RajToolBox Rounded-Square Action Controls (Search, Theme Toggle, Mobile Menu) */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search property tools and guides"
            className="w-10 h-10 rounded-xl bg-white dark:bg-[#162B24] border border-[#172D25]/12 dark:border-[#84A98C]/20 text-[#064E3B] dark:text-[#C5A059] hover:border-[#064E3B]/40 dark:hover:border-[#C5A059]/50 hover:bg-[#064E3B]/[0.04] dark:hover:bg-white/[0.04] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B] dark:focus-visible:ring-[#C5A059]"
          >
            <Search className="w-[18px] h-[18px]" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="w-10 h-10 rounded-xl bg-white dark:bg-[#162B24] border border-[#172D25]/12 dark:border-[#84A98C]/20 text-[#064E3B] dark:text-[#C5A059] hover:border-[#064E3B]/40 dark:hover:border-[#C5A059]/50 hover:bg-[#064E3B]/[0.04] dark:hover:bg-white/[0.04] inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B] dark:focus-visible:ring-[#C5A059]"
          >
            {theme === 'dark' ? (
              <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-10 h-10 rounded-xl bg-white dark:bg-[#162B24] border border-[#172D25]/12 dark:border-[#84A98C]/20 text-[#172D25] dark:text-[#EEF3F0] hover:border-[#064E3B]/40 dark:hover:border-[#C5A059]/50 inline-flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B] dark:focus-visible:ring-[#C5A059]"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#172D25]/10 dark:border-[#84A98C]/15 bg-white dark:bg-[#13241E]">
          <nav aria-label="Mobile navigation" className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {NAV_ITEMS.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-2.5 rounded-xl text-[15px] font-semibold text-[#172D25] dark:text-[#EEF3F0] hover:bg-[#064E3B]/[0.06] dark:hover:bg-white/[0.06] hover:text-[#064E3B] dark:hover:text-[#C5A059] transition-colors"
              >
                {item.label}
              </Link>
            ))}
            <Link
              to="/tools?saved=1"
              onClick={() => setMobileMenuOpen(false)}
              className="px-3 py-2.5 rounded-xl text-[15px] font-semibold text-[#172D25] dark:text-[#EEF3F0] hover:bg-[#064E3B]/[0.06] dark:hover:bg-white/[0.06] flex items-center justify-between"
            >
              <span>Saved Tools</span>
              <span className="font-numeric text-xs font-bold text-[#064E3B] dark:text-[#C5A059]">
                {savedCount}
              </span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
