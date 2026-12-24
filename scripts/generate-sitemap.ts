import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { SITE_CONFIG, TOOL_CATEGORIES } from '../src/data/siteConfig';
import { PROPERTY_TOOLS } from '../src/data/toolsData';
import { PROPERTY_GUIDES } from '../src/data/guidesData';

interface SitemapEntry {
  loc: string;
  changefreq: 'daily' | 'weekly' | 'monthly';
  priority: string;
}

const BASE = SITE_CONFIG.domain.replace(/\/+$/, '');
const lastmod = new Date().toISOString().slice(0, 10);

function escapeXml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

const entries: SitemapEntry[] = [
  { loc: `${BASE}/`, changefreq: 'weekly', priority: '1.0' },
  { loc: `${BASE}/tools`, changefreq: 'weekly', priority: '0.9' },
  { loc: `${BASE}/categories`, changefreq: 'weekly', priority: '0.9' },
  // 15 Individual Category Pages (canonical trailing slash)
  ...TOOL_CATEGORIES.map((cat) => ({
    loc: `${BASE}/category/${cat.slug}/`,
    changefreq: 'weekly' as const,
    priority: '0.85',
  })),
  // Exact 54 Canonical Property Tools
  ...PROPERTY_TOOLS.map((tool) => ({
    loc: `${BASE}/${tool.slug}`,
    changefreq: 'monthly' as const,
    priority: tool.popular ? '0.9' : '0.8',
  })),
  // Property Guides Hub & All 66 Guide Pages (canonical trailing slash)
  { loc: `${BASE}/guides/`, changefreq: 'weekly', priority: '0.9' },
  ...PROPERTY_GUIDES.map((guide) => ({
    loc: `${BASE}/guides/${guide.slug}/`,
    changefreq: 'monthly' as const,
    priority: '0.8',
  })),
  // About, Founder, Contact & Legal Pages (excludes /countries, /country/*, /saved, /404, search URLs)
  { loc: `${BASE}/about/`, changefreq: 'monthly', priority: '0.7' },
  { loc: `${BASE}/about-founder/`, changefreq: 'monthly', priority: '0.75' },
  { loc: `${BASE}/contact/`, changefreq: 'monthly', priority: '0.6' },
  { loc: `${BASE}/privacy-policy`, changefreq: 'monthly', priority: '0.4' },
  { loc: `${BASE}/terms`, changefreq: 'monthly', priority: '0.4' },
  { loc: `${BASE}/disclaimer`, changefreq: 'monthly', priority: '0.4' },
];

// Deduplicate strictly by loc
const seen = new Set<string>();
const uniqueEntries = entries.filter((entry) => {
  if (seen.has(entry.loc)) return false;
  seen.add(entry.loc);
  return true;
});

const xml = [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
  ...uniqueEntries.map(
    (entry) =>
      `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`
  ),
  '</urlset>',
  '',
].join('\n');

const outputPath = resolve(process.cwd(), 'public/sitemap.xml');
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, xml, 'utf-8');

console.log(`Generated sitemap.xml with ${uniqueEntries.length} unique URLs at ${outputPath}`);
