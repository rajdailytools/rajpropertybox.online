import { ALL_COUNTRY_SLUGS, type PropertyToolMeta } from './toolTypes';

export const RENTAL_LAND_TRANSACTION_TOOLS: PropertyToolMeta[] = [
  // === C. RENTAL & PROPERTY INCOME TOOLS (8) ===
  {
    id: 'rental-yield-calculator',
    slug: 'rental-yield-calculator',
    name: 'Rental Yield Calculator',
    categoryId: 'rental-income',
    categoryShort: 'RENTAL & INCOME',
    toolType: 'calculator',
    iconName: 'Percent',
    shortDescription:
      'Compare gross rental yield vs. net rental yield after annual operating expenses and acquisition costs.',
    seoTitle: 'Rental Yield Calculator – Gross & Net Yield | RajPropertyBox',
    seoDescription:
      'Calculate both gross and net rental yield on residential or commercial property with transparent expense deductions and payback period.',
    keywords: ['rental yield', 'gross yield', 'net yield', 'rent return', 'cap rate', 'landlord yield'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: true,
    popular: true,
    recentlyAdded: false,
    addedOrder: 6,
    howItWorks: [
      'Gross Rental Yield divides annual gross rent directly by property purchase price.',
      'Net Rental Yield deducts your entered annual operating expenses and divides by total acquisition cost (purchase price + closing/fit-out costs).',
    ],
    howToUse: [
      'Enter Property Purchase Price and optional Closing/Transaction Costs.',
      'Enter expected Monthly Rent.',
      'Enter total Annual Property Expenses (maintenance, taxes, insurance, repairs).',
      'Compare Gross Yield vs. Net Yield and simple capital payback years.',
    ],
    formulaTitle: 'Gross vs. Net Rental Yield',
    formulaExpression:
      'Gross Yield = (Annual Rent ÷ Price) × 100 | Net Yield = [(Annual Rent − Expenses) ÷ Total Cost] × 100',
    formulaExplanation: 'Always compare net yield against alternative investments since expenses vary heavily by building.',
    examples: [
      {
        title: 'Residential Rental Yield Check',
        inputs: 'Price: $300,000 | Closing: $15,000 | Rent: $1,800/mo | Expenses: $4,200/yr',
        result: 'Gross Yield: 7.20% | Net Yield: 5.52% | Net Annual Rent: $17,400',
        note: 'Shows the real spread between headline gross yield and net yield.',
      },
    ],
    assumptions: [
      'Pre-tax estimate; income taxes and mortgage interest payments are excluded.',
      'Rental income and occupancy are user assumptions and never guaranteed.',
    ],
    faqs: [
      {
        question: 'Why is Net Yield always lower than Gross Yield?',
        answer: 'Net Yield subtracts recurring ownership expenses and includes acquisition costs such as closing fees and initial repairs.',
      },
    ],
    relatedToolSlugs: ['net-rental-yield-calculator', 'rental-income-calculator', 'rental-property-cash-flow-calculator'],
    disclaimer: 'Illustrative Yield: Actual landlord returns depend on occupancy, upkeep, and local tax rules.',
  },
  {
    id: 'rental-income-calculator',
    slug: 'rental-income-calculator',
    name: 'Rental Income Calculator',
    categoryId: 'rental-income',
    categoryShort: 'RENTAL & INCOME',
    toolType: 'calculator',
    iconName: 'KeyRound',
    shortDescription:
      'Estimate monthly and annual net rental income after vacancy allowance, maintenance, taxes, and repairs.',
    seoTitle: 'Rental Income Calculator – Monthly & Annual Net Rent | RajPropertyBox',
    seoDescription:
      'Estimate realistic landlord rental income after vacancy loss, HOA/maintenance dues, property tax, insurance, and repair reserves.',
    keywords: ['rental income', 'net rent', 'landlord income', 'rent profit', 'noi', 'vacancy'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: false,
    popular: true,
    recentlyAdded: false,
    addedOrder: 7,
    howItWorks: [
      'Calculates gross annual rent, deducts a percentage vacancy allowance to reflect tenant turnover gaps, then subtracts recurring landlord operating expenses.',
      'Reports both monthly and annual pre-tax Net Operating Income (NOI) alongside the total expense ratio.',
    ],
    howToUse: [
      'Enter Monthly Gross Rent and expected Vacancy Allowance % (e.g., 8.33% ≈ 1 month/yr).',
      'Enter Monthly Maintenance paid by the owner.',
      'Enter Annual Property Tax and Annual Repairs/Insurance.',
      'Review effective monthly and annual net rental income.',
    ],
    formulaTitle: 'Net Rental Income (NOI) Formula',
    formulaExpression: 'Net Annual Income = (Monthly Rent × 12) − Vacancy Loss − Annual Operating Expenses',
    formulaExplanation: 'Expense Ratio (%) = [(Vacancy Loss + Operating Expenses) ÷ Gross Annual Rent] × 100.',
    examples: [
      {
        title: 'Vacancy-Adjusted Rent Projection',
        inputs: 'Rent: $2,200/mo | Vacancy: 5% | Maint: $200/mo | Tax & Repairs: $3,000/yr',
        result: 'Gross: $26,400 | Vacancy: -$1,320 | Expenses: -$5,400 | Net: $19,680/yr ($1,640/mo)',
        note: 'Includes a realistic buffer for turnover between tenants.',
      },
    ],
    assumptions: [
      'Pre-tax NOI estimate excluding mortgage debt service and income taxes.',
      'Rental income depends on lease execution and tenant reliability.',
    ],
    faqs: [
      {
        question: 'Should tenant-paid utilities or dues be included?',
        answer: 'Enter only expenses paid by the property owner/landlord.',
      },
    ],
    relatedToolSlugs: ['rental-yield-calculator', 'rental-property-cash-flow-calculator', 'property-vacancy-loss-calculator'],
    disclaimer: 'Pre-Tax Estimate: Excludes income tax and mortgage payments.',
  },
  {
    id: 'net-rental-yield',
    slug: 'net-rental-yield-calculator',
    name: 'Net Rental Yield Calculator',
    categoryId: 'rental-income',
    categoryShort: 'RENTAL & INCOME',
    toolType: 'calculator',
    iconName: 'Coins',
    shortDescription:
      'Detailed net rental yield calculator separating property tax, maintenance, insurance, vacancy, and management fees.',
    seoTitle: 'Net Rental Yield Calculator – Itemized Expenses | RajPropertyBox',
    seoDescription:
      'Calculate precise net rental yield with itemized deductions for vacancy, maintenance, property tax, insurance, repairs, and management fees.',
    keywords: ['net rental yield', 'net yield', 'itemized yield', 'cap rate', 'expense ratio', 'buy to let yield'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: false,
    popular: false,
    recentlyAdded: true,
    addedOrder: 31,
    howItWorks: [
      'Breaks landlord ownership costs into explicit line items—property tax, HOA/maintenance, insurance, repairs, management fee %, and vacancy %—instead of one lump sum.',
      'Compares Gross Yield directly against itemized Net Yield and displays the exact yield drag from each expense category.',
    ],
    howToUse: [
      'Enter Property Purchase Price and Acquisition/Closing Costs.',
      'Enter expected Monthly Rent and Vacancy Rate (%).',
      'Enter itemized Annual Tax, Maintenance, Insurance, Repairs, and Management Fee (%).',
      'Review Net Yield %, Net Operating Income, and total expense drag.',
    ],
    formulaTitle: 'Itemized Net Rental Yield Formula',
    formulaExpression:
      'Net Yield = [(Effective Annual Rent − Tax − Maintenance − Insurance − Repairs − Mgmt Fee) ÷ Total Acquisition Cost] × 100',
    formulaExplanation: 'Effective Annual Rent = (Monthly Rent × 12) × (1 − Vacancy % ÷ 100).',
    examples: [
      {
        title: 'UK Buy-to-Let Itemized Yield',
        inputs: 'Cost: £320,000 | Rent: £1,550/mo | Vacancy: 5% | Mgmt: 10% | Other Costs: £2,400/yr',
        result: 'Gross Yield: 5.81% | Net Yield: 4.22% | Net NOI: £13,503/yr',
        note: 'Itemizing management and vacancy reveals true cash return.',
      },
    ],
    assumptions: [
      'Pre-tax unleveraged yield (often used alongside capitalization rate).',
      'Income tax and mortgage financing costs are excluded.',
    ],
    faqs: [
      {
        question: 'How is Net Rental Yield different from Cash-on-Cash Return?',
        answer: 'Net Rental Yield assumes an all-cash purchase, whereas Cash-on-Cash Return (in our Cash Flow tool) compares annual cash flow after mortgage payments against your actual cash down payment.',
      },
    ],
    relatedToolSlugs: ['rental-yield-calculator', 'rental-property-cash-flow-calculator', 'property-management-cost-calculator'],
    disclaimer: 'Estimate Only: Enter accurate local maintenance, insurance, and tax figures.',
  },
  {
    id: 'rent-vs-buy',
    slug: 'rent-vs-buy-calculator',
    name: 'Rent vs Buy Calculator',
    categoryId: 'rental-income',
    categoryShort: 'RENTAL & INCOME',
    toolType: 'comparison',
    iconName: 'Scale',
    shortDescription:
      'Compare total cumulative wealth and net cost of renting vs. buying a home over your planned stay.',
    seoTitle: 'Rent vs Buy Calculator – Homeownership Comparison | RajPropertyBox',
    seoDescription:
      'Compare the long-term net cost of buying a home versus renting and investing the down payment over any holding period.',
    keywords: ['rent vs buy', 'buy or rent', 'should i rent or buy', 'home ownership cost', 'renting comparison'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: true,
    popular: true,
    recentlyAdded: true,
    addedOrder: 32,
    howItWorks: [
      'Simulates both paths year by year: Buying (down payment, closing costs, mortgage payments, property tax/maintenance, home appreciation, selling costs) vs. Renting (growing monthly rent + investing the saved upfront cash at an assumed annual return).',
      'Compares final net cost / net wealth at the end of your horizon and identifies which option comes out ahead under your exact assumptions.',
    ],
    howToUse: [
      'Enter Home Price, Down Payment %, Mortgage Rate, Term, Annual Property Tax/Maint %, and assumed Home Appreciation %.',
      'Enter comparable Monthly Rent, Annual Rent Increase %, and assumed Investment Return % on saved cash.',
      'Set Planned Stay (Years) and Selling Cost %.',
      'Compare Net Buying Cost vs. Net Renting Cost.',
    ],
    formulaTitle: 'Net Wealth Comparison Model',
    formulaExpression:
      'Net Buy Cost = Total Cash Out − (Future Home Value − Selling Costs − Loan Balance)',
    formulaExplanation: 'Net Rent Cost = Total Rent Paid − Investment Gains Earned on Unspent Down Payment & Closing Cash.',
    examples: [
      {
        title: '7-Year Rent vs. Buy Scenario',
        inputs: 'Home: $450k (20% down, 6% loan, 3% growth) vs. Rent: $2,200/mo (3% hike, 6% invest)',
        result: 'Compares exact ending equity minus transaction costs vs. invested portfolio.',
        note: 'Longer stays generally favor buying because closing costs spread over more years.',
      },
    ],
    assumptions: [
      'Highly sensitive to assumed home appreciation, rent inflation, and investment return—test multiple scenarios.',
      'Does not automatically model country-specific mortgage interest tax deductions.',
    ],
    faqs: [
      {
        question: 'Why does changing the holding period flip the winner?',
        answer: 'Buying incurs upfront closing costs and future selling fees. Over short stays (2–4 years), those transaction costs often outweigh early equity buildup.',
      },
    ],
    relatedToolSlugs: ['mortgage-calculator', 'property-break-even-calculator', 'home-loan-down-payment-calculator'],
    disclaimer: 'Hypothetical Comparison: Future market returns, rents, and interest rates are never guaranteed.',
  },
  {
    id: 'security-deposit',
    slug: 'security-deposit-calculator',
    name: 'Security Deposit Calculator',
    categoryId: 'rental-income',
    categoryShort: 'RENTAL & INCOME',
    toolType: 'calculator',
    iconName: 'Shield',
    shortDescription:
      'Calculate refundable rental security deposit, advance rent, move-in cash required, and optional deposit deductions.',
    seoTitle: 'Security Deposit Calculator – Move-In & Refund Estimator | RajPropertyBox',
    seoDescription:
      'Calculate rental security deposit by months of rent or fixed amount, total move-in cash needed, and net refund after itemized deductions.',
    keywords: ['security deposit', 'rental deposit', 'move in cost', 'tenant deposit', 'refund calculator', 'bond'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: false,
    popular: false,
    recentlyAdded: true,
    addedOrder: 33,
    howItWorks: [
      'Computes the security deposit either as a multiple of monthly rent (e.g., 1, 2, 3, or 6 months) or a custom fixed amount.',
      'Calculates both upfront Move-In Cost (deposit + first month rent + optional fees) and Estimated Move-Out Refund (deposit minus user-entered cleaning/repair deductions).',
    ],
    howToUse: [
      'Enter Monthly Rent and choose Months Multiplier or Fixed Deposit Amount.',
      'Optionally add First Month Rent, Agency/Brokerage Fee, or Utility Setup fees to see total Move-In Cash.',
      'Optionally enter Repair, Cleaning, or Unpaid Utility deductions to estimate net refund.',
    ],
    formulaTitle: 'Deposit & Refund Formula',
    formulaExpression:
      'Move-In Total = Security Deposit + Advance Rent + Fees | Refund = max(0, Deposit − Deductions)',
    formulaExplanation: 'Where applicable, optional deposit interest earned may be added manually.',
    examples: [
      {
        title: 'Standard 2-Month Residential Lease',
        inputs: 'Rent: $2,000/mo | Deposit: 2 months | Advance: 1 month | Deductions: $250 cleaning',
        result: 'Deposit: $4,000 | Move-In Cash: $6,000 | Est. Refund: $3,750',
        note: 'Confirm statutory deposit caps under your local tenancy laws.',
      },
    ],
    assumptions: [
      'Does not enforce country/city legal maximum deposit caps—check local tenancy regulations.',
    ],
    faqs: [
      {
        question: 'Can security deposit laws cap how many months landlords can charge?',
        answer: 'Yes. Many countries, states, and cities cap residential deposits (for example, 1–2 months in many US states or 5 weeks in England). Always check local rules.',
      },
    ],
    relatedToolSlugs: ['rental-income-calculator', 'property-management-cost-calculator', 'rental-yield-calculator'],
    disclaimer: 'Planning Tool Only: Verify legal deposit limits and escrow rules in your jurisdiction.',
  },
  {
    id: 'rental-cash-flow',
    slug: 'rental-property-cash-flow-calculator',
    name: 'Rental Property Cash Flow Calculator',
    categoryId: 'rental-income',
    categoryShort: 'RENTAL & INCOME',
    toolType: 'calculator',
    iconName: 'Briefcase',
    shortDescription:
      'Calculate monthly/annual cash flow after mortgage payments, vacancy, expenses, plus Cash-on-Cash return & DSCR.',
    seoTitle: 'Rental Property Cash Flow Calculator – DSCR & Cash-on-Cash | RajPropertyBox',
    seoDescription:
      'Analyze leveraged rental property cash flow, Net Operating Income (NOI), Debt Service Coverage Ratio (DSCR), and Cash-on-Cash return.',
    keywords: ['cash flow', 'rental cash flow', 'cash on cash', 'dscr', 'noi', 'investment property', 'landlord'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: true,
    popular: true,
    recentlyAdded: true,
    addedOrder: 34,
    howItWorks: [
      'Computes Net Operating Income (NOI) from gross rent minus vacancy and operating expenses, then subtracts your monthly mortgage Principal & Interest payment.',
      'Also outputs Cash-on-Cash Return (annual cash flow ÷ total cash invested) and Debt Service Coverage Ratio (NOI ÷ annual mortgage debt).',
    ],
    howToUse: [
      'Enter Purchase Price, Down Payment %, Closing/Rehab Cash, Mortgage Rate, and Term.',
      'Enter Monthly Rent, Vacancy %, and Annual Operating Expenses.',
      'Inspect Monthly Cash Flow, Annual Cash Flow, Cap Rate, Cash-on-Cash %, and DSCR.',
    ],
    formulaTitle: 'Cash Flow, Cash-on-Cash & DSCR',
    formulaExpression:
      'Cash Flow = NOI − Annual Mortgage Debt | CoC (%) = (Annual Cash Flow ÷ Cash Invested) × 100 | DSCR = NOI ÷ Debt',
    formulaExplanation: 'A DSCR above 1.0 indicates property operating income covers mortgage P&I before taxes.',
    examples: [
      {
        title: 'Leveraged Rental Property Check',
        inputs: 'Price: $320k | Down: 25% ($80k) | Closing: $10k | Rent: $2,300 | Exp: $5,400/yr | Loan: 6.5%/30yr',
        result: 'NOI: $20,820/yr | Mortgage: $18,203/yr | Cash Flow: +$2,617/yr (+$218/mo) | DSCR: 1.14×',
        note: 'Positive cash flow helps cushion maintenance surprises and vacancies.',
      },
    ],
    assumptions: [
      'Pre-tax cash flow estimate excluding income taxes and depreciation deductions.',
      'Assumes fixed mortgage rate and stable rent entered by user.',
    ],
    faqs: [
      {
        question: 'What is a healthy DSCR for rental properties?',
        answer: 'Many investment lenders look for DSCR of 1.20× or higher, meaning operating income exceeds debt payments by at least 20%.',
      },
    ],
    relatedToolSlugs: ['net-rental-yield-calculator', 'property-vacancy-loss-calculator', 'real-estate-investment-calculator'],
    disclaimer: 'Illustrative Cash Flow: Actual rental performance depends on occupancy, interest resets, and repairs.',
  },
  {
    id: 'property-vacancy-loss',
    slug: 'property-vacancy-loss-calculator',
    name: 'Property Vacancy Loss Calculator',
    categoryId: 'rental-income',
    categoryShort: 'RENTAL & INCOME',
    toolType: 'calculator',
    iconName: 'Clock',
    shortDescription:
      'Quantify lost rental revenue from vacant days, weeks, or multi-unit vacancy rates plus tenant turnover costs.',
    seoTitle: 'Property Vacancy Loss Calculator – Multi-Unit & Turnover | RajPropertyBox',
    seoDescription:
      'Calculate annual rental income lost to vacant weeks or days, effective occupancy rate, and optional tenant turnover costs across one or more units.',
    keywords: ['vacancy loss', 'vacancy rate', 'occupancy', 'turnover cost', 'vacant days', 'empty unit'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: false,
    popular: false,
    recentlyAdded: true,
    addedOrder: 35,
    howItWorks: [
      'Calculates potential annual gross rent across single or multiple units, then subtracts revenue lost during vacant days/months plus optional turnover costs (cleaning, marketing, leasing commission).',
      'Shows both direct vacancy loss % and effective economic occupancy.',
    ],
    howToUse: [
      'Enter Number of Units and Average Monthly Rent per Unit.',
      'Choose Vacancy Input Mode: Vacant Days per Unit/Year or Vacancy Rate (%).',
      'Optionally add Annual Turnover Expenses (cleaning, repainting, listing fees).',
      'Review Lost Revenue, Effective Rent Collected, and True Occupancy %.',
    ],
    formulaTitle: 'Vacancy Loss & Effective Rent',
    formulaExpression:
      'Vacancy Loss = Gross Annual Rent × (Vacant Days ÷ 365) | Total Drag = Vacancy Loss + Turnover Costs',
    formulaExplanation: 'Effective Occupancy % = ((365 − Vacant Days) ÷ 365) × 100.',
    examples: [
      {
        title: 'Single Unit 3-Week Turnover Gap',
        inputs: '1 Unit | Rent: $2,000/mo ($24,000/yr) | Vacant: 21 days | Turnover: $800',
        result: 'Rent Lost: $1,381 (5.75%) | Total Drag: $2,181 | Effective Rent: $21,819',
        note: 'Turnover downtime often costs more than routine repairs.',
      },
    ],
    assumptions: [
      'Uses a 365-day year for daily vacancy conversions.',
      'Assumes uniform average rent across entered units.',
    ],
    faqs: [
      {
        question: 'How many vacant days equal an 8.33% vacancy rate?',
        answer: 'About 30.4 days per year—equivalent to one empty month out of twelve.',
      },
    ],
    relatedToolSlugs: ['rental-income-calculator', 'rental-property-cash-flow-calculator', 'property-management-cost-calculator'],
    disclaimer: 'Estimate Only: Enter historical local leasing timelines for realistic planning.',
  },
  {
    id: 'property-management-cost',
    slug: 'property-management-cost-calculator',
    name: 'Property Management Cost Calculator',
    categoryId: 'rental-income',
    categoryShort: 'RENTAL & INCOME',
    toolType: 'calculator',
    iconName: 'Briefcase',
    shortDescription:
      'Estimate annual property management expenses including ongoing fee %, leasing/tenant placement, renewal, and maintenance markup.',
    seoTitle: 'Property Management Cost Calculator – Landlord Fees | RajPropertyBox',
    seoDescription:
      'Calculate total monthly and annual property management costs including percentage fees, tenant placement, lease renewals, and inspection charges.',
    keywords: ['property management', 'management fee', 'letting agent', 'leasing fee', 'landlord fees'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: false,
    popular: false,
    recentlyAdded: true,
    addedOrder: 36,
    howItWorks: [
      'Combines recurring monthly management fee (either % of collected rent or fixed fee) with periodic tenant placement fees, lease renewal fees, and optional maintenance coordination fees.',
      'Reports effective all-in management cost as a percentage of gross annual rent.',
    ],
    howToUse: [
      'Enter Monthly Rent and Number of Units.',
      'Select Percentage of Rent or Fixed Fee per Unit/Month.',
      'Add Tenant Placement Fee (e.g., 50% of 1 month rent) and expected Turnovers per Year.',
      'Add optional Lease Renewal or Annual Inspection fees.',
    ],
    formulaTitle: 'Total Annual Management Cost',
    formulaExpression:
      'Annual Cost = Ongoing Mgmt Fees + (Placement Fee × Turnovers/yr) + Renewal & Inspection Fees',
    formulaExplanation: 'Effective Management Rate (%) = (Total Annual Cost ÷ Gross Annual Rent) × 100.',
    examples: [
      {
        title: 'Standard Full-Service Fee Comparison',
        inputs: '1 Unit | $2,000/mo | 8% Mgmt | 1 Turnover every 2 yrs ($1,000 fee = $500/yr)',
        result: 'Ongoing: $1,920/yr | Placement avg: $500/yr | Total: $2,420/yr (10.08% effective)',
        note: 'Headline 8% fees often reach 10%–12% once placement fees are included.',
      },
    ],
    assumptions: [
      'Management fee terms are negotiable and vary widely by agency and market.',
      'Does not include the cost of actual repairs or legal evictions.',
    ],
    faqs: [
      {
        question: 'Why is the effective fee higher than the headline monthly percentage?',
        answer: 'Additional charges for tenant placement, lease renewals, inspections, or vendor coordination add to the base monthly fee.',
      },
    ],
    relatedToolSlugs: ['net-rental-yield-calculator', 'rental-property-cash-flow-calculator', 'property-vacancy-loss-calculator'],
    disclaimer: 'All fee percentages are user-entered estimates; review individual agency contracts carefully.',
  },

  // === D. LAND & CONSTRUCTION TOOLS (8) ===
  {
    id: 'land-area-calculator',
    slug: 'land-area-calculator',
    name: 'Land Area Calculator',
    categoryId: 'land-construction',
    categoryShort: 'LAND & BUILD',
    toolType: 'calculator',
    iconName: 'Compass',
    shortDescription:
      'Calculate and convert land area across sq ft, sq m, sq yd, acres, hectares, guntha, cent, and regional Bigha.',
    seoTitle: 'Land Area Calculator & Converter – Sq Ft, Sq m, Acre, Bigha | RajPropertyBox',
    seoDescription:
      'Calculate land area from dimensions or direct values and convert across sq ft, sq m, sq yd, acres, hectares, and regional Indian Bigha.',
    keywords: ['land area', 'land calculator', 'acre', 'hectare', 'bigha', 'guntha', 'cent', 'gaj', 'survey'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: true,
    popular: true,
    recentlyAdded: false,
    addedOrder: 11,
    howItWorks: [
      'Supports direct unit conversion OR rectangular dimension calculation (Length × Width).',
      'Uses exact international metric/imperial constants and requires explicit regional selection before converting traditional Indian Bigha.',
    ],
    howToUse: [
      'Enter an area value directly (or switch to Length × Width mode).',
      'Choose the source measurement unit.',
      'If using Bigha, select your exact state standard (or enter a custom district value).',
      'View simultaneous conversions across all 8 land units and copy results.',
    ],
    formulaTitle: 'Exact Land Conversion Formula',
    formulaExpression: 'Converted Area = (Value × Source Unit in sq ft) ÷ Target Unit in sq ft',
    formulaExplanation: '1 Acre = 43,560 sq ft | 1 Hectare = 10,000 sq m = 107,639.104 sq ft | 1 Sq Yard = 9 sq ft.',
    examples: [
      {
        title: '1 Acre Land Reference',
        inputs: '1 Acre (UP Pucca Bigha = 27,225 sq ft)',
        result: '43,560 sq ft | 4,046.86 sq m | 4,840 sq yd | 0.4047 ha | 1.60 Bigha',
        note: 'Traditional units like Bigha change dramatically by state—always verify revenue records.',
      },
    ],
    assumptions: [
      'International metric and imperial conversions are mathematically exact.',
      'Traditional units (Bigha, Guntha, Cent) depend on local state revenue standards.',
    ],
    faqs: [
      {
        question: 'Why must I pick a region for Bigha?',
        answer: 'One Bigha equals 27,225 sq ft in UP, 17,424 sq ft in Gujarat, 14,400 sq ft in West Bengal, 12,000 sq ft in MP, and ~9,070 sq ft in Punjab/Haryana.',
      },
    ],
    relatedToolSlugs: ['plot-area-calculator', 'acre-to-square-feet-converter', 'square-feet-to-square-metre-converter'],
    disclaimer: 'Confirm final plot measurements on certified government land records and licensed surveys.',
  },
  {
    id: 'plot-area-calculator',
    slug: 'plot-area-calculator',
    name: 'Plot Area Calculator',
    categoryId: 'land-construction',
    categoryShort: 'LAND & BUILD',
    toolType: 'calculator',
    iconName: 'LayoutGrid',
    shortDescription:
      'Calculate plot area and perimeter for rectangular, irregular 4-sided (opposite average), triangle, or L-shaped plots.',
    seoTitle: 'Plot Area Calculator – Rectangle, Irregular & Triangle | RajPropertyBox',
    seoDescription:
      'Calculate exact plot area, perimeter, and unit conversions for rectangular, L-shaped, triangular, and 4-sided irregular residential plots.',
    keywords: ['plot area', 'lot size', 'rectangular plot', 'irregular plot', 'perimeter', 'site area'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: false,
    popular: true,
    recentlyAdded: true,
    addedOrder: 37,
    howItWorks: [
      'Computes site area and perimeter for Rectangular, Irregular 4-Sided (average opposite sides), Right Triangle, and L-Shaped plots in feet or metres.',
      'Displays total plot area simultaneously in sq ft, sq m, sq yd, acres, and hectares.',
    ],
    howToUse: [
      'Choose Plot Shape (Rectangle, Irregular 4-Sided, Triangle, or L-Shape).',
      'Select Feet (ft) or Metres (m).',
      'Enter the measured side lengths.',
      'Review plot area, perimeter, and optional total plot price if entering a unit rate.',
    ],
    formulaTitle: 'Geometric Plot Area Formulas',
    formulaExpression:
      'Rectangle: L × W | Irregular 4-Sided (Approx.): [(N+S)/2] × [(E+W)/2] | Triangle: 0.5 × Base × Height',
    formulaExplanation: 'For non-right-angled irregular plots, average-opposite-sides gives an approximation only—use triangulation or a land surveyor for deeds.',
    examples: [
      {
        title: 'Standard 40 × 60 ft Residential Plot',
        inputs: 'Rectangle | 40 ft × 60 ft',
        result: '2,400 sq ft | 222.97 sq m | 266.67 sq yd | Perimeter: 200 ft',
        note: 'Quickly verify fencing perimeter alongside lot area.',
      },
    ],
    assumptions: [
      'Irregular 4-sided average formula is an approximation; skewed diagonals require a licensed land survey.',
    ],
    faqs: [
      {
        question: 'Is the irregular 4-sided plot formula legally exact?',
        answer: 'No. Averaging opposite sides assumes near-90° corners. For binding sale deeds on skewed lots, hire a licensed surveyor.',
      },
    ],
    relatedToolSlugs: ['land-area-calculator', 'acre-to-square-feet-converter', 'construction-cost-estimator'],
    disclaimer: 'Survey Notice: Use licensed cadastral surveys for legal boundary and area verification.',
  },
  {
    id: 'sqft-to-sqm-converter',
    slug: 'square-feet-to-square-metre-converter',
    name: 'Square Feet to Square Metre Converter',
    categoryId: 'land-construction',
    categoryShort: 'LAND & BUILD',
    toolType: 'converter',
    iconName: 'ArrowLeftRight',
    shortDescription:
      'Instant bidirectional conversion between Square Feet (sq ft) and Square Metres (sq m) with adjustable precision.',
    seoTitle: 'Square Feet to Square Metre Converter (sq ft ↔ sq m) | RajPropertyBox',
    seoDescription:
      'Convert square feet to square metres and square metres to square feet accurately with quick reference table and adjustable decimals.',
    keywords: ['square feet to square metre', 'sqft to sqm', 'sqm to sqft', 'm2 converter', 'area conversion'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: false,
    popular: true,
    recentlyAdded: false,
    addedOrder: 12,
    howItWorks: [
      'Uses the exact international foot definition (1 ft = 0.3048 m), giving 1 sq ft = 0.09290304 sq m and 1 sq m = 10.7639104167 sq ft.',
      'Includes a one-click swap toggle, adjustable precision (2–6 decimals), and a quick lookup table.',
    ],
    howToUse: [
      'Enter the area value to convert.',
      'Click Swap Direction to toggle between sq ft → sq m and sq m → sq ft.',
      'Choose decimal precision and copy the exact result.',
    ],
    formulaTitle: 'Exact International Conversion',
    formulaExpression: 'sq m = sq ft × 0.09290304 | sq ft = sq m × 10.7639104167',
    formulaExplanation: 'Derived directly from 0.3048² = 0.09290304 square metres per square foot.',
    examples: [
      {
        title: '1,000 sq ft to sq m',
        inputs: '1,000 sq ft',
        result: '92.90 sq m (92.9030 sq m exact to 4 decimals)',
        note: 'Frequently used when comparing international apartment listings.',
      },
    ],
    assumptions: [
      'Mathematically exact international conversion standard.',
    ],
    faqs: [
      {
        question: 'How many square feet are in 1 square metre?',
        answer: '1 square metre equals approximately 10.7639 square feet.',
      },
    ],
    relatedToolSlugs: ['acre-to-square-feet-converter', 'land-area-calculator', 'price-per-square-metre-calculator'],
    disclaimer: 'Exact international unit conversion factor.',
  },
  {
    id: 'acre-to-sqft-converter',
    slug: 'acre-to-square-feet-converter',
    name: 'Acre to Square Feet Converter',
    categoryId: 'land-construction',
    categoryShort: 'LAND & BUILD',
    toolType: 'converter',
    iconName: 'Maximize2',
    shortDescription:
      'Bidirectional converter between Acres and Square Feet with instant Square Metres, Hectares, and Square Yards.',
    seoTitle: 'Acre to Square Feet Converter (Acre ↔ sq ft) | RajPropertyBox',
    seoDescription:
      'Convert acres to square feet and square feet to acres accurately with instant hectare, square metre, and square yard equivalents.',
    keywords: ['acre to square feet', 'acre to sqft', 'sqft to acre', 'acres', 'lot conversion', 'land size'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: false,
    popular: false,
    recentlyAdded: true,
    addedOrder: 38,
    howItWorks: [
      'Applies the exact international acre definition: 1 Acre = 43,560 sq ft = 4,840 sq yd = 4,046.8564224 sq m = 0.4046856422 ha.',
      'Also shows a quick reference table for common residential and agricultural parcel sizes.',
    ],
    howToUse: [
      'Enter the land area value.',
      'Swap direction between Acres → sq ft and sq ft → Acres.',
      'Select decimal precision and copy the output.',
    ],
    formulaTitle: 'Exact Acre Conversion',
    formulaExpression: 'sq ft = Acres × 43,560 | Acres = sq ft ÷ 43,560',
    formulaExplanation: '1 international acre equals 66 ft × 660 ft = 43,560 square feet.',
    examples: [
      {
        title: 'Quarter-Acre Lot Size',
        inputs: '0.25 Acres',
        result: '10,890 sq ft | 1,011.71 sq m | 1,210 sq yd | 0.1012 ha',
        note: 'Common suburban residential lot benchmark in the USA, Canada, and Australia.',
      },
    ],
    assumptions: [
      'Exact international survey/statute acre standard (43,560 sq ft).',
    ],
    faqs: [
      {
        question: 'How many square feet is half an acre (0.5 acre)?',
        answer: '0.5 acre equals exactly 21,780 square feet (about 2,023.43 square metres).',
      },
    ],
    relatedToolSlugs: ['land-area-calculator', 'square-feet-to-square-metre-converter', 'plot-area-calculator'],
    disclaimer: 'Exact international acre definition (43,560 sq ft).',
  },
  {
    id: 'construction-cost-estimator',
    slug: 'construction-cost-estimator',
    name: 'Construction Cost Estimator',
    categoryId: 'land-construction',
    categoryShort: 'LAND & BUILD',
    toolType: 'estimator',
    iconName: 'HardHat',
    shortDescription:
      'Estimate total building cost using your own local material rate, labour rate, design fees, and contingency %.',
    seoTitle: 'Construction Cost Estimator – Local Material & Labour Rates | RajPropertyBox',
    seoDescription:
      'Estimate residential or commercial construction costs using your own local material and labour rates per sq ft or sq m plus contingency reserve.',
    keywords: ['construction cost', 'build house cost', 'building estimate', 'labour rate', 'material cost', 'boq'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: true,
    popular: true,
    recentlyAdded: false,
    addedOrder: 13,
    howItWorks: [
      'Instead of fabricating fixed current city prices, this tool lets you enter your own contractor-quoted Material Rate and Labour Rate per sq ft or sq m.',
      'Adds optional architectural/engineering fees, permits/approvals, and a percentage contingency reserve to produce a transparent project budget.',
    ],
    howToUse: [
      'Select your currency and area unit (sq ft or sq m).',
      'Enter total built-up construction area across all floors.',
      'Enter your local Material Cost per unit and Labour Cost per unit.',
      'Add optional design/permit fees and contingency % (e.g., 5%–15%).',
    ],
    formulaTitle: 'Total Construction Estimate',
    formulaExpression:
      'Total = [Area × (Material Rate + Labour Rate) + Design/Permits] × (1 + Contingency % ÷ 100)',
    formulaExplanation: 'Separates materials, labour, soft costs, and contingency clearly for contractor comparison.',
    examples: [
      {
        title: 'User-Entered Local Rate Budget',
        inputs: '1,800 sq ft | Material: $110/sq ft | Labour: $55/sq ft | Permits: $18,000 | Cont: 10%',
        result: 'Base: $297,000 | + Permits: $315,000 | With 10% Cont: $346,500',
        note: 'Always replace sample inputs with written local contractor BOQ quotes.',
      },
    ],
    assumptions: [
      'No fabricated live construction prices—always enter quotes from local builders or suppliers.',
      'Excludes land purchase cost and interior furniture unless entered separately.',
    ],
    faqs: [
      {
        question: 'Why does the estimator ask me to enter material and labour rates manually?',
        answer: 'Construction costs fluctuate sharply by city, soil conditions, finish quality, steel/cement prices, and labour markets. Manual entry avoids misleading fabricated rates.',
      },
    ],
    relatedToolSlugs: ['building-material-cost-estimator', 'flooring-cost-calculator', 'paint-quantity-calculator'],
    disclaimer: 'User-Rate Estimate: Replace placeholder inputs with local civil engineer or contractor BOQ quotes.',
  },
  {
    id: 'building-material-cost',
    slug: 'building-material-cost-estimator',
    name: 'Building Material Cost Estimator',
    categoryId: 'land-construction',
    categoryShort: 'LAND & BUILD',
    toolType: 'estimator',
    iconName: 'Package',
    shortDescription:
      'Build a custom itemized BOQ of building materials (cement, steel, sand, bricks, aggregate) using local unit prices.',
    seoTitle: 'Building Material Cost Estimator – Itemized BOQ | RajPropertyBox',
    seoDescription:
      'Create an itemized building material estimate with editable quantities, local unit prices, wastage allowance, and CSV export.',
    keywords: ['building material', 'cement cost', 'steel cost', 'brick cost', 'boq calculator', 'material estimate'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: false,
    popular: false,
    recentlyAdded: true,
    addedOrder: 39,
    howItWorks: [
      'Gives you an editable Bill of Quantities (BOQ) table where every material row supports quantity, unit label (bags, tons, pieces, cu m), and your local supplier unit price.',
      'Applies an optional wastage reserve % and delivery/tax add-on, and lets you add or remove unlimited material rows and export as CSV.',
    ],
    howToUse: [
      'Pick your currency.',
      'Edit quantities and local unit prices for cement, steel, sand, bricks, or add custom rows.',
      'Enter optional wastage allowance (%) and delivery/transport cost.',
      'Export the itemized schedule as CSV.',
    ],
    formulaTitle: 'Itemized Material Cost Formula',
    formulaExpression:
      'Grand Total = [Σ(Qty_i × Unit Price_i) × (1 + Wastage % ÷ 100)] + Delivery/Misc',
    formulaExplanation: 'Supports any unit measurement system worldwide since unit names are editable.',
    examples: [
      {
        title: 'Custom Material Quote Comparison',
        inputs: 'Sum of user-entered material rows: $24,500 | 5% wastage | $650 delivery',
        result: 'Wastage: $1,225 | Total Material Estimate: $26,375',
        note: 'Starter values are illustrative placeholders—always enter current local supplier quotes.',
      },
    ],
    assumptions: [
      'Starter rows are editable examples, not live market prices.',
      'Verify exact structural quantities with a licensed civil/structural engineer.',
    ],
    faqs: [
      {
        question: 'Can I add custom items like tiles, glass, or roofing sheets?',
        answer: 'Yes. Click "Add Material Row" to include any item with its unit, quantity, and quoted price.',
      },
    ],
    relatedToolSlugs: ['construction-cost-estimator', 'flooring-cost-calculator', 'paint-quantity-calculator'],
    disclaimer: 'Placeholder starter inputs are illustrative only. Enter local supplier quotes for budgeting.',
  },
  {
    id: 'paint-quantity-calculator',
    slug: 'paint-quantity-calculator',
    name: 'Paint Quantity Calculator',
    categoryId: 'land-construction',
    categoryShort: 'LAND & BUILD',
    toolType: 'calculator',
    iconName: 'Paintbrush',
    shortDescription:
      'Calculate exact wall paint volume (litres or gallons), coats needed, primer volume, and optional paint cost.',
    seoTitle: 'Paint Quantity Calculator – Litres, Gallons & Cost | RajPropertyBox',
    seoDescription:
      'Estimate interior or exterior paint quantity by room dimensions, subtracting doors and windows, across multiple coats in litres or gallons.',
    keywords: ['paint calculator', 'paint quantity', 'wall paint', 'litres of paint', 'gallons', 'primer'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: false,
    popular: false,
    recentlyAdded: true,
    addedOrder: 40,
    howItWorks: [
      'Calculates total wall perimeter × ceiling height (plus optional ceiling area), subtracts door and window openings, multiplies by number of coats, and divides by your paint’s coverage rate.',
      'Works in both Imperial (ft, sq ft, gallons) and Metric (m, sq m, litres) modes.',
    ],
    howToUse: [
      'Choose Imperial (ft / gal) or Metric (m / L).',
      'Enter Room Length, Width, Ceiling Height, and toggle Include Ceiling if painting it.',
      'Enter number of Doors & Windows to deduct (or edit deduction area).',
      'Set Coats, Coverage Rate from your paint can label, and optional Price per Litre/Gallon.',
    ],
    formulaTitle: 'Paint Volume Formula',
    formulaExpression:
      'Net Paintable Area = [2(L + W) × H + Ceiling − Openings] × Coats | Volume = Net Area ÷ Coverage Rate',
    formulaExplanation: 'Adds optional wastage/touch-up buffer percentage (e.g., 10%) and rounds up recommended cans.',
    examples: [
      {
        title: 'Bedroom Repaint (Metric)',
        inputs: '4m × 3.5m × 2.8m H | 1 door + 1 window (~3.4 sq m) | 2 coats | 10 sq m/L',
        result: 'Single Coat Net: ~38.6 sq m | 2 Coats: 77.2 sq m | Paint Needed: ~7.72 L (+10% ≈ 8.5 L)',
        note: 'Always check the coverage printed on your chosen paint brand tin.',
      },
    ],
    assumptions: [
      'Textured walls, dark-to-light colour changes, or porous surfaces require more paint per square metre.',
    ],
    faqs: [
      {
        question: 'Why does the calculator let me edit coverage rate?',
        answer: 'Paint coverage varies from ~8–14 sq m/L (or ~300–400 sq ft/gal) depending on brand, finish, and wall porosity.',
      },
    ],
    relatedToolSlugs: ['flooring-cost-calculator', 'construction-cost-estimator', 'building-material-cost-estimator'],
    disclaimer: 'Estimate Only: Buy 5%–10% extra paint for touch-ups and rolling loss.',
  },
  {
    id: 'flooring-cost-calculator',
    slug: 'flooring-cost-calculator',
    name: 'Flooring Cost Calculator',
    categoryId: 'land-construction',
    categoryShort: 'LAND & BUILD',
    toolType: 'calculator',
    iconName: 'Grid3x3',
    shortDescription:
      'Calculate flooring material area with cutting wastage %, box count, installation labour, and total cost.',
    seoTitle: 'Flooring Cost Calculator – Tiles, Wood & Labour | RajPropertyBox',
    seoDescription:
      'Estimate flooring area, wastage reserve, number of boxes/packs needed, material cost, and installation labour in sq ft or sq m.',
    keywords: ['flooring cost', 'tile calculator', 'hardwood flooring', 'vinyl cost', 'floor boxes', 'wastage'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: false,
    popular: false,
    recentlyAdded: true,
    addedOrder: 41,
    howItWorks: [
      'Calculates net floor area from Length × Width (or direct area entry), adds your chosen cutting wastage % (commonly 5%–15%), and determines boxes required if you specify coverage per box.',
      'Combines material cost, user-entered labour/installation rate, and optional underlayment/trim charges.',
    ],
    howToUse: [
      'Select Square Feet (sq ft) or Square Metres (sq m) and your currency.',
      'Enter Room Length × Width (or switch to Direct Area).',
      'Set Wastage % and optional Box Coverage to calculate exact cartons to buy.',
      'Enter local Material Rate, Labour Rate, and optional Subfloor/Skirting cost.',
    ],
    formulaTitle: 'Flooring Quantity & Total Cost',
    formulaExpression:
      'Billable Area = Net Area × (1 + Wastage % ÷ 100) | Total = (Billable Area × Material Rate) + (Net Area × Labour Rate) + Extras',
    formulaExplanation: 'Boxes Needed = ceil(Billable Area ÷ Area per Box).',
    examples: [
      {
        title: 'Living Room Tile Estimate',
        inputs: '20 × 15 ft (300 sq ft) | 10% wastage (330 sq ft) | $4.50 mat + $3.00 lab',
        result: 'Material: $1,485 | Labour: $900 | Total Flooring: $2,385',
        note: 'Diagonal or herringbone tile layouts typically need 12%–15% wastage.',
      },
    ],
    assumptions: [
      'All prices are user-entered local rates—no fabricated vendor pricing.',
      'Rounding up to whole boxes may slightly raise final material spend.',
    ],
    faqs: [
      {
        question: 'How much wastage should I add for tiles or wood?',
        answer: 'Straight-lay rectangular rooms commonly use 7%–10%; diagonal, chevron, or irregular layouts typically require 12%–15%.',
      },
    ],
    relatedToolSlugs: ['paint-quantity-calculator', 'construction-cost-estimator', 'building-material-cost-estimator'],
    disclaimer: 'User-Rate Estimate: Confirm exact box coverage and wastage with your flooring installer.',
  },

  // === E. PROPERTY TRANSACTION & INVESTMENT TOOLS (4) ===
  {
    id: 'property-registration-cost',
    slug: 'property-registration-cost-estimator',
    name: 'Property Registration Cost Estimator',
    categoryId: 'transaction-investment',
    categoryShort: 'TRANSACTION & ROI',
    toolType: 'estimator',
    iconName: 'FileCheck2',
    shortDescription:
      'Estimate deed registration, notary/legal drafting, and filing fees using your own local country or state rates.',
    seoTitle: 'Property Registration Cost Estimator – Manual Rate Tool | RajPropertyBox',
    seoDescription:
      'Estimate property registration, land registry, notary, and closing documentation fees by entering your applicable local rate and optional cap.',
    keywords: ['registration cost', 'deed registration', 'land registry', 'notaire', 'closing fees', 'title fee'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: true,
    popular: true,
    recentlyAdded: false,
    addedOrder: 3,
    howItWorks: [
      'Calculates registration fee as a percentage of your entered property value (with an optional statutory fee cap) or as a fixed registry fee.',
      'Adds user-entered legal/notary drafting, title search, and e-filing charges without assuming one universal rule across countries.',
    ],
    howToUse: [
      'Select your currency / country context.',
      'Enter Property Value (or official assessed value if higher).',
      'Enter your exact local Registration Rate (%) — plus optional Fee Cap — from your government land registry.',
      'Add Notary/Legal and Filing/Recording fees to compute total estimated outlay.',
    ],
    formulaTitle: 'Registration Cost Formula',
    formulaExpression:
      'Registration Fee = min(Property Value × Rate %, Optional Cap) | Total = Reg Fee + Legal/Notary + Filing',
    formulaExplanation: 'Does not hardcode unverified national/state rates—users always enter current official schedules.',
    examples: [
      {
        title: 'Custom Registration Budget Example',
        inputs: 'Value: $400,000 | User Rate: 1.0% | Legal/Notary: $1,800 | Filing: $400',
        result: 'Registry Fee: $4,000 | Total Estimated Cost: $6,200 (1.55%)',
        note: 'Confirm exact fee caps and exemptions with your official land registry office.',
      },
    ],
    assumptions: [
      'Registration laws differ across every country, state, province, and emirate.',
      'Always verify official payable charges with a licensed conveyancer or registry portal.',
    ],
    faqs: [
      {
        question: 'Why are country-specific registration rates not hardcoded?',
        answer: 'Government registration fees, notary tariffs, and statutory caps change frequently and vary by region, deed type, and buyer status. Manual rate entry guarantees transparency.',
      },
    ],
    relatedToolSlugs: ['stamp-duty-calculator', 'property-value-estimator', 'property-break-even-calculator'],
    disclaimer: 'No Legal or Tax Advice: Rates are strictly user-entered estimates—verify with your official land registry.',
  },
  {
    id: 'stamp-duty-calculator',
    slug: 'stamp-duty-calculator',
    name: 'Stamp Duty Calculator',
    categoryId: 'transaction-investment',
    categoryShort: 'TRANSACTION & ROI',
    toolType: 'calculator',
    iconName: 'Stamp',
    shortDescription:
      'Calculate estimated stamp duty / land transfer tax using your own local rate, optional surcharge/cess, and rebate amount.',
    seoTitle: 'Stamp Duty Calculator – Manual Transfer Tax Tool | RajPropertyBox',
    seoDescription:
      'Estimate property stamp duty or land transfer tax transparently using manually entered local percentage rates, surcharges, and rebates.',
    keywords: ['stamp duty', 'transfer tax', 'sdlt', 'lbtt', 'bsd', 'absd', 'grunderwerbsteuer', 'land transfer'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: true,
    popular: true,
    recentlyAdded: false,
    addedOrder: 4,
    howItWorks: [
      'Applies your manually entered local stamp duty / transfer tax percentage to the property value (or official taxable value), adds any optional local surcharge/cess percentage, and subtracts any eligible flat rebate/concession you enter.',
      'Never assumes one universal formula fits every country, state, or buyer category.',
    ],
    howToUse: [
      'Select your currency and enter the Taxable Property Value.',
      'Enter the applicable local Stamp Duty / Transfer Tax Rate (%) from your government tax authority.',
      'Optionally enter any Local Surcharge / Additional Buyer Duty (%) and eligible Rebate / Exemption amount.',
      'Review the effective duty rate and total estimated stamp duty.',
    ],
    formulaTitle: 'Configurable Stamp Duty Formula',
    formulaExpression:
      'Total Duty = max(0, [Value × (Base Rate % + Surcharge %)] − User-Entered Rebate)',
    formulaExplanation: 'For tiered/marginal tax bands, calculate the effective blended percentage from your authority’s official schedule and enter it here.',
    examples: [
      {
        title: 'User-Entered Transfer Tax Estimate',
        inputs: 'Value: £350,000 | Entered Rate: 2.14% (blended) | Surcharge: 0% | Rebate: £0',
        result: 'Estimated Duty: £7,490 | Total with Value: £357,490',
        note: 'Confirm tiered bands (SDLT, BSD, provincial LTT, state duty) on official government portals.',
      },
    ],
    assumptions: [
      'Does not hardcode unverified current tax bands, exemptions, or buyer surcharges.',
      'First-time buyer, residency, and multi-property rules vary strictly by jurisdiction.',
    ],
    faqs: [
      {
        question: 'Does this calculator apply one formula to all 10 countries?',
        answer: 'No. Every country and state has its own transfer tax brackets, exemptions, and surcharges. This tool computes transparent math using the exact rate you enter.',
      },
    ],
    relatedToolSlugs: ['property-registration-cost-estimator', 'home-loan-down-payment-calculator', 'property-value-estimator'],
    disclaimer: 'Not Tax Advice: Always verify current stamp duty or transfer tax rates on your official government portal.',
  },
  {
    id: 'real-estate-investment',
    slug: 'real-estate-investment-calculator',
    name: 'Real Estate Investment Calculator',
    categoryId: 'transaction-investment',
    categoryShort: 'TRANSACTION & ROI',
    toolType: 'calculator',
    iconName: 'TrendingUp',
    shortDescription:
      'Full leveraged real estate model: down payment, mortgage, rent growth, appreciation, net cash flow, equity, and ROI.',
    seoTitle: 'Real Estate Investment Calculator – Cash Flow & Equity | RajPropertyBox',
    seoDescription:
      'Model leveraged real estate investments with mortgage financing, rent growth, expenses, appreciation, exit fees, total equity, ROI, and IRR approximation.',
    keywords: ['real estate investment', 'property investor', 'leveraged return', 'equity', 'cash on cash', 'cap rate'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: true,
    popular: true,
    recentlyAdded: true,
    addedOrder: 42,
    howItWorks: [
      'Projects year-by-year property performance combining mortgage amortization, growing rental income, growing operating expenses, vacancy, and assumed property appreciation.',
      'Reports Ending Property Equity, Cumulative Cash Flow, Total Cash Invested, Net Profit, Leveraged ROI %, and Annualized Return (CAGR) on your cash invested.',
    ],
    howToUse: [
      'Enter Property Price, Closing/Rehab Costs, Down Payment %, Mortgage Rate, and Term.',
      'Enter Monthly Rent, Vacancy %, Annual Expenses, and assumed Annual Rent/Expense Growth %.',
      'Enter Holding Period (Years), Assumed Appreciation %, and Selling Cost %.',
      'Review Year-by-Year projection table, Ending Net Equity, and ROI.',
    ],
    formulaTitle: 'Leveraged Investment Equity & ROI',
    formulaExpression:
      'Total Profit = (Net Sale − Remaining Loan Balance) + Cumulative Cash Flow − Total Initial Cash Invested',
    formulaExplanation: 'Annualized Return (CAGR) = ((Total Profit + Cash Invested) ÷ Cash Invested)^(1/Years) − 1.',
    examples: [
      {
        title: '10-Year Leveraged Buy-and-Hold',
        inputs: '$400k home | 25% down + $15k closing ($115k cash) | 6% loan | 3% growth',
        result: 'Models cumulative cash flow plus debt paydown plus hypothetical appreciation.',
        note: 'Leverage amplifies both gains and losses—always stress-test lower growth scenarios.',
      },
    ],
    assumptions: [
      'Appreciation and rental growth are user-supplied hypothetical assumptions—never guarantees.',
      'Excludes income tax, depreciation recapture, and capital gains taxes.',
    ],
    faqs: [
      {
        question: 'Why does leveraged ROI differ from unleveraged ROI?',
        answer: 'Because you control a full property with a smaller cash down payment, mortgage interest lowers cash flow while appreciation acts on the entire asset value.',
      },
    ],
    relatedToolSlugs: ['property-investment-roi-calculator', 'rental-property-cash-flow-calculator', 'property-break-even-calculator'],
    disclaimer: 'Hypothetical Investment Model: Returns are never guaranteed and exclude personal taxes.',
  },
  {
    id: 'property-break-even',
    slug: 'property-break-even-calculator',
    name: 'Property Break-Even Calculator',
    categoryId: 'transaction-investment',
    categoryShort: 'TRANSACTION & ROI',
    toolType: 'calculator',
    iconName: 'Target',
    shortDescription:
      'Calculate Break-Even Occupancy Ratio for rentals and estimated years to recover upfront purchase & transaction costs.',
    seoTitle: 'Property Break-Even Calculator – Occupancy & Payback | RajPropertyBox',
    seoDescription:
      'Calculate rental break-even occupancy ratio, minimum monthly rent to cover all costs, and estimated payback years on upfront property expenses.',
    keywords: ['break even', 'breakeven occupancy', 'minimum rent', 'payback period', 'break even point'],
    supportedCountries: ALL_COUNTRY_SLUGS,
    featured: false,
    popular: false,
    recentlyAdded: true,
    addedOrder: 43,
    howItWorks: [
      'In Rental Mode, computes Break-Even Ratio = (Operating Expenses + Debt Service) ÷ Gross Potential Rent, showing the minimum occupancy and minimum monthly rent needed so the property pays for itself.',
      'In Upfront Cost Mode, divides upfront transaction/closing costs (or net acquisition gap) by net annual cash savings/income to estimate payback horizon.',
    ],
    howToUse: [
      'Enter Monthly Mortgage/Debt Payment (enter 0 if debt-free).',
      'Enter Monthly Operating Expenses (tax, maintenance, insurance, repairs).',
      'Enter Gross Potential Monthly Rent to see Break-Even Ratio and Safety Buffer.',
      'Enter Upfront Purchase/Closing Costs and Monthly Net Gain to estimate payback period.',
    ],
    formulaTitle: 'Break-Even Ratio Formula',
    formulaExpression:
      'Break-Even Ratio (%) = [(Monthly Operating Expenses + Monthly Debt) ÷ Gross Monthly Rent] × 100',
    formulaExplanation: 'A ratio below 85% leaves a healthy cushion against vacancies and unexpected repairs.',
    examples: [
      {
        title: 'Rental Break-Even Occupancy Check',
        inputs: 'Debt: $1,500/mo | Operating Exp: $450/mo | Gross Rent: $2,500/mo',
        result: 'Min Break-Even Rent: $1,950/mo | Break-Even Occupancy: 78.0% | Margin: +$550/mo',
        note: 'If occupancy drops below 78%, the owner must subsidize expenses out of pocket.',
      },
    ],
    assumptions: [
      'Excludes income taxes and major capital expenditure events (roof/HVAC replacement).',
    ],
    faqs: [
      {
        question: 'What is a safe break-even occupancy ratio?',
        answer: 'Many landlords prefer ratios under 80%–85% to leave breathing room for vacancy and repairs.',
      },
    ],
    relatedToolSlugs: ['rental-property-cash-flow-calculator', 'rent-vs-buy-calculator', 'property-resale-value-estimator'],
    disclaimer: 'Planning Estimate Only: Keep separate reserves for large irregular capital repairs.',
  },
];
