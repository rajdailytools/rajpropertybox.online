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
    <article className="group relative flex flex-col justify-between rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-6 shadow-[0_2px_10px_rgba(30,58,138,0.04)] hover:shadow-[0_12px_28px_rgba(30,58,138,0.10)] dark:hover:shadow-[0_12px_28px_rgba(0,0,0,0.4)] hover:border-[#1E3A8A]/35 dark:hover:border-[#60A5FA]/45 transition-all duration-200">
      <div>
        {/* Exact RajToolBox card anatomy: soft square icon left, unboxed category + bookmark right */}
        <div className="flex items-start justify-between gap-3 mb-5">
          <div className="w-12 h-12 rounded-xl bg-[#1E3A8A]/[0.08] dark:bg-[#60A5FA]/15 text-[#1E3A8A] dark:text-[#60A5FA] flex items-center justify-center shrink-0 transition-transform duration-200 group-hover:scale-[1.03]">
            <ToolIcon name={tool.iconName} className="w-6 h-6" />
          </div>

          <div className="flex items-center gap-2 pt-1">
            <span className="text-[11px] font-bold tracking-[0.06em] text-[#1E3A8A] dark:text-[#D4A017] whitespace-nowrap">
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
                className={`relative z-10 p-1.5 rounded-lg transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E3A8A] dark:focus-visible:ring-[#D4A017] ${
                  bookmarked
                    ? 'text-[#D4A017] bg-[#D4A017]/12'
                    : 'text-[#64748B] dark:text-[#94A3B8] hover:text-[#1E3A8A] dark:hover:text-[#D4A017] hover:bg-[#1E3A8A]/5 dark:hover:bg-white/5'
                }`}
              >
                <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-current' : ''}`} />
              </button>
            )}
          </div>
        </div>

        <h3 className="text-[1.075rem] font-bold tracking-tight text-[#1E293B] dark:text-[#F8FAFC] group-hover:text-[#1E3A8A] dark:group-hover:text-[#60A5FA] transition-colors mb-2 leading-snug">
          <Link to={`/${tool.slug}`} className="focus:outline-none after:absolute after:inset-0 after:content-['']">
            {tool.name}
          </Link>
        </h3>

        <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8] line-clamp-2 mb-5">
          {tool.shortDescription}
        </p>
      </div>

      <div className="pt-4 border-t border-[#1E293B]/8 dark:border-[#60A5FA]/12 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E3A8A] dark:text-[#60A5FA] whitespace-nowrap">
          Open Tool
          <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
        </span>
        <span className="text-[11px] font-semibold tracking-wider text-[#15803D] dark:text-[#4ADE80] whitespace-nowrap">
          100% FREE
        </span>
      </div>
    </article>
  );
}
