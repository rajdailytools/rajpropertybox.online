import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { GUIDE_COUNT } from '../data/guidesData';
import { SITE_CONFIG, TOOL_CATEGORIES } from '../data/siteConfig';
import { TOOL_COUNT } from '../data/toolsData';

export function Footer() {
  return (
    <footer className="relative mt-16 border-t border-slate-200/80 dark:border-[#00B8FF]/25 bg-white/85 dark:bg-[#020817]/92 backdrop-blur-xl">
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
              {TOOL_COUNT} free, browser-based property calculators across {TOOL_CATEGORIES.length}{' '}
              categories plus {GUIDE_COUNT} educational real estate guides.
            </p>
            <div className="space-y-2 pt-1 text-sm">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 text-[#071B3D] dark:text-slate-100 hover:text-[#0284C7] dark:hover:text-[#00F5D4] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#0284C7] dark:text-[#00B8FF] shrink-0" aria-hidden="true" />
                <span className="underline underline-offset-4 break-all">{SITE_CONFIG.email}</span>
              </a>
              <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
                <ShieldCheck className="w-4 h-4 text-[#D97706] dark:text-[#FFD000] shrink-0" aria-hidden="true" />
                <span>
                  Founded by{' '}
                  <Link
                    to="/about-founder/"
                    className="font-bold text-[#071B3D] dark:text-white hover:text-[#FFD000] hover:underline"
                  >
                    {SITE_CONFIG.owner}
                  </Link>
                </span>
              </div>
            </div>
          </div>

          {/* Platform */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-extrabold tracking-[0.09em] uppercase text-[#0284C7] dark:text-[#FFD000]">
              Platform
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link to="/" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/tools" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  Tools
                </Link>
              </li>
              <li>
                <Link to="/categories" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  Categories
                </Link>
              </li>
              <li>
                <Link to="/guides/" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  Guides
                </Link>
              </li>
              <li>
                <Link to="/saved" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  Saved Tools
                </Link>
              </li>
            </ul>
          </div>

          {/* Founder */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-extrabold tracking-[0.09em] uppercase text-[#0284C7] dark:text-[#FFD000]">
              Founder
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link to="/about/" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  About
                </Link>
              </li>
              <li>
                <Link to="/about-founder/" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  About Founder
                </Link>
              </li>
            </ul>

            <h3 className="text-xs font-extrabold tracking-[0.09em] uppercase text-[#0284C7] dark:text-[#FFD000] pt-4">
              Our Network
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <a
                  href={SITE_CONFIG.networkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]"
                >
                  RajToolBox Network
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </li>
              <li>
                <Link to="/#network" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  Explore All Websites
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-extrabold tracking-[0.09em] uppercase text-[#0284C7] dark:text-[#FFD000]">
              Contact
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link to="/contact/" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  Contact Us
                </Link>
              </li>
              <li>
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4] break-all"
                >
                  Email
                </a>
              </li>
            </ul>

            <h3 className="text-xs font-extrabold tracking-[0.09em] uppercase text-[#0284C7] dark:text-[#FFD000] pt-4">
              Parent Network
            </h3>
            <p className="text-[13px]">
              <a
                href={SITE_CONFIG.networkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[#0284C7] dark:text-[#00F5D4] hover:underline break-all"
              >
                https://www.rajtoolbox.com/
              </a>
            </p>
          </div>

          {/* Legal */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-extrabold tracking-[0.09em] uppercase text-[#0284C7] dark:text-[#FFD000]">
              Legal
            </h3>
            <ul className="space-y-2.5 text-[13px]">
              <li>
                <Link to="/privacy-policy" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-slate-600 dark:text-slate-300 hover:text-[#0284C7] dark:hover:text-[#00F5D4]">
                  Terms and Conditions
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

        <div className="mt-10 pt-6 border-t border-slate-200/80 dark:border-[#00B8FF]/15 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500 dark:text-slate-400">
          <p className="font-semibold text-center sm:text-left">
            © 2026 RajPropertyBox. Part of RajToolBox Network. All Rights Reserved.
          </p>
          <p className="text-center sm:text-right">
            No sign-up required • Local browser calculations
          </p>
        </div>
      </div>
    </footer>
  );
}
