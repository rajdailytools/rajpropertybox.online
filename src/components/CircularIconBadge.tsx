import { NEON_ACCENT_STYLES, type NeonAccent } from '../data/siteConfig';
import { ToolIcon } from './ToolIcon';

interface CircularIconBadgeProps {
  iconName: string;
  accent?: NeonAccent;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  active?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: { outer: 'w-12 h-12 p-[2px]', inner: 'p-2.5', icon: 'w-5 h-5' },
  md: { outer: 'w-16 h-16 p-[2.5px]', inner: 'p-3.5', icon: 'w-7 h-7' },
  lg: { outer: 'w-24 h-24 p-[3px]', inner: 'p-5', icon: 'w-10 h-10' },
  xl: { outer: 'w-28 h-28 sm:w-32 sm:h-32 p-[3px]', inner: 'p-6', icon: 'w-11 h-11 sm:w-12 sm:h-12' },
};

/**
 * Signature 3D circular glowing icon orb used consistently across
 * the category carousel, Categories page, Category pages, Country pages,
 * Featured/Popular/Recent tool displays, and Tool Detail headers.
 */
export function CircularIconBadge({
  iconName,
  accent = 'blue',
  size = 'md',
  active = false,
  className = '',
}: CircularIconBadgeProps) {
  const style = NEON_ACCENT_STYLES[accent] ?? NEON_ACCENT_STYLES.blue;
  const dims = SIZE_MAP[size];

  return (
    <div
      className={`rounded-full bg-gradient-to-br ${style.ring} ${dims.outer} ${
        active ? style.activeGlow : style.glowShadow
      } transition-all duration-300 shrink-0 ${className}`}
    >
      <div
        className={`w-full h-full rounded-full ${style.orbBg} rpb-orb-3d flex items-center justify-center ${dims.inner}`}
      >
        <ToolIcon
          name={iconName}
          className={`${dims.icon} ${style.iconColor} drop-shadow-[0_4px_10px_rgba(0,0,0,0.45)] transition-transform duration-300 group-hover:scale-110`}
        />
      </div>
    </div>
  );
}
