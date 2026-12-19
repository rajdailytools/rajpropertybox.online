export const SITE_CONFIG = {
  brandName: 'RajPropertyBox',
  brandPrefix: 'Raj',
  brandSuffix: 'PropertyBox',
  domain: 'https://rajpropertybox.online',
  domainDisplay: 'rajpropertybox.online',
  owner: 'Raj Singh Sengar',
  network: 'RajToolBox Network',
  networkUrl: 'https://rajtoolbox.com',
  email: 'contact@rajpropertybox.online',
  tagline: 'Calculate Property. Plan Investments. Make Smarter Decisions.',
  description:
    'Free international online property, real estate, and housing calculators for buyers, homeowners, landlords, builders, and investors across 10 countries.',
  heroKicker: 'INTERNATIONAL REAL ESTATE & PROPERTY TOOLS',
  heroHeadingPrimary: 'Free Online Property',
  heroHeadingAccent: '& Real Estate Calculators',
  heroSubtitle:
    '36 fast, transparent, browser-based calculators for property valuation, home loans, mortgages, rental income, land measurement, construction costs, and investment analysis across 10 countries.',
  images: {
    heroEstate: '/src/assets/images/hero_estate_blue_gold_1797670183682.jpg',
    heroVilla: '/src/assets/images/hero_luxury_villa_1796882307573.jpg',
    constructionPlan: '/src/assets/images/property_construction_plan_1796882434479.jpg',
    apartmentExterior: '/src/assets/images/modern_apartment_exterior_1796882307606.jpg',
    plannedEstate: '/src/assets/images/planned_land_estate_1796882310326.jpg',
  },
} as const;

export interface ToolCategory {
  id: string;
  name: string;
  shortLabel: string;
  description: string;
  iconName: string;
}

export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'property-valuation',
    name: 'Property Price & Valuation Tools',
    shortLabel: 'VALUATION',
    description:
      'Estimate property value, unit price per sq ft or sq m, appreciation, depreciation, resale value, side-by-side comparison, and ROI.',
    iconName: 'Building2',
  },
  {
    id: 'home-loans',
    name: 'Home Loan & Mortgage Tools',
    shortLabel: 'MORTGAGE & LOANS',
    description:
      'Calculate EMI, mortgage payments, eligibility, affordability, down payment, total interest, prepayment savings, and amortization schedules.',
    iconName: 'Landmark',
  },
  {
    id: 'rental-income',
    name: 'Rental & Property Income Tools',
    shortLabel: 'RENTAL & INCOME',
    description:
      'Analyze gross and net rental yield, cash flow, rent vs. buy trade-offs, security deposits, vacancy loss, and management expenses.',
    iconName: 'KeyRound',
  },
  {
    id: 'land-construction',
    name: 'Land & Construction Tools',
    shortLabel: 'LAND & BUILD',
    description:
      'Measure land and plot areas, convert sq ft, sq m, and acres, and estimate construction, materials, paint, and flooring costs.',
    iconName: 'Ruler',
  },
  {
    id: 'transaction-investment',
    name: 'Property Transaction & Investment Tools',
    shortLabel: 'TRANSACTION & ROI',
    description:
      'Model user-entered registration costs, stamp duty, leveraged real estate investments, and property break-even horizons.',
    iconName: 'FileCheck2',
  },
];

export const getCategoryById = (id: string): ToolCategory | undefined =>
  TOOL_CATEGORIES.find((cat) => cat.id === id);
