import { Link } from 'react-router-dom';
import { ArrowRight, Mail, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COUNTRIES } from '../data/countries';
import { SITE_CONFIG, TOOL_CATEGORIES } from '../data/siteConfig';
import { PROPERTY_TOOLS } from '../data/toolsData';

export function Footer() {
  const popularTools = PROPERTY_TOOLS.filter((tool) => tool.popular).slice(0, 6);

  return (
    <footer className="bg-white dark:bg-[#0B1220] border-t border-[#1E293B]/10 dark:border-[#60A5FA]/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="inline-block">
              <BrandLogo size="lg" />
            </Link>
            <p className="text-sm font-medium text-[#1E3A8A] dark:text-[#D4A017]">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>
            <p className="text-sm leading-relaxed text-[#475569] dark:text-[#94A3B8] max-w-sm">
              Free, fast, browser-based property, real estate, mortgage, rental income, land
              measurement, and construction calculators designed for users across 10 countries.
            </p>
            <div className="space-y-2 pt-1 text-sm">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="inline-flex items-center gap-2 text-[#1E293B] dark:text-[#E2E8F0] hover:text-[#1E3A8A] dark:hover:text-[#60A5FA] transition-colors"
              >
                <Mail className="w-4 h-4 text-[#1E3A8A] dark:text-[#60A5FA]" aria-hidden="true" />
                <span className="underline underline-offset-4">{SITE_CONFIG.email}</span>
              </a>
              <div className="flex items-center gap-2 text-[#475569] dark:text-[#94A3B8]">
                <ShieldCheck className="w-4 h-4 text-[#D4A017]" aria-hidden="true" />
                <span>
                  Founded and owned by <strong className="text-[#1E293B] dark:text-[#F1F5F9]">{SITE_CONFIG.owner}</strong>
                </span>
              </div>
              <p className="text-xs text-[#64748B] dark:text-[#94A3B8]">
                Part of the{' '}
                <a
                  href={SITE_CONFIG.networkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1E3A8A] dark:text-[#60A5FA] hover:underline"
                >
                  {SITE_CONFIG.network}
                </a>
              </p>
            </div>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold tracking-[0.08em] uppercase text-[#1E3A8A] dark:text-[#D4A017]">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {TOOL_CATEGORIES.map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/tools?category=${cat.id}`}
                    className="text-[#475569] dark:text-[#94A3B8] hover:text-[#1E3A8A] dark:hover:text-[#60A5FA] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1 font-semibold text-[#1E3A8A] dark:text-[#60A5FA] hover:underline"
                >
                  View All 36 Tools
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tools */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-extrabold tracking-[0.08em] uppercase text-[#1E3A8A] dark:text-[#D4A017]">
              Popular Tools
            </h3>
            <ul className="space-y-2.5 text-sm">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    to={`/${tool.slug}`}
                    className="text-[#475569] dark:text-[#94A3B8] hover:text-[#1E3A8A] dark:hover:text-[#60A5FA] transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company & Legal */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-extrabold tracking-[0.08em] uppercase text-[#1E3A8A] dark:text-[#D4A017]">
              Company & Legal
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/about" className="text-[#475569] dark:text-[#94A3B8] hover:text-[#1E3A8A] dark:hover:text-[#60A5FA]">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-[#475569] dark:text-[#94A3B8] hover:text-[#1E3A8A] dark:hover:text-[#60A5FA]">
                  Contact Us
                </Link>
              </li>
              <li>
                <Link to="/privacy-policy" className="text-[#475569] dark:text-[#94A3B8] hover:text-[#1E3A8A] dark:hover:text-[#60A5FA]">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-[#475569] dark:text-[#94A3B8] hover:text-[#1E3A8A] dark:hover:text-[#60A5FA]">
                  Terms & Conditions
                </Link>
              </li>
              <li>
                <Link to="/disclaimer" className="text-[#475569] dark:text-[#94A3B8] hover:text-[#1E3A8A] dark:hover:text-[#60A5FA]">
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* 10 Countries quick bar */}
        <div className="mt-10 pt-7 border-t border-[#1E293B]/8 dark:border-[#60A5FA]/12">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs">
            <span className="font-bold uppercase tracking-wider text-[#1E3A8A] dark:text-[#D4A017]">
              Countries:
            </span>
            {COUNTRIES.map((country) => (
              <Link
                key={country.slug}
                to={`/country/${country.slug}/`}
                className="inline-flex items-center gap-1.5 text-[#475569] dark:text-[#94A3B8] hover:text-[#1E3A8A] dark:hover:text-[#60A5FA] transition-colors"
              >
                <span aria-hidden="true">{country.flag}</span>
                <span>{country.shortName}</span>
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-[#1E293B]/8 dark:border-[#60A5FA]/12 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[#64748B] dark:text-[#94A3B8]">
          <p>
            © {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.domainDisplay}). All rights reserved.
          </p>
          <p>
            Tools-only property platform • No sign-up required • Local browser calculations
          </p>
        </div>
      </div>
    </footer>
  );
}
