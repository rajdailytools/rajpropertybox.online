import { VALUATION_AND_LOAN_TOOLS } from './toolsValuationAndLoans';
import { RENTAL_LAND_TRANSACTION_TOOLS } from './toolsRentalLandTransaction';
import type { PropertyToolMeta, ToolType } from './toolTypes';

export type { PropertyToolMeta, ToolExample, ToolType } from './toolTypes';

export const PROPERTY_TOOLS: PropertyToolMeta[] = [
  ...VALUATION_AND_LOAN_TOOLS,
  ...RENTAL_LAND_TRANSACTION_TOOLS,
];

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
