import { GUIDES_PART_1 } from './guidesPart1';
import { GUIDES_PART_2 } from './guidesPart2';
import { GUIDES_PART_3 } from './guidesPart3';
import { GUIDES_PART_4 } from './guidesPart4';
import type { GuideCategoryId, PropertyGuide } from './guidesTypes';

export { GUIDE_CATEGORIES, getGuideCategoryById } from './guidesTypes';
export type { GuideCategory, GuideCategoryId, GuideFaq, GuideSection, PropertyGuide } from './guidesTypes';

/** Complete library of 66 unique, original, jurisdiction-aware real estate guides */
export const PROPERTY_GUIDES: PropertyGuide[] = [
  ...GUIDES_PART_1,
  ...GUIDES_PART_2,
  ...GUIDES_PART_3,
  ...GUIDES_PART_4,
];

export const GUIDE_COUNT = PROPERTY_GUIDES.length;

export const getGuideBySlug = (slug: string): PropertyGuide | undefined => {
  const clean = slug.replace(/^\/+|\/+$/g, '');
  return PROPERTY_GUIDES.find((guide) => guide.slug === clean);
};

export const getGuidesByCategory = (categoryId: GuideCategoryId): PropertyGuide[] =>
  PROPERTY_GUIDES.filter((guide) => guide.categoryId === categoryId);
