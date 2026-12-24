export type NeonAccent = 'blue' | 'cyan' | 'purple' | 'magenta' | 'gold' | 'emerald';

export const NEON_ACCENT_STYLES: Record<
  NeonAccent,
  {
    ring: string;
    border: string;
    orbBg: string;
    iconColor: string;
    glowShadow: string;
    activeGlow: string;
    pillText: string;
    cardGradient: string;
    shortcutBg: string;
  }
> = {
  blue: {
    ring: 'from-[#00B8FF] via-[#3B82F6] to-[#00F5D4]',
    border: 'border-[#00B8FF]/55 hover:border-[#00B8FF]',
    orbBg: 'bg-gradient-to-br from-[#00B8FF]/30 via-[#071B3D]/95 to-[#020817]',
    iconColor: 'text-[#00B8FF]',
    glowShadow: 'shadow-[0_0_24px_rgba(0,184,255,0.28)] hover:shadow-[0_0_34px_rgba(0,184,255,0.52)]',
    activeGlow: 'shadow-[0_0_38px_rgba(0,184,255,0.62)] ring-2 ring-[#00B8FF]/80',
    pillText: 'text-[#0284C7] dark:text-[#00B8FF]',
    cardGradient: 'from-[#00B8FF]/18 via-[#071B3D]/85 to-[#020817]/95',
    shortcutBg: 'bg-gradient-to-r from-[#0284C7] via-[#0077FF] to-[#00B8FF]',
  },
  emerald: {
    ring: 'from-[#00D68F] via-[#00F5D4] to-[#22C55E]',
    border: 'border-[#00D68F]/55 hover:border-[#00F5D4]',
    orbBg: 'bg-gradient-to-br from-[#00D68F]/30 via-[#06332D]/95 to-[#020817]',
    iconColor: 'text-[#00F5D4]',
    glowShadow: 'shadow-[0_0_24px_rgba(0,214,143,0.28)] hover:shadow-[0_0_34px_rgba(0,245,212,0.52)]',
    activeGlow: 'shadow-[0_0_38px_rgba(0,245,212,0.62)] ring-2 ring-[#00F5D4]/80',
    pillText: 'text-[#059669] dark:text-[#00F5D4]',
    cardGradient: 'from-[#00D68F]/18 via-[#052B28]/85 to-[#020817]/95',
    shortcutBg: 'bg-gradient-to-r from-[#059669] via-[#00B37E] to-[#00D68F]',
  },
  gold: {
    ring: 'from-[#FFD000] via-[#F59E0B] to-[#FF7A00]',
    border: 'border-[#FFD000]/65 hover:border-[#FFD000]',
    orbBg: 'bg-gradient-to-br from-[#FFD000]/32 via-[#3B2106]/95 to-[#020817]',
    iconColor: 'text-[#FFD000]',
    glowShadow: 'shadow-[0_0_24px_rgba(255,208,0,0.32)] hover:shadow-[0_0_36px_rgba(255,208,0,0.58)]',
    activeGlow: 'shadow-[0_0_42px_rgba(255,208,0,0.72)] ring-2 ring-[#FFD000]/90',
    pillText: 'text-[#B45309] dark:text-[#FFD000]',
    cardGradient: 'from-[#FFD000]/20 via-[#2E1A06]/85 to-[#020817]/95',
    shortcutBg: 'bg-gradient-to-r from-[#D97706] via-[#F59E0B] to-[#FF7A00]',
  },
  purple: {
    ring: 'from-[#8B35FF] via-[#A855F7] to-[#00B8FF]',
    border: 'border-[#8B35FF]/60 hover:border-[#A855F7]',
    orbBg: 'bg-gradient-to-br from-[#8B35FF]/32 via-[#1F0B47]/95 to-[#020817]',
    iconColor: 'text-[#C084FC]',
    glowShadow: 'shadow-[0_0_24px_rgba(139,53,255,0.32)] hover:shadow-[0_0_36px_rgba(139,53,255,0.58)]',
    activeGlow: 'shadow-[0_0_40px_rgba(139,53,255,0.68)] ring-2 ring-[#A855F7]/85',
    pillText: 'text-[#7C3AED] dark:text-[#C084FC]',
    cardGradient: 'from-[#8B35FF]/20 via-[#190A3D]/85 to-[#020817]/95',
    shortcutBg: 'bg-gradient-to-r from-[#6D28D9] via-[#8B35FF] to-[#A855F7]',
  },
  magenta: {
    ring: 'from-[#F000D8] via-[#EC4899] to-[#8B35FF]',
    border: 'border-[#F000D8]/55 hover:border-[#F000D8]',
    orbBg: 'bg-gradient-to-br from-[#F000D8]/30 via-[#380638]/95 to-[#020817]',
    iconColor: 'text-[#FF6BE9]',
    glowShadow: 'shadow-[0_0_24px_rgba(240,0,216,0.30)] hover:shadow-[0_0_36px_rgba(240,0,216,0.56)]',
    activeGlow: 'shadow-[0_0_40px_rgba(240,0,216,0.66)] ring-2 ring-[#F000D8]/85',
    pillText: 'text-[#C026D3] dark:text-[#FF6BE9]',
    cardGradient: 'from-[#F000D8]/18 via-[#2E0732]/85 to-[#020817]/95',
    shortcutBg: 'bg-gradient-to-r from-[#A21CAF] via-[#DB2777] to-[#F000D8]',
  },
  cyan: {
    ring: 'from-[#00F5D4] via-[#00B8FF] to-[#8B35FF]',
    border: 'border-[#00F5D4]/55 hover:border-[#00F5D4]',
    orbBg: 'bg-gradient-to-br from-[#00F5D4]/28 via-[#062C3B]/95 to-[#020817]',
    iconColor: 'text-[#00F5D4]',
    glowShadow: 'shadow-[0_0_24px_rgba(0,245,212,0.28)] hover:shadow-[0_0_34px_rgba(0,245,212,0.52)]',
    activeGlow: 'shadow-[0_0_38px_rgba(0,245,212,0.65)] ring-2 ring-[#00F5D4]/85',
    pillText: 'text-[#0D9488] dark:text-[#00F5D4]',
    cardGradient: 'from-[#00F5D4]/18 via-[#062735]/85 to-[#020817]/95',
    shortcutBg: 'bg-gradient-to-r from-[#0891B2] via-[#00B8FF] to-[#00F5D4]',
  },
};

