import { VALUATION_AND_LOAN_TOOLS } from './toolsValuationAndLoans';
import { RENTAL_LAND_TRANSACTION_TOOLS } from './toolsRentalLandTransaction';
import { EXTENDED_TOOLS } from './toolsExtended';
import { getCategoryById } from './siteConfig';
import type { PropertyPurpose, PropertyToolMeta, ToolType } from './toolTypes';

export type { PropertyPurpose, PropertyToolMeta, ToolExample, ToolType } from './toolTypes';

/** Canonical mapping placing every legacy 36 tool cleanly into the exact 15 categories */
const CANONICAL_CATEGORY_OVERRIDE: Record<string, { categoryId: string; purpose: PropertyPurpose }> = {
  // Home Loan & Mortgage
  'home-loan-emi-calculator': { categoryId: 'home-loan-mortgage', purpose: 'buying' },
  'mortgage-calculator': { categoryId: 'home-loan-mortgage', purpose: 'buying' },
  'home-loan-down-payment-calculator': { categoryId: 'home-loan-mortgage', purpose: 'buying' },
  'mortgage-amortization-calculator': { categoryId: 'home-loan-mortgage', purpose: 'planning' },

  // Property Investment
  'real-estate-investment-calculator': { categoryId: 'property-investment', purpose: 'investing' },
  'property-investment-roi-calculator': { categoryId: 'property-investment', purpose: 'investing' },
  'rental-property-cash-flow-calculator': { categoryId: 'property-investment', purpose: 'investing' },

  // Rental & Rental Yield
  'rental-yield-calculator': { categoryId: 'rental-yield', purpose: 'renting' },
  'net-rental-yield-calculator': { categoryId: 'rental-yield', purpose: 'renting' },
  'rental-income-calculator': { categoryId: 'rental-yield', purpose: 'renting' },

  // Property Valuation
  'property-value-estimator': { categoryId: 'property-valuation', purpose: 'buying' },
  'price-per-square-foot-calculator': { categoryId: 'property-valuation', purpose: 'buying' },
  'price-per-square-metre-calculator': { categoryId: 'property-valuation', purpose: 'buying' },
  'property-appreciation-calculator': { categoryId: 'property-valuation', purpose: 'investing' },
  'property-depreciation-calculator': { categoryId: 'property-valuation', purpose: 'planning' },

  // Buy & Sell Property
  'property-resale-value-estimator': { categoryId: 'buy-sell-property', purpose: 'selling' },
  'property-registration-cost-estimator': { categoryId: 'buy-sell-property', purpose: 'buying' },

  // Property Affordability
  'home-loan-affordability-calculator': { categoryId: 'property-affordability', purpose: 'buying' },
  'home-loan-eligibility-calculator': { categoryId: 'property-affordability', purpose: 'buying' },

  // EMI & Repayment
  'home-loan-prepayment-calculator': { categoryId: 'emi-repayment', purpose: 'planning' },
  'loan-interest-calculator': { categoryId: 'emi-repayment', purpose: 'planning' },

  // Tax & Closing Costs
  'stamp-duty-calculator': { categoryId: 'tax-closing-costs', purpose: 'buying' },

  // Land Area & Unit Converters
  'land-area-calculator': { categoryId: 'land-area-converters', purpose: 'planning' },
  'plot-area-calculator': { categoryId: 'land-area-converters', purpose: 'building' },
  'square-feet-to-square-metre-converter': { categoryId: 'land-area-converters', purpose: 'planning' },
  'acre-to-square-feet-converter': { categoryId: 'land-area-converters', purpose: 'planning' },

  // Construction & Building Cost
  'construction-cost-estimator': { categoryId: 'construction-cost', purpose: 'building' },
  'building-material-cost-estimator': { categoryId: 'construction-cost', purpose: 'building' },
  'paint-quantity-calculator': { categoryId: 'construction-cost', purpose: 'building' },
  'flooring-cost-calculator': { categoryId: 'construction-cost', purpose: 'building' },

  // Property Management
  'property-management-cost-calculator': { categoryId: 'property-management', purpose: 'renting' },
  'property-vacancy-loss-calculator': { categoryId: 'property-management', purpose: 'renting' },

  // ROI & Profit
  'property-break-even-calculator': { categoryId: 'roi-profit', purpose: 'investing' },

  // Property Comparison
  'property-comparison-calculator': { categoryId: 'property-comparison', purpose: 'buying' },
  'rent-vs-buy-calculator': { categoryId: 'property-comparison', purpose: 'buying' },

  // Real Estate Planning
  'security-deposit-calculator': { categoryId: 'real-estate-planning', purpose: 'renting' },
};

const RAW_TOOLS: PropertyToolMeta[] = [
  ...VALUATION_AND_LOAN_TOOLS,
  ...RENTAL_LAND_TRANSACTION_TOOLS,
  ...EXTENDED_TOOLS,
];

/** Exact 54 canonical, deduplicated, fully implemented property tools */
export const PROPERTY_TOOLS: PropertyToolMeta[] = RAW_TOOLS.map((tool) => {
  const override = CANONICAL_CATEGORY_OVERRIDE[tool.slug];
  const categoryId = override?.categoryId ?? tool.categoryId;
  const catMeta = getCategoryById(categoryId);
  return {
    ...tool,
    categoryId,
    categoryShort: catMeta?.shortLabel ?? tool.categoryShort,
    accent: tool.accent ?? catMeta?.accent ?? 'blue',
    propertyPurpose: tool.propertyPurpose ?? override?.purpose ?? 'planning',
  };
});

export const TOOL_COUNT = PROPERTY_TOOLS.length;

export const getToolBySlug = (slug: string): PropertyToolMeta | undefined => {
  const clean = slug.replace(/^\/+|\/+$/g, '');
  return PROPERTY_TOOLS.find((tool) => tool.slug === clean);
};

export const getToolsByCategory = (categoryId: string): PropertyToolMeta[] =>
  PROPERTY_TOOLS.filter((tool) => tool.categoryId === categoryId);

export const getToolsByType = (toolType: ToolType): PropertyToolMeta[] =>
  PROPERTY_TOOLS.filter((tool) => tool.toolType === toolType);

/** Legacy URL redirects so previously indexed slugs never 404 */
export const LEGACY_TOOL_REDIRECTS: Record<string, string> = {
  'property-value-calculator': 'property-value-estimator',
  'property-registration-cost-calculator': 'property-registration-cost-estimator',
  'land-area-converter': 'land-area-calculator',
  'square-feet-to-square-meter-converter': 'square-feet-to-square-metre-converter',
  'construction-cost-calculator': 'construction-cost-estimator',
  'property-investment-return-calculator': 'property-investment-roi-calculator',
};
