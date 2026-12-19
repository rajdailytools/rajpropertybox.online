export type CurrencyCode =
  | 'INR'
  | 'USD'
  | 'GBP'
  | 'CAD'
  | 'AUD'
  | 'EUR'
  | 'AED'
  | 'SGD'
  | 'JPY';

export type AreaUnitPreference = 'sqft' | 'sqm';

export interface CountryConfig {
  slug: string;
  code: string;
  name: string;
  shortName: string;
  flag: string;
  currency: CurrencyCode;
  currencySymbol: string;
  currencyLabel: string;
  locale: string;
  defaultAreaUnit: AreaUnitPreference;
  supportedAreaUnits: string[];
  marketNote: string;
  taxDisclosure: string;
  defaultLoanRate: number;
  defaultLoanYears: number;
  defaultPropertyPrice: number;
  defaultMonthlyRent: number;
  featuredToolSlugs: string[];
  keywords: string[];
}

export const CURRENCIES: Record<
  CurrencyCode,
  { code: CurrencyCode; symbol: string; name: string; locale: string; decimals: number }
> = {
  INR: { code: 'INR', symbol: '₹', name: 'Indian Rupee (INR)', locale: 'en-IN', decimals: 0 },
  USD: { code: 'USD', symbol: '$', name: 'US Dollar (USD)', locale: 'en-US', decimals: 0 },
  GBP: { code: 'GBP', symbol: '£', name: 'British Pound (GBP)', locale: 'en-GB', decimals: 0 },
  CAD: { code: 'CAD', symbol: 'CA$', name: 'Canadian Dollar (CAD)', locale: 'en-CA', decimals: 0 },
  AUD: { code: 'AUD', symbol: 'A$', name: 'Australian Dollar (AUD)', locale: 'en-AU', decimals: 0 },
  EUR: { code: 'EUR', symbol: '€', name: 'Euro (EUR)', locale: 'en-IE', decimals: 0 },
  AED: { code: 'AED', symbol: 'AED ', name: 'UAE Dirham (AED)', locale: 'en-AE', decimals: 0 },
  SGD: { code: 'SGD', symbol: 'S$', name: 'Singapore Dollar (SGD)', locale: 'en-SG', decimals: 0 },
  JPY: { code: 'JPY', symbol: '¥', name: 'Japanese Yen (JPY)', locale: 'ja-JP', decimals: 0 },
};

export const CURRENCY_LIST: Array<{ code: CurrencyCode; symbol: string; name: string; locale: string; decimals: number }> =
  Object.values(CURRENCIES);

