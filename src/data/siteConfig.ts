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
  tagline: 'Calculate Smart. Invest Confidently. Build Better.',
  description:
    'Smart online property calculators and real estate tools for buyers, sellers, homeowners, landlords and property investors.',
  heroKicker: 'CLIENT-SIDE REAL ESTATE UTILITIES',
  heroHeadingPrimary: 'Smart Online Real Estate',
  heroHeadingAccent: '& Property Calculators',
  heroSubtitle:
    'Calculate property value, home loan EMI, land area, construction costs, rental returns and real estate expenses with powerful online tools. All running privately in your browser.',
  images: {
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
    name: 'Property Valuation Tools',
    shortLabel: 'VALUATION',
    description:
      'Estimate total property price, price per square foot, and transaction add-ons before making an offer.',
    iconName: 'Building2',
  },
  {
    id: 'home-loans',
    name: 'Home Loan Calculators',
    shortLabel: 'HOME LOANS',
    description:
      'Compute monthly reducing-balance EMIs, interest outflow, and full year-by-year amortization schedules.',
    iconName: 'Landmark',
  },
  {
    id: 'tax-registration',
    name: 'Property Tax & Registration Tools',
    shortLabel: 'TAX & DUTY',
    description:
      'Estimate state-configurable stamp duty, deed registration fees, brokerage charges, and municipal property tax.',
    iconName: 'FileCheck2',
  },
  {
    id: 'land-measurement',
    name: 'Land Measurement Converters',
    shortLabel: 'LAND & AREA',
    description:
      'Calculate carpet, built-up, and super built-up areas and convert Sq Ft, Sq m, Acres, Hectares, and regional Bigha.',
    iconName: 'Ruler',
  },
  {
    id: 'construction-cost',
    name: 'Construction Cost Calculators',
    shortLabel: 'CONSTRUCTION',
    description:
      'Plan house building budgets, material-to-labour ratios, stage-wise allocations, and room renovation expenses.',
    iconName: 'HardHat',
  },
  {
    id: 'rental-yield',
    name: 'Rental Income & Yield Tools',
    shortLabel: 'RENTAL YIELD',
    description:
      'Measure gross and net rental yield, vacancy-adjusted cash flow, and recurring landlord operating expenses.',
    iconName: 'KeyRound',
  },
  {
    id: 'property-investment',
    name: 'Property Investment Calculators',
    shortLabel: 'INVESTMENT',
    description:
      'Evaluate long-term holding profits, total ROI, and annualized CAGR across capital appreciation and rent.',
    iconName: 'TrendingUp',
  },
  {
    id: 'property-comparison',
    name: 'Property Comparison Tools',
    shortLabel: 'COMPARISON',
    description:
      'Compare multiple shortlisted flats, villas, or plots side by side on price per sq ft, maintenance, and yield.',
    iconName: 'Scale',
  },
];

export const getCategoryById = (id: string): ToolCategory | undefined =>
  TOOL_CATEGORIES.find((cat) => cat.id === id);
