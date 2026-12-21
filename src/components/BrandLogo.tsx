import { SITE_CONFIG } from '../data/siteConfig';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
}

export function BrandLogo({ size = 'md', showSubtitle = false }: BrandLogoProps) {
  const iconSize =
    size === 'sm' ? 'w-8 h-8' : size === 'lg' ? 'w-12 h-12' : 'w-9 h-9 sm:w-10 sm:h-10';
  const titleSize =
    size === 'sm' ? 'text-[15px]' : size === 'lg' ? 'text-2xl' : 'text-[16px] sm:text-[19px]';

  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 min-w-0 select-none">
      {/* 3D Glowing House/Property Logo */}
      <span
        className={`${iconSize} relative rounded-xl p-[2px] bg-gradient-to-br from-[#FFD000] via-[#F000D8] to-[#00B8FF] shadow-[0_0_18px_rgba(0,184,255,0.45)] shrink-0`}
        aria-hidden="true"
      >
        <span className="w-full h-full rounded-[10px] bg-gradient-to-br from-[#071B3D] to-[#020817] flex items-center justify-center">
          <svg viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-[78%] h-[78%]">
            <defs>
              <linearGradient id="rpbRoof" x1="4" y1="6" x2="36" y2="20" gradientUnits="userSpaceOnUse">
                <stop stopColor="#FFE566" />
                <stop offset="0.55" stopColor="#FFD000" />
                <stop offset="1" stopColor="#F59E0B" />
              </linearGradient>
              <linearGradient id="rpbWalls" x1="10" y1="18" x2="30" y2="35" gradientUnits="userSpaceOnUse">
                <stop stopColor="#00B8FF" />
                <stop offset="1" stopColor="#8B35FF" />
              </linearGradient>
            </defs>
            <path
              d="M5 19.5L20 6L35 19.5"
              stroke="url(#rpbRoof)"
              strokeWidth="3.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M9.5 17.5V33.5H30.5V17.5"
              fill="url(#rpbWalls)"
              fillOpacity="0.32"
              stroke="url(#rpbWalls)"
              strokeWidth="2.8"
              strokeLinejoin="round"
            />
            <path
              d="M16.5 33.5V23.5H23.5V33.5"
              stroke="#00F5D4"
              strokeWidth="2.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="20" cy="17.5" r="2.2" fill="#FFD000" />
          </svg>
        </span>
      </span>

      <span className="flex flex-col leading-none min-w-0">
        <span className={`${titleSize} font-extrabold tracking-tight truncate`}>
          <span className="text-[#071B3D] dark:text-white">{SITE_CONFIG.brandPrefix}</span>
          <span className="text-[#D97706] dark:text-[#FFD000]">{SITE_CONFIG.brandSuffix}</span>
        </span>
        {showSubtitle && (
          <span className="hidden xs:block sm:block text-[7.5px] sm:text-[9px] font-bold tracking-[0.09em] text-slate-600 dark:text-cyan-100/80 uppercase mt-1 truncate">
            {SITE_CONFIG.headerSubtitle}
          </span>
        )}
      </span>
    </span>
  );
}
