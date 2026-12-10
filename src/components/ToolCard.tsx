import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark } from 'lucide-react';
import type { PropertyToolMeta } from '../data/toolsData';
import { ToolIcon } from './ToolIcon';

interface ToolCardProps {
  tool: PropertyToolMeta;
  bookmarked?: boolean;
  onToggleBookmark?: (slug: string) => void;
}

export function ToolCard({ tool, bookmarked = false, onToggleBookmark }: ToolCardProps) {
  return (
    <article className="group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-6 shadow-[0_2px_10px_rgba(6,78,59,0.04)] hover:shadow-[0_12px_28px_rgba(6,78,59,0.09)] dark:hover:shadow-[0_12px_28px_rgba(0,0,0,0.35)] hover:border-[#064E3B]/30 dark:hover:border-[#C5A059]/40 transition-all duration-200">
      <div>
        {/* Top Row: Soft tinted square icon left, unboxed category + bookmark right (Exact RajToolBox card layout) */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl bg-[#064E3B]/[0.07] dark:bg-[#C5A059]/12 text-[#064E3B] dark:text-[#C5A059] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-[1.03]">
            <ToolIcon name={tool.iconName} className="w-6 h-6" />
          </div>

          <div className="flex items-center gap-2.5 pt-1">
            <span className="text-[11px] font-bold tracking-[0.06em] text-[#064E3B] dark:text-[#C5A059] whitespace-nowrap">
              {tool.categoryShort}
            </span>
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
                className={`p-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#064E3B] dark:focus-visible:ring-[#C5A059] ${
                  bookmarked
                    ? 'text-[#C5A059] bg-[#C5A059]/12'
                    : 'text-[#6A8279] dark:text-[#84A98C] hover:text-[#064E3B] dark:hover:text-[#C5A059] hover:bg-[#064E3B]/5 dark:hover:bg-white/5'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
              </button>
            )}
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="text-[1.125rem] font-bold tracking-tight text-[#172D25] dark:text-[#F3F7F4] group-hover:text-[#064E3B] dark:group-hover:text-[#D9BA7C] transition-colors mb-2 leading-snug">
          <Link to={`/${tool.slug}`} className="focus:outline-none after:absolute after:inset-0 after:content-['']">
            {tool.name}
          </Link>
        </h3>

        <p className="text-sm leading-relaxed text-[#526B61] dark:text-[#A8BEB5] line-clamp-2 mb-5">
          {tool.shortDescription}
        </p>
      </div>

      {/* Bottom Row: Hairline divider, Open Tool -> left, 100% FREE right */}
      <div className="pt-4 border-t border-[#172D25]/8 dark:border-[#84A98C]/12 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#064E3B] dark:text-[#C5A059] whitespace-nowrap">
          Open Tool
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </span>
        <span className="text-[11px] font-semibold tracking-wider text-[#7A9188] dark:text-[#7E998E] whitespace-nowrap">
          100% FREE
        </span>
      </div>
    </article>
  );
}
