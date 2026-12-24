import { ArrowUpRight, Globe2 } from 'lucide-react';
import { RAJTOOLBOX_NETWORK_SITES } from '../data/networkSites';
import { NEON_ACCENT_STYLES, SITE_CONFIG } from '../data/siteConfig';
import { CircularIconBadge } from './CircularIconBadge';

interface NetworkSectionProps {
  id?: string;
  compact?: boolean;
}

/**
 * Displays all 26 official websites of the RajToolBox Network.
 * Uses clean verified icons and typography (no fake logos).
 * RajYouTubeBox intentionally omits a hyperlink because no verified URL is configured.
 */
export function NetworkSection({ id = 'network', compact = false }: NetworkSectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="rounded-3xl rpb-glass border border-[#00B8FF]/35 p-5 sm:p-8 space-y-6"
    >
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div className="space-y-1.5 max-w-2xl">
          <p className="inline-flex items-center gap-1.5 text-xs font-extrabold tracking-[0.1em] uppercase text-[#0284C7] dark:text-[#FFD000]">
            <Globe2 className="w-4 h-4" aria-hidden="true" />
            {SITE_CONFIG.network}
          </p>
          <h2
            id={`${id}-heading`}
            className="text-xl sm:text-3xl font-extrabold tracking-tight text-[#071B3D] dark:text-white"
          >
            Explore the RajToolBox Network
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
            Discover all {RAJTOOLBOX_NETWORK_SITES.length} specialized online tool platforms built
            under the{' '}
            <a
              href={SITE_CONFIG.networkUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-[#0284C7] dark:text-[#00F5D4] hover:underline"
            >
              RajToolBox Network
            </a>
            .
          </p>
        </div>

        <a
          href={SITE_CONFIG.networkUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="rpb-btn-gold inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full text-xs sm:text-sm font-extrabold shrink-0 self-start sm:self-auto"
        >
          Visit Parent Network
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>

      <div
        className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 ${
          compact ? 'xl:grid-cols-4' : 'xl:grid-cols-4'
        } gap-3.5 sm:gap-4`}
      >
        {RAJTOOLBOX_NETWORK_SITES.map((site) => {
          const style = NEON_ACCENT_STYLES[site.accent];

          const cardInner = (
            <div className="flex items-start gap-3 h-full">
              <CircularIconBadge
                iconName={site.iconName}
                accent={site.accent}
                size="sm"
                active={site.isCurrent}
              />
              <div className="min-w-0 flex-1 flex flex-col h-full">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="text-sm font-extrabold text-[#071B3D] dark:text-white leading-snug group-hover:text-[#0284C7] dark:group-hover:text-[#00F5D4] transition-colors truncate">
                    {site.name}
                  </h3>
                  {site.url ? (
                    <ArrowUpRight
                      className="w-4 h-4 text-slate-400 group-hover:text-[#FFD000] shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  ) : null}
                </div>
                <p className="text-xs leading-relaxed text-slate-600 dark:text-slate-300 mt-1 line-clamp-2 flex-1">
                  {site.description}
                </p>
                <div className="mt-2 flex items-center gap-2 text-[10px] font-bold uppercase tracking-wider">
                  {site.isCurrent ? (
                    <span className="text-[#B45309] dark:text-[#FFD000]">Current Website</span>
                  ) : site.url ? (
                    <span className="text-[#0284C7] dark:text-[#00F5D4]">Open Website</span>
                  ) : (
                    <span className="text-slate-500 dark:text-slate-400">
                      {site.note ?? 'Link pending'}
                    </span>
                  )}
                </div>
              </div>
            </div>
          );

          if (!site.url) {
            return (
              <div
                key={site.id}
                className={`rounded-2xl rpb-glass border border-dashed ${style.border} p-4 opacity-85`}
              >
                {cardInner}
              </div>
            );
          }

          if (site.isCurrent) {
            return (
              <a
                key={site.id}
                href={site.url}
                className={`group block rounded-2xl rpb-glass border-2 border-[#FFD000]/80 shadow-[0_0_22px_rgba(255,208,0,0.28)] p-4 transition-all duration-200 hover:-translate-y-0.5`}
              >
                {cardInner}
              </a>
            );
          }

          return (
            <a
              key={site.id}
              href={site.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group block rounded-2xl rpb-glass border ${style.border} p-4 hover:shadow-[0_0_22px_rgba(0,184,255,0.26)] transition-all duration-200 hover:-translate-y-0.5`}
            >
              {cardInner}
            </a>
          );
        })}
      </div>
    </section>
  );
}
