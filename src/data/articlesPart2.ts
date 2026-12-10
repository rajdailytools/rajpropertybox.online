import type { PropertyArticle } from './articleTypes';

export const ARTICLES_PART_2: PropertyArticle[] = [
  {
    slug: 'property-registration-charges-in-india',
    title: 'Property Registration Charges in India',
    seoTitle: 'Property Registration Charges in India – State Structure & Caps | RajPropertyBox',
    seoDescription:
      'Learn how property registration charges work across Indian states, why flat caps vs. percentage fees matter, and what additional Sub-Registrar costs to expect.',
    category: 'Tax & Legal',
    readTime: '6 min read',
    publishedDate: '2026-02-18',
    intro:
      'Unlike central taxes such as GST, property registration fees are set independently by every state government. Buyers relocating or investing across state borders are often surprised to see wide differences in fee ceilings and e-filing rules.',
    sections: [
      {
        heading: 'Percentage Fees vs. Statutory Maximum Caps',
        paragraphs: [
          'Many states levy a registration fee of 1% of the property’s assessed value (while a few states notify higher percentages on conveyance deeds). However, certain states cap the fee—for instance, Maharashtra historically caps residential deed registration at ₹30,000 for properties valued above ₹30 lakh.',
        ],
        example: {
          title: 'Comparing Capped vs. Uncapped Registration States on a ₹1 Cr Home',
          detail:
            'In a 1% uncapped state, registration equals ₹1,00,000. In a state with a ₹30,000 cap, the statutory registration fee remains ₹30,000 regardless of how much the value exceeds ₹30 lakh.',
        },
      },
      {
        heading: 'Ancillary Costs During Deed Registration',
        paragraphs: [
          'Alongside the official government fee, budget for document drafting/advocate review, biometric scanning or pasting charges, certified copy fees, and post-registration municipal mutation (Khata/Dakhil-Kharij) charges.',
        ],
      },
    ],
    legalNote:
      'State Inspector General of Registration (IGR) schedules, caps, and rebates change via state Gazette notifications. Confirm current figures directly on your official state portal (e.g., IGR Maharashtra, IGRSUP, Kaveri, TNREGINET, or DORIS Delhi).',
    faqs: [
      {
        question: 'Does registration fee apply to the full value if I take a home loan?',
        answer:
          'Yes. Registration fee is computed on the full assessed value of the property being transferred, independent of how much is financed via a mortgage.',
      },
      {
        question: 'Is a separate charge payable for registering a mortgage deed?',
        answer:
          'Depending on state rules and the type of mortgage (equitable vs. registered), a modest Memorandum of Deposit of Title Deed (MODT) stamp and filing charge may apply.',
      },
    ],
    relatedToolSlugs: [
      'property-registration-cost-calculator',
      'stamp-duty-calculator',
      'real-estate-brokerage-calculator',
    ],
    relatedArticleSlugs: [
      'stamp-duty-and-property-registration-explained',
      'property-documents-buyers-should-understand',
      'how-to-plan-a-property-purchase-budget',
    ],
  },
  {
    slug: 'how-property-tax-is-calculated',
    title: 'How Property Tax Is Calculated',
    seoTitle: 'How Property Tax Is Calculated in Indian Municipalities – UAV, CVS & ARV | RajPropertyBox',
    seoDescription:
      'Understand the three municipal property tax formulas—Unit Area Value, Capital Value System, and Annual Rental Value—plus occupancy and age factors.',
    category: 'Tax & Legal',
    readTime: '6 min read',
    publishedDate: '2026-02-21',
    intro:
      'Municipal property tax is an annual recurring obligation for every property owner—funding civic roads, drainage, street lighting, and sanitation. Knowing how your city calculates it helps you verify bills and claim early-payment rebates.',
    sections: [
      {
        heading: 'Three Municipal Assessment Models',
        paragraphs: [
          'Because property taxation is administered by local urban bodies, municipalities adopt one of three core systems.',
        ],
        subsections: [
          {
            subheading: '1. Unit Area Value (UAV) System',
            body: 'Used in cities such as Delhi, Bengaluru, Kolkata, and Patna. Tax multiplies built-up area by a locality-specific base unit value, adjusted for occupancy (self-occupied vs. rented), usage (residential vs. commercial), structure type, and building age.',
          },
          {
            subheading: '2. Capital Value System (CVS)',
            body: 'Used in Mumbai (BMC). Tax is derived from the property’s government Ready Reckoner market value adjusted by usage and age factors.',
          },
          {
            subheading: '3. Annual Rental Value (ARV) System',
            body: 'Used in several older municipal boards (including parts of Chennai and Hyderabad). Tax is calculated as a percentage of the property’s expected annual gross rent assessed by the municipality.',
          },
        ],
        formula: {
          label: 'Unit Area Value (UAV) Formula',
          expression:
            'Annual Tax = (Area × Base UAV × Occupancy Factor × Age Factor) × Tax Rate %',
        },
      },
      {
        heading: 'Rebates and Penalties to Watch',
        paragraphs: [
          'Most municipal corporations offer a 5% to 15% rebate when annual tax is paid online in the first quarter of the financial year, while late payments attract monthly interest penalties.',
        ],
      },
    ],
    legalNote:
      'Property tax slabs, solid waste management cesses, education cesses, and rebates are governed by local municipal bylaws and vary widely between cities and wards.',
    faqs: [
      {
        question: 'Do I have to pay property tax if my flat is vacant?',
        answer:
          'Yes. Owners remain liable for municipal property tax even if a property is vacant, though some municipal acts provide partial vacancy remission upon formal application.',
      },
      {
        question: 'Why does rented residential property often incur higher property tax?',
        answer:
          'Many municipalities apply a higher occupancy multiplier (such as 1.5x or 2.0x) to rented units compared to owner-occupied homes.',
      },
    ],
    relatedToolSlugs: [
      'property-tax-calculator',
      'rental-income-calculator',
      'rental-yield-calculator',
    ],
    relatedArticleSlugs: [
      'understanding-rental-property-expenses',
      'how-to-estimate-property-maintenance-costs',
      'how-to-calculate-rental-income',
    ],
  },
  {
    slug: 'gross-rental-yield-vs-net-rental-yield',
    title: 'Gross Rental Yield vs Net Rental Yield',
    seoTitle: 'Gross Rental Yield vs Net Rental Yield – Formulas & Investor Guide | RajPropertyBox',
    seoDescription:
      'Compare gross rental yield and net rental yield with clear formulas and worked property examples so you can measure true cash return on rental real estate.',
    category: 'Rental & Yield',
    readTime: '6 min read',
    publishedDate: '2026-02-24',
    intro:
      'Rental yield measures how much annual income a property generates relative to its value. However, relying only on gross yield paints an overly rosy picture by ignoring maintenance dues, municipal taxes, and closing costs.',
    sections: [
      {
        heading: 'Gross Rental Yield Formula',
        paragraphs: [
          'Gross yield divides annual gross rent by the headline property price. It is ideal for rapid first-pass screening across dozens of listings.',
        ],
        formula: {
          label: 'Gross vs. Net Rental Yield',
          expression:
            'Gross Yield = (Annual Rent ÷ Purchase Price) × 100 | Net Yield = [(Annual Rent − Annual Expenses) ÷ Total Acquisition Cost] × 100',
        },
      },
      {
        heading: 'Why Net Rental Yield Reveals Reality',
        paragraphs: [
          'Net yield accounts for both the full capital deployed (including stamp duty, registration, and initial interiors) and recurring landlord outflows (property tax, repairs, insurance, vacancy allowance, and owner-paid maintenance).',
        ],
        example: {
          title: 'Same Apartment, Two Different Yields',
          detail:
            'Purchase price ₹80L + ₹6L closing costs = ₹86L total outlay. Rent ₹26,000/month (₹3,12,000/yr). Annual expenses ₹48,000. Gross Yield = 3.90%, whereas true Net Yield = (₹2,64,000 ÷ ₹86,00,000) = 3.07%.',
        },
      },
    ],
    faqs: [
      {
        question: 'Why are residential rental yields lower than commercial yields?',
        answer:
          'Residential properties generally carry lower vacancy risk, lower entry ticket sizes, and higher emotional end-user demand, which bids up purchase prices relative to rents.',
      },
      {
        question: 'Does net rental yield include capital appreciation?',
        answer:
          'No. Yield measures recurring rental income only. Combine net rental yield with expected long-term appreciation using our Property Investment Return Calculator for total return.',
      },
    ],
    relatedToolSlugs: [
      'rental-yield-calculator',
      'rental-income-calculator',
      'property-investment-return-calculator',
    ],
    relatedArticleSlugs: [
      'how-to-calculate-rental-income',
      'understanding-rental-property-expenses',
      'real-estate-investment-return-explained',
    ],
  },
  {
    slug: 'how-to-calculate-rental-income',
    title: 'How to Calculate Rental Income',
    seoTitle: 'How to Calculate Net Rental Income – Vacancy & Expense Guide | RajPropertyBox',
    seoDescription:
      'Step-by-step guide to projecting realistic monthly and annual net rental income after vacancy gaps, society dues, municipal tax, and repairs.',
    category: 'Rental & Yield',
    readTime: '5 min read',
    publishedDate: '2026-02-27',
    intro:
      'Multiplying monthly rent by 12 rarely matches the actual cash sitting in a landlord’s bank account at year-end. Calculating net rental income realistically prevents cash-flow shortfalls when servicing a loan.',
    sections: [
      {
        heading: 'From Gross Rent to Net Operating Income (NOI)',
        paragraphs: [
          'Start with expected monthly rent multiplied by 12, subtract a conservative vacancy allowance (typically 5% to 8.33%), and then deduct every recurring landlord expense.',
        ],
        formula: {
          label: 'Net Annual Rental Income',
          expression: 'Net Rental Income = (Monthly Rent × 12) − Vacancy Loss − Annual Landlord Expenses',
        },
        example: {
          title: 'Realistic Landlord Cash Flow Example',
          detail:
            '₹35,000/month rent = ₹4,20,000 gross/year. Less 6% vacancy (₹25,200), ₹14,000 municipal tax, ₹18,000 annual repair/painting reserve, and ₹12,000 insurance/admin = ₹3,50,800 net annual income (₹29,233/month).',
        },
      },
      {
        heading: 'Handling Tenant-Paid vs. Owner-Paid Maintenance',
        paragraphs: [
          'In many residential leases, tenants pay regular monthly society maintenance while owners remain responsible for sinking funds, major structural repairs, and municipal property taxes. Always review your lease wording before omitting maintenance from expenses.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How much vacancy allowance should I assume?',
        answer:
          'Assuming 5% to 8.33% (roughly 2 to 4 weeks per year averaged over multiple lease cycles) realistically covers tenant changeover, cleaning, and repainting.',
      },
      {
        question: 'Is security deposit counted as rental income?',
        answer:
          'No. A refundable security deposit is a liability held on behalf of the tenant, not earned rental income.',
      },
    ],
    relatedToolSlugs: [
      'rental-income-calculator',
      'rental-yield-calculator',
      'property-tax-calculator',
    ],
    relatedArticleSlugs: [
      'gross-rental-yield-vs-net-rental-yield',
      'understanding-rental-property-expenses',
      'how-to-estimate-property-maintenance-costs',
    ],
  },
  {
    slug: 'real-estate-investment-return-explained',
    title: 'Real Estate Investment Return Explained',
    seoTitle: 'Real Estate Investment Return Explained – Total ROI & CAGR Guide | RajPropertyBox',
    seoDescription:
      'Learn how to measure property investment performance accurately using Total ROI and Annualized Return (CAGR) across appreciation and rental income.',
    category: 'Investment',
    readTime: '6 min read',
    publishedDate: '2026-03-02',
    intro:
      'Headline stories about a plot "doubling in value" rarely mention how many years it took, how much went into stamp duty and maintenance, or how that return compares to alternative investments. Measuring annualized CAGR brings discipline to real estate investing.',
    sections: [
      {
        heading: 'Total Return (ROI) vs. Annualized Return (CAGR)',
        paragraphs: [
          'Total ROI measures overall cumulative percentage gain on total cash invested (purchase price + stamp duty + renovation). Annualized Return (Compound Annual Growth Rate, or CAGR) converts that cumulative gain into an equivalent yearly compounding percentage.',
        ],
        formula: {
          label: 'Property CAGR Formula',
          expression: 'CAGR (%) = [((Net Sale Value + Cumulative Net Rent) ÷ Total Cost)^(1 ÷ Years) − 1] × 100',
        },
        example: {
          title: 'Why Holding Period Changes Everything',
          detail:
            'Turning ₹50 lakh into ₹1 crore produces a 100% Total ROI. Achieved in 6 years, that equals a strong 12.25% CAGR. Achieved in 15 years, it equals just 4.73% CAGR—below typical fixed-income benchmarks.',
        },
      },
      {
        heading: 'Account for Friction Costs on Both Entry and Exit',
        paragraphs: [
          'Real estate carries significant transaction friction: 6%–10% entry stamp duty/registration/brokerage and 1%–2% exit brokerage plus capital gains tax. Always include entry and exit costs in your return projections.',
        ],
      },
    ],
    legalNote:
      'Capital gains tax rules, holding period definitions for Long-Term Capital Gains (LTCG), and indexation provisions are subject to central tax legislation and Finance Act updates. Consult a Chartered Accountant for tax planning.',
    faqs: [
      {
        question: 'Does CAGR guarantee future appreciation?',
        answer:
          'No. Real estate returns are cyclical and location-dependent. CAGR simply translates your assumed selling price and holding period into an annual benchmark for comparison.',
      },
      {
        question: 'Should net rental income be included in total property returns?',
        answer:
          'Yes. Total real estate return consists of two engines: recurring net rental cash flow plus long-term capital appreciation.',
      },
    ],
    relatedToolSlugs: [
      'property-investment-return-calculator',
      'rental-yield-calculator',
      'property-comparison-calculator',
    ],
    relatedArticleSlugs: [
      'property-investment-risks-for-beginners',
      'residential-vs-commercial-property',
      'gross-rental-yield-vs-net-rental-yield',
    ],
  },
  {
    slug: 'property-investment-risks-for-beginners',
    title: 'Property Investment Risks for Beginners',
    seoTitle: 'Property Investment Risks for Beginners – Key Pitfalls to Avoid | RajPropertyBox',
    seoDescription:
      'Understand the major real estate investing risks—illiquidity, legal title defects, construction delays, over-leverage, and vacancy—before committing capital.',
    category: 'Investment',
    readTime: '6 min read',
    publishedDate: '2026-03-05',
    intro:
      'Real estate can build enduring long-term wealth, yet beginners frequently underestimate its operational and financial risks. Identifying vulnerabilities upfront helps you structure safer deals.',
    sections: [
      {
        heading: '1. Illiquidity and High Transaction Costs',
        paragraphs: [
          'Unlike shares or mutual funds that sell in seconds, selling a property at fair market price can take 3 to 12 months. High entry stamp duty and brokerage mean short-term flipping rarely recovers transaction costs.',
        ],
      },
      {
        heading: '2. Over-Leverage and Interest Rate Shocks',
        paragraphs: [
          'Stretching EMIs beyond 40% of household take-home pay leaves little margin if floating mortgage rates jump by 1.5% to 2% or if a rental property sits vacant for several months.',
        ],
      },
      {
        heading: '3. Execution Delays and Title Ambiguity',
        paragraphs: [
          'Under-construction properties carry completion risk if a developer faces cash-flow trouble, while unverified land plots risk boundary encroachment, agricultural-to-non-agricultural (NA) conversion issues, or missing heir clearances.',
        ],
      },
    ],
    faqs: [
      {
        question: 'How can beginners reduce real estate risk?',
        answer:
          'Start with ready-to-move, OC-received properties in high-rental-demand corridors, verify full legal title independently, avoid over-borrowing, and maintain a 6-month EMI emergency reserve.',
      },
      {
        question: 'Is land always safer than apartments?',
        answer:
          'Not necessarily. While land avoids structural depreciation, plots carry higher encroachment, boundary, and title-verification risks and generate zero rental income unless developed.',
      },
    ],
    relatedToolSlugs: [
      'property-investment-return-calculator',
      'home-loan-emi-calculator',
      'rental-income-calculator',
    ],
    relatedArticleSlugs: [
      'real-estate-investment-return-explained',
      'common-property-buying-mistakes',
      'important-checks-before-buying-a-house',
    ],
  },
  {
    slug: 'how-to-estimate-house-construction-costs',
    title: 'How to Estimate House Construction Costs',
    seoTitle: 'How to Estimate House Construction Costs Per Sq Ft – Practical Guide | RajPropertyBox',
    seoDescription:
      'Learn how to estimate residential house construction costs using built-up area, finish specifications, material-to-labour ratios, and essential add-on expenses.',
    category: 'Construction',
    readTime: '6 min read',
    publishedDate: '2026-03-08',
    intro:
      'Building an independent home on your own plot offers unmatched customization—but only if your cost estimate accounts for structural engineering, finishing specs, approvals, and market price swings.',
    sections: [
      {
        heading: 'Why Construction Quotes Use Built-up Area',
        paragraphs: [
          'Contractors quote construction rates per square foot of total built-up (plinth) area across every floor—including balconies, porch, and overhead staircase headroom—because every square foot of slab and masonry consumes steel, concrete, bricks, and labour.',
        ],
        formula: {
          label: 'Total Construction Estimate',
          expression:
            'Total Estimate = (Total Built-up Area × Rate/sq ft) + Design & Approvals + Utilities + Contingency (5%–10%)',
        },
        example: {
          title: '2,000 Sq Ft Ground + First Floor House Estimate',
          detail:
            'At a standard turnkey rate of ₹2,000/sq ft, base construction is ₹40,00,000. Adding ₹2,50,000 for architect/municipal sanctions/compound wall and a 7% contingency (~₹2,97,500) brings the realistic budget to ~₹45.48 lakh.',
        },
      },
      {
        heading: 'Material vs. Labour Cost Distribution',
        paragraphs: [
          'In typical Indian residential RCC construction, building materials (cement, TMT steel, sand, aggregate, bricks/blocks, tiles, electrical/plumbing fixtures, paint, timber) account for roughly 65% to 70% of civil cost, while skilled and unskilled labour represents 30% to 35%.',
        ],
      },
    ],
    faqs: [
      {
        question: 'What items are commonly excluded from a turnkey per-sq-ft contractor quote?',
        answer:
          'Boundary/compound wall, underground water sump, borewell, septic tank, municipal plan sanction fees, electricity transformer/meter deposits, and modular kitchen/wardrobes are frequently billed separately.',
      },
      {
        question: 'Turnkey contract vs. labour-only contract — which is cheaper?',
        answer:
          'A labour-only contract where you purchase materials directly can save 8% to 12% if you have time to supervise quality and procurement; a detailed turnkey contract with brand specs offers greater predictability for busy owners.',
      },
    ],
    relatedToolSlugs: [
      'construction-cost-calculator',
      'house-building-budget-calculator',
      'built-up-area-calculator',
    ],
    relatedArticleSlugs: [
      'house-building-budget-planning-guide',
      'home-renovation-cost-planning-guide',
      'carpet-area-vs-built-up-area-explained',
    ],
  },
  {
    slug: 'house-building-budget-planning-guide',
    title: 'House Building Budget Planning Guide',
    seoTitle: 'House Building Budget Planning Guide – Stage-Wise Cost Allocation | RajPropertyBox',
    seoDescription:
      'Plan your home construction cash flow across foundation, RCC structure, brickwork, flooring, electrical, plumbing, painting, and finishing milestones.',
    category: 'Construction',
    readTime: '6 min read',
    publishedDate: '2026-03-11',
    intro:
      'Most house construction projects do not run out of money during foundation work—they run short during flooring, woodwork, and finishing. Breaking your budget into 8 clear construction stages keeps spending aligned with progress.',
    sections: [
      {
        heading: 'Typical Stage-Wise Construction Budget Split',
        paragraphs: [
          'While every plot and design differs, a well-balanced residential build typically allocates roughly 12% to Foundation & Excavation, 24% to RCC Structure & Slabs, 14% to Brickwork & Plaster, 12% to Flooring & Tiling, 8% to Electrical Work, 8% to Plumbing & Sanitaryware, 7% to Painting & Waterproofing, and 15% to Doors, Windows & Finishing.',
        ],
      },
      {
        heading: 'How to Prevent Mid-Project Budget Overruns',
        paragraphs: [
          'Freeze your architectural floorplan and electrical/plumbing layouts before breaking ground—structural changes after slab casting are expensive. Lock major material specifications (steel grade, cement brand, tile budget per sq ft) in writing before contractor mobilization.',
        ],
      },
    ],
    faqs: [
      {
        question: 'When can foundation cost exceed 12% of the budget?',
        answer:
          'Plots with black cotton soil, high water tables, sloping terrain, or deep basement parking require deeper piling or raft foundations, pushing foundation costs to 16%–20%.',
      },
      {
        question: 'Should interior furniture be inside the civil building budget?',
        answer:
          'Keep loose furniture and appliances in a separate interior budget so you can track civil and finishing progress cleanly against your Bill of Quantities.',
      },
    ],
    relatedToolSlugs: [
      'house-building-budget-calculator',
      'construction-cost-calculator',
      'home-loan-emi-calculator',
    ],
    relatedArticleSlugs: [
      'how-to-estimate-house-construction-costs',
      'home-renovation-cost-planning-guide',
      'how-to-plan-a-property-purchase-budget',
    ],
  },
  {
    slug: 'home-renovation-cost-planning-guide',
    title: 'Home Renovation Cost Planning Guide',
    seoTitle: 'Home Renovation Cost Planning Guide – Room-by-Room Budget Tips | RajPropertyBox',
    seoDescription:
      'Budget accurately for kitchen, bathroom, bedroom, or full-home remodeling by separating material, labour, fixtures, and hidden repair contingencies.',
    category: 'Construction',
    readTime: '5 min read',
    publishedDate: '2026-03-14',
    intro:
      'Renovating an existing home can dramatically improve livability and resale appeal, yet remodeling carries more hidden surprises than new construction. Structuring your budget by room and scope keeps upgrades stress-free.',
    sections: [
      {
        heading: 'Prioritize Structural & Wet-Area Infrastructure First',
        paragraphs: [
          'Before spending on decorative lighting or wall panels, allocate budget to concealed plumbing pipes, bathroom waterproofing, electrical rewiring, and dampness remediation. Fixing hidden infrastructure once prevents tearing out new tiles later.',
        ],
      },
      {
        heading: 'Three Renovation Tiers',
        paragraphs: [
          'Cosmetic refreshes (repainting, lighting upgrades, polishing) cost the least per square foot. Standard remodels add new flooring, modular cabinetry, and sanitary fittings. Complete overhauls involve wall demolition, debris hauling, re-plumbing, and custom carpentry—requiring a 10% to 15% contingency reserve.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Do I need housing society permission before renovating a flat?',
        answer:
          'Yes. Most housing societies require written intimation, refundable debris/lift security deposits, and strict prohibition against altering load-bearing beams or columns.',
      },
      {
        question: 'How much buffer should I keep for home renovation?',
        answer:
          'Keep at least 10% to 15% contingency for unexpected waterproofing, old wiring replacement, or material wastage.',
      },
    ],
    relatedToolSlugs: [
      'home-renovation-cost-calculator',
      'house-building-budget-calculator',
      'carpet-area-calculator',
    ],
    relatedArticleSlugs: [
      'how-to-estimate-house-construction-costs',
      'house-building-budget-planning-guide',
      'how-to-estimate-property-maintenance-costs',
    ],
  },
  {
    slug: 'real-estate-brokerage-explained',
    title: 'Real Estate Brokerage Explained',
    seoTitle: 'Real Estate Brokerage Explained – Commission Norms, RERA & GST | RajPropertyBox',
    seoDescription:
      'Understand how real estate agent brokerage works on buying, selling, and renting properties, when GST applies, and how to negotiate clear terms.',
    category: 'Tax & Legal',
    readTime: '5 min read',
    publishedDate: '2026-03-17',
    intro:
      'A knowledgeable local real estate agent can save months of searching and help close paperwork smoothly—provided brokerage terms, GST applicability, and payment milestones are agreed transparently before site visits.',
    sections: [
      {
        heading: 'How Brokerage Fees Are Structured',
        paragraphs: [
          'There is no single legally mandated brokerage rate in India. In residential resale transactions, agents commonly negotiate 1% to 2% of transaction value from each side, though high-value deals often command lower negotiated percentages or a fixed flat fee. In rental leases, one month’s rent is a common market convention.',
        ],
        formula: {
          label: 'Total Brokerage With Optional Tax',
          expression: 'Total Brokerage = Base Commission + (Base Commission × GST % ÷ 100)',
        },
      },
      {
        heading: 'RERA Agent Registration & GST Rules',
        paragraphs: [
          'Under RERA, agents facilitating RERA-registered projects must hold a valid state RERA agent registration number. GST (currently 18% on real estate intermediary services) is chargeable only if the brokerage agency or individual agent is registered under GST—always insist on a formal GST invoice showing the GSTIN.',
        ],
      },
    ],
    legalNote:
      'GST thresholds and RERA agent registration rules are subject to central and state statutory amendments. Confirm agent registration on your state RERA portal and verify GSTIN before paying tax.',
    faqs: [
      {
        question: 'Can I negotiate real estate brokerage before closing?',
        answer:
          'Yes. Brokerage is completely negotiable, especially for high-ticket transactions or fixed-fee mandates. Always confirm the agreed fee in writing.',
      },
      {
        question: 'When is brokerage typically paid?',
        answer:
          'In sale transactions, brokerage is generally paid upon execution of the registered Sale Deed (or split between Agreement for Sale and final registration).',
      },
    ],
    relatedToolSlugs: [
      'real-estate-brokerage-calculator',
      'property-value-calculator',
      'stamp-duty-calculator',
    ],
    relatedArticleSlugs: [
      'complete-guide-to-buying-property-in-india',
      'common-property-buying-mistakes',
      'important-checks-before-buying-a-house',
    ],
  },
];
