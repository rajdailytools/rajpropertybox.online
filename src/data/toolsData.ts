import type { FaqItem } from '../components/FaqAccordion';

export interface ToolExample {
  title: string;
  inputs: string;
  result: string;
  note: string;
}

export interface ToolContentSection {
  heading: string;
  body: string[];
}

export interface PropertyToolMeta {
  id: string;
  slug: string;
  name: string;
  categoryId: string;
  categoryShort: string;
  iconName: string;
  shortDescription: string;
  seoTitle: string;
  seoDescription: string;
  featured: boolean;
  popular: boolean;
  recentlyAdded: boolean;
  formulaTitle: string;
  formulaExpression: string;
  formulaExplanation: string;
  howToUse: string[];
  examples: ToolExample[];
  seoSections: ToolContentSection[];
  faqs: FaqItem[];
  relatedToolSlugs: string[];
  relatedArticleSlugs: string[];
  disclaimer: string;
}

export const PROPERTY_TOOLS: PropertyToolMeta[] = [
  {
    id: 'property-value',
    slug: 'property-value-calculator',
    name: 'Property Value Calculator',
    categoryId: 'property-valuation',
    categoryShort: 'VALUATION',
    iconName: 'Building2',
    shortDescription:
      'Estimate total residential or commercial property cost from area, rate per unit, and optional transaction charges.',
    seoTitle: 'Property Value Calculator – Estimate Total Real Estate Cost | RajPropertyBox',
    seoDescription:
      'Calculate estimated property value using area, square feet or square meter rate, and optional add-on charges like parking, PLC, or taxes.',
    featured: true,
    popular: true,
    recentlyAdded: false,
    formulaTitle: 'Estimated Property Cost Formula',
    formulaExpression:
      'Total Estimated Value = (Property Area × Price per Unit) + Additional Charges',
    formulaExplanation:
      'Base property value multiplies your usable or saleable area by the quoted unit price. Optional charges such as preferential location charges (PLC), car parking, club membership, or estimated closing costs are added separately to show your all-inclusive acquisition budget.',
    howToUse: [
      'Enter the property area and select the matching area unit (Square Feet, Square Metres, or Square Yards).',
      'Input the quoted or market-reference price per unit in your chosen area unit.',
      'Optionally add extra purchase costs such as parking, floor-rise, PLC, or closing charges.',
      'Review the base value, effective cost per square foot, and total estimated property outlay.',
    ],
    examples: [
      {
        title: 'Standard 2BHK Apartment Estimate',
        inputs: '1,200 sq ft × ₹6,500/sq ft + ₹3,50,000 parking & club charges',
        result: 'Base: ₹78,00,000 | Total Estimate: ₹81,50,000 (₹6,792/sq ft effective)',
        note: 'Illustrates how add-on charges raise the effective per-square-foot rate.',
      },
      {
        title: 'Residential Plot Valuation Estimate',
        inputs: '200 sq yd (1,800 sq ft) × ₹42,000/sq yd + ₹1,20,000 boundary charges',
        result: 'Base: ₹84,00,000 | Total Estimate: ₹85,20,000 (₹4,733/sq ft effective)',
        note: 'Automatically normalizes unit pricing to an equivalent per-sq-ft benchmark.',
      },
    ],
    seoSections: [
      {
        heading: 'Understanding Base Price vs. All-Inclusive Property Cost',
        body: [
          'Builders and property listings typically advertise a headline price per square foot based on super built-up or RERA carpet area. However, your actual cash requirement almost always includes preferential location charges (PLC), floor-rise fees, covered parking, utility connection charges, and statutory duties.',
          'By separating the base property cost from optional additional charges, this Property Value Calculator helps buyers compare listings transparently on an effective all-in rate per square foot.',
        ],
      },
      {
        heading: 'Why Online Property Estimates Differ From Certified Valuations',
        body: [
          'An online area-by-rate calculation provides a fast mathematical estimate for budgeting and negotiation. Certified bank or government valuations also inspect structural age, title clarity, neighbourhood circle rates, road width, and recent registered sale deeds.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is this Property Value Calculator an official market valuation?',
        answer:
          'No. It computes a transparent mathematical estimate from the area, unit rate, and optional charges you provide. For home loans or legal transactions, rely on a certified valuer and registered local circle rates.',
      },
      {
        question: 'Which area should I enter — carpet area or super built-up area?',
        answer:
          'Always match the area basis to the unit price you enter. If the seller quotes ₹8,000 per sq ft on carpet area, enter the carpet area; if the quote is on super built-up area, enter the super built-up area.',
      },
      {
        question: 'How does the calculator handle Square Metres and Square Yards?',
        answer:
          'Your base cost is calculated directly in the selected unit, and the summary also displays the standardized effective price per square foot using exact conversion factors (1 sq m = 10.76391 sq ft; 1 sq yd = 9 sq ft).',
      },
    ],
    relatedToolSlugs: [
      'home-loan-emi-calculator',
      'stamp-duty-calculator',
      'property-comparison-calculator',
    ],
    relatedArticleSlugs: [
      'how-to-calculate-property-value',
      'how-to-calculate-price-per-square-foot',
      'how-to-plan-a-property-purchase-budget',
    ],
    disclaimer:
      'Estimate Only: Results reflect mathematical calculations based on user-entered area and rates and do not constitute a certified real estate appraisal or formal bank valuation.',
  },
  {
    id: 'home-loan-emi',
    slug: 'home-loan-emi-calculator',
    name: 'Home Loan EMI Calculator',
    categoryId: 'home-loans',
    categoryShort: 'HOME LOANS',
    iconName: 'Landmark',
    shortDescription:
      'Calculate monthly home loan EMI, total interest payable, total repayment, and yearly amortization schedule.',
    seoTitle: 'Home Loan EMI Calculator with Amortization Schedule | RajPropertyBox',
    seoDescription:
      'Calculate accurate monthly home loan EMI, total interest, total repayment amount, and year-by-year amortization breakdown using the standard reducing-balance formula.',
    featured: true,
    popular: true,
    recentlyAdded: false,
    formulaTitle: 'Standard Reducing-Balance EMI Formula',
    formulaExpression: 'EMI = [P × r × (1 + r)^n] / [(1 + r)^n − 1]',
    formulaExplanation:
      'P is the principal loan amount, r is the monthly interest rate (Annual Interest Rate ÷ 12 ÷ 100), and n is the total number of monthly instalments (Tenure in Years × 12). When annual interest is 0%, EMI equals P ÷ n.',
    howToUse: [
      'Enter your desired Home Loan Principal Amount.',
      'Set the expected Annual Interest Rate (%) offered by your lender.',
      'Choose the Loan Tenure in years (or toggle to months for exact short tenures).',
      'Inspect the monthly EMI, total interest cost, principal-to-interest share, and expand or download the full yearly amortization table.',
    ],
    examples: [
      {
        title: '₹50 Lakh Home Loan for 20 Years at 8.50%',
        inputs: 'Principal: ₹50,00,000 | Rate: 8.50% p.a. | Tenure: 20 years (240 months)',
        result: 'Monthly EMI: ₹43,391 | Total Interest: ₹54,13,879 | Total Payment: ₹1,04,13,879',
        note: 'Over a 20-year tenure at 8.50%, cumulative interest slightly exceeds the original principal.',
      },
      {
        title: 'Shorter 15-Year Tenure Comparison',
        inputs: 'Principal: ₹50,00,000 | Rate: 8.50% p.a. | Tenure: 15 years (180 months)',
        result: 'Monthly EMI: ₹49,237 | Total Interest: ₹38,62,658 | Interest Saved: ₹15,51,221',
        note: 'Paying ₹5,846 more each month saves over ₹15.5 lakh in total interest.',
      },
    ],
    seoSections: [
      {
        heading: 'How Reducing-Balance Home Loan Amortization Works',
        body: [
          'In the early years of a long-term mortgage, interest is charged on the large remaining principal, so a major portion of each monthly EMI pays interest rather than reducing principal. As the principal balance declines every month, the interest share shrinks and principal repayment accelerates.',
          'Reviewing the yearly amortization summary helps homebuyers evaluate whether increasing down payment, choosing a shorter tenure, or planning periodic prepayments can meaningfully cut total borrowing cost.',
        ],
      },
      {
        heading: 'Factors That Affect Your Real-World Monthly EMI',
        body: [
          'Most Indian home loans carry floating interest rates linked to external benchmarks such as the RBI Repo Rate (EBLR). Whenever benchmark rates change, lenders typically adjust loan tenure first or revise the EMI upon request. Processing fees, legal checks, and optional loan protection insurance are billed separately from EMI.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does this calculator use the exact formula used by Indian banks?',
        answer:
          'Yes. It applies the standard monthly reducing-balance compounding formula EMI = [P × r × (1+r)^n] / [(1+r)^n − 1], with monthly interest rounded accurately across the amortization schedule.',
      },
      {
        question: 'Can I download the amortization schedule for my loan records?',
        answer:
          'Yes. Click the Download CSV button inside the calculator to save the complete year-by-year principal, interest, and closing balance schedule.',
      },
      {
        question: 'How does increasing my down payment impact EMI?',
        answer:
          'Every rupee added to your down payment directly reduces principal P, lowering both your monthly EMI and the compounding interest paid across the entire tenure.',
      },
    ],
    relatedToolSlugs: [
      'property-value-calculator',
      'stamp-duty-calculator',
      'property-registration-cost-calculator',
    ],
    relatedArticleSlugs: [
      'home-loan-emi-explained',
      'how-to-calculate-home-loan-interest',
      'complete-guide-to-buying-property-in-india',
    ],
    disclaimer:
      'Indicative Amortization: Actual lender schedules may differ slightly due to disbursement dates, floating benchmark resets, broken-period interest, and rounding conventions.',
  },
  {
    id: 'property-registration-cost',
    slug: 'property-registration-cost-calculator',
    name: 'Property Registration Cost Calculator',
    categoryId: 'tax-registration',
    categoryShort: 'TAX & DUTY',
    iconName: 'FileCheck2',
    shortDescription:
      'Estimate property registration fees with state-specific reference presets or custom rates plus legal and filing charges.',
    seoTitle: 'Property Registration Cost Calculator (State-Configurable) | RajPropertyBox',
    seoDescription:
      'Calculate estimated property deed registration fees using state reference presets or manual rates, plus document drafting and filing expenses.',
    featured: true,
    popular: true,
    recentlyAdded: false,
    formulaTitle: 'Property Registration Cost Formula',
    formulaExpression:
      'Total Registration Cost = Registration Fee (Rate % × Property Value, subject to state cap if any) + Configurable Other Charges',
    formulaExplanation:
      'Registration fees are governed by each state Inspector General of Registration (IGR) schedule. Some states charge a flat percentage (commonly 1% or 2%), while others apply a statutory ceiling (such as Maharashtra capping registration at ₹30,000 for properties valued above ₹30 lakh).',
    howToUse: [
      'Enter the Property Agreement Value or Circle/Ready Reckoner Value (whichever is higher).',
      'Select a supported state reference preset or choose Custom / Manual Rate to enter your local Sub-Registrar rate.',
      'Adjust optional legal drafting, scanning, e-filing, or mutation charges.',
      'Review the registration fee, additional expenses, and combined registration budget.',
    ],
    examples: [
      {
        title: 'Maharashtra Residential Deed (Capped Preset)',
        inputs: 'Property Value: ₹75,00,000 | Maharashtra Preset (1%, max ₹30,000) + ₹15,000 legal/filing',
        result: 'Registration Fee: ₹30,000 | Total Estimated Cost: ₹45,000',
        note: 'Reflects the ₹30,000 Maharashtra cap on properties above ₹30 lakh (verify latest IGR Maharashtra notice).',
      },
      {
        title: 'Custom 1% Registration State Estimate',
        inputs: 'Property Value: ₹60,00,000 | Manual Rate: 1.00% + ₹10,000 documentation charges',
        result: 'Registration Fee: ₹60,000 | Total Estimated Cost: ₹70,000',
        note: 'Clearly labeled as a user-provided estimate when using manual rates.',
      },
    ],
    seoSections: [
      {
        heading: 'Why Registration Charges Differ Across States',
        body: [
          'Under the Registration Act, 1908, property transfer instruments must be registered at the local Sub-Registrar Office, but fee tables are notified independently by each state government. Some states charge 1% without a cap, others levy 2% on sale deeds, and certain states cap maximum fees or offer concessions for women buyers.',
          'Always verify current fee slabs, cess, and scanning charges on your official state IGR portal before paying e-challan fees.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are registration fees the same everywhere in India?',
        answer:
          'No. Registration fees are set by individual state governments and may include flat caps, percentage slabs, or gender-based concessions. Never assume one universal rate across India.',
      },
      {
        question: 'Does registration fee include stamp duty?',
        answer:
          'No. Stamp duty and registration fee are two separate statutory levies collected during property registration. Use our Stamp Duty Calculator alongside this tool for a full estimate.',
      },
      {
        question: 'What value is used if my purchase price is lower than the government circle rate?',
        answer:
          'Sub-Registrar offices generally compute statutory fees on the higher of the declared agreement value or the notified government circle / ready reckoner value.',
      },
    ],
    relatedToolSlugs: [
      'stamp-duty-calculator',
      'property-value-calculator',
      'real-estate-brokerage-calculator',
    ],
    relatedArticleSlugs: [
      'property-registration-charges-in-india',
      'stamp-duty-and-property-registration-explained',
      'property-documents-buyers-should-understand',
    ],
    disclaimer:
      'Government Fee Notice: State reference presets are indicative baselines only and state IGR schedules, caps, and surcharges change periodically. Verify exact payable fees on your official state registration portal.',
  },
  {
    id: 'stamp-duty',
    slug: 'stamp-duty-calculator',
    name: 'Stamp Duty Calculator',
    categoryId: 'tax-registration',
    categoryShort: 'TAX & DUTY',
    iconName: 'Stamp',
    shortDescription:
      'Estimate state-wise or manually entered stamp duty by property value, property category, and buyer category.',
    seoTitle: 'Stamp Duty Calculator – State & Manual Rate Estimator | RajPropertyBox',
    seoDescription:
      'Estimate property stamp duty with configurable state reference rates, buyer category options (Male, Female, Joint), and transparent manual rate override.',
    featured: true,
    popular: true,
    recentlyAdded: false,
    formulaTitle: 'Stamp Duty Calculation Formula',
    formulaExpression:
      'Estimated Stamp Duty = Property Value × (Applicable Stamp Duty Rate % ÷ 100) + Local Cess/Surcharge (if applicable)',
    formulaExplanation:
      'Stamp duty is calculated as a percentage of the higher of agreement value or government circle rate. Many Indian states offer a 1% to 2% rebate for female owners or add municipal/metro surcharges in urban corporations.',
    howToUse: [
      'Enter the property agreement value or notified circle value (whichever is higher).',
      'Select a state reference schedule or switch to Custom / Manual Rate to enter the exact current rate from your state IGR portal.',
      'Select the property category (Residential, Commercial, or Plot) and buyer category (Male, Female, or Joint).',
      'Review the effective duty percentage, optional local cess, and estimated stamp duty amount.',
    ],
    examples: [
      {
        title: 'Female Buyer Rebate Illustration',
        inputs: 'Property Value: ₹80,00,000 | Delhi Municipal Reference: 4% (Female) vs 6% (Male)',
        result: 'Female Buyer Estimate: ₹3,20,000 | Male Buyer Estimate: ₹4,80,000',
        note: 'Always confirm current municipal transfer duty and state notifications before purchase.',
      },
      {
        title: 'Manual Rate Estimate',
        inputs: 'Property Value: ₹1,00,00,000 | User-Entered Rate: 6.0% + 1.0% Metro Cess',
        result: 'Base Stamp Duty: ₹6,00,000 | Cess: ₹1,00,000 | Total Estimate: ₹7,00,000',
        note: 'Manual override lets you enter exact sub-registrar rates for any city or district.',
      },
    ],
    seoSections: [
      {
        heading: 'Key Variables That Change Your Stamp Duty',
        body: [
          'Stamp duty is a state subject under the Indian Constitution. Rates vary by state, municipal corporation vs. gram panchayat limits, buyer gender, property type, and even property value brackets.',
          'Because states periodically introduce temporary metro cesses, female ownership concessions, or affordable housing rebates, RajPropertyBox always discloses the reference basis and allows instant manual rate entry.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why does the calculator allow manual stamp duty rate entry?',
        answer:
          'Stamp duty rates can differ even between two municipal wards within the same state due to metro cess or panchayat vs. corporation limits. Manual entry lets you apply the exact official rate published by your local IGR.',
      },
      {
        question: 'Can stamp duty be added to a home loan?',
        answer:
          'Most lenders exclude stamp duty and registration charges from the loan amount, requiring buyers to fund these statutory expenses from personal savings.',
      },
    ],
    relatedToolSlugs: [
      'property-registration-cost-calculator',
      'property-value-calculator',
      'home-loan-emi-calculator',
    ],
    relatedArticleSlugs: [
      'stamp-duty-and-property-registration-explained',
      'property-registration-charges-in-india',
      'complete-guide-to-buying-property-in-india',
    ],
    disclaimer:
      'Indicative Statutory Estimate: State presets represent commonly published baseline references and do not replace official State IGR / Sub-Registrar notifications. Confirm current rates, rebates, and local surcharges before payment.',
  },
  {
    id: 'property-tax',
    slug: 'property-tax-calculator',
    name: 'Property Tax Calculator',
    categoryId: 'tax-registration',
    categoryShort: 'TAX & DUTY',
    iconName: 'Receipt',
    shortDescription:
      'Estimate annual municipal property tax using property area, type, occupancy factor, and local municipal tax rate.',
    seoTitle: 'Property Tax Calculator – Annual Municipal Tax Estimator | RajPropertyBox',
    seoDescription:
      'Estimate annual property tax for residential or commercial properties using unit area value, occupancy factor, age rebate, and configurable municipal tax rates.',
    featured: false,
    popular: false,
    recentlyAdded: true,
    formulaTitle: 'Unit Area Value (UAV) Property Tax Formula',
    formulaExpression:
      'Annual Tax = (Area × Base Unit Area Value × Occupancy Factor × Age Factor) × (Municipal Tax Rate % ÷ 100)',
    formulaExplanation:
      'Many Indian municipal corporations (such as MCD, BBMP, and PMC) calculate annual property tax using a Unit Area Value (UAV) formula, while others apply a flat rate per square foot or Capital Value System (CVS). This tool supports both UAV and Direct Rate per Sq Ft modes.',
    howToUse: [
      'Enter your city/municipality label and select the property type (Residential Self-Occupied, Residential Rented, or Commercial).',
      'Choose either the Unit Area Value (UAV) method or Direct Annual Tax per Sq Ft method.',
      'Enter property area, base value/rate, age factor, and applicable municipal tax rate percentage.',
      'Review the estimated annual and monthly property tax liability.',
    ],
    examples: [
      {
        title: 'Unit Area Value (UAV) Residential Estimate',
        inputs: '1,200 sq ft | Base UAV: ₹30/sq ft | Self-Occupied (1.0) | Age Factor: 0.9 | Tax Rate: 12%',
        result: 'Annual Value: ₹32,400 | Estimated Annual Tax: ₹3,888 (₹324/month)',
        note: 'Actual ward category, rebate for early payment, and solid waste cess vary by municipality.',
      },
    ],
    seoSections: [
      {
        heading: 'How Municipal Corporations Assess Property Tax',
        body: [
          'Property tax is collected by local urban bodies (municipal corporations, councils, or panchayats) rather than the central government. Three major assessment models exist across India: Annual Rental Value (ARV), Capital Value System (CVS, used in Mumbai), and Unit Area Value (UAV, used in Delhi, Bengaluru, Patna, and Kolkata).',
          'Because each municipality defines its own zone multipliers, age depreciation slabs, and rebates, always enter the figures listed on your latest municipal assessment notice.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why do property tax rules vary so widely by city?',
        answer:
          'Each municipal corporation sets its own tax slabs, zone classifications, usage multipliers (residential vs. commercial), and early-payment rebates under state municipal acts.',
      },
      {
        question: 'Is commercial property taxed higher than self-occupied residential property?',
        answer:
          'Yes. Most municipal bodies apply a higher usage multiplier and higher tax rate percentage to commercial or tenanted properties compared to self-occupied residences.',
      },
    ],
    relatedToolSlugs: [
      'rental-income-calculator',
      'rental-yield-calculator',
      'property-value-calculator',
    ],
    relatedArticleSlugs: [
      'how-property-tax-is-calculated',
      'understanding-rental-property-expenses',
      'how-to-estimate-property-maintenance-costs',
    ],
    disclaimer:
      'Local Municipal Rules Vary: This calculator provides an educational estimate based on user-configured municipal inputs. Verify your final tax bill on your official municipal corporation portal.',
  },
  {
    id: 'rental-yield',
    slug: 'rental-yield-calculator',
    name: 'Rental Yield Calculator',
    categoryId: 'rental-yield',
    categoryShort: 'RENTAL YIELD',
    iconName: 'Percent',
    shortDescription:
      'Compute gross rental yield, net rental yield after annual operating expenses, and rental payback timeline.',
    seoTitle: 'Rental Yield Calculator – Gross & Net Yield Formula | RajPropertyBox',
    seoDescription:
      'Calculate gross and net rental yield on any residential or commercial property from purchase price, monthly rent, and annual ownership expenses.',
    featured: true,
    popular: true,
    recentlyAdded: false,
    formulaTitle: 'Gross & Net Rental Yield Formulas',
    formulaExpression:
      'Gross Yield (%) = (Annual Rent ÷ Property Price) × 100 | Net Yield (%) = [(Annual Rent − Annual Expenses) ÷ Total Property Cost] × 100',
    formulaExplanation:
      'Gross rental yield compares annual rental receipts directly against the purchase price. Net rental yield subtracts recurring ownership expenses (maintenance, property tax, insurance, repairs, vacancy allowance) and accounts for total acquisition cost.',
    howToUse: [
      'Enter the Property Purchase Price and optional closing/renovation costs included in your acquisition outlay.',
      'Input the expected Monthly Rent.',
      'Add total Annual Property Expenses (society maintenance, municipal tax, repairs, insurance, brokerage).',
      'Compare Gross Rental Yield vs. Net Rental Yield alongside estimated years to recover capital via rent.',
    ],
    examples: [
      {
        title: 'Metro Apartment Rental Yield',
        inputs: 'Purchase Price: ₹90,00,000 | Monthly Rent: ₹28,000 | Annual Expenses: ₹54,000',
        result: 'Gross Yield: 3.73% | Net Yield: 3.13% | Net Annual Rent: ₹2,82,000',
        note: 'Typical urban residential net yields in India often range between 2.5% and 4.0% before capital appreciation.',
      },
    ],
    seoSections: [
      {
        heading: 'Gross Rental Yield vs. Net Rental Yield for Investors',
        body: [
          'Gross yield is quick to calculate when scanning listings, but it hides the drag of society maintenance charges, municipal taxes, periodic painting between tenants, and vacancy gaps.',
          'Net rental yield reflects the true pre-tax cash return generated by the property and allows an apples-to-apples comparison against fixed deposits, REITs, or commercial leases.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is considered a good residential rental yield?',
        answer:
          'Benchmarks depend on city and asset class. In many Indian metro residential markets, gross yields average 2.5%–4.5%, while commercial offices and retail units often target 6%–9% with higher vacancy risk.',
      },
      {
        question: 'Should I include stamp duty in the property purchase cost?',
        answer:
          'Yes. Including stamp duty, registration, and initial fit-out costs in the optional acquisition cost field gives a much more realistic net yield on total cash invested.',
      },
    ],
    relatedToolSlugs: [
      'rental-income-calculator',
      'property-investment-return-calculator',
      'property-comparison-calculator',
    ],
    relatedArticleSlugs: [
      'gross-rental-yield-vs-net-rental-yield',
      'how-to-calculate-rental-income',
      'understanding-rental-property-expenses',
    ],
    disclaimer:
      'Illustrative Yield Estimate: Rental yields depend on occupancy, actual rent escalation, maintenance inflation, and local tax treatment.',
  },
  {
    id: 'rental-income',
    slug: 'rental-income-calculator',
    name: 'Rental Income Calculator',
    categoryId: 'rental-yield',
    categoryShort: 'RENTAL YIELD',
    iconName: 'KeyRound',
    shortDescription:
      'Estimate monthly and annual net rental cash flow after vacancy allowance, maintenance, tax, and upkeep expenses.',
    seoTitle: 'Rental Income Calculator – Monthly & Annual Net Cash Flow | RajPropertyBox',
    seoDescription:
      'Calculate realistic monthly and annual net rental income after accounting for vacancy allowance, maintenance dues, property tax, insurance, and repairs.',
    featured: false,
    popular: true,
    recentlyAdded: false,
    formulaTitle: 'Net Rental Income Formula',
    formulaExpression:
      'Net Annual Income = (Monthly Rent × 12) − Vacancy Allowance − Annual Operating Expenses',
    formulaExplanation:
      'Starting from gross annual rent, the calculator deducts a percentage vacancy allowance (to model tenant turnover gaps) plus recurring landlord costs including maintenance, property tax, repairs, and management fees.',
    howToUse: [
      'Enter the expected Monthly Gross Rent.',
      'Set a realistic Vacancy Allowance percentage (for example, 8.33% represents roughly 1 vacant month per year).',
      'Enter monthly maintenance (if paid by owner) and other annual landlord expenses such as property tax, repairs, and insurance.',
      'View your effective monthly and annual net rental income along with expense ratio.',
    ],
    examples: [
      {
        title: 'Vacancy-Adjusted Landlord Cash Flow',
        inputs: 'Rent: ₹32,000/mo | Vacancy: 5% | Owner Maintenance: ₹2,500/mo | Other Expenses: ₹24,000/yr',
        result: 'Gross Annual: ₹3,84,000 | Vacancy Loss: ₹19,200 | Total Expenses: ₹54,000 | Net Annual: ₹3,10,800 (₹25,900/mo)',
        note: 'Factoring even modest vacancy and upkeep prevents overestimating landlord cash flow.',
      },
    ],
    seoSections: [
      {
        heading: 'Why Vacancy Allowance Matters in Rental Projections',
        body: [
          'Even well-located apartments experience occasional turnover gaps of 2 to 6 weeks every couple of years, plus repainting and brokerage expenses when onboarding a new tenant. Setting a 5% to 8% vacancy buffer keeps cash flow projections grounded.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Should society maintenance be included if the tenant pays it?',
        answer:
          'No. Enter ₹0 for maintenance if your lease requires the tenant to pay monthly society dues directly. Include only the charges borne by the landlord.',
      },
      {
        question: 'Does this calculator deduct income tax on rental income?',
        answer:
          'It calculates pre-tax Net Operating Income (NOI). Income tax depends on your personal tax slab, standard deductions, and any home loan interest deductions applicable under your tax regime.',
      },
    ],
    relatedToolSlugs: [
      'rental-yield-calculator',
      'property-tax-calculator',
      'property-investment-return-calculator',
    ],
    relatedArticleSlugs: [
      'how-to-calculate-rental-income',
      'understanding-rental-property-expenses',
      'how-to-estimate-property-maintenance-costs',
    ],
    disclaimer:
      'Pre-Tax Estimate: Calculated figures reflect pre-tax net rental income based on your assumptions and exclude income tax or mortgage EMI.',
  },
  {
    id: 'carpet-area',
    slug: 'carpet-area-calculator',
    name: 'Carpet Area Calculator',
    categoryId: 'land-measurement',
    categoryShort: 'LAND & AREA',
    iconName: 'LayoutGrid',
    shortDescription:
      'Add multiple rooms with exact dimensions to compute total usable carpet area in square feet and square metres.',
    seoTitle: 'Carpet Area Calculator – Room-by-Room Sq Ft & Sq m Tool | RajPropertyBox',
    seoDescription:
      'Calculate total carpet area of your flat or house room by room. Add unlimited rooms, switch between feet and metres, and export your room schedule.',
    featured: true,
    popular: true,
    recentlyAdded: false,
    formulaTitle: 'Room-Wise Carpet Area Formula',
    formulaExpression: 'Total Carpet Area = Σ (Room Length × Room Width)',
    formulaExplanation:
      'Under RERA guidelines, carpet area represents the net usable floor area inside an apartment, excluding external walls, common lobbies, lifts, and open terraces, while including internal partition wall thickness where specified. Summing each room’s interior dimensions gives a clear usable floor area estimate.',
    howToUse: [
      'Select your preferred measurement unit: Feet (ft) or Metres (m).',
      'Edit the default rooms or click "Add Room" to add bedrooms, living room, kitchen, bathrooms, passages, and storage spaces.',
      'Enter the length and width for every room.',
      'View the room-by-room breakdown and total carpet area simultaneously in Square Feet and Square Metres.',
    ],
    examples: [
      {
        title: 'Compact 2BHK Usable Floor Schedule',
        inputs: 'Living (16×11 ft) + Master Bed (13×11 ft) + Bed 2 (11×10 ft) + Kitchen (9×8 ft) + 2 Baths (7×5 ft each)',
        result: 'Total Room Area: 571 sq ft (53.05 sq m)',
        note: 'Remember to add internal foyer/passage dimensions if measuring a full floorplan.',
      },
    ],
    seoSections: [
      {
        heading: 'What Counts Toward RERA Carpet Area?',
        body: [
          'The Real Estate (Regulation and Development) Act (RERA) defines carpet area as the net usable floor area of an apartment, excluding the area covered by external walls, service shafts, exclusive balcony/verandah, and exclusive open terrace, but including the area covered by internal partition walls.',
          'Measuring room-by-room lets buyers double-check brochure claims and plan furniture or flooring tile quantities accurately.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I add custom rooms like a puja room, utility, or hallway?',
        answer:
          'Yes. Click "Add Room" to add as many custom-named rooms or passages as needed, and remove any row with one click.',
      },
      {
        question: 'Are balconies included in RERA carpet area?',
        answer:
          'Under RERA, exclusive balconies and open terraces are excluded from carpet area and reported separately, though they are typically included in built-up area.',
      },
    ],
    relatedToolSlugs: [
      'built-up-area-calculator',
      'super-built-up-area-calculator',
      'square-feet-to-square-meter-converter',
    ],
    relatedArticleSlugs: [
      'carpet-area-vs-built-up-area-explained',
      'built-up-area-vs-super-built-up-area',
      'square-feet-to-square-metre-conversion-guide',
    ],
    disclaimer:
      'Measurement Estimate: Room-wise totals sum rectangular interior room dimensions; architectural floorplans may include internal partition walls or irregular alcoves.',
  },
  {
    id: 'built-up-area',
    slug: 'built-up-area-calculator',
    name: 'Built-up Area Calculator',
    categoryId: 'land-measurement',
    categoryShort: 'LAND & AREA',
    iconName: 'Building',
    shortDescription:
      'Calculate built-up area from carpet area, wall area (direct or percentage), balconies, and utility spaces.',
    seoTitle: 'Built-up Area Calculator – Carpet to Built-up Formula | RajPropertyBox',
    seoDescription:
      'Calculate property built-up area by combining carpet area, external/internal wall area, balconies, and utility spaces with transparent efficiency ratios.',
    featured: false,
    popular: false,
    recentlyAdded: false,
    formulaTitle: 'Built-up Area Formula',
    formulaExpression:
      'Built-up Area = Carpet Area + Wall Area + Exclusive Balcony & Utility Areas',
    formulaExplanation:
      'Built-up area (plinth area) equals usable carpet area plus the floor footprint occupied by walls and exclusive utility spaces such as balconies, dry balconies, or flowerbeds.',
    howToUse: [
      'Choose your area unit (Square Feet or Square Metres) and enter the Carpet Area.',
      'Select whether to enter Wall Area directly or as an estimated percentage of carpet area (commonly 10%–15%).',
      'Add Exclusive Balcony, Utility, or Terrace Area included in the unit.',
      'Review the total Built-up Area and Carpet-to-Built-up efficiency percentage.',
    ],
    examples: [
      {
        title: 'Typical Apartment Built-up Calculation',
        inputs: 'Carpet Area: 900 sq ft | Wall Area: 110 sq ft | Balcony & Utility: 90 sq ft',
        result: 'Built-up Area: 1,100 sq ft (102.19 sq m) | Carpet Efficiency: 81.82%',
        note: 'Built-up area is commonly 15% to 25% larger than carpet area depending on wall thickness and balconies.',
      },
    ],
    seoSections: [
      {
        heading: 'Why Built-up Area Matters for Buyers and Builders',
        body: [
          'While RERA mandates disclosing carpet area in sale agreements, construction contractors and structural engineers price residential house construction on built-up (plinth) area because walls, columns, and balconies require full masonry, concrete, and plastering.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much larger is built-up area compared to carpet area?',
        answer:
          'In typical RCC residential apartments, built-up area is usually 15% to 25% larger than carpet area, depending on wall thickness and balcony size.',
      },
      {
        question: 'Does built-up area include staircase lobbies and lifts?',
        answer:
          'No. Shared common areas like staircases, lift shafts, corridors, and clubhouses are excluded from built-up area and added only in super built-up area.',
      },
    ],
    relatedToolSlugs: [
      'carpet-area-calculator',
      'super-built-up-area-calculator',
      'construction-cost-calculator',
    ],
    relatedArticleSlugs: [
      'carpet-area-vs-built-up-area-explained',
      'built-up-area-vs-super-built-up-area',
      'how-to-estimate-house-construction-costs',
    ],
    disclaimer:
      'Architectural Estimate: Confirm exact plinth and RERA carpet areas from sanctioned architectural drawings.',
  },
  {
    id: 'super-built-up-area',
    slug: 'super-built-up-area-calculator',
    name: 'Super Built-up Area Calculator',
    categoryId: 'land-measurement',
    categoryShort: 'LAND & AREA',
    iconName: 'Layers',
    shortDescription:
      'Calculate super built-up (saleable) area from built-up area and common area loading percentage.',
    seoTitle: 'Super Built-up Area Calculator – Loading Factor Formula | RajPropertyBox',
    seoDescription:
      'Calculate super built-up area from built-up area and loading percentage, or reverse-calculate usable built-up area from a builder’s super built-up quote.',
    featured: false,
    popular: false,
    recentlyAdded: false,
    formulaTitle: 'Super Built-up Area & Loading Formula',
    formulaExpression:
      'Super Built-up Area = Built-up Area × (1 + Common Area Loading % ÷ 100)',
    formulaExplanation:
      'Super built-up area adds your proportionate share of common building spaces (lobbies, lift shafts, corridors, staircases, clubhouse, amenities) to the unit’s built-up area using a loading percentage.',
    howToUse: [
      'Select Forward mode (Built-up → Super Built-up) or Reverse mode (Super Built-up → Built-up).',
      'Enter the known area in Square Feet or Square Metres.',
      'Enter the Common Area Loading Percentage (commonly 20%–35% in modern gated communities).',
      'Inspect the resulting Super Built-up Area, proportionate Common Area share, and loading multiplier.',
    ],
    examples: [
      {
        title: 'Gated Apartment With 25% Loading',
        inputs: 'Built-up Area: 1,100 sq ft | Common Area Loading: 25%',
        result: 'Super Built-up Area: 1,375 sq ft | Proportionate Common Area: 275 sq ft',
        note: 'A 25% loading factor means 20% of the super built-up area is shared common space.',
      },
    ],
    seoSections: [
      {
        heading: 'How Loading Factors Impact Effective Price Per Sq Ft',
        body: [
          'Two apartments both advertised at 1,500 sq ft super built-up area can feel dramatically different inside if one carries 20% loading and the other carries 38% loading. Always verify the RERA carpet area alongside the loading factor before comparing prices.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What is a typical loading percentage in residential apartments?',
        answer:
          'Standalone buildings often have 15%–22% loading, whereas large amenity-rich high-rises frequently carry 25%–35% loading.',
      },
      {
        question: 'Can I reverse-calculate built-up area from super built-up area?',
        answer:
          'Yes. Switch to Reverse Mode inside the calculator to divide Super Built-up Area by (1 + Loading % ÷ 100) and find the underlying built-up area.',
      },
    ],
    relatedToolSlugs: [
      'built-up-area-calculator',
      'carpet-area-calculator',
      'property-comparison-calculator',
    ],
    relatedArticleSlugs: [
      'built-up-area-vs-super-built-up-area',
      'carpet-area-vs-built-up-area-explained',
      'how-to-compare-two-properties',
    ],
    disclaimer:
      'Illustrative Loading Calculation: Under RERA, developers must state exact carpet area in sale agreements regardless of marketing super built-up figures.',
  },
  {
    id: 'land-area-converter',
    slug: 'land-area-converter',
    name: 'Land Area Converter',
    categoryId: 'land-measurement',
    categoryShort: 'LAND & AREA',
    iconName: 'Compass',
    shortDescription:
      'Convert Square Feet, Square Metres, Square Yards, Acres, Hectares, Guntha, Cent, and state-specific Bigha.',
    seoTitle: 'Land Area Converter – Sq Ft, Sq m, Acre, Hectare & Regional Bigha | RajPropertyBox',
    seoDescription:
      'Convert land measurement units accurately across sq ft, sq m, sq yd (gaj), acres, hectares, and regional Indian Bigha with explicit state conversion standards.',
    featured: true,
    popular: true,
    recentlyAdded: false,
    formulaTitle: 'Standard & Regional Land Unit Conversion',
    formulaExpression:
      'Converted Value = (Input Value × Source Unit in Sq Ft) ÷ Target Unit in Sq Ft',
    formulaExplanation:
      'All metric and imperial units use exact international factors (1 Acre = 43,560 sq ft; 1 Hectare = 10,000 sq m = 107,639.104 sq ft; 1 Sq Yard = 9 sq ft). Because Bigha varies widely across Indian states, you must select the exact regional Bigha definition (or specify a custom sq ft value).',
    howToUse: [
      'Enter the numeric land area you want to convert.',
      'Select the source unit (Square Feet, Square Metres, Square Yards, Acres, Hectares, Guntha, Cent, or Regional Bigha).',
      'Choose the applicable Indian state standard for Bigha (or enter a custom district sq ft value).',
      'View instant simultaneous conversions across every supported land unit and copy any figure with one click.',
    ],
    examples: [
      {
        title: '1 Acre Across Standard & Regional Units',
        inputs: '1 Acre | Bigha Region: Uttar Pradesh (Pucca Bigha = 27,225 sq ft)',
        result: '43,560 sq ft | 4,046.86 sq m | 4,840 sq yd | 0.4047 ha | 1.60 UP Pucca Bigha',
        note: 'In West Bengal (14,400 sq ft/Bigha), 1 Acre equals 3.025 Bigha — demonstrating why region selection is mandatory.',
      },
    ],
    seoSections: [
      {
        heading: 'Why Bigha Never Has One Universal Conversion Factor',
        body: [
          'Traditional South Asian land units such as Bigha, Biswa, Katha, and Kanal evolved under historical regional revenue surveys. A Pucca Bigha in Uttar Pradesh (27,225 sq ft) is nearly three times larger than a Bigha in parts of Haryana or Punjab (9,070 sq ft), while Madhya Pradesh commonly uses 12,000 sq ft and West Bengal uses 14,400 sq ft.',
          'Before signing an agricultural or residential plot agreement, always verify the official land record (Khatauni / 7-12 extract / Jamabandi) in standard Hectares, Acres, or Square Metres.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many square feet are in 1 Bigha?',
        answer:
          'It depends on the state and sometimes the district. For example, UP Pucca Bigha is 27,225 sq ft, Gujarat Bigha is 17,424 sq ft, West Bengal Bigha is 14,400 sq ft, MP Bigha is 12,000 sq ft, and Punjab/Haryana Bigha is 9,070 sq ft. Always select your exact region.',
      },
      {
        question: 'Is 1 Square Yard equal to 1 Gaj?',
        answer:
          'Yes. In modern Indian real estate practice, 1 Gaj is standardized as 1 Square Yard, which equals exactly 9 Square Feet (3 ft × 3 ft).',
      },
    ],
    relatedToolSlugs: [
      'square-feet-to-square-meter-converter',
      'property-value-calculator',
      'carpet-area-calculator',
    ],
    relatedArticleSlugs: [
      'understanding-land-measurement-units-in-india',
      'what-is-bigha-and-why-does-it-vary-by-state',
      'square-feet-to-square-metre-conversion-guide',
    ],
    disclaimer:
      'Regional Unit Notice: Standard metric and imperial conversions are exact. Traditional units like Bigha vary by state and district—confirm against official state revenue records.',
  },
  {
    id: 'sqft-to-sqm',
    slug: 'square-feet-to-square-meter-converter',
    name: 'Square Feet to Square Meter Converter',
    categoryId: 'land-measurement',
    categoryShort: 'LAND & AREA',
    iconName: 'ArrowLeftRight',
    shortDescription:
      'Instant bidirectional conversion between Square Feet (sq ft) and Square Metres (sq m) with adjustable decimal precision.',
    seoTitle: 'Square Feet to Square Meter Converter (Sq Ft ↔ Sq m) | RajPropertyBox',
    seoDescription:
      'Convert square feet to square metres and square metres to square feet instantly using the exact international factor with adjustable decimal places and quick copy.',
    featured: false,
    popular: true,
    recentlyAdded: false,
    formulaTitle: 'Exact Sq Ft ↔ Sq m Conversion Formulas',
    formulaExpression:
      'Square Metres = Square Feet × 0.09290304 | Square Feet = Square Metres × 10.7639104167',
    formulaExplanation:
      'Because 1 international foot equals exactly 0.3048 metres, 1 square foot equals 0.3048² = 0.09290304 square metres, and 1 square metre equals 1 ÷ 0.09290304 ≈ 10.7639104 square feet.',
    howToUse: [
      'Enter the area value you want to convert.',
      'Use the Swap Direction button to switch between Sq Ft → Sq m and Sq m → Sq Ft.',
      'Select your desired decimal precision (2, 3, 4, or 6 decimal places).',
      'Click Copy Result to paste the exact figure into RERA forms, sale deeds, or spreadsheets.',
    ],
    examples: [
      {
        title: '1,000 Sq Ft Apartment to Square Metres',
        inputs: '1,000 sq ft at 2 decimal places',
        result: '92.90 sq m',
        note: 'RERA registration documents in India require carpet areas to be reported in square metres.',
      },
      {
        title: '100 Sq m Plot to Square Feet',
        inputs: '100 sq m at 2 decimal places',
        result: '1,076.39 sq ft',
        note: 'Commonly used when reading municipal development authority plot allotments.',
      },
    ],
    seoSections: [
      {
        heading: 'Why Accurate Sq Ft to Sq m Conversion Matters in Property Deeds',
        body: [
          'Indian property brochures frequently quote square feet, whereas government RERA filings, municipal building plans, and land registry deeds use square metres. Even a rounded shortcut like multiplying by 10.7 instead of 10.7639 creates a 6.4 sq ft error on a 100 sq m apartment.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many square feet make 1 square metre?',
        answer: '1 square metre equals 10.7639104 square feet (commonly rounded to 10.764 sq ft).',
      },
      {
        question: 'How do I convert square feet to square metres quickly?',
        answer: 'Multiply square feet by 0.09290304, or divide square feet by 10.7639104.',
      },
    ],
    relatedToolSlugs: [
      'land-area-converter',
      'carpet-area-calculator',
      'built-up-area-calculator',
    ],
    relatedArticleSlugs: [
      'square-feet-to-square-metre-conversion-guide',
      'understanding-land-measurement-units-in-india',
      'carpet-area-vs-built-up-area-explained',
    ],
    disclaimer:
      'Exact International Standard: Uses the ISO definition of 1 foot = 0.3048 metres. Rounding applies only to the displayed decimal precision.',
  },
  {
    id: 'construction-cost',
    slug: 'construction-cost-calculator',
    name: 'Construction Cost Calculator',
    categoryId: 'construction-cost',
    categoryShort: 'CONSTRUCTION',
    iconName: 'HardHat',
    shortDescription:
      'Estimate residential house construction cost by built-up area, finish tier, editable per-unit rate, and extra expenses.',
    seoTitle: 'Construction Cost Calculator – House Building Cost Estimator | RajPropertyBox',
    seoDescription:
      'Estimate total house construction cost based on built-up area, construction quality tier, editable per-sq-ft rate, and configurable approval or contingency expenses.',
    featured: true,
    popular: true,
    recentlyAdded: false,
    formulaTitle: 'House Construction Cost Formula',
    formulaExpression:
      'Total Estimated Cost = (Built-up Area × Construction Rate per Unit) + Additional Expenses + Contingency',
    formulaExplanation:
      'Base civil and finishing construction cost multiplies total built-up area across all floors by the prevailing local turnkey rate per square foot or square metre. Additional expenses cover architectural design, municipal approvals, borewell/sump, compound wall, and a contingency reserve.',
    howToUse: [
      'Enter the total Built-up Area (sum of all floors) and choose Square Feet or Square Metres.',
      'Select a finish specification (Economy, Standard, Premium, or Luxury) and customize the cost per unit rate to match local contractor quotes.',
      'Configure optional additional costs such as architectural fees, plan approvals, compound wall, and a contingency buffer (typically 5%–10%).',
      'Review the base civil cost, add-on expenses, effective per-sq-ft cost, and indicative material vs. labour split.',
    ],
    examples: [
      {
        title: '1,800 Sq Ft Duplex Standard Finish Estimate',
        inputs: 'Built-up Area: 1,800 sq ft | Rate: ₹1,950/sq ft | Add-ons: ₹2,50,000 | Contingency: 5%',
        result: 'Base Cost: ₹35,10,000 | Add-ons: ₹2,50,000 | Contingency: ₹1,88,000 | Total Estimate: ₹39,48,000',
        note: 'Actual steel, cement, sand, and labour rates vary significantly across cities and seasons.',
      },
    ],
    seoSections: [
      {
        heading: 'What Drives House Construction Costs Per Square Foot?',
        body: [
          'Material prices (TMT steel, cement, bricks/AAC blocks, river/M-sand, tiles, sanitaryware), soil foundation depth, structural design complexity, and regional skilled labour wages determine the actual cost per square foot.',
          'Always obtain a detailed Bill of Quantities (BOQ) from a qualified civil engineer or architect before finalizing a turnkey contract.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Are the preset per-sq-ft construction rates guaranteed prices?',
        answer:
          'No. Preset tiers are editable starting reference points only. Material and labour costs vary widely by city, soil condition, brand choices, and market timing—always adjust the rate to match local contractor quotations.',
      },
      {
        question: 'Why should I keep a 5% to 10% contingency reserve?',
        answer:
          'Unforeseen soil excavation needs, material price fluctuations, or mid-project finishing upgrades routinely push residential builds 5%–12% above initial quotes.',
      },
    ],
    relatedToolSlugs: [
      'house-building-budget-calculator',
      'home-renovation-cost-calculator',
      'built-up-area-calculator',
    ],
    relatedArticleSlugs: [
      'how-to-estimate-house-construction-costs',
      'house-building-budget-planning-guide',
      'home-renovation-cost-planning-guide',
    ],
    disclaimer:
      'Indicative Construction Estimate: Calculated figures are planning estimates based on your inputs and are not guaranteed contractor prices or formal BOQ quotes.',
  },
  {
    id: 'house-building-budget',
    slug: 'house-building-budget-calculator',
    name: 'House Building Budget Calculator',
    categoryId: 'construction-cost',
    categoryShort: 'CONSTRUCTION',
    iconName: 'Wallet',
    shortDescription:
      'Plan and customize stage-wise house construction budgets across foundation, structure, brickwork, flooring, electrical, plumbing, painting, and finishing.',
    seoTitle: 'House Building Budget Calculator – Stage-Wise Cost Planner | RajPropertyBox',
    seoDescription:
      'Break down your house building budget across foundation, structure, brickwork, flooring, electrical, plumbing, painting, and finishing with editable percentages and amounts.',
    featured: false,
    popular: false,
    recentlyAdded: true,
    formulaTitle: 'Stage-Wise Budget Allocation Formula',
    formulaExpression:
      'Stage Amount = Total Budget × (Stage Percentage ÷ 100) | Total Budget = Σ All 8 Stage Amounts',
    formulaExplanation:
      'Supports two synchronized planning modes: Percentage Mode (set a total budget and customize each stage’s percentage share) and Direct Amount Mode (enter exact contractor quotes per stage to automatically sum total budget and recalculate percentages).',
    howToUse: [
      'Choose either Percentage Allocation Mode (from a target total budget) or Direct Stage Amount Mode.',
      'Customize the 8 construction stages: Foundation, Structure, Brickwork, Flooring, Electrical Work, Plumbing, Painting, and Finishing.',
      'Ensure percentages total 100% in Percentage Mode, or edit rupee quotes directly in Amount Mode.',
      'Download or copy the complete stage-wise construction budget summary.',
    ],
    examples: [
      {
        title: '₹40 Lakh Residential Build Stage Plan',
        inputs: 'Foundation 12% | Structure 24% | Brickwork 14% | Flooring 12% | Electrical 8% | Plumbing 8% | Painting 7% | Finishing 15%',
        result: 'Foundation: ₹4.8L | Structure: ₹9.6L | Brickwork: ₹5.6L | Flooring: ₹4.8L | Electrical: ₹3.2L | Plumbing: ₹3.2L | Painting: ₹2.8L | Finishing: ₹6.0L',
        note: 'Adjust percentages for rocky/black-cotton soil foundations or luxury interior finishes.',
      },
    ],
    seoSections: [
      {
        heading: 'Managing Cash Flow Across Construction Milestones',
        body: [
          'Structuring your house building budget by milestone aligns your savings and construction-linked bank loan disbursements with real site progress—preventing mid-project liquidity crunches during expensive finishing stages.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I edit both percentages and direct rupee amounts?',
        answer:
          'Yes. Toggle between Percentage Mode and Direct Amount Mode at any time, and your current numbers stay seamlessly synced.',
      },
      {
        question: 'What happens if my custom percentages do not add up to 100%?',
        answer:
          'The calculator highlights the exact variance and includes a one-click "Normalize to 100%" action so your stage totals always balance cleanly.',
      },
    ],
    relatedToolSlugs: [
      'construction-cost-calculator',
      'home-renovation-cost-calculator',
      'home-loan-emi-calculator',
    ],
    relatedArticleSlugs: [
      'house-building-budget-planning-guide',
      'how-to-estimate-house-construction-costs',
      'how-to-plan-a-property-purchase-budget',
    ],
    disclaimer:
      'Planning Estimate: Default stage percentages are indicative industry averages; actual stage costs depend on structural engineering, soil type, and material selections.',
  },
  {
    id: 'property-investment-return',
    slug: 'property-investment-return-calculator',
    name: 'Property Investment Return Calculator',
    categoryId: 'property-investment',
    categoryShort: 'INVESTMENT',
    iconName: 'TrendingUp',
    shortDescription:
      'Analyze property profit or loss, total ROI percentage, and annualized return (CAGR) combining appreciation and rent.',
    seoTitle: 'Property Investment Return Calculator (ROI & CAGR) | RajPropertyBox',
    seoDescription:
      'Calculate estimated real estate profit or loss, total ROI %, and annualized CAGR return from purchase cost, additional investment, rental income, selling price, and holding period.',
    featured: true,
    popular: true,
    recentlyAdded: false,
    formulaTitle: 'Total ROI & Annualized Return (CAGR) Formulas',
    formulaExpression:
      'Total Profit = (Selling Value + Cumulative Net Rent) − Total Cost | Total ROI = (Profit ÷ Total Cost) × 100 | CAGR = [(Final Value ÷ Total Cost)^(1 ÷ Years) − 1] × 100',
    formulaExplanation:
      'Total Cost sums purchase price and additional upfront investments (stamp duty, registration, renovation). Final Value adds expected selling proceeds (net of selling costs) plus cumulative net rental income earned across the holding period.',
    howToUse: [
      'Enter the initial Purchase Cost and Additional Investment (stamp duty, registration, renovation).',
      'Input your assumed Expected Selling Value and Cumulative or Annual Net Rental Income.',
      'Set the Holding Period in years (greater than 0 for annualized CAGR).',
      'Evaluate Net Profit or Loss, Total Return %, and Annualized Return (CAGR %).',
    ],
    examples: [
      {
        title: '7-Year Residential Hold With Rental Income',
        inputs: 'Purchase: ₹70L | Add-on Costs: ₹7L | Sale Value: ₹1.15 Cr | Net Rent: ₹2.4L/yr | Hold: 7 yrs',
        result: 'Total Cost: ₹77,00,000 | Total Proceeds: ₹1,31,80,000 | Net Profit: ₹54,80,000 | Total ROI: 71.17% | CAGR: 7.98%',
        note: 'Selling assumptions and future appreciation are hypothetical projections, not guaranteed outcomes.',
      },
    ],
    seoSections: [
      {
        heading: 'Why Annualized Return (CAGR) Beats Raw Profit Percentage',
        body: [
          'Doubling your money (100% total return) sounds impressive, but doubling over 5 years represents a 14.87% annualized CAGR whereas doubling over 14 years is just 5.08% per year. Evaluating CAGR helps investors compare real estate fairly against equity funds, debt instruments, and inflation.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does this calculator guarantee future real estate returns?',
        answer:
          'No. Real estate values and rental markets fluctuate based on location, interest rates, and economic cycles. All future selling values and rent inputs are user assumptions for scenario analysis only.',
      },
      {
        question: 'Why does CAGR show N/A if holding period is 0 or proceeds are negative?',
        answer:
          'Annualized compound growth mathematically requires a positive holding period and a positive ending value relative to initial capital.',
      },
    ],
    relatedToolSlugs: [
      'rental-yield-calculator',
      'rental-income-calculator',
      'property-comparison-calculator',
    ],
    relatedArticleSlugs: [
      'real-estate-investment-return-explained',
      'property-investment-risks-for-beginners',
      'residential-vs-commercial-property',
    ],
    disclaimer:
      'Assumption-Based Projection: Future selling prices, rental cash flows, and returns are hypothetical user assumptions and are not guaranteed. Excludes capital gains tax and loan leverage effects.',
  },
  {
    id: 'real-estate-brokerage',
    slug: 'real-estate-brokerage-calculator',
    name: 'Real Estate Brokerage Calculator',
    categoryId: 'tax-registration',
    categoryShort: 'TAX & DUTY',
    iconName: 'FileSpreadsheet',
    shortDescription:
      'Calculate real estate agent commission using percentage or fixed fee modes with optional GST or service tax.',
    seoTitle: 'Real Estate Brokerage Calculator – Commission & GST Estimator | RajPropertyBox',
    seoDescription:
      'Calculate property brokerage commission for buying, selling, or renting using custom percentage or fixed brokerage fees plus applicable GST or tax.',
    featured: false,
    popular: false,
    recentlyAdded: true,
    formulaTitle: 'Brokerage & Tax Formula',
    formulaExpression:
      'Base Brokerage = (Transaction Value × Rate %) OR Fixed Fee | Total Payable = Base Brokerage × (1 + Tax % ÷ 100)',
    formulaExplanation:
      'Supports both percentage-based brokerage (commonly negotiated between 0.5% and 2% in sale transactions depending on city and ticket size) and flat fixed-fee arrangements, plus an optional tax field (such as 18% GST for GST-registered brokerage agencies).',
    howToUse: [
      'Enter the Property Transaction Value (sale price or annual lease value).',
      'Choose Percentage Fee Mode or Fixed Brokerage Mode and enter your agreed brokerage terms.',
      'Optionally enable the Tax / GST field (e.g., 18% if your broker is GST-registered; set 0% if not applicable).',
      'Review base brokerage, tax amount, total brokerage outlay, and effective percentage of deal value.',
    ],
    examples: [
      {
        title: '1% Sale Brokerage With 18% GST',
        inputs: 'Deal Value: ₹85,00,000 | Brokerage: 1.0% | GST: 18%',
        result: 'Base Brokerage: ₹85,000 | GST (18%): ₹15,300 | Total Payable: ₹1,00,300',
        note: 'Brokerage rates are fully negotiable and not legally fixed at a single universal rate.',
      },
    ],
    seoSections: [
      {
        heading: 'Negotiating Transparent Real Estate Brokerage Terms',
        body: [
          'There is no single statutory brokerage percentage across India. Residential resale commissions often range from 1% to 2% per party in major cities, while high-ticket properties or direct developer sales may carry lower or zero buyer brokerage. Always agree on the fee, GST applicability, and payment milestone in writing before closing.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Is GST always charged on real estate brokerage?',
        answer:
          'GST applies only if the real estate agent or brokerage firm is GST-registered (typically above statutory turnover thresholds). Always request a valid GST tax invoice when GST is billed.',
      },
      {
        question: 'Is there a legally fixed brokerage percentage in India?',
        answer:
          'No. Brokerage percentages and fixed fees are negotiable between the client and the RERA-registered real estate agent.',
      },
    ],
    relatedToolSlugs: [
      'property-value-calculator',
      'stamp-duty-calculator',
      'property-registration-cost-calculator',
    ],
    relatedArticleSlugs: [
      'real-estate-brokerage-explained',
      'common-property-buying-mistakes',
      'important-checks-before-buying-a-house',
    ],
    disclaimer:
      'Negotiable Fee Estimate: Brokerage percentages and tax applicability vary by agreement and agent GST registration status.',
  },
  {
    id: 'home-renovation-cost',
    slug: 'home-renovation-cost-calculator',
    name: 'Home Renovation Cost Calculator',
    categoryId: 'construction-cost',
    categoryShort: 'CONSTRUCTION',
    iconName: 'PaintBucket',
    shortDescription:
      'Plan room-wise home renovation budgets across material cost, labour cost, fixtures, and contingency expenses.',
    seoTitle: 'Home Renovation Cost Calculator – Room Remodel Budget Tool | RajPropertyBox',
    seoDescription:
      'Estimate kitchen, bathroom, bedroom, living room, or full-home renovation expenses by area, scope, material costs, labour costs, and extra remodel items.',
    featured: false,
    popular: false,
    recentlyAdded: true,
    formulaTitle: 'Home Renovation Budget Formula',
    formulaExpression:
      'Total Renovation Cost = Material Cost + Labour Cost + Additional Expenses + Contingency Reserve',
    formulaExplanation:
      'You can estimate material and labour costs either via per-sq-ft rates scaled by room area or by entering direct contractor quotes, then add demolition, design, fixtures, and a contingency cushion.',
    howToUse: [
      'Select the room or space being renovated (Kitchen, Bathroom, Living Room, Bedroom, Full Home, or Exterior) and the Renovation Type.',
      'Enter the renovation Area in square feet (or square metres).',
      'Enter or customize Material Cost, Labour Cost, and Additional Expenses (demolition, debris disposal, design, appliances/fixtures).',
      'Review cost per sq ft, material-to-labour ratio, and total renovation budget.',
    ],
    examples: [
      {
        title: 'Modular Kitchen Standard Remodel',
        inputs: 'Kitchen (120 sq ft) | Materials: ₹1,85,000 | Labour: ₹65,000 | Additional/Fixtures: ₹45,000 | Contingency: 10%',
        result: 'Subtotal: ₹2,95,000 | Contingency: ₹29,500 | Total Renovation Budget: ₹3,24,500',
        note: 'Wet areas like kitchens and bathrooms carry higher plumbing, waterproofing, and cabinetry costs per sq ft.',
      },
    ],
    seoSections: [
      {
        heading: 'Controlling Overruns During Home Remodeling',
        body: [
          'Renovations in occupied or older homes frequently uncover hidden seepage, outdated electrical wiring, or uneven plaster once demolition begins. Keeping a 10% to 15% contingency buffer prevents mid-project compromises on waterproofing or electrical safety.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Which rooms are typically most expensive per square foot to renovate?',
        answer:
          'Kitchens and bathrooms usually cost the most per square foot due to waterproofing, plumbing lines, tiles, countertops, hardware, and custom cabinetry.',
      },
      {
        question: 'Can I enter my contractor’s exact material and labour quotes?',
        answer:
          'Yes. Material cost, labour cost, and additional expenses are fully editable so you can model real contractor estimates accurately.',
      },
    ],
    relatedToolSlugs: [
      'construction-cost-calculator',
      'house-building-budget-calculator',
      'carpet-area-calculator',
    ],
    relatedArticleSlugs: [
      'home-renovation-cost-planning-guide',
      'house-building-budget-planning-guide',
      'how-to-estimate-property-maintenance-costs',
    ],
    disclaimer:
      'Renovation Planning Estimate: Actual remodel costs depend on site conditions, structural repairs, material brands, and local labour rates.',
  },
  {
    id: 'property-comparison',
    slug: 'property-comparison-calculator',
    name: 'Property Comparison Calculator',
    categoryId: 'property-comparison',
    categoryShort: 'COMPARISON',
    iconName: 'Scale',
    shortDescription:
      'Compare two to four shortlisted properties side by side on price per sq ft, monthly maintenance, rental income, and net yield.',
    seoTitle: 'Property Comparison Calculator – Side-by-Side Home & Yield Tool | RajPropertyBox',
    seoDescription:
      'Compare two or more properties side by side on purchase price, area, price per sq ft, monthly maintenance, expected rent, and gross/net rental yield.',
    featured: true,
    popular: false,
    recentlyAdded: true,
    formulaTitle: 'Side-by-Side Property Comparison Metrics',
    formulaExpression:
      'Price/Sq Ft = Purchase Price ÷ Area | Net Yield (%) = [(Monthly Rent − Monthly Maintenance) × 12 ÷ Purchase Price] × 100',
    formulaExplanation:
      'Normalizes multiple properties of different sizes, prices, and society maintenance charges onto common decision benchmarks—effective price per square foot, annual net rental income, gross yield, and net yield—so you can spot the best financial value objectively.',
    howToUse: [
      'Enter details for Property A and Property B (or click "Add Property" to compare up to 4 properties simultaneously).',
      'Input each property’s Purchase Price, Area (sq ft), Monthly Maintenance, and Expected Monthly Rent.',
      'Review the side-by-side comparison table highlighting lowest price per sq ft, lowest maintenance burden, and highest net rental yield.',
      'Download the full comparison table as CSV to share with family or advisors.',
    ],
    examples: [
      {
        title: 'Comparing Two Shortlisted 2BHK Flats',
        inputs: 'Flat A: ₹82L, 1,150 sq ft, ₹3,500 maint, ₹27,000 rent | Flat B: ₹94L, 1,320 sq ft, ₹5,500 maint, ₹30,000 rent',
        result: 'Flat A: ₹7,130/sq ft, 3.44% Net Yield | Flat B: ₹7,121/sq ft, 3.13% Net Yield',
        note: 'Even though Flat B is marginally cheaper per sq ft, Flat A delivers a higher net rental yield thanks to lower maintenance.',
      },
    ],
    seoSections: [
      {
        heading: 'How to Evaluate Shortlisted Properties Objectively',
        body: [
          'Emotional appeal often clouds property buying decisions. A larger apartment with a luxury clubhouse may carry double the monthly maintenance cost, eroding long-term cash flow. Comparing purchase price, usable area, recurring maintenance, and realistic rent in one table clarifies true financial value.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How many properties can I compare at once?',
        answer:
          'You can compare 2, 3, or 4 properties side by side in the comparison table and export the entire matrix to CSV.',
      },
      {
        question: 'Should I enter carpet area or super built-up area for all properties?',
        answer:
          'Always use the same area standard (ideally RERA carpet area) across every property in the comparison so Price per Sq Ft stays truly apples-to-apples.',
      },
    ],
    relatedToolSlugs: [
      'property-value-calculator',
      'rental-yield-calculator',
      'home-loan-emi-calculator',
    ],
    relatedArticleSlugs: [
      'how-to-compare-two-properties',
      'how-to-calculate-price-per-square-foot',
      'important-checks-before-buying-a-house',
    ],
    disclaimer:
      'Decision Aid Only: Financial metrics do not capture legal title quality, builder track record, location connectivity, or structural inspection findings.',
  },
];

export const getToolBySlug = (slug: string): PropertyToolMeta | undefined =>
  PROPERTY_TOOLS.find((tool) => tool.slug === slug);

export const getToolsByCategory = (categoryId: string): PropertyToolMeta[] =>
  PROPERTY_TOOLS.filter((tool) => tool.categoryId === categoryId);
