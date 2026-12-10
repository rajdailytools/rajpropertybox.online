import { ARTICLES_PART_1 } from './articlesPart1';
import { ARTICLES_PART_2 } from './articlesPart2';
import { ARTICLES_PART_3 } from './articlesPart3';
import type { PropertyArticle } from './articleTypes';

export type { PropertyArticle, ArticleSection, ArticleSubSection } from './articleTypes';

export const PROPERTY_ARTICLES: PropertyArticle[] = [
  ...ARTICLES_PART_1,
  ...ARTICLES_PART_2,
  ...ARTICLES_PART_3,
];

export const ARTICLE_CATEGORIES: string[] = Array.from(
  new Set(PROPERTY_ARTICLES.map((a) => a.category))
);

export const getArticleBySlug = (slug: string): PropertyArticle | undefined =>
  PROPERTY_ARTICLES.find((a) => a.slug === slug);
