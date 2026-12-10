import type { PropertyArticle } from './articleTypes';

export const ARTICLES_PART_1: PropertyArticle[] = [
  {
    slug: 'complete-guide-to-buying-property-in-india',
    title: 'Complete Guide to Buying Property in India',
    seoTitle: 'Complete Guide to Buying Property in India – Step-by-Step Checklist | RajPropertyBox',
    seoDescription:
      'Learn how to buy residential property in India safely: budgeting, home loan pre-approval, RERA checks, title verification, stamp duty, and final registration.',
    category: 'Home Buying',
    readTime: '7 min read',
    publishedDate: '2026-01-15',
    intro:
      'Buying a home or plot in India combines financial planning, legal due diligence, and local municipal verification. A structured step-by-step approach helps buyers avoid hidden surcharges, delayed handovers, and title disputes.',
    sections: [
      {
        heading: '1. Establish Your True All-Inclusive Purchase Budget',
        paragraphs: [
          'First-time buyers often budget only for the builder’s headline apartment price and overlook 10% to 15% in mandatory ancillary expenses. Stamp duty, registration fees, brokerage (on resale), GST (on under-construction units), interior fit-out, and moving costs must be funded largely from personal equity.',
          'Most housing finance lenders cap Loan-to-Value (LTV) ratios between 75% and 80% for mid-to-high-value properties, meaning you should plan at least 20% to 25% down payment plus statutory registration reserves before booking.',
        ],
        example: {
          title: 'Budget Breakdown on an ₹80 Lakh Home',
          detail:
            'Down payment (20%): ₹16,00,000 + Stamp Duty & Registration (~7% indicative): ₹5,60,000 + Basic Interiors & Shifting: ₹4,40,000 = ₹26,00,000 upfront cash alongside a ₹64,00,000 home loan.',
        },
      },
      {
        heading: '2. Verify RERA Registration, Title Chain, and Approvals',
        paragraphs: [
          'For under-construction projects, look up the project’s RERA registration number on your state RERA portal to confirm sanctioned floorplans, land ownership, promised possession date, and quarterly construction progress.',
        ],
        subsections: [
          {
            subheading: 'Ready-to-Move & Resale Checks',
            body: 'Insist on seeing the Occupancy Certificate (OC), Completion Certificate (CC), original chain of title deeds for at least 30 years, Encumbrance Certificate (EC), latest property tax receipts, and society No Objection Certificate (NOC).',
          },
          {
            subheading: 'Independent Legal & Technical Valuation',
            body: 'Even if a bank approves your mortgage, engaging an independent property advocate to verify revenue records and pending litigation protects your equity.',
          },
        ],
      },
      {
        heading: '3. Sale Agreement, Stamp Duty, and Deed Registration',
        paragraphs: [
          'Once terms are finalized, execute the Agreement for Sale detailing payment milestones, exact RERA carpet area, parking allotment, and penalty clauses. Final ownership transfers legally only when the Sale Deed is stamped and registered at the local Sub-Registrar Office.',
        ],
      },
    ],
    legalNote:
      'Property registration rules, RERA portal procedures, stamp duty rates, and municipal approval requirements vary across Indian states and may change through government notifications. Consult a qualified local property lawyer before signing binding documents.',
    faqs: [
      {
        question: 'How much extra should I budget beyond the property price?',
        answer:
          'Plan an additional 8% to 15% over the base agreement value to cover state stamp duty, registration fee, legal checks, parking/utility charges, and initial interiors.',
      },
      {
        question: 'Should I get home loan pre-approval before house hunting?',
        answer:
          'Yes. Pre-approval clarifies your exact borrowing capacity, strengthens negotiation leverage with sellers, and speeds up disbursement once you finalize a unit.',
      },
    ],
    relatedToolSlugs: [
      'property-value-calculator',
      'home-loan-emi-calculator',
      'stamp-duty-calculator',
    ],
    relatedArticleSlugs: [
      'important-checks-before-buying-a-house',
      'property-documents-buyers-should-understand',
      'how-to-plan-a-property-purchase-budget',
    ],
  },
  {
    slug: 'how-to-calculate-property-value',
    title: 'How to Calculate Property Value',
    seoTitle: 'How to Calculate Property Value – Formulas & Valuation Methods | RajPropertyBox',
    seoDescription:
      'Discover how residential and land property values are estimated using area-rate math, comparable sales, circle rates, and income capitalization.',
    category: 'Valuation',
    readTime: '6 min read',
    publishedDate: '2026-01-18',
    intro:
      'Whether you are negotiating a flat purchase, pricing a home to sell, or reviewing a plot offer, knowing how to calculate property value prevents overpaying and reveals hidden add-on charges.',
    sections: [
      {
        heading: 'The Area-by-Rate Estimation Formula',
        paragraphs: [
          'The quickest baseline method multiplies usable or saleable area by the prevailing locality rate per unit and adds fixed charges such as covered parking, preferential location charges (PLC), and club fees.',
        ],
        formula: {
          label: 'Basic Property Cost Formula',
          expression: 'Estimated Property Value = (Area × Unit Price) + Additional Charges',
        },
        example: {
          title: 'Comparing Two Price Quotes',
          detail:
            'A 1,250 sq ft home quoted at ₹6,200/sq ft equals ₹77,50,000 base value. Adding ₹3,00,000 parking and ₹1,50,000 PLC raises the real effective price to ₹82,00,000 (₹6,560/sq ft).',
        },
      },
      {
        heading: 'Three Professional Valuation Perspectives',
        paragraphs: [
          'Certified valuers rarely rely on asking prices alone. They cross-check three complementary lenses to arrive at fair market value.',
        ],
        subsections: [
          {
            subheading: 'Comparable Sales Approach',
            body: 'Compares recent registered sale deeds of similar size, age, floor, and amenities in the exact same neighbourhood or housing society.',
          },
          {
            subheading: 'Cost (Land + Depreciated Construction) Approach',
            body: 'Used widely for independent houses and villas: estimates current plot market value plus replacement construction cost minus structural depreciation.',
          },
          {
            subheading: 'Income Capitalization Approach',
            body: 'Used primarily for commercial shops and leased offices: divides annual Net Operating Income (NOI) by the local market capitalization rate.',
          },
        ],
      },
    ],
    faqs: [
      {
        question: 'Is government circle rate the same as market value?',
        answer:
          'No. Circle rate (or Ready Reckoner rate) is the minimum government benchmark value for calculating stamp duty. Market value can be higher—or occasionally lower—than the circle rate.',
      },
      {
        question: 'Can an online calculator replace a bank valuation?',
        answer:
          'No. Online calculators provide fast budgeting estimates, whereas lenders require an in-person inspection by a panel valuer who checks legal approvals and physical condition.',
      },
    ],
    relatedToolSlugs: [
      'property-value-calculator',
      'property-comparison-calculator',
      'carpet-area-calculator',
    ],
    relatedArticleSlugs: [
      'how-to-calculate-price-per-square-foot',
      'how-to-compare-two-properties',
      'complete-guide-to-buying-property-in-india',
    ],
  },
  {
    slug: 'carpet-area-vs-built-up-area-explained',
    title: 'Carpet Area vs Built-up Area Explained',
    seoTitle: 'Carpet Area vs Built-up Area Explained – RERA Definitions & Examples | RajPropertyBox',
    seoDescription:
      'Understand the exact difference between RERA carpet area and built-up area, what walls and balconies count, and how efficiency ratios affect home value.',
    category: 'Area & Measurement',
    readTime: '6 min read',
    publishedDate: '2026-01-22',
    intro:
      'Confusing carpet area with built-up area is one of the most frequent reasons buyers feel an apartment looks smaller in person than on the brochure. Knowing precisely what each term includes protects your buying budget.',
    sections: [
      {
        heading: 'What Is RERA Carpet Area?',
        paragraphs: [
          'Under the Real Estate (Regulation and Development) Act (RERA), carpet area is the net usable floor area inside an apartment—essentially the space where you could spread a carpet. It includes internal partition walls between rooms, while excluding external perimeter walls, service shafts, exclusive balconies, and open terraces.',
        ],
      },
      {
        heading: 'What Is Built-up Area (Plinth Area)?',
        paragraphs: [
          'Built-up area adds external wall thickness, structural columns, exclusive balconies, dry utility areas, and flowerbeds to the carpet area. Typically, built-up area is 15% to 25% larger than carpet area.',
        ],
        formula: {
          label: 'Built-up Area Relationship',
          expression: 'Built-up Area = Carpet Area + Wall Area + Exclusive Balcony & Utility Area',
        },
        example: {
          title: '2BHK Flat Area Breakdown',
          detail:
            'If your apartment has 880 sq ft RERA carpet area, 105 sq ft wall footprint, and 95 sq ft balconies/utility, the built-up area is 1,080 sq ft—an 81.5% carpet-to-built-up efficiency ratio.',
        },
      },
      {
        heading: 'When Should You Use Each Measurement?',
        paragraphs: [
          'Use Carpet Area when comparing livable indoor space between competing apartments or checking RERA sale agreements. Use Built-up Area when estimating independent house construction costs, because builders must construct walls, slabs, and balconies.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does RERA require builders to quote Carpet Area?',
        answer:
          'Yes. Under RERA regulations across Indian states, developers must disclose exact RERA carpet area in sale agreements and project registrations.',
      },
      {
        question: 'Why does wall thickness affect built-up area?',
        answer:
          'Thick masonry walls (such as 9-inch outer brick walls) occupy more floor footprint than slim shear-wall or AAC block partitions, widening the gap between carpet and built-up area.',
      },
    ],
    relatedToolSlugs: [
      'carpet-area-calculator',
      'built-up-area-calculator',
      'super-built-up-area-calculator',
    ],
    relatedArticleSlugs: [
      'built-up-area-vs-super-built-up-area',
      'square-feet-to-square-metre-conversion-guide',
      'how-to-calculate-price-per-square-foot',
    ],
  },
  {
    slug: 'built-up-area-vs-super-built-up-area',
    title: 'Built-up Area vs Super Built-up Area',
    seoTitle: 'Built-up Area vs Super Built-up Area – Loading Factor Guide | RajPropertyBox',
    seoDescription:
      'Learn how common area loading converts built-up area into super built-up (saleable) area and how to uncover true cost per usable square foot.',
    category: 'Area & Measurement',
    readTime: '5 min read',
    publishedDate: '2026-01-25',
    intro:
      'Many apartment brochures advertise a generous Super Built-up Area, yet buyers only live inside the unit’s carpet and balcony footprint. Understanding the loading factor bridges the gap between built-up and super built-up area.',
    sections: [
      {
        heading: 'Defining Super Built-up (Saleable) Area',
        paragraphs: [
          'Super built-up area equals the unit’s built-up area plus a proportionate share of shared building infrastructure: entrance lobbies, corridors, lift shafts, staircases, meter rooms, and sometimes clubhouses or covered amenity spaces.',
        ],
        formula: {
          label: 'Super Built-up Area Formula',
          expression: 'Super Built-up Area = Built-up Area × (1 + Common Area Loading % ÷ 100)',
        },
        example: {
          title: 'Impact of 20% vs. 35% Loading',
          detail:
            'A 1,000 sq ft built-up apartment becomes 1,200 sq ft super built-up at 20% loading, or 1,350 sq ft at 35% loading. Even though both apartments have identical interior room sizes, the second appears 150 sq ft larger on paper.',
        },
      },
      {
        heading: 'Evaluating High Loading Percentages',
        paragraphs: [
          'High-rise luxury towers with grand double-height lobbies, wide fire corridors, multiple high-speed elevators, and sprawling clubhouses naturally carry higher loading (often 28% to 38%) than compact standalone buildings (15% to 22%).',
          'Neither is automatically bad, provided you calculate your effective price per RERA carpet square foot and decide whether those shared amenities justify the added cost and monthly maintenance.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can builders legally sell apartments solely on super built-up area under RERA?',
        answer:
          'No. RERA mandates that agreements for sale specify RERA carpet area, even if marketing brochures still mention super built-up area informally.',
      },
      {
        question: 'Are open parks and uncovered roads included in super built-up area?',
        answer:
          'Generally, open unroofed parks, uncovered driveways, and open playgrounds should not be loaded into super built-up area; only covered shared structures are proportionately added.',
      },
    ],
    relatedToolSlugs: [
      'super-built-up-area-calculator',
      'built-up-area-calculator',
      'carpet-area-calculator',
    ],
    relatedArticleSlugs: [
      'carpet-area-vs-built-up-area-explained',
      'how-to-compare-two-properties',
      'how-to-calculate-price-per-square-foot',
    ],
  },
  {
    slug: 'square-feet-to-square-metre-conversion-guide',
    title: 'Square Feet to Square Metre Conversion Guide',
    seoTitle: 'Square Feet to Square Metre Conversion Guide & Chart | RajPropertyBox',
    seoDescription:
      'Master exact square feet to square metre conversions with the ISO formula, quick lookup chart, and tips for reading RERA and municipal property documents.',
    category: 'Area & Measurement',
    readTime: '5 min read',
    publishedDate: '2026-01-29',
    intro:
      'In real estate transactions, brochures and brokers speak in square feet while RERA filings, building permits, and land registries use square metres. Converting accurately between both units avoids costly clerical and pricing errors.',
    sections: [
      {
        heading: 'The Exact Mathematical Conversion Factor',
        paragraphs: [
          'Since 1 international foot equals exactly 0.3048 metres, squaring both sides yields the exact area relationship used in engineering and land records worldwide.',
        ],
        formula: {
          label: 'Exact Sq Ft ↔ Sq m Equations',
          expression: 'Sq m = Sq ft × 0.09290304  |  Sq ft = Sq m × 10.7639104',
        },
        example: {
          title: 'Checking a RERA Carpet Area Filing',
          detail:
            'If a RERA certificate states a carpet area of 85.40 sq m, multiplying by 10.76391 gives 919.24 sq ft. Using a rough multiplier of 10.7 would understate the flat by over 5.4 sq ft.',
        },
      },
      {
        heading: 'Common Real Estate Conversion Benchmarks',
        paragraphs: [
          'Keep a few milestone conversions in mind during site visits: 500 sq ft ≈ 46.45 sq m; 1,000 sq ft ≈ 92.90 sq m; 1,500 sq ft ≈ 139.35 sq m; 2,000 sq ft ≈ 185.81 sq m; and 100 sq m ≈ 1,076.39 sq ft.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Why do Indian government land portals display Square Metres instead of Square Feet?',
        answer:
          'India officially adopted the metric system (SI units) for statutory surveys, municipal sanctions, and RERA compliance, making square metres and hectares the legal standard.',
      },
      {
        question: 'How many decimal places should I keep on sale deeds?',
        answer:
          'Keep at least two decimal places (e.g., 92.90 sq m) when converting areas for legal or RERA verification, and verify exact rounding on the registered deed.',
      },
    ],
    relatedToolSlugs: [
      'square-feet-to-square-meter-converter',
      'land-area-converter',
      'carpet-area-calculator',
    ],
    relatedArticleSlugs: [
      'understanding-land-measurement-units-in-india',
      'carpet-area-vs-built-up-area-explained',
      'what-is-bigha-and-why-does-it-vary-by-state',
    ],
  },
  {
    slug: 'understanding-land-measurement-units-in-india',
    title: 'Understanding Land Measurement Units in India',
    seoTitle: 'Understanding Land Measurement Units in India – Acre, Hectare, Gaj, Guntha & Cent | RajPropertyBox',
    seoDescription:
      'A practical guide to standard and regional land measurement units used across North, West, East, and South India, from Acres and Hectares to Gaj, Guntha, Cent, and Bigha.',
    category: 'Area & Measurement',
    readTime: '7 min read',
    publishedDate: '2026-02-02',
    intro:
      'Indian real estate blends international metric units, imperial survey measures, and centuries-old regional land units. Understanding which units are fixed nationwide and which change by state prevents major valuation mistakes when buying plots or farmland.',
    sections: [
      {
        heading: 'Nationally Standardized Land Units',
        paragraphs: [
          'These units have identical mathematical definitions across every state in India: 1 Square Yard (Gaj) = 9 sq ft; 1 Acre = 43,560 sq ft (4,840 sq yd); 1 Hectare = 10,000 sq m (107,639.10 sq ft or 2.47105 Acres).',
        ],
        subsections: [
          {
            subheading: 'West & South India Standardized Local Units',
            body: 'Guntha (widely used in Maharashtra, Karnataka, Gujarat, and Telangana) equals 1/40th of an Acre = 1,089 sq ft (33 ft × 33 ft). Cent (common in Kerala, Tamil Nadu, and Andhra Pradesh) equals 1/100th of an Acre = 435.6 sq ft.',
          },
          {
            subheading: 'North & East India Variable Units',
            body: 'Bigha, Biswa, Katha, Marla, and Kanal vary in square footage from one state—and sometimes one tehsil—to another. Always verify their exact local square-metre equivalent on the official revenue record.',
          },
        ],
      },
      {
        heading: 'How to Verify Plot Area Before Purchase',
        paragraphs: [
          'Never rely solely on verbal Bigha or Gaj quotes. Request the latest certified revenue extract (Khatauni, Jamabandi, 7/12 Satbara, or Patta/Chitta), convert the official hectare or square-metre area to square feet, and commission a physical total-station land survey to match boundary markers on site.',
        ],
      },
    ],
    legalNote:
      'Traditional land units are governed by regional state revenue department manuals and historical settlement records. Always anchor legal sale deeds to SI units (Square Metres or Hectares) or standard Square Feet/Acres.',
    faqs: [
      {
        question: 'How many Gunthas make 1 Acre?',
        answer: 'Exactly 40 Gunthas make 1 Acre, and each Guntha equals 1,089 square feet.',
      },
      {
        question: 'How many Cents make 1 Acre?',
        answer: 'Exactly 100 Cents make 1 Acre, so 1 Cent equals 435.6 square feet.',
      },
    ],
    relatedToolSlugs: [
      'land-area-converter',
      'square-feet-to-square-meter-converter',
      'property-value-calculator',
    ],
    relatedArticleSlugs: [
      'what-is-bigha-and-why-does-it-vary-by-state',
      'square-feet-to-square-metre-conversion-guide',
      'property-documents-buyers-should-understand',
    ],
  },
  {
    slug: 'what-is-bigha-and-why-does-it-vary-by-state',
    title: 'What Is Bigha and Why Does It Vary by State?',
    seoTitle: 'What Is Bigha and Why Does It Vary by State in India? | RajPropertyBox',
    seoDescription:
      'Find out why 1 Bigha differs dramatically between Uttar Pradesh, Rajasthan, Madhya Pradesh, Gujarat, West Bengal, and Punjab—and how to convert it safely.',
    category: 'Area & Measurement',
    readTime: '6 min read',
    publishedDate: '2026-02-05',
    intro:
      'Buyers purchasing agricultural land or peri-urban plots in North, Central, or Eastern India quickly encounter the term Bigha. Yet using the wrong state’s Bigha conversion can skew a plot’s size—and its price—by more than 100%.',
    sections: [
      {
        heading: 'Historical Roots of Pucca vs. Kuccha Bigha',
        paragraphs: [
          'Bigha originated in pre-metric agrarian revenue surveys where land was measured using local chains (jareeb) of varying lengths. Regions adopted either a Pucca Bigha (a larger official revenue measure) or a Kuccha Bigha (a smaller customary tenancy measure, often one-third or one-half of a Pucca Bigha).',
        ],
      },
      {
        heading: 'State-Wise Bigha Variations at a Glance',
        paragraphs: [
          'In Uttar Pradesh and parts of Rajasthan, 1 Pucca Bigha equals 27,225 sq ft (3,025 sq yd or 5/8 of an Acre). In Gujarat, 1 Bigha is commonly 17,424 sq ft. In West Bengal and Assam, 1 Bigha equals 14,400 sq ft (1,600 sq yd). In Madhya Pradesh, 12,000 sq ft is widely used, while parts of Punjab, Haryana, and Himachal Pradesh use roughly 9,070 sq ft.',
        ],
        example: {
          title: 'Why Universal Bigha Converters Are Dangerous',
          detail:
            'Two buyers each buying "2 Bigha" of land actually acquire 54,450 sq ft in Lucknow (UP Pucca Bigha) versus 28,800 sq ft in Kolkata (West Bengal Bigha)—a difference of over 25,600 sq ft.',
        },
      },
      {
        heading: 'Best Practice for Land Buyers',
        paragraphs: [
          'Always ask the local Patwari or Tehsildar for the exact square-metre or hectare entry in the digital land record, and explicitly mention the metric area alongside any traditional Bigha reference inside the Sale Deed.',
        ],
      },
    ],
    legalNote:
      'Even within the same state, neighboring districts may follow distinct Pucca or Kuccha Bigha norms. Always verify the revenue circle conversion table maintained by the district collectorate.',
    faqs: [
      {
        question: 'Is there one official all-India definition of 1 Bigha?',
        answer:
          'No. There is no nationwide standard for Bigha. You must always specify the state—and confirm the local district standard—before converting Bigha to square feet or acres.',
      },
      {
        question: 'How many Biswa are in 1 Bigha?',
        answer:
          'In most North Indian revenue systems, 1 Bigha is subdivided into 20 Biswa, so the size of 1 Biswa automatically scales with that region’s Bigha.',
      },
    ],
    relatedToolSlugs: [
      'land-area-converter',
      'square-feet-to-square-meter-converter',
      'property-value-calculator',
    ],
    relatedArticleSlugs: [
      'understanding-land-measurement-units-in-india',
      'square-feet-to-square-metre-conversion-guide',
      'important-checks-before-buying-a-house',
    ],
  },
  {
    slug: 'home-loan-emi-explained',
    title: 'Home Loan EMI Explained',
    seoTitle: 'Home Loan EMI Explained – Reducing Balance Formula & Amortization | RajPropertyBox',
    seoDescription:
      'Learn how Equated Monthly Instalments (EMI) work, how principal and interest shift over a 20-year mortgage, and smart ways to lower your interest burden.',
    category: 'Home Loans',
    readTime: '6 min read',
    publishedDate: '2026-02-09',
    intro:
      'An Equated Monthly Instalment (EMI) lets homebuyers repay a large mortgage through predictable monthly payments. Understanding the math behind EMI empowers you to pick the right loan tenure and save lakhs in interest.',
    sections: [
      {
        heading: 'How the Reducing-Balance EMI Formula Works',
        paragraphs: [
          'Unlike flat-rate loans, residential mortgages charge interest only on the remaining unpaid principal each month. As you pay down principal, the monthly interest portion shrinks while the principal repayment portion grows.',
        ],
        formula: {
          label: 'Reducing-Balance EMI Formula',
          expression: 'EMI = [P × r × (1 + r)^n] / [(1 + r)^n − 1]',
        },
        example: {
          title: 'First Month Breakdown of a ₹50 Lakh Loan at 8.5% for 20 Years',
          detail:
            'Monthly rate r = 8.5% ÷ 12 = 0.70833%. Monthly EMI = ₹43,391. In Month 1, interest is ₹35,417 and principal reduction is only ₹7,974. By Year 15, the majority of each EMI repays principal.',
        },
      },
      {
        heading: 'Choosing the Right Loan Tenure',
        paragraphs: [
          'Longer tenures (25–30 years) reduce monthly EMI and improve loan eligibility, but dramatically increase cumulative interest. Shorter tenures (12–15 years) raise monthly cash outflow slightly while cutting total interest by 30% to 50%.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Can I make part-prepayments to reduce my home loan interest?',
        answer:
          'For floating-rate individual home loans in India, RBI guidelines prohibit prepayment penalties. Even paying one extra EMI per year can shave several years off a 20-year mortgage.',
      },
      {
        question: 'Why did my loan tenure increase when interest rates rose?',
        answer:
          'When floating benchmark rates increase, banks typically keep your monthly EMI unchanged and extend the remaining tenure—unless you request an EMI increase or make a lump-sum prepayment.',
      },
    ],
    relatedToolSlugs: [
      'home-loan-emi-calculator',
      'property-value-calculator',
      'property-comparison-calculator',
    ],
    relatedArticleSlugs: [
      'how-to-calculate-home-loan-interest',
      'how-to-plan-a-property-purchase-budget',
      'complete-guide-to-buying-property-in-india',
    ],
  },
  {
    slug: 'how-to-calculate-home-loan-interest',
    title: 'How to Calculate Home Loan Interest',
    seoTitle: 'How to Calculate Home Loan Interest – Step-by-Step Math & Tips | RajPropertyBox',
    seoDescription:
      'See how monthly mortgage interest is computed on a reducing balance, compare floating vs. fixed interest rates, and learn how small rate shifts impact total cost.',
    category: 'Home Loans',
    readTime: '6 min read',
    publishedDate: '2026-02-12',
    intro:
      'A difference of just 0.50% on a 20-year home loan can add several lakhs to your total repayment. Learning how banks calculate monthly mortgage interest makes comparing lender offers straightforward.',
    sections: [
      {
        heading: 'Step-by-Step Monthly Interest Calculation',
        paragraphs: [
          'Each month, your lender takes the opening principal balance, multiplies it by the annual interest rate divided by 12, and allocates that amount from your EMI toward interest. Whatever remains from your EMI reduces the principal for next month.',
        ],
        formula: {
          label: 'Monthly Interest & Total Interest',
          expression:
            'Monthly Interest = Outstanding Principal × (Annual Rate ÷ 12 ÷ 100) | Total Interest = (EMI × n) − Principal',
        },
        example: {
          title: 'Impact of a 0.50% Rate Difference on ₹60 Lakh (20 Years)',
          detail:
            'At 8.50%, total interest is ₹64,96,655. At 9.00%, total interest rises to ₹69,56,053—an extra ₹4,59,398 paid over the loan term.',
        },
      },
      {
        heading: 'External Benchmark Linked Rates (EBLR) vs. Fixed Rates',
        paragraphs: [
          'Most Indian banks price floating home loans as Repo Rate + Bank Spread. Because spreads depend on your credit score (CIBIL) and loan slab, maintaining a strong credit profile before applying directly reduces your interest cost.',
        ],
      },
    ],
    faqs: [
      {
        question: 'Does prepaying early save more interest than prepaying late?',
        answer:
          'Yes. Because interest compounds over the remaining years, ₹2 lakh prepaid in Year 2 eliminates far more future interest than ₹2 lakh prepaid in Year 16.',
      },
      {
        question: 'What is Pre-EMI interest on an under-construction home?',
        answer:
          'During construction, banks disburse the loan in tranches linked to building milestones and charge simple interest (Pre-EMI) only on the disbursed amount until full disbursement begins regular EMIs.',
      },
    ],
    relatedToolSlugs: [
      'home-loan-emi-calculator',
      'property-investment-return-calculator',
      'property-value-calculator',
    ],
    relatedArticleSlugs: [
      'home-loan-emi-explained',
      'how-to-plan-a-property-purchase-budget',
      'common-property-buying-mistakes',
    ],
  },
  {
    slug: 'stamp-duty-and-property-registration-explained',
    title: 'Stamp Duty and Property Registration Explained',
    seoTitle: 'Stamp Duty and Property Registration Explained – Buyer Guide | RajPropertyBox',
    seoDescription:
      'Understand the difference between stamp duty and registration fees, how circle rates govern statutory charges, and what concessions exist across states.',
    category: 'Tax & Legal',
    readTime: '6 min read',
    publishedDate: '2026-02-15',
    intro:
      'Stamp duty and registration charges are the two largest statutory taxes paid when transferring real estate ownership. Because they are state subjects, knowing how they are assessed helps you avoid last-minute funding surprises.',
    sections: [
      {
        heading: 'Stamp Duty vs. Registration Fee',
        paragraphs: [
          'Stamp duty is a state tax levied under the Indian Stamp Act (or state-specific stamp acts) that validates the legal instrument (Sale Deed) as admissible evidence in court. Registration fee is a separate service charge collected under the Registration Act, 1908, for recording the deed in permanent government Sub-Registrar archives.',
        ],
        formula: {
          label: 'Statutory Closing Cost Formula',
          expression:
            'Total Statutory Levy = (Assessed Value × Stamp Duty %) + Local Cess + Registration Fee',
        },
      },
      {
        heading: 'Factors Determining Your Exact Rate',
        paragraphs: [
          'Rates depend on the state, whether the property lies inside a municipal corporation or rural panchayat, buyer gender (several states offer a 1%–2% concession for women owners), property type, and the higher of agreement value or government circle rate.',
        ],
      },
    ],
    legalNote:
      'Stamp duty rates, female ownership rebates, metro surcharges, and registration fee caps are governed by state notifications and change periodically. Always verify current schedules on your official state IGR portal.',
    faqs: [
      {
        question: 'What happens if a sale deed is under-stamped or unregistered?',
        answer:
          'An unregistered sale deed does not legally transfer immovable property ownership and cannot be relied upon as primary ownership proof, while under-stamping attracts stiff penalties.',
      },
      {
        question: 'Are stamp duty and registration paid before or after signing the deed?',
        answer:
          'E-stamp duty and registration fee e-challans are typically paid prior to or at the time of executing and presenting the Sale Deed before the Sub-Registrar.',
      },
    ],
    relatedToolSlugs: [
      'stamp-duty-calculator',
      'property-registration-cost-calculator',
      'property-value-calculator',
    ],
    relatedArticleSlugs: [
      'property-registration-charges-in-india',
      'property-documents-buyers-should-understand',
      'complete-guide-to-buying-property-in-india',
    ],
  },
];
