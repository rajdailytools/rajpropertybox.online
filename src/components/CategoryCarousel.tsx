import { useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { NEON_ACCENT_STYLES, TOOL_CATEGORIES } from '../data/siteConfig';
import { getToolsByCategory } from '../data/toolsData';
import { CircularIconBadge } from './CircularIconBadge';

/**
 * Slow, smooth, auto-scrolling circular 3D category carousel.
 * - Pauses automatically on hover and touch interaction
 * - Supports manual left/right arrows, pagination dots, and touch swipe
 * - Highlights the active/center category with larger scale & stronger glow
 */
export function CategoryCarousel() {
  const popularCategories = useMemo(
    () => TOOL_CATEGORIES.filter((c) => c.popularOnHome),
    []
  );
  const [activeIndex, setActiveIndex] = useState(2); // Center highlight
  const [paused, setPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const count = popularCategories.length;

  useEffect(() => {
    if (paused) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % count);
    }, 3400);
    return () => window.clearInterval(timer);
  }, [paused, count]);

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const card = el.querySelector(`[data-cat-idx="${activeIndex}"]`) as HTMLElement | null;
    if (card) {
      const targetLeft = card.offsetLeft - el.clientWidth / 2 + card.clientWidth / 2;
      el.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, [activeIndex]);

  const prev = () => setActiveIndex((i) => (i - 1 + count) % count);
  const next = () => setActiveIndex((i) => (i + 1) % count);

  return (
    <div
      className="relative"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={() => setPaused(true)}
      onTouchEnd={() => window.setTimeout(() => setPaused(false), 2600)}
    >
      {/* Left Arrow */}
      <button
        type="button"
        onClick={prev}
        aria-label="Previous category"
        className="hidden sm:inline-flex absolute -left-2 lg:-left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 dark:bg-[#071B3D]/95 border border-[#00B8FF]/55 text-[#0284C7] dark:text-[#00F5D4] shadow-[0_0_20px_rgba(0,184,255,0.4)] hover:scale-105 items-center justify-center transition-all"
      >
        <ChevronLeft className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Right Arrow */}
      <button
        type="button"
        onClick={next}
        aria-label="Next category"
        className="hidden sm:inline-flex absolute -right-2 lg:-right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white/90 dark:bg-[#071B3D]/95 border border-[#00B8FF]/55 text-[#0284C7] dark:text-[#00F5D4] shadow-[0_0_20px_rgba(0,184,255,0.4)] hover:scale-105 items-center justify-center transition-all"
      >
        <ChevronRight className="w-5 h-5" aria-hidden="true" />
      </button>

      {/* Horizontal swipeable track */}
      <div
        ref={trackRef}
        className="flex items-center gap-4 sm:gap-6 overflow-x-auto rpb-no-scrollbar snap-x snap-mandatory py-5 px-4 sm:px-10 scroll-smooth"
      >
        {popularCategories.map((cat, idx) => {
          const isActive = idx === activeIndex;
          const style = NEON_ACCENT_STYLES[cat.accent];
          const toolCount = getToolsByCategory(cat.slug).length;

          return (
            <Link
              key={cat.slug}
              data-cat-idx={idx}
              to={`/category/${cat.slug}/`}
              onFocus={() => setActiveIndex(idx)}
              className={`group snap-center shrink-0 flex flex-col items-center justify-center text-center rounded-full p-[3px] bg-gradient-to-br ${style.ring} transition-all duration-500 ${
                isActive
                  ? `w-[158px] h-[158px] sm:w-[196px] sm:h-[196px] scale-105 ${style.activeGlow}`
                  : `w-[138px] h-[138px] sm:w-[168px] sm:h-[168px] opacity-90 hover:opacity-100 hover:scale-[1.03] ${style.glowShadow}`
              }`}
            >
              <div className={`w-full h-full rounded-full ${style.orbBg} rpb-orb-3d flex flex-col items-center justify-center px-3 py-2 gap-1.5`}>
                <CircularIconBadge
                  iconName={cat.iconName}
                  accent={cat.accent}
                  size="sm"
                  active={isActive}
                  className="shadow-none"
                />
                <span className="text-[11px] sm:text-xs font-extrabold text-white leading-tight line-clamp-2">
                  {cat.shortName}
                </span>
                <span className="text-[10px] font-bold text-[#FFD000]">
                  {toolCount} {toolCount === 1 ? 'Tool' : 'Tools'}
                </span>
              </div>
            </Link>
          );
        })}
      </div>

      {/* Pagination indicator dots */}
      <div className="flex items-center justify-center gap-1.5 mt-2">
        {popularCategories.map((cat, idx) => (
          <button
            key={cat.slug}
            type="button"
            onClick={() => setActiveIndex(idx)}
            aria-label={`Focus ${cat.name}`}
            className={`h-2 rounded-full transition-all ${
              idx === activeIndex
                ? 'w-6 bg-[#FFD000] shadow-[0_0_10px_rgba(255,208,0,0.75)]'
                : 'w-2 bg-slate-400/50 dark:bg-white/30 hover:bg-[#00B8FF]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
