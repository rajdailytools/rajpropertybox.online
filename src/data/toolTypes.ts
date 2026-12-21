import type { FaqItem } from '../components/FaqAccordion';
import type { NeonAccent } from './siteConfig';

export type ToolType = 'calculator' | 'estimator' | 'converter' | 'comparison';
export type PropertyPurpose = 'buying' | 'selling' | 'renting' | 'investing' | 'building' | 'planning';

export interface ToolExample {
  title: string;
  inputs: string;
  result: string;
  note: string;
}

export interface PropertyToolMeta {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  categoryShort: string;
  toolType: ToolType;
  propertyPurpose?: PropertyPurpose;
  accent?: NeonAccent;
  iconName: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  keywords: string[];
  supportedCountries: string[];
  featured: boolean;
  popular: boolean;
  recentlyAdded: boolean;
  addedOrder: number;
  howItWorks: string[];
  howToUse: string[];
  formulaTitle: string;
  formulaExpression: string;
  formulaExplanation: string;
  examples: ToolExample[];
  assumptions: string[];
  faqs: FaqItem[];
  relatedToolSlugs: string[];
  disclaimer: string;
}

export const ALL_COUNTRY_SLUGS = [
  'india',
  'usa',
  'uk',
  'canada',
  'australia',
  'germany',
  'france',
  'uae',
  'singapore',
  'japan',
];
