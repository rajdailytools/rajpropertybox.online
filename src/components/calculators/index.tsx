import type { ComponentType } from 'react';
import {
  HomeLoanEmiCalculator,
  PropertyComparisonCalculator,
  PropertyValueCalculator,
  RealEstateBrokerageCalculator,
} from './ValuationAndLoanCalculators';
import {
  PropertyRegistrationCostCalculator,
  PropertyTaxCalculator,
  StampDutyCalculator,
} from './TaxAndRegistrationCalculators';
import {
  PropertyInvestmentReturnCalculator,
  RentalIncomeCalculator,
  RentalYieldCalculator,
} from './RentalAndInvestmentCalculators';
import {
  BuiltUpAreaCalculator,
  CarpetAreaCalculator,
  LandAreaConverter,
  SqFtToSqMeterConverter,
  SuperBuiltUpAreaCalculator,
} from './AreaAndLandCalculators';
import {
  ConstructionCostCalculator,
  HomeRenovationCostCalculator,
  HouseBuildingBudgetCalculator,
} from './ConstructionCalculators';

export const CALCULATOR_REGISTRY: Record<string, ComponentType> = {
  'property-value-calculator': PropertyValueCalculator,
  'home-loan-emi-calculator': HomeLoanEmiCalculator,
  'property-registration-cost-calculator': PropertyRegistrationCostCalculator,
  'stamp-duty-calculator': StampDutyCalculator,
  'property-tax-calculator': PropertyTaxCalculator,
  'rental-yield-calculator': RentalYieldCalculator,
  'rental-income-calculator': RentalIncomeCalculator,
  'carpet-area-calculator': CarpetAreaCalculator,
  'built-up-area-calculator': BuiltUpAreaCalculator,
  'super-built-up-area-calculator': SuperBuiltUpAreaCalculator,
  'land-area-converter': LandAreaConverter,
  'square-feet-to-square-meter-converter': SqFtToSqMeterConverter,
  'construction-cost-calculator': ConstructionCostCalculator,
  'house-building-budget-calculator': HouseBuildingBudgetCalculator,
  'property-investment-return-calculator': PropertyInvestmentReturnCalculator,
  'real-estate-brokerage-calculator': RealEstateBrokerageCalculator,
  'home-renovation-cost-calculator': HomeRenovationCostCalculator,
  'property-comparison-calculator': PropertyComparisonCalculator,
};
