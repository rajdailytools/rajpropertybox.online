import { useEffect, useMemo, useRef, useState } from 'react';

export interface AdsterraBannerConfig {
  id: string;
  key: string;
  format: 'iframe';
  width: number;
  height: number;
  scriptUrl: string;
  label: string;
}

export const ADSTERRA_BANNERS = {
  banner160x300: {
    id: 'adsterra-160x300',
    key: '9b45cc6f69cf2aca5a0927087618d920',
    format: 'iframe',
    width: 160,
    height: 300,
    scriptUrl: 'https://bicea.org/22/9b45cc6f69cf2aca5a0927087618d920',
    label: 'Adsterra 160x300 Banner',
  },
  banner160x600: {
    id: 'adsterra-160x600',
    key: '68d7d1b02ab9c6bc74307fd162c82ed7',
    format: 'iframe',
    width: 160,
    height: 600,
    scriptUrl: 'https://bicea.org/22/68d7d1b02ab9c6bc74307fd162c82ed7',
    label: 'Adsterra 160x600 Banner',
  },
  banner300x250: {
    id: 'adsterra-300x250',
    key: 'b890a91da089546becbe4d1d0cdf7264',
    format: 'iframe',
    width: 300,
    height: 250,
    scriptUrl: 'https://bicea.org/22/b890a91da089546becbe4d1d0cdf7264',
    label: 'Adsterra 300x250 Banner',
  },
  banner320x50: {
    id: 'adsterra-320x50',
    key: 'ef005cf18517569f82668dc2c4a354f3',
    format: 'iframe',
    width: 320,
    height: 50,
    scriptUrl: 'https://bicea.org/22/ef005cf18517569f82668dc2c4a354f3',
    label: 'Adsterra 320x50 Banner',
  },
} as const satisfies Record<string, AdsterraBannerConfig>;

export const ADSTERRA_NATIVE = {
  containerId: 'container-61178dfcfa6b2b505dd00439ab129459',
  scriptUrl: 'https://bicea.org/21/61178dfcfa6b2b505dd00439ab129459',
  scriptMarker: 'adsterra-native-61178dfcfa6b2b505dd00439ab129459',
} as const;

function useMediaQuery(query: string | undefined): boolean {
  const [matches, setMatches] = useState<boolean>(() => {
    if (!query) return true;
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return false;
    }
    return window.matchMedia(query).matches;
  });

  useEffect(() => {
    if (!query || typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const media = window.matchMedia(query);
    const update = () => setMatches(media.matches);
    update();
    if (typeof media.addEventListener === 'function') {
      media.addEventListener('change', update);
      return () => media.removeEventListener('change', update);
    }
    media.addListener(update);
    return () => media.removeListener(update);
  }, [query]);

  return matches;
}

function buildIsolatedBannerSrcDoc(config: AdsterraBannerConfig): string {
  return `<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <style>
      html, body {
        margin: 0;
        padding: 0;
        width: ${config.width}px;
        height: ${config.height}px;
        overflow: hidden;
        background: transparent;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    </style>
  </head>
  <body>
    <script>
      atOptions = {
        'key' : '${config.key}',
        'format' : '${config.format}',
        'height' : ${config.height},
        'width' : ${config.width},
        'params' : {}
      };
    </script>
    <script data-cfasync="false" src="${config.scriptUrl}"></script>
  </body>
</html>`;
}

interface AdsterraBannerSlotProps {
  config: AdsterraBannerConfig;
  mediaQuery?: string;
  className?: string;
}

/**
 * Renders an Adsterra iframe banner inside its own isolated iframe document
 * so each unit's global `atOptions` object is scoped safely and never overwrites
 * another banner's configuration. The script loads exactly once per mounted slot.
 */
