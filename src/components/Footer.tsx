import { Link } from 'react-router-dom';
import { ArrowRight, Mail, ShieldCheck } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { SITE_CONFIG, TOOL_CATEGORIES } from '../data/siteConfig';
import { PROPERTY_TOOLS } from '../data/toolsData';

export function Footer() {
  const popularTools = PROPERTY_TOOLS.filter((tool) => tool.popular).slice(0, 6);

  return (
    <footer className="bg-white dark:bg-[#13241E] border-t border-[#172D25]/10 dark:border-[#84A98C]/15 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column (Matches RajToolBox Footer Screenshot) */}
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" aria-label="RajPropertyBox Home" className="inline-block">
              <BrandLogo size="lg" />
            </Link>

            <p className="text-[15px] font-medium text-[#3C564C] dark:text-[#C7D7D0]">
              &ldquo;{SITE_CONFIG.tagline}&rdquo;
            </p>

            <p className="text-sm leading-relaxed text-[#526B61] dark:text-[#A4B9B0]">
              {SITE_CONFIG.description} Every calculator runs locally in your browser with transparent
              formulas and instant results.
            </p>

            <div className="pt-2 space-y-2.5 text-sm">
              <div className="flex items-center gap-2.5 text-[#3C564C] dark:text-[#C7D7D0]">
                <Mail className="w-4 h-4 text-[#064E3B] dark:text-[#C5A059] shrink-0" aria-hidden="true" />
                <a
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="underline decoration-[#064E3B]/30 dark:decoration-[#C5A059]/40 underline-offset-4 hover:text-[#064E3B] dark:hover:text-[#C5A059] transition-colors"
                >
                  {SITE_CONFIG.email}
                </a>
              </div>
              <div className="flex items-center gap-2.5 text-[#3C564C] dark:text-[#C7D7D0]">
                <ShieldCheck className="w-4 h-4 text-[#C5A059] shrink-0" aria-hidden="true" />
                <span>
                  Founder: <strong className="font-semibold text-[#172D25] dark:text-[#F3F7F4]">{SITE_CONFIG.owner}</strong> &middot; {SITE_CONFIG.network}
                </span>
              </div>
            </div>
          </div>

          {/* Categories Column */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-extrabold tracking-[0.08em] text-[#064E3B] dark:text-[#C5A059] uppercase mb-4">
              Categories
            </h2>
            <ul className="space-y-2.5 text-sm">
              {TOOL_CATEGORIES.slice(0, 6).map((cat) => (
                <li key={cat.id}>
                  <Link
                    to={`/category/${cat.id}`}
                    className="text-[#455E54] dark:text-[#B1C5BC] hover:text-[#064E3B] dark:hover:text-[#C5A059] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              <li className="pt-1">
                <Link
                  to="/tools"
                  className="inline-flex items-center gap-1.5 font-semibold text-[#064E3B] dark:text-[#C5A059] hover:underline underline-offset-4"
                >
                  View All Categories
                  <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </div>

          {/* Popular Tools Column */}
          <div className="lg:col-span-3">
            <h2 className="text-xs font-extrabold tracking-[0.08em] text-[#064E3B] dark:text-[#C5A059] uppercase mb-4">
              Popular Tools
            </h2>
            <ul className="space-y-2.5 text-sm">
              {popularTools.map((tool) => (
                <li key={tool.slug}>
                  <Link
                    to={`/${tool.slug}`}
                    className="text-[#455E54] dark:text-[#B1C5BC] hover:text-[#064E3B] dark:hover:text-[#C5A059] transition-colors"
                  >
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Guides & Legal Column */}
          <div className="lg:col-span-2">
            <h2 className="text-xs font-extrabold tracking-[0.08em] text-[#064E3B] dark:text-[#C5A059] uppercase mb-4">
              Resources &amp; Legal
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link
                  to="/guides"
                  className="text-[#455E54] dark:text-[#B1C5BC] hover:text-[#064E3B] dark:hover:text-[#C5A059] transition-colors"
                >
                  Property Guides (30)
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="text-[#455E54] dark:text-[#B1C5BC] hover:text-[#064E3B] dark:hover:text-[#C5A059] transition-colors"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  to="/contact"
                  className="text-[#455E54] dark:text-[#B1C5BC] hover:text-[#064E3B] dark:hover:text-[#C5A059] transition-colors"
                >
                  Contact Us
                </Link>
              </li>
              <li>
                <Link
                  to="/privacy-policy"
                  className="text-[#455E54] dark:text-[#B1C5BC] hover:text-[#064E3B] dark:hover:text-[#C5A059] transition-colors"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  to="/terms-and-conditions"
                  className="text-[#455E54] dark:text-[#B1C5BC] hover:text-[#064E3B] dark:hover:text-[#C5A059] transition-colors"
                >
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/disclaimer"
                  className="text-[#455E54] dark:text-[#B1C5BC] hover:text-[#064E3B] dark:hover:text-[#C5A059] transition-colors"
                >
                  Disclaimer
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="mt-12 pt-6 border-t border-[#172D25]/10 dark:border-[#84A98C]/12 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs text-[#647D73] dark:text-[#8CA39A]">
          <p>
            &copy; {new Date().getFullYear()} {SITE_CONFIG.brandName} ({SITE_CONFIG.domainDisplay}). Founded by{' '}
            {SITE_CONFIG.owner}. Part of the {SITE_CONFIG.network}.
          </p>
          <p>All calculations run client-side for speed and privacy.</p>
        </div>
      </div>
    </footer>
  );
}
