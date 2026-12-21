import { Link, useLocation } from 'react-router-dom';
import { Bookmark, Globe2, Home, LayoutGrid, Wrench } from 'lucide-react';
import { useBookmarks } from '../hooks/useBookmarks';

const NAV_ITEMS = [
  { label: 'Home', to: '/', icon: Home, match: (p: string) => p === '/' },
  { label: 'Tools', to: '/tools', icon: Wrench, match: (p: string) => p.startsWith('/tools') },
  {
    label: 'Categories',
    to: '/categories',
    icon: LayoutGrid,
    match: (p: string) => p.startsWith('/categories') || p.startsWith('/category/'),
  },
  {
    label: 'Countries',
    to: '/countries',
    icon: Globe2,
    match: (p: string) => p.startsWith('/countries') || p.startsWith('/country/'),
  },
  { label: 'Saved', to: '/saved', icon: Bookmark, match: (p: string) => p.startsWith('/saved') },
];

export function BottomNav() {
  const { pathname } = useLocation();
  const { bookmarks } = useBookmarks();

  return (
    <nav
      aria-label="Bottom navigation"
      className="fixed bottom-2.5 inset-x-0 z-40 px-2 sm:px-4 pointer-events-none"
    >
      <div className="pointer-events-auto max-w-xl mx-auto rounded-full bg-white/92 dark:bg-[#040D22]/88 backdrop-blur-xl border border-slate-300/70 dark:border-[#00B8FF]/35 shadow-[0_12px_36px_rgba(2,8,23,0.45)] p-1.5 grid grid-cols-5 items-center gap-0.5">
        {NAV_ITEMS.map((item) => {
          const active = item.match(pathname);
          const Icon = item.icon;
          return (
            <Link
              key={item.to}
              to={item.to}
              aria-current={active ? 'page' : undefined}
              className={`relative flex flex-col items-center justify-center gap-0.5 py-2 px-1 rounded-full transition-all duration-200 ${
                active
                  ? 'bg-gradient-to-br from-[#FFE04A] via-[#FFD000] to-[#F59E0B] text-[#020817] shadow-[0_0_20px_rgba(255,208,0,0.55)] font-extrabold'
                  : 'text-slate-600 dark:text-slate-200 hover:text-[#0284C7] dark:hover:text-[#00F5D4] font-semibold'
              }`}
            >
              <span className="relative">
                <Icon className="w-[18px] h-[18px] sm:w-5 sm:h-5" aria-hidden="true" />
                {item.label === 'Saved' && bookmarks.length > 0 && !active && (
                  <span className="absolute -top-1 -right-1.5 w-2 h-2 rounded-full bg-[#F000D8]" />
                )}
              </span>
              <span className="text-[10px] sm:text-[11px] leading-none truncate max-w-full">
                {item.label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