export const SITE_CONFIG = {
  brandName: 'RajPropertyBox',
  brandPrefix: 'RajProperty',
  brandSuffix: 'Box',
  domain: 'https://www.rajpropertybox.online',
  domainDisplay: 'www.rajpropertybox.online',
  owner: 'Raj Singh Sengar',
  founderQualification: 'B.Sc. Physics',
  founderRole: 'Founder of RajToolBox Network',
  founderPhoto: '/assets/aistudio/1798105788942_f4e31304.jpg',
  network: 'RajToolBox Network',
  networkUrl: 'https://www.rajtoolbox.com/',
  email: 'rajdailytools@gmail.com',
  tagline: 'Smart Property Decisions. Powerful Tools.',
  headerSubtitle: 'PROPERTY & REAL ESTATE TOOLS PLATFORM',
  description:
    'Property and real estate calculators and educational guides platform for home loans, EMI, investment ROI, rental yield, valuation, land measurement, and construction costs across 15 categories.',
  heroKicker: 'PROPERTY TOOLS • LOAN & EMI • INVESTMENT • RENTAL • GUIDES',
  heroHeadingPrimary: 'All-in-One Property & Real Estate',
  heroHeadingAccent: 'Tools Platform',
  heroSubtitle:
    'Property Loan, EMI, Investment, Rental Yield, Valuation, Land Measurement, and 50+ Free Real Estate Calculators plus comprehensive educational guides.',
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
  slug: string;
  name: string;
  shortName: string;
  shortLabel: string;
  description: string;
  iconName: string;
  accent: NeonAccent;
  popularOnHome?: boolean;
}

