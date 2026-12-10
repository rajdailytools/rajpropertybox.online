import { SITE_CONFIG } from '../data/siteConfig';

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ size = 'md' }: BrandLogoProps) {
  const boxClass =
    size === 'sm'
      ? 'w-8 h-8 rounded-lg'
      : size === 'lg'
        ? 'w-11 h-11 rounded-xl'
        : 'w-9 h-9 rounded-xl';

  const textClass =
    size === 'sm'
      ? 'text-lg'
      : size === 'lg'
        ? 'text-2xl'
        : 'text-[1.2rem]';

  return (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`${boxClass} inline-flex items-center justify-center bg-[#064E3B] shadow-sm ring-1 ring-[#C5A059]/30 shrink-0`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 36 36"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-[68%] h-[68%]"
        >
          {/* Architectural roof outline in warm gold */}
          <path
            d="M4.5 17.5L18 6.5L31.5 17.5"
            stroke="#C5A059"
            strokeWidth="2.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Main architectural facade outline in crisp white */}
          <path
            d="M9 15.2V29.5H27V15.2"
            stroke="#FFFFFF"
            strokeWidth="2.3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          {/* Elevated architectural doorway & precision grid line in gold */}
          <path
            d="M14.5 29.5V21.5H21.5V29.5"
            stroke="#C5A059"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <path
            d="M15 15.5H21"
            stroke="#84A98C"
            strokeWidth="2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      <span className={`${textClass} font-extrabold tracking-tight leading-none`}>
        <span className="text-[#172D25] dark:text-[#F3F7F4]">{SITE_CONFIG.brandPrefix}</span>
        <span className="text-[#064E3B] dark:text-[#C5A059]">{SITE_CONFIG.brandSuffix}</span>
      </span>
    </span>
  );
}