function AdsterraBannerSlot({ config, mediaQuery, className = '' }: AdsterraBannerSlotProps) {
  const isEligibleViewport = useMediaQuery(mediaQuery);
  const srcDoc = useMemo(() => buildIsolatedBannerSrcDoc(config), [config]);

  if (!isEligibleViewport) {
    return null;
  }

  return (
    <div
      data-ad-slot={config.id}
      className={`flex flex-col items-center justify-center ${className}`}
    >
      <span className="text-[10px] font-semibold tracking-[0.08em] uppercase text-[#7A9188] dark:text-[#7E998E] mb-1.5 select-none">
        Advertisement
      </span>
      <div
        className="rounded-xl overflow-hidden border border-[#172D25]/8 dark:border-[#84A98C]/12 bg-white/70 dark:bg-[#162B24]/70 flex items-center justify-center max-w-full"
        style={{ width: `${config.width}px`, height: `${config.height}px` }}
      >
        <iframe
          title={config.label}
          srcDoc={srcDoc}
          width={config.width}
          height={config.height}
          scrolling="no"
          frameBorder={0}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="block border-0 overflow-hidden"
          style={{ width: `${config.width}px`, height: `${config.height}px` }}
        />
      </div>
    </div>
  );
}

/** 1. Adsterra 160x300 Banner — Desktop Sidebar Only (xl >= 1280px) */
export function AdsterraBanner160x300({ className = '' }: { className?: string }) {
  return (
    <AdsterraBannerSlot
      config={ADSTERRA_BANNERS.banner160x300}
      mediaQuery="(min-width: 1280px)"
      className={className}
    />
  );
}

/** 2. Adsterra 160x600 Banner — Tall Desktop Sidebar Only (xl >= 1280px) */
export function AdsterraBanner160x600({ className = '' }: { className?: string }) {
  return (
    <AdsterraBannerSlot
      config={ADSTERRA_BANNERS.banner160x600}
      mediaQuery="(min-width: 1280px)"
      className={className}
    />
  );
}

/** 3. Adsterra 300x250 Banner — In-Content for Property Calculators & Articles */
export function AdsterraBanner300x250({ className = '' }: { className?: string }) {
  return (
    <AdsterraBannerSlot
      config={ADSTERRA_BANNERS.banner300x250}
      className={className}
    />
  );
}

/** 4. Adsterra 320x50 Banner — Mobile Devices Only (< 768px) */
export function AdsterraBanner320x50({ className = '' }: { className?: string }) {
  return (
    <AdsterraBannerSlot
      config={ADSTERRA_BANNERS.banner320x50}
      mediaQuery="(max-width: 767px)"
      className={className}
    />
  );
}

/** 5. Adsterra Native Banner — Property Guides & Informational Articles */
export function AdsterraNativeBanner({ className = '' }: { className?: string }) {
  const wrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const host = wrapperRef.current;
    if (!host) return;

    // Prevent duplicate script injection in the DOM
    const existing = document.querySelector(
      `script[data-adsterra-unit="${ADSTERRA_NATIVE.scriptMarker}"]`
    );
    if (existing) {
      existing.remove();
    }

    const container = host.querySelector(`#${ADSTERRA_NATIVE.containerId}`);
    if (container) {
      container.innerHTML = '';
    }

    const script = document.createElement('script');
    script.async = true;
    script.setAttribute('fetchpriority', 'high');
    script.setAttribute('data-cfasync', 'false');
    script.setAttribute('data-adsterra-unit', ADSTERRA_NATIVE.scriptMarker);
    script.src = ADSTERRA_NATIVE.scriptUrl;

    host.insertBefore(script, host.firstChild);

    return () => {
      script.remove();
      if (container) {
        container.innerHTML = '';
      }
    };
  }, []);

  return (
    <aside
      aria-label="Sponsored recommendations"
      data-ad-slot="adsterra-native"
      className={`rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4 sm:p-5 overflow-hidden ${className}`}
    >
      <div className="text-[10px] font-semibold tracking-[0.08em] uppercase text-[#7A9188] dark:text-[#7E998E] mb-2.5 select-none">
        Sponsored
      </div>
      <div ref={wrapperRef} className="w-full min-h-[90px]">
        <div id={ADSTERRA_NATIVE.containerId} />
      </div>
    </aside>
  );
}
