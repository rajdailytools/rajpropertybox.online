import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import { NEON_ACCENT_STYLES } from '../data/siteConfig';
import type { PropertyToolMeta } from '../data/toolsData';
import { CircularIconBadge } from './CircularIconBadge';

interface ToolCardProps {
  tool: PropertyToolMeta;
  bookmarked?: boolean;
  onToggleBookmark?: (slug: string) => void;
  /** 'circle' = circular 3D icon orb card (category/directory consistency); 'pill' = horizontal neon strip matching Featured Tools */
  variant?: 'circle' | 'pill';
}

export function ToolCard({
  tool,
  bookmarked = false,
  onToggleBookmark,
  variant = 'circle',
}: ToolCardProps) {
  const accent = tool.accent ?? 'blue';
  const style = NEON_ACCENT_STYLES[accent];

  if (variant === 'pill') {
    return (
      <article
        className={`group relative overflow-hidden flex items-center gap-3.5 rounded-full rpb-glass border ${style.border} p-2.5 pr-4 ${style.glowShadow} transition-all duration-200 hover:-translate-y-0.5`}
      >
        <div
          aria-hidden="true"
          className={`pointer-events-none hidden dark:block absolute inset-0 bg-gradient-to-r ${style.cardGradient} opacity-90`}
        />
        <div className="relative z-10">
          <CircularIconBadge iconName={tool.iconName} accent={accent} size="sm" />
        </div>
        <div className="relative z-10 min-w-0 flex-1">
          <h3 className="text-sm font-extrabold text-[#071B3D] dark:text-white leading-tight line-clamp-2 group-hover:text-[#0284C7] dark:group-hover:text-[#00F5D4] transition-colors">
            <Link to={`/${tool.slug}`} className="focus:outline-none after:absolute after:inset-0 after:content-['']">
              {tool.name}
            </Link>
          </h3>
        </div>
        {onToggleBookmark && (
          <button
            type="button"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleBookmark(tool.slug);
            }}
            aria-label={bookmarked ? `Remove ${tool.name} from saved` : `Save ${tool.name}`}
            aria-pressed={bookmarked}
            className="relative z-20 p-1 text-slate-400 hover:text-[#FFD000] transition-colors shrink-0"
          >
            <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-[#FFD000] text-[#FFD000]' : ''}`} />
          </button>
        )}
        <span className="relative z-10 w-8 h-8 rounded-full rpb-btn-gold flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:translate-x-0.5">
          <ArrowRight className="w-4 h-4" aria-hidden="true" />
        </span>
      </article>
    );
  }

  return (
    <article
      className={`group relative flex flex-col items-center text-center rounded-3xl rpb-glass border ${style.border} p-5 ${style.glowShadow} transition-all duration-250 hover:-translate-y-1`}
    >
      {onToggleBookmark && (
        <button
          type="button"
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            onToggleBookmark(tool.slug);
          }}
          aria-label={bookmarked ? `Remove ${tool.name} from saved tools` : `Save ${tool.name}`}
          aria-pressed={bookmarked}
          className={`absolute top-3 right-3 z-10 w-8 h-8 rounded-full flex items-center justify-center border transition-colors ${
            bookmarked
              ? 'bg-[#FFD000]/20 border-[#FFD000] text-[#B45309] dark:text-[#FFD000]'
              : 'bg-slate-100/80 dark:bg-[#071B3D]/80 border-slate-200 dark:border-white/15 text-slate-500 dark:text-slate-300 hover:border-[#FFD000]'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${bookmarked ? 'fill-current' : ''}`} />
        </button>
      )}

      <div className="mb-3.5 mt-1">
        <CircularIconBadge iconName={tool.iconName} accent={accent} size="lg" />
      </div>

      <span className={`text-[10px] font-extrabold tracking-[0.09em] uppercase mb-1.5 ${style.pillText}`}>
        {tool.categoryShort}
      </span>

      <h3 className="text-sm sm:text-[15px] font-extrabold text-[#071B3D] dark:text-white leading-snug mb-1.5 group-hover:text-[#0284C7] dark:group-hover:text-[#00F5D4] transition-colors">
        <Link to={`/${tool.slug}`} className="focus:outline-none after:absolute after:inset-0 after:content-['']">
          {tool.name}
        </Link>
      </h3>

      <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 line-clamp-2 mb-4 flex-1">
        {tool.shortDescription}
      </p>

      <span className="inline-flex items-center gap-1.5 text-xs font-extrabold text-[#B45309] dark:text-[#FFD000]">
        Open Tool
        <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
      </span>
    </article>
  );
}