export const COUNTRIES: CountryConfig[] = [
  {
    slug: 'india',
    code: 'IN',
    name: 'India',
    shortName: 'India',
    flag: '🇮🇳',
    currency: 'INR',
    currencySymbol: '₹',
    currencyLabel: 'INR (₹)',
    locale: 'en-IN',
    defaultAreaUnit: 'sqft',
    supportedAreaUnits: ['Square Feet (sq ft)', 'Square Metres (sq m)', 'Square Yards / Gaj', 'Acres', 'Hectares', 'Regional Bigha'],
    marketNote:
      'Calculators default to Indian Rupee (INR) with lakhs/crores number grouping and support square feet, square metres, acres, and user-selected regional Bigha.',
    taxDisclosure:
      'Stamp duty and registration fees vary by Indian state, municipal limit, property type, and buyer category. Enter your applicable local Sub-Registrar / IGR rate manually.',
    defaultLoanRate: 8.5,
    defaultLoanYears: 20,
    defaultPropertyPrice: 7500000,
    defaultMonthlyRent: 28000,
    featuredToolSlugs: [
      'home-loan-emi-calculator',
      'stamp-duty-calculator',
      'property-registration-cost-estimator',
      'land-area-calculator',
      'construction-cost-estimator',
      'rental-yield-calculator',
    ],
    keywords: ['india', 'inr', 'rupee', 'emi', 'bigha', 'gaj', 'rera', 'stamp duty', 'lakh', 'crore'],
  },
  {
    slug: 'usa',
    code: 'US',
    name: 'United States',
    shortName: 'USA',
    flag: '🇺🇸',
    currency: 'USD',
    currencySymbol: '$',
    currencyLabel: 'USD ($)',
    locale: 'en-US',
    defaultAreaUnit: 'sqft',
    supportedAreaUnits: ['Square Feet (sq ft)', 'Square Metres (sq m)', 'Acres', 'Hectares'],
    marketNote:
      'Configured for US Dollar (USD) and square feet / acres, supporting standard 15-year and 30-year fixed amortization modeling.',
    taxDisclosure:
      'Property transfer taxes, title fees, escrow charges, and annual property taxes vary by US state and county. Enter your local rates manually in all transaction estimators.',
    defaultLoanRate: 6.5,
    defaultLoanYears: 30,
    defaultPropertyPrice: 450000,
    defaultMonthlyRent: 2400,
    featuredToolSlugs: [
      'mortgage-calculator',
      'mortgage-amortization-calculator',
      'rent-vs-buy-calculator',
      'rental-property-cash-flow-calculator',
      'acre-to-square-feet-converter',
      'price-per-square-foot-calculator',
    ],
    keywords: ['usa', 'united states', 'us', 'usd', 'dollar', 'mortgage', 'sqft', 'acre', 'escrow'],
  },
  {
    slug: 'uk',
    code: 'GB',
    name: 'United Kingdom',
    shortName: 'UK',
    flag: '🇬🇧',
    currency: 'GBP',
    currencySymbol: '£',
    currencyLabel: 'GBP (£)',
    locale: 'en-GB',
    defaultAreaUnit: 'sqft',
    supportedAreaUnits: ['Square Feet (sq ft)', 'Square Metres (sq m)', 'Acres', 'Hectares'],
    marketNote:
      'Configured for British Pound (GBP) with flexible square feet and square metre support for residential and buy-to-let calculations.',
    taxDisclosure:
      'Property transaction taxes (SDLT in England/NI, LBTT in Scotland, LTT in Wales) depend on region, buyer status, and value bands. Enter the applicable rate manually.',
    defaultLoanRate: 4.8,
    defaultLoanYears: 25,
    defaultPropertyPrice: 350000,
    defaultMonthlyRent: 1650,
    featuredToolSlugs: [
      'mortgage-calculator',
      'stamp-duty-calculator',
      'net-rental-yield-calculator',
      'home-loan-affordability-calculator',
      'rent-vs-buy-calculator',
      'property-investment-roi-calculator',
    ],
    keywords: ['uk', 'united kingdom', 'britain', 'gbp', 'pound', 'mortgage', 'buy to let', 'sdlt', 'lbtt'],
  },
  {
    slug: 'canada',
    code: 'CA',
    name: 'Canada',
    shortName: 'Canada',
    flag: '🇨🇦',
    currency: 'CAD',
    currencySymbol: 'CA$',
    currencyLabel: 'CAD (CA$)',
    locale: 'en-CA',
    defaultAreaUnit: 'sqft',
    supportedAreaUnits: ['Square Feet (sq ft)', 'Square Metres (sq m)', 'Acres', 'Hectares'],
    marketNote:
      'Configured for Canadian Dollar (CAD) and square feet / acres, suitable for residential mortgage, down payment, and cash flow planning.',
    taxDisclosure:
      'Land transfer taxes, provincial rebates, and municipal closing costs vary across provinces and cities (e.g., municipal double transfer taxes). Enter exact local percentages manually.',
    defaultLoanRate: 4.9,
    defaultLoanYears: 25,
    defaultPropertyPrice: 650000,
    defaultMonthlyRent: 2600,
    featuredToolSlugs: [
      'mortgage-calculator',
      'home-loan-down-payment-calculator',
      'home-loan-affordability-calculator',
      'rent-vs-buy-calculator',
      'property-registration-cost-estimator',
      'rental-property-cash-flow-calculator',
    ],
    keywords: ['canada', 'cad', 'canadian dollar', 'mortgage', 'down payment', 'sqft', 'land transfer'],
  },
  {
    slug: 'australia',
    code: 'AU',
    name: 'Australia',
    shortName: 'Australia',
    flag: '🇦🇺',
    currency: 'AUD',
    currencySymbol: 'A$',
    currencyLabel: 'AUD (A$)',
    locale: 'en-AU',
    defaultAreaUnit: 'sqm',
    supportedAreaUnits: ['Square Metres (sq m)', 'Square Feet (sq ft)', 'Hectares', 'Acres'],
    marketNote:
      'Configured for Australian Dollar (AUD) and metric square metres (sq m) / hectares for home loans, lot areas, and rental property analysis.',
    taxDisclosure:
      'Stamp duty (transfer duty), concessions, and registration fees differ by Australian state and territory. Always enter the applicable state rate manually.',
    defaultLoanRate: 6.1,
    defaultLoanYears: 30,
    defaultPropertyPrice: 750000,
    defaultMonthlyRent: 2900,
    featuredToolSlugs: [
      'mortgage-calculator',
      'stamp-duty-calculator',
      'price-per-square-metre-calculator',
      'rental-yield-calculator',
      'home-loan-prepayment-calculator',
      'land-area-calculator',
    ],
    keywords: ['australia', 'aud', 'australian dollar', 'sqm', 'hectare', 'mortgage', 'transfer duty'],
  },
  {
    slug: 'germany',
    code: 'DE',
    name: 'Germany',
    shortName: 'Germany',
    flag: '🇩🇪',
    currency: 'EUR',
    currencySymbol: '€',
    currencyLabel: 'EUR (€)',
    locale: 'en-IE',
    defaultAreaUnit: 'sqm',
    supportedAreaUnits: ['Square Metres (sq m)', 'Square Feet (sq ft)', 'Hectares', 'Acres'],
    marketNote:
      'Configured for Euro (EUR) and metric square metres (sq m) for property pricing, financing, rental yield, and renovation planning.',
    taxDisclosure:
      'Property transfer tax (Grunderwerbsteuer), notary, and land registry costs vary by German federal state (Bundesland) and agreement terms. Enter applicable rates manually.',
    defaultLoanRate: 3.7,
    defaultLoanYears: 25,
    defaultPropertyPrice: 420000,
    defaultMonthlyRent: 1450,
    featuredToolSlugs: [
      'price-per-square-metre-calculator',
      'mortgage-calculator',
      'property-registration-cost-estimator',
      'net-rental-yield-calculator',
      'square-feet-to-square-metre-converter',
      'construction-cost-estimator',
    ],
    keywords: ['germany', 'deutschland', 'eur', 'euro', 'sqm', 'grunderwerbsteuer', 'mortgage'],
  },
  {
    slug: 'france',
    code: 'FR',
    name: 'France',
    shortName: 'France',
    flag: '🇫🇷',
    currency: 'EUR',
    currencySymbol: '€',
    currencyLabel: 'EUR (€)',
    locale: 'en-IE',
    defaultAreaUnit: 'sqm',
    supportedAreaUnits: ['Square Metres (sq m)', 'Square Feet (sq ft)', 'Hectares', 'Acres'],
    marketNote:
      'Configured for Euro (EUR) and square metres (sq m) to evaluate property purchase pricing, financing, net yields, and resale horizons.',
    taxDisclosure:
      'Notaire fees, registration duties, and local property taxes vary between new-build and resale properties and by department. Enter applicable percentages manually.',
    defaultLoanRate: 3.6,
    defaultLoanYears: 20,
    defaultPropertyPrice: 380000,
    defaultMonthlyRent: 1350,
    featuredToolSlugs: [
      'price-per-square-metre-calculator',
      'mortgage-amortization-calculator',
      'property-registration-cost-estimator',
      'rental-income-calculator',
      'property-break-even-calculator',
      'flooring-cost-calculator',
    ],
    keywords: ['france', 'eur', 'euro', 'sqm', 'notaire', 'mortgage', 'rental'],
  },
  {
    slug: 'uae',
    code: 'AE',
    name: 'United Arab Emirates',
    shortName: 'UAE',
    flag: '🇦🇪',
    currency: 'AED',
    currencySymbol: 'AED ',
    currencyLabel: 'AED',
    locale: 'en-AE',
    defaultAreaUnit: 'sqft',
    supportedAreaUnits: ['Square Feet (sq ft)', 'Square Metres (sq m)', 'Acres', 'Hectares'],
    marketNote:
      'Configured for UAE Dirham (AED) and square feet, supporting freehold apartment, villa, cash flow, and investment return modeling.',
    taxDisclosure:
      'Land department registration charges, trustee fees, and agency fees vary by Emirate (e.g., Dubai, Abu Dhabi) and transaction terms. Enter local fee percentages manually.',
    defaultLoanRate: 4.5,
    defaultLoanYears: 25,
    defaultPropertyPrice: 1600000,
    defaultMonthlyRent: 8500,
    featuredToolSlugs: [
      'price-per-square-foot-calculator',
      'property-investment-roi-calculator',
      'rental-yield-calculator',
      'property-registration-cost-estimator',
      'property-management-cost-calculator',
      'security-deposit-calculator',
    ],
    keywords: ['uae', 'dubai', 'abu dhabi', 'aed', 'dirham', 'sqft', 'roi', 'rental yield'],
  },
  {
    slug: 'singapore',
    code: 'SG',
    name: 'Singapore',
    shortName: 'Singapore',
    flag: '🇸🇬',
    currency: 'SGD',
    currencySymbol: 'S$',
    currencyLabel: 'SGD (S$)',
    locale: 'en-SG',
    defaultAreaUnit: 'sqft',
    supportedAreaUnits: ['Square Feet (sq ft)', 'Square Metres (sq m)', 'Acres'],
    marketNote:
      'Configured for Singapore Dollar (SGD) and square feet (psf) with instant square metre conversion for residential and investment analysis.',
    taxDisclosure:
      'Buyer’s Stamp Duty (BSD), Additional Buyer’s Stamp Duty (ABSD), and legal fees depend on residency status and property count. Enter applicable rates manually.',
    defaultLoanRate: 3.1,
    defaultLoanYears: 25,
    defaultPropertyPrice: 1500000,
    defaultMonthlyRent: 4500,
    featuredToolSlugs: [
      'price-per-square-foot-calculator',
      'stamp-duty-calculator',
      'mortgage-calculator',
      'square-feet-to-square-metre-converter',
      'net-rental-yield-calculator',
      'property-comparison-calculator',
    ],
    keywords: ['singapore', 'sgd', 'psf', 'sqft', 'stamp duty', 'condo', 'mortgage'],
  },
  {
    slug: 'japan',
    code: 'JP',
    name: 'Japan',
    shortName: 'Japan',
    flag: '🇯🇵',
    currency: 'JPY',
    currencySymbol: '¥',
    currencyLabel: 'JPY (¥)',
    locale: 'ja-JP',
    defaultAreaUnit: 'sqm',
    supportedAreaUnits: ['Square Metres (sq m)', 'Square Feet (sq ft)', 'Hectares', 'Acres'],
    marketNote:
      'Configured for Japanese Yen (JPY) and metric square metres (sq m), supporting zero-decimal yen calculations for valuation, loans, and rental yield.',
    taxDisclosure:
      'Real estate acquisition tax, registration license tax, and judicial scrivener fees vary by property classification and local assessment. Enter rates manually.',
    defaultLoanRate: 1.2,
    defaultLoanYears: 35,
    defaultPropertyPrice: 45000000,
    defaultMonthlyRent: 165000,
    featuredToolSlugs: [
      'price-per-square-metre-calculator',
      'mortgage-calculator',
      'rental-yield-calculator',
      'property-depreciation-calculator',
      'property-vacancy-loss-calculator',
      'property-investment-roi-calculator',
    ],
    keywords: ['japan', 'tokyo', 'jpy', 'yen', 'sqm', 'mortgage', 'depreciation', 'yield'],
  },
];

export const getCountryBySlug = (slug: string): CountryConfig | undefined => {
  const clean = slug.toLowerCase().replace(/^\/+|\/+$/g, '');
  return COUNTRIES.find((c) => c.slug === clean);
};

export const getCountryByCurrency = (currency: CurrencyCode): CountryConfig | undefined =>
  COUNTRIES.find((c) => c.currency === currency);