/** Exact 15 Property Tool Categories with unique 3D circular icon styling */
export const TOOL_CATEGORIES: ToolCategory[] = [
  {
    id: 'home-loan-mortgage',
    slug: 'home-loan-mortgage',
    name: 'Home Loan & Mortgage Calculators',
    shortName: 'Home Loan',
    shortLabel: 'HOME LOANS',
    description:
      'Calculate monthly EMI, mortgage PITI payments, loan-to-value ratios, down payment plans, and amortization schedules.',
    iconName: 'Home',
    accent: 'purple',
    popularOnHome: true,
  },
  {
    id: 'property-investment',
    slug: 'property-investment',
    name: 'Property Investment Calculators',
    shortName: 'Investment',
    shortLabel: 'INVESTMENT',
    description:
      'Model leveraged real estate investments, rental cash flow, cap rates, and total investment ROI over your holding horizon.',
    iconName: 'Building2',
    accent: 'emerald',
    popularOnHome: true,
  },
  {
    id: 'rental-yield',
    slug: 'rental-yield',
    name: 'Rental & Rental Yield Calculators',
    shortName: 'Rental Yield',
    shortLabel: 'RENTAL YIELD',
    description:
      'Compare gross rental yield, itemized net rental yield, and vacancy-adjusted monthly landlord income.',
    iconName: 'KeyRound',
    accent: 'gold',
    popularOnHome: true,
  },
  {
    id: 'property-valuation',
    slug: 'property-valuation',
    name: 'Property Valuation Tools',
    shortName: 'Valuation',
    shortLabel: 'VALUATION',
    description:
      'Estimate property value, price per sq ft or sq m, compound appreciation, and straight-line or declining depreciation.',
    iconName: 'TrendingUp',
    accent: 'blue',
    popularOnHome: true,
  },
  {
    id: 'buy-sell-property',
    slug: 'buy-sell-property',
    name: 'Buy & Sell Property Calculators',
    shortName: 'Buy & Sell',
    shortLabel: 'BUY & SELL',
    description:
      'Estimate total purchase outlay, net resale proceeds, brokerage commissions, and deed registration costs.',
    iconName: 'Handshake',
    accent: 'magenta',
    popularOnHome: true,
  },
  {
    id: 'property-affordability',
    slug: 'property-affordability',
    name: 'Property Affordability Calculators',
    shortName: 'Affordability',
    shortLabel: 'AFFORDABILITY',
    description:
      'Determine a comfortable home budget and indicative borrowing power from income, debts, and housing ratios.',
    iconName: 'Wallet',
    accent: 'cyan',
    popularOnHome: true,
  },
  {
    id: 'emi-repayment',
    slug: 'emi-repayment',
    name: 'Property EMI & Repayment Tools',
    shortName: 'EMI & Payoff',
    shortLabel: 'REPAYMENT',
    description:
      'Compare interest scenarios, simulate prepayments, calculate early payoff timelines, and compare two loan offers.',
    iconName: 'Percent',
    accent: 'blue',
    popularOnHome: true,
  },
  {
    id: 'tax-closing-costs',
    slug: 'tax-closing-costs',
    name: 'Property Tax & Closing Cost Calculators',
    shortName: 'Tax & Closing',
    shortLabel: 'TAX & CLOSING',
    description:
      'Estimate stamp duty, annual property tax, and itemized buyer or seller closing costs using user-entered local rates.',
    iconName: 'Receipt',
    accent: 'gold',
    popularOnHome: true,
  },
  {
    id: 'land-area-converters',
    slug: 'land-area-converters',
    name: 'Land Area & Unit Converters',
    shortName: 'Land Area',
    shortLabel: 'LAND & UNITS',
    description:
      'Measure plots and convert accurately across sq ft, sq m, sq yd, acres, hectares, and regional Indian Bigha.',
    iconName: 'Ruler',
    accent: 'emerald',
    popularOnHome: true,
  },
  {
    id: 'construction-cost',
    slug: 'construction-cost',
    name: 'Construction & Building Cost Calculators',
    shortName: 'Construction',
    shortLabel: 'CONSTRUCTION',
    description:
      'Budget building construction, room renovations, itemized materials, wall paint volume, and flooring installation.',
    iconName: 'HardHat',
    accent: 'gold',
    popularOnHome: true,
  },
  {
    id: 'property-management',
    slug: 'property-management',
    name: 'Property Management Tools',
    shortName: 'Management',
    shortLabel: 'MANAGEMENT',
    description:
      'Track management agency fees, vacancy revenue loss, occupancy rates, and itemized annual landlord expenses.',
    iconName: 'Briefcase',
    accent: 'purple',
  },
  {
    id: 'commercial-real-estate',
    slug: 'commercial-real-estate',
    name: 'Commercial Real Estate Calculators',
    shortName: 'Commercial',
    shortLabel: 'COMMERCIAL',
    description:
      'Evaluate commercial property NOI, capitalization rates, implied asset value, DSCR, and leveraged returns.',
    iconName: 'Building',
    accent: 'cyan',
  },
  {
    id: 'roi-profit',
    slug: 'roi-profit',
    name: 'Real Estate ROI & Profit Calculators',
    shortName: 'ROI & Profit',
    shortLabel: 'ROI & PROFIT',
    description:
      'Calculate capital gains using user-entered tax rates, cash-on-cash returns, and property break-even horizons.',
    iconName: 'BarChart3',
    accent: 'emerald',
  },
  {
    id: 'property-comparison',
    slug: 'property-comparison',
    name: 'Property Comparison Tools',
    shortName: 'Comparison',
    shortLabel: 'COMPARISON',
    description:
      'Compare shortlisted properties side by side or evaluate long-term net costs of renting versus buying.',
    iconName: 'Scale',
    accent: 'magenta',
  },
  {
    id: 'real-estate-planning',
    slug: 'real-estate-planning',
    name: 'Real Estate Planning Tools',
    shortName: 'Planning',
    shortLabel: 'PLANNING',
    description:
      'Plan multi-property portfolios, track usable home equity, and budget refundable lease security deposits.',
    iconName: 'Target',
    accent: 'blue',
  },
];

export const QUICK_SHORTCUT_CATEGORIES = [
  {
    categorySlug: 'home-loan-mortgage',
    title: 'Home Loan Calculators',
    iconName: 'Home',
    accent: 'blue' as NeonAccent,
  },
  {
    categorySlug: 'property-investment',
    title: 'Property Investment',
    iconName: 'Building2',
    accent: 'emerald' as NeonAccent,
  },
  {
    categorySlug: 'rental-yield',
    title: 'Rental Calculators',
    iconName: 'KeyRound',
    accent: 'gold' as NeonAccent,
  },
  {
    categorySlug: 'property-valuation',
    title: 'Property Valuation Tools',
    iconName: 'TrendingUp',
    accent: 'magenta' as NeonAccent,
  },
];

export const getCategoryById = (id: string): ToolCategory | undefined =>
  TOOL_CATEGORIES.find((cat) => cat.id === id || cat.slug === id);
