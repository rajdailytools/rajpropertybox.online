import type { ComponentType } from 'react';
import {
  PropertyAppreciationCalculator,
  PropertyComparisonCalculator,
  PropertyDepreciationCalculator,
  PropertyInvestmentRoiCalculator,
  PropertyResaleValueEstimator,
  PropertyValueEstimator,
  PricePerSqFtCalculator,
  PricePerSqMCalculator,
} from './ValuationCalculators';
import {
  HomeLoanAffordabilityCalculator,
  HomeLoanDownPaymentCalculator,
  HomeLoanEligibilityCalculator,
  HomeLoanEmiCalculator,
  HomeLoanPrepaymentCalculator,
  LoanInterestCalculator,
  MortgageAmortizationCalculator,
  MortgageCalculator,
} from './LoanCalculators';
import {
  NetRentalYieldCalculator,
  PropertyManagementCostCalculator,
  PropertyVacancyLossCalculator,
  RentalIncomeCalculator,
  RentalPropertyCashFlowCalculator,
  RentalYieldCalculator,
  RentVsBuyCalculator,
  SecurityDepositCalculator,
} from './RentalCalculators';
import {
  AcreToSqFtConverter,
  BuildingMaterialCostEstimator,
  ConstructionCostEstimator,
  FlooringCostCalculator,
  LandAreaCalculator,
  PaintQuantityCalculator,
  PlotAreaCalculator,
  SqFtToSqMetreConverter,
} from './LandConstructionCalculators';
import {
  PropertyBreakEvenCalculator,
  PropertyRegistrationCostEstimator,
  RealEstateInvestmentCalculator,
  StampDutyCalculator,
} from './TransactionCalculators';

/** Exact 36 canonical property tool calculators mapped by URL slug */
export const CALCULATOR_REGISTRY: Record<string, ComponentType> = {
  // A. Property Price & Valuation (8)
  'property-value-estimator': PropertyValueEstimator,
  'price-per-square-foot-calculator': PricePerSqFtCalculator,
  'price-per-square-metre-calculator': PricePerSqMCalculator,
  'property-appreciation-calculator': PropertyAppreciationCalculator,
  'property-depreciation-calculator': PropertyDepreciationCalculator,
  'property-resale-value-estimator': PropertyResaleValueEstimator,
  'property-comparison-calculator': PropertyComparisonCalculator,
  'property-investment-roi-calculator': PropertyInvestmentRoiCalculator,

  // B. Home Loan & Mortgage (8)
  'home-loan-emi-calculator': HomeLoanEmiCalculator,
  'mortgage-calculator': MortgageCalculator,
  'home-loan-eligibility-calculator': HomeLoanEligibilityCalculator,
  'home-loan-affordability-calculator': HomeLoanAffordabilityCalculator,
  'home-loan-down-payment-calculator': HomeLoanDownPaymentCalculator,
  'loan-interest-calculator': LoanInterestCalculator,
  'home-loan-prepayment-calculator': HomeLoanPrepaymentCalculator,
  'mortgage-amortization-calculator': MortgageAmortizationCalculator,

  // C. Rental & Property Income (8)
  'rental-yield-calculator': RentalYieldCalculator,
  'rental-income-calculator': RentalIncomeCalculator,
  'net-rental-yield-calculator': NetRentalYieldCalculator,
  'rent-vs-buy-calculator': RentVsBuyCalculator,
  'security-deposit-calculator': SecurityDepositCalculator,
  'rental-property-cash-flow-calculator': RentalPropertyCashFlowCalculator,
  'property-vacancy-loss-calculator': PropertyVacancyLossCalculator,
  'property-management-cost-calculator': PropertyManagementCostCalculator,

  // D. Land & Construction (8)
  'land-area-calculator': LandAreaCalculator,
  'plot-area-calculator': PlotAreaCalculator,
  'square-feet-to-square-metre-converter': SqFtToSqMetreConverter,
  'acre-to-square-feet-converter': AcreToSqFtConverter,
  'construction-cost-estimator': ConstructionCostEstimator,
  'building-material-cost-estimator': BuildingMaterialCostEstimator,
  'paint-quantity-calculator': PaintQuantityCalculator,
  'flooring-cost-calculator': FlooringCostCalculator,

  // E. Property Transaction & Investment (4)
  'property-registration-cost-estimator': PropertyRegistrationCostEstimator,
  'stamp-duty-calculator': StampDutyCalculator,
  'real-estate-investment-calculator': RealEstateInvestmentCalculator,
  'property-break-even-calculator': PropertyBreakEvenCalculator,
};
