import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Search } from 'lucide-react';
import { ARTICLE_CATEGORIES, PROPERTY_ARTICLES } from '../data/articlesData';
import { SITE_CONFIG } from '../data/siteConfig';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { SEOHead } from '../components/SEOHead';
import { AdsterraNativeBanner } from '../components/ads/AdsterraUnits';

export function ArticlesListPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState('');

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PROPERTY_ARTICLES.filter((article) => {
      if (selectedCategory !== 'All' && article.category !== selectedCategory) return false;
      if (!q) return true;
      return (
        article.title.toLowerCase().includes(q) ||
        article.intro.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q)
      );
    });
  }, [selectedCategory, query]);

  return (
    <>
      <SEOHead
        title="Real Estate Guides & Property Knowledge Library (30 Articles) | RajPropertyBox"
        description="Read 30 practical Indian real estate guides covering property valuation, RERA carpet area, regional Bigha land units, home loan EMI, stamp duty, construction budgets, and rental yield."
        canonicalPath="/guides"
        jsonLd={{
          '@context': 'https://schema.org',
          '@type': 'CollectionPage',
          name: 'RajPropertyBox Real Estate Guides',
          url: `${SITE_CONFIG.domain}/guides`,
          description: '30 practical real estate and property calculation guides.',
        }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <Breadcrumbs items={[{ label: 'Home', to: '/' }, { label: 'Property Guides' }]} />

        <div className="mb-8">
          <p className="text-xs font-extrabold tracking-[0.12em] uppercase text-[#064E3B] dark:text-[#C5A059] mb-1.5">
            REAL ESTATE KNOWLEDGE HUB
          </p>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#172D25] dark:text-[#F3F7F4] mb-3">
            30 Real Estate &amp; Property Guides
          </h1>
          <p className="text-sm sm:text-base text-[#4F685E] dark:text-[#B1C5BC] max-w-3xl">
            Plain-English guides, worked numerical examples, formulas, and buyer checklists written
            to accompany RajPropertyBox&rsquo;s 18 property calculators.
          </p>
        </div>

        {/* Search & Category Filter */}
        <div className="space-y-4 mb-8">
          <div className="relative max-w-xl">
            <Search
              className="w-4 h-4 text-[#064E3B] dark:text-[#C5A059] absolute left-4 top-1/2 -translate-y-1/2"
              aria-hidden="true"
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search 30 guides by topic (e.g., Bigha, EMI, RERA, Stamp Duty)..."
              className="w-full rounded-xl bg-white dark:bg-[#162B24] border border-[#172D25]/12 dark:border-[#84A98C]/20 pl-10 pr-4 py-3 text-sm text-[#172D25] dark:text-[#F3F7F4] placeholder:text-[#7A9188] focus:outline-none focus:border-[#064E3B] dark:focus:border-[#C5A059]"
            />
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {['All', ...ARTICLE_CATEGORIES].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                  selectedCategory === cat
                    ? 'bg-[#064E3B] text-white border-[#064E3B]'
                    : 'bg-white dark:bg-[#162B24] border-[#172D25]/10 dark:border-[#84A98C]/15 text-[#455E54] dark:text-[#B9CCC4] hover:border-[#064E3B]/40'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Articles Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArticles.map((article, idx) => (
            <article
              key={article.slug}
              className="group rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-6 shadow-[0_2px_10px_rgba(6,78,59,0.03)] hover:shadow-[0_12px_26px_rgba(6,78,59,0.08)] hover:border-[#064E3B]/30 dark:hover:border-[#C5A059]/40 transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-2 text-xs mb-3">
                  <span className="font-bold text-[#064E3B] dark:text-[#C5A059]">
                    {article.category}
                  </span>
                  <span className="font-numeric text-[#647D73] dark:text-[#8CA39A]">
                    {article.readTime}
                  </span>
                </div>

                <h2 className="text-lg font-bold tracking-tight text-[#172D25] dark:text-[#F3F7F4] group-hover:text-[#064E3B] dark:group-hover:text-[#D9BA7C] transition-colors mb-2 leading-snug">
                  <Link to={`/guides/${article.slug}`}>
                    {String(idx + 1).padStart(2, '0')}. {article.title}
                  </Link>
                </h2>

                <p className="text-sm leading-relaxed text-[#526B61] dark:text-[#A8BEB5] line-clamp-3 mb-5">
                  {article.intro}
                </p>
              </div>

              <div className="pt-4 border-t border-[#172D25]/8 dark:border-[#84A98C]/12 flex items-center justify-between">
                <Link
                  to={`/guides/${article.slug}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#064E3B] dark:text-[#C5A059]"
                >
                  <BookOpen className="w-4 h-4" aria-hidden="true" />
                  Read Article
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>

        {/* Adsterra Native Banner below Property Guides Library */}
        <AdsterraNativeBanner className="mt-12" />
      </div>
    </>
  );
}
