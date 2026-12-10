import type { FaqItem } from '../components/FaqAccordion';

export interface ArticleSubSection {
  subheading: string;
  body: string;
}

export interface ArticleSection {
  heading: string;
  paragraphs: string[];
  subsections?: ArticleSubSection[];
  formula?: {
    label: string;
    expression: string;
  };
  example?: {
    title: string;
    detail: string;
  };
}

export interface PropertyArticle {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category: string;
  readTime: string;
  publishedDate: string;
  intro: string;
  sections: ArticleSection[];
  legalNote?: string;
  faqs: FaqItem[];
  relatedToolSlugs: string[];
  relatedArticleSlugs: string[];
}
