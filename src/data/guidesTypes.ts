import type { NeonAccent } from './siteConfig';

export type GuideCategoryId =
  | 'fundamentals'
  | 'buying'
  | 'selling'
  | 'land-plots'
  | 'home-housing'
  | 'investment'
  | 'finance-legal'
  | 'rental';

export interface GuideCategory {
  id: GuideCategoryId;
  name: string;
  shortName: string;
  description: string;
  iconName: string;
  accent: NeonAccent;
}

export interface GuideSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subheadings?: Array<{
    title: string;
    body: string;
  }>;
}

export interface GuideFaq {
  question: string;
  answer: string;
}

export interface PropertyGuide {
  slug: string;
  title: string;
  categoryId: GuideCategoryId;
  seoTitle: string;
  seoDescription: string;
  intro: string;
  readTimeMinutes: number;
  jurisdictionNote?: string;
  sections: GuideSection[];
  example?: {
    title: string;
    details: string;
  };
  keyTakeaways: string[];
  faqs: GuideFaq[];
  relatedToolSlugs: string[];
  relatedGuideSlugs: string[];
}

export const GUIDE_CATEGORIES: GuideCategory[] = [
  {
    id: 'fundamentals',
    name: 'Real Estate Fundamentals',
    shortName: 'Fundamentals',
    description:
      'Core concepts, property classifications, ownership structures, terminology, and essential property documents.',
    iconName: 'BookOpen',
    accent: 'blue',
  },
  {
    id: 'buying',
    name: 'Property Buying Guides',
    shortName: 'Buying',
    description:
      'Step-by-step buying process, inspections, document verification, registration, stamp duty, due diligence, and pitfalls.',
    iconName: 'Home',
    accent: 'purple',
  },
  {
    id: 'selling',
    name: 'Property Selling Guides',
    shortName: 'Selling',
    description:
      'Practical pricing strategies, valuation basics, property preparation, listing best practices, and negotiation tips.',
    iconName: 'Handshake',
    accent: 'magenta',
  },
  {
    id: 'land-plots',
    name: 'Land and Plot Guides',
    shortName: 'Land & Plots',
    description:
      'Area measurements, unit conversions, plot calculations, agricultural vs residential land, land records, and verification.',
    iconName: 'Ruler',
    accent: 'emerald',
  },
  {
    id: 'home-housing',
    name: 'Home and Housing Guides',
    shortName: 'Home & Housing',
    description:
      'Apartment vs house comparisons, carpet/built-up/super built-up areas, construction basics, floor plans, and home loans.',
    iconName: 'Building2',
    accent: 'cyan',
  },
  {
    id: 'investment',
    name: 'Real Estate Investment Guides',
    shortName: 'Investment',
    description:
      'Residential, commercial, and rental investing, gross vs net yield, appreciation, ROI, risks, and budget planning.',
    iconName: 'TrendingUp',
    accent: 'gold',
  },
  {
    id: 'finance-legal',
    name: 'Property Finance and Legal Guides',
    shortName: 'Finance & Legal',
    description:
      'Property taxes, stamp duty, mortgages, sale deeds, encumbrance certificates, mutation, and RERA buyer awareness.',
    iconName: 'Scale',
    accent: 'purple',
  },
  {
    id: 'rental',
    name: 'Rental Property Guides',
    shortName: 'Rental',
    description:
      'Renting process, calculating rent, agreements, security deposits, tenant/landlord duties, income, and management.',
    iconName: 'KeyRound',
    accent: 'emerald',
  },
];

export const getGuideCategoryById = (id: string): GuideCategory | undefined =>
  GUIDE_CATEGORIES.find((cat) => cat.id === id);
