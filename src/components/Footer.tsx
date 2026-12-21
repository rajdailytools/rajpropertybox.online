import { Link } from 'react-router-dom';
import { ArrowRight, Globe2, Mail, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COUNTRIES } from '../data/countries';
import { SITE_CONFIG, TOOL_CATEGORIES } from '../data/siteConfig';
import { PROPERTY_TOOLS, TOOL_COUNT } from '../data/toolsData';

export function Footer() {
  const popularTools = PROPERTY_TOOLS.filter((tool) => tool.popular).slice(0, 7);

  return (
    <footer className="relative mt-16 border-t border-slate-200/80 dark:border-[#00B8FF]/25 bg-white/85 dark:bg-[#020817]/92 backdrop-blur-xl">
      {/* Subtle top neon hairline */}
      <div
        aria-hidden="true"
        className="h-[1px] w-full bg-gradient-to-r from-transparent via-[#00B8FF]/60 to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-16 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo size="lg" showSubtitle />
            </Link>
            <p className="text-sm font-bold text-[#0284C7] dark:text-[#FFD000]">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
            <p className="text-sm leading-relaxed text-slate-600 dark:text-slate-300 max-w-sm">
              Free, fast, browser-based property, real estate, mortgage, rental income, valuation,
              land measurement, and construction calculators across {TOOL_CATEGORIES.length}{' '}
              categories and {COUNTRIES.length} countries.
            </p>
            <div className="space-y-2 pt-1 text-sm">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 text-[#071B3D] dark:text-slate-100 hover:text-[#0284C7] dark:hover:text-[#00F5D4] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#0284C7] dark:text-[#00B8FF]" aria-hidden="true" />
                <span className="underline underline-offset-4 break-all">{SITE_CONFIG.email}</span>
              </a>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <ShieldCheck className="w-4 h-4 text-[#D97706] dark:text-[#FFD000] shrink-0" aria-hidden="true" />
                <span>
                  Founded &amp; owned by{' '}
                  <strong className="text-[#071B3D] dark:text-white">{SITE_CONFIG.owner}</strong>
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Part of the{' '}
                <a
                  href={SITE_CONFIG.networkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-[#0284C7] dark:text-[#00F5D4] hover:underline"
                >
                  {SITE_CONFIG.network}
                </a>
              </p>
            </div>
          </div>

          {/* All 15 Categories */}
          <div className="lg:col-span-4 space-y-3">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-extrabold tracking-[0.09em] uppercase text-[#0284C7] dark:text-[#FFD000]">
                All {TOOL_CATEGORIES.length} Categories
              </h3>
              <Link
                to="/categories"
                className="text-xs font-bold text-[#0284C7] dark:text-[#00F5D4] hover:underline"
              >
                View All →
              </Link>
            </div>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-2 text-[13px]">
              {TOOL_CATEGORIES.map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to={`/category/${cat.slug}/`}
                    className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4] transition-colors"
                  >
                    {cat.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Tools */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-extrabold tracking-[0.09em] uppercase text-[#0284C7] dark:text-[#FFD000]">
              Popular Tools
            </h3>
            <ul className="space-y-2 text-[13px]">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    to={`/${tool.slug}`}
                    className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4] transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1 font-bold text-[#0284C7] dark:text-[#00F5D4] hover:underline pt-1"
                >
                  All {TOOL_COUNT} Tools
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-extrabold tracking-[0.09em] uppercase text-[#0284C7] dark:text-[#FFD000]">
              Company &amp; Legal
            </h3>
            <ul className="space-y-2 text-[13px]">
              <li>
                <Link to="/countries" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  Countries Hub
                </Link>
              </li>
              <li>
                <Link to="/saved" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  Saved Tools
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* 10 Countries quick bar */}
        <div className="mt-10 pt-7 border-t border-slate-200/80 dark:border-[#00B8FF]/20">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-xs">
            <Link
              to="/countries"
              className="inline-flex items-center gap-1.5 font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#FFD000] hover:underline mr-1"
            >
              <Globe2 className="w-3.5 h-3.5" aria-hidden="true" />
              Countries:
            </Link>
            {COUNTRIES.map((country) => (
              <Link
                key={country.slug}
                to={`/country/${country.slug}/`}
                className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-[#071B3D]/80 border border-slate-200/80 dark:border-white/10 text-slate-700 dark:text-slate-200 hover:border-[#00B8FF] hover:text-[#0284C7] dark:hover:text-[#00F5D4] transition-colors"
              >
                <span aria-hidden="true">{country.flag}</span>
                <span>{country.shortName}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-slate-200/80 dark:border-[#00B8FF]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.domainDisplay}). All rights reserved.
          </p>
          <p className="text-center sm:text-right">
            Tools-only property platform • No sign-up required • Local browser calculations
          </p>
        </div>
      </div>
    </footer>
  );
}
