import { Coins, KeyRound, MapPin, TrendingUp } from 'lucide-react';
import { SITE_CONFIG } from '../data/siteConfig';

/**
 * Layered futuristic 3D real estate visual matching the reference image:
 * - Modern luxury house photo inside glowing neon cyan/purple rings
 * - Floating BUY / SELL / RENT / INVEST sign
 * - Property location pin, golden coins, growth chart, and property keys badges
 * - Lightweight GPU-only animations respecting prefers-reduced-motion
 */
export function Hero3DVisual() {
  return (
    <div className="relative mx-auto w-full max-w-[540px] py-4 sm:py-6 select-none">
      {/* Ambient glowing rings behind the scene */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 rounded-full border-2 border-[#00B8FF]/35 shadow-[0_0_50px_rgba(0,184,255,0.28)] rpb-animate-pulse-glow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-1 rounded-full border border-dashed border-[#8B35FF]/40 rpb-animate-spin-slow hidden sm:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-6 -right-4 w-36 h-36 rounded-full bg-[#8B35FF]/35 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 -left-4 w-36 h-36 rounded-full bg-[#00F5D4]/25 blur-3xl"
      />

      {/* Main 3D Modern Luxury House Frame */}
      <div className="relative rounded-[28px] p-[2.5px] bg-gradient-to-br from-[#00F5D4] via-[#00B8FF] to-[#8B35FF] shadow-[0_18px_50px_rgba(0,184,255,0.28)]">
        <div className="relative rounded-[26px] overflow-hidden bg-[#020817]">
          <img
            src={SITE_CONFIG.images.heroEstate}
            alt="Modern luxury 3D real estate home with glowing skyline representing property valuation, loans, rental yield, and investment tools"
            className="w-full h-[230px] sm:h-[310px] object-cover brightness-105 contrast-105"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#020817]/85 via-transparent to-[#071B3D]/25" />

          {/* Floating Location Pin */}
          <div className="rpb-animate-float absolute top-4 left-1/2 -translate-x-1/2 w-11 h-11 rounded-full bg-gradient-to-br from-[#FF4D6D] to-[#DC2626] border-2 border-white/80 shadow-[0_0_24px_rgba(239,68,68,0.65)] flex items-center justify-center">
            <MapPin className="w-5 h-5 text-white fill-white/25" aria-hidden="true" />
          </div>

          {/* Bottom skyline caption */}
          <div className="absolute bottom-3 left-3 right-3 sm:left-4 sm:right-4 flex items-end justify-between gap-2">
            <div className="rounded-xl bg-[#020817]/80 backdrop-blur-md border border-[#00F5D4]/35 px-3 py-2 flex items-center gap-2 shadow-lg">
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FFE04A] to-[#D97706] flex items-center justify-center text-[#020817]">
                <Coins className="w-4 h-4" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[#FFD000]">
                  Global Suite
                </div>
                <div className="text-xs font-extrabold text-white">10 Countries • 9 Currencies</div>
              </div>
            </div>

            <div className="rpb-animate-float-alt hidden sm:flex items-center gap-1.5 rounded-xl bg-[#020817]/85 backdrop-blur-md border border-[#00D68F]/50 px-3 py-2 shadow-lg">
              <TrendingUp className="w-4 h-4 text-[#00D68F]" aria-hidden="true" />
              <span className="text-xs font-extrabold text-[#00F5D4]">Smart Analytics</span>
            </div>
          </div>
        </div>
      </div>

      {/* Floating BUY / SELL / RENT / INVEST Sign */}
      <div className="rpb-animate-float absolute -right-1 sm:-right-3 top-1/4 flex flex-col gap-1 p-1.5 rounded-2xl bg-[#040D22]/90 backdrop-blur-xl border border-white/20 shadow-[0_12px_28px_rgba(2,8,23,0.75)]">
        {[
          { label: 'BUY', cls: 'from-[#00B8FF] to-[#0284C7]' },
          { label: 'SELL', cls: 'from-[#FF4D6D] to-[#DC2626]' },
          { label: 'RENT', cls: 'from-[#00D68F] to-[#059669]' },
          { label: 'INVEST', cls: 'from-[#8B35FF] to-[#F000D8]' },
        ].map((item) => (
          <span
            key={item.label}
            className={`px-2.5 sm:px-3 py-0.5 rounded-lg bg-gradient-to-r ${item.cls} text-white text-[9px] sm:text-[10px] font-extrabold tracking-widest text-center shadow`}
          >
            {item.label}
          </span>
        ))}
      </div>

      {/* Floating Property Keys Badge */}
      <div className="rpb-animate-float-alt absolute -left-1 sm:-left-3 bottom-12 rounded-2xl p-2 bg-[#040D22]/90 backdrop-blur-xl border border-[#FFD000]/65 shadow-[0_0_24px_rgba(255,208,0,0.35)] flex items-center gap-2">
        <span className="w-8 h-8 rounded-xl bg-gradient-to-br from-[#FFD000] to-[#F59E0B] text-[#020817] flex items-center justify-center">
          <KeyRound className="w-4 h-4" aria-hidden="true" />
        </span>
        <span className="text-[10px] font-extrabold text-[#FFD000] pr-1 hidden sm:inline">
          EMI • ROI
        </span>
      </div>

      {/* Floating Growth Chart Pill */}
      <div className="rpb-animate-float absolute -left-1 sm:left-2 top-8 rounded-xl px-2.5 py-1.5 bg-[#040D22]/88 backdrop-blur-xl border border-[#00D68F]/55 shadow-[0_0_20px_rgba(0,214,143,0.35)] flex items-center gap-1.5">
        <TrendingUp className="w-4 h-4 text-[#00D68F]" aria-hidden="true" />
        <span className="text-[10px] font-extrabold text-white">Yield &amp; Value</span>
      </div>
    </div>
  );
}
