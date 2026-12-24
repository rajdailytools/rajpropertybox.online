import type { PropertyGuide } from './guidesTypes';

/**
 * Guides Part 2:
 * - Property Selling Guides (6 guides)
 * - Land and Plot Guides (8 guides)
 */
export const GUIDES_PART_2: PropertyGuide[] = [
  /* ===================== PROPERTY SELLING GUIDES (6) ===================== */
  {
    slug: 'how-to-sell-a-property',
    title: 'How to Sell a Property',
    categoryId: 'selling',
    seoTitle: 'How to Sell a Property — Step-by-Step Guide for Owners',
    seoDescription:
      'Learn how to sell a residential or commercial property smoothly: document readiness, pricing, staging, marketing, screening buyers, negotiation, and closing.',
    intro:
      'Selling a property efficiently requires preparation before the very first listing goes live. Organizing documents, pricing realistically, and screening serious buyers shortens time on market and protects your net sale proceeds.',
    readTimeMinutes: 6,
    sections: [
      {
        heading: 'Prepare Documents Early',
        paragraphs: [
          'Serious buyers and mortgage lenders expect clean paperwork. Assemble copies of your registered sale deed, prior chain deeds, approved plans, latest tax receipts, society NOC requirements, and—if a home loan is active—a loan foreclosure letter and list of documents held by the bank.',
        ],
      },
      {
        heading: 'Price, Present & Market',
        paragraphs: [
          'Research recently completed sales (not inflated asking prices), fix minor visible leaks or peeling paint, declutter rooms for clean natural-light photographs, and write a transparent description citing accurate carpet/plot area and key facts.',
        ],
      },
      {
        heading: 'Screen Offers, Sign Agreement & Close',
        paragraphs: [
          'Evaluate buyer financing strength alongside headline price. Execute a clear Agreement to Sell outlining deposit terms, payment schedule, and handover date, ensure full funds clear safely before transferring possession, and calculate potential capital gains obligations with a tax advisor.',
        ],
      },
    ],
    keyTakeaways: [
      'Pre-organized legal documents build buyer trust and speed up bank approvals.',
      'A realistic initial price attracts stronger offers than overpricing and cutting repeatedly.',
      'Estimate brokerage, legal fees, loan closure fees, and taxes to know true net proceeds.',
    ],
    faqs: [
      {
        question: 'Can I sell a property that still has an active mortgage?',
        answer:
          'Yes. Typically the buyer or buyer’s bank pays off the remaining loan balance directly to release the original title deeds, with the surplus paid to the seller.',
      },
    ],
    relatedToolSlugs: ['property-resale-value-estimator', 'real-estate-commission-calculator', 'capital-gain-estimator'],
    relatedGuideSlugs: ['how-to-estimate-property-selling-price', 'preparing-a-property-for-sale', 'negotiation-tips-for-property-sellers'],
  },
  {
    slug: 'how-to-estimate-property-selling-price',
    title: 'How to Estimate Property Selling Price',
    categoryId: 'selling',
    seoTitle: 'How to Estimate Property Selling Price — Practical Methods',
    seoDescription:
      'Estimate a realistic property selling price using comparable sales, price per sq ft/sq m, property age, condition, floor/facing adjustments, and market demand.',
    intro:
      'Pricing too high drives away serious buyers and lets a listing grow stale; pricing too low leaves hard-earned equity on the table. Blending comparable sales data with honest condition adjustments produces a grounded asking range.',
    readTimeMinutes: 5,
    sections: [
      {
        heading: 'Use Recent Comparable Sales (Comps)',
        paragraphs: [
          'Identify 3–5 properties sold recently in the same building, lane, or immediate micro-market with similar size, age, and configuration. Convert each sale into a price per sq ft or sq m using the exact same area basis (e.g., carpet area).',
        ],
      },
      {
        heading: 'Adjust for Property-Specific Factors',
        paragraphs: [
          'Rarely are two homes identical. Adjust your baseline upward or downward objectively:',
        ],
        bullets: [
          'Floor level, lift availability, view, ventilation, and natural sunlight',
          'Covered parking vs. open/no parking',
          'Recent renovations, plumbing/electrical updates, or deferred maintenance',
          'Remaining lease term (for leasehold) or clear freehold title',
        ],
      },
    ],
    keyTakeaways: [
      'Completed sale prices matter more than aspirational online asking prices.',
      'Compare properties strictly on identical area units (carpet vs. built-up vs. plot area).',
      'Leave modest negotiation headroom without pricing yourself out of search filters.',
    ],
    faqs: [
      {
        question: 'Should I hire a certified valuer before selling?',
        answer:
          'For unique homes, high-value commercial assets, or disputed estates, an independent valuation report provides helpful objective backing.',
      },
    ],
    relatedToolSlugs: ['property-value-estimator', 'price-per-square-foot-calculator', 'price-per-square-metre-calculator'],
    relatedGuideSlugs: ['property-valuation-basics', 'how-to-sell-a-property'],
  },
  {
    slug: 'preparing-a-property-for-sale',
    title: 'Preparing a Property for Sale',
    categoryId: 'selling',
    seoTitle: 'Preparing a Property for Sale — Cost-Effective Upgrades & Staging',
    seoDescription:
      'Learn which low-cost repairs, painting, lighting, and decluttering steps deliver the best first impression before listing a property for sale.',
    intro:
      'Buyers often decide how they feel about a property within the first few minutes of walking through the door. Focused, low-cost presentation improvements make spaces feel brighter, larger, and well cared for without over-investing in full remodels.',
    readTimeMinutes: 4,
    sections: [
      {
        heading: 'Fix Small Defects First',
        paragraphs: [
          'Dripping faucets, flickering bulbs, loose cabinet hinges, squeaky doors, and small damp spots silently signal poor maintenance to visitors. Addressing minor fixes upfront prevents buyers from inventing exaggerated repair deductions during negotiation.',
        ],
      },
      {
        heading: 'Fresh Neutral Paint & Decluttering',
        paragraphs: [
          'Neutral wall tones reflect natural light and help buyers imagine their own furniture. Removing bulky excess items, personal clutter, and dark curtains immediately improves perceived room proportions and photo quality.',
        ],
      },
    ],
    keyTakeaways: [
      'Focus spending on cleanliness, lighting, minor repairs, and neutral touch-up paint.',
      'Avoid expensive luxury kitchen/bath overhauls right before selling—returns rarely recover full cost.',
      'Deep-clean bathrooms, balconies, windows, and entryways prior to every viewing.',
    ],
    faqs: [
      {
        question: 'Does painting before selling pay off?',
        answer:
          'A tidy neutral repaint is one of the lowest-cost ways to refresh tired walls and make listing photos stand out.',
      },
    ],
    relatedToolSlugs: ['paint-quantity-calculator', 'renovation-cost-calculator', 'property-resale-value-estimator'],
    relatedGuideSlugs: ['property-listing-best-practices', 'how-to-sell-a-property'],
  },
  {
    slug: 'property-valuation-basics',
    title: 'Property Valuation Basics',
    categoryId: 'selling',
    seoTitle: 'Property Valuation Basics — Comparative, Income & Cost Approaches',
    seoDescription:
      'Understand the three classic real estate valuation approaches: Sales Comparison, Income Capitalization, and Replacement Cost, and when to use each.',
    intro:
      'Property valuation estimates fair economic worth under normal market conditions as of a specific date. Professional appraisers generally draw on three core methodologies depending on the asset type.',
    readTimeMinutes: 5,
    sections: [
      {
        heading: '1. Sales Comparison Approach',
        paragraphs: [
          'Best suited for residential apartments, houses, and plots where active market transactions exist. Value is inferred from recent sales of similar nearby properties adjusted for size, age, floor, and amenities.',
        ],
      },
      {
        heading: '2. Income Capitalization Approach',
        paragraphs: [
          'Commonly used for rental apartments, offices, shops, and warehouses. Value equals Net Operating Income (NOI) divided by the prevailing local capitalization rate (Cap Rate).',
        ],
      },
      {
        heading: '3. Cost (Replacement) Approach',
        paragraphs: [
          'Estimates land value plus the depreciated cost of constructing an equivalent building today. Useful for newly built custom homes or special-purpose properties with few comparable sales.',
        ],
      },
    ],
    example: {
      title: 'Income Approach Example',
      details:
        'If a commercial shop earns 420,000 in annual Net Operating Income and comparable assets trade at a 7% cap rate, implied value = 420,000 ÷ 0.07 = 6,000,000.',
    },
    keyTakeaways: [
      'Residential value leans on comparable sales; commercial value leans heavily on income.',
      'Market value, bank forced-sale value, and government circle value can all differ.',
      'Online estimators provide helpful starting points, not certified bank appraisals.',
    ],
    faqs: [
      {
        question: 'Why is bank valuation sometimes lower than the purchase price?',
        answer:
          'Lenders use conservative valuations to protect collateral against market swings or aggressive pricing; any gap above the loan limit must be covered by extra down payment.',
      },
    ],
    relatedToolSlugs: ['property-value-estimator', 'commercial-cap-rate-calculator', 'construction-cost-estimator'],
    relatedGuideSlugs: ['how-to-estimate-property-selling-price', 'capital-appreciation'],
  },
  {
    slug: 'property-listing-best-practices',
    title: 'Property Listing Best Practices',
    categoryId: 'selling',
    seoTitle: 'Property Listing Best Practices — Photos, Copy & Transparency',
    seoDescription:
      'Write trustworthy, high-converting property listings with clear photography, honest area figures, key facts, and transparent pricing.',
    intro:
      'A clear, honest property listing attracts well-qualified buyers and cuts down on wasted phone calls. Misleading photos or vague measurements create friction the moment visitors arrive in person.',
    readTimeMinutes: 4,
    sections: [
      {
        heading: 'Capture Clear, Honest Visuals',
        paragraphs: [
          'Shoot horizontally in bright daylight with curtains open and lights on. Include every major room, kitchen, bathrooms, balcony view, building exterior, and parking area—plus a simple floor plan if available.',
        ],
      },
      {
        heading: 'State Accurate Core Facts',
        paragraphs: [
          'Lead with property type, bedroom/bathroom count, clearly labeled usable area, age of building, floor level, ownership type (freehold/leasehold), parking, maintenance fee, and availability timeline.',
        ],
      },
    ],
    keyTakeaways: [
      'Clearly label whether quoted area is carpet, built-up, super built-up, or plot area.',
      'State asking price, expected closing timeline, and known limitations openly.',
      'Honest listings generate fewer—but much more serious—site visits.',
    ],
    faqs: [
      {
        question: 'Should I disclose minor known issues in a listing?',
        answer:
          'Yes—early transparency prevents late-stage deal cancellations after inspection or legal checks.',
      },
    ],
    relatedToolSlugs: ['price-per-square-foot-calculator', 'real-estate-commission-calculator'],
    relatedGuideSlugs: ['preparing-a-property-for-sale', 'negotiation-tips-for-property-sellers'],
  },
  {
    slug: 'negotiation-tips-for-property-sellers',
    title: 'Negotiation Tips for Property Sellers',
    categoryId: 'selling',
    seoTitle: 'Negotiation Tips for Property Sellers — Protect Value & Close Cleanly',
    seoDescription:
      'Practical negotiation strategies for property sellers: evaluating buyer financing, trading concessions wisely, setting timelines, and keeping terms documented.',
    intro:
      'Effective property negotiation is about more than holding out for the highest sticker number. A slightly lower offer backed by verified financing and a firm closing timeline often beats a higher speculative bid.',
    readTimeMinutes: 4,
    sections: [
      {
        heading: 'Evaluate the Whole Offer',
        paragraphs: [
          'Compare earnest-money deposit size, pre-approved loan status, requested closing date, and inspection contingencies—not just headline price.',
        ],
      },
      {
        heading: 'Trade Concessions, Never Give Them Away',
        paragraphs: [
          'If a buyer requests a price reduction, tie any counter-offer to a compensating term such as a quicker closing, larger refundable-only-on-title-failure deposit, or taking fixtures as-is.',
        ],
      },
    ],
    keyTakeaways: [
      'Know your walk-away net proceeds before entering negotiations.',
      'Document every accepted counter-offer in writing promptly.',
      'Stay calm and anchor discussions in recent comparable sales data.',
    ],
    faqs: [
      {
        question: 'How should I respond to a very lowball offer?',
        answer:
          'Counter politely with your evidence-backed target price rather than reacting emotionally—some buyers start low simply to test flexibility.',
      },
    ],
    relatedToolSlugs: ['property-resale-value-estimator', 'capital-gain-estimator', 'real-estate-commission-calculator'],
    relatedGuideSlugs: ['how-to-sell-a-property', 'how-to-estimate-property-selling-price'],
  },

  /* ===================== LAND AND PLOT GUIDES (8) ===================== */
  {
    slug: 'understanding-land-measurements',
    title: 'Understanding Land Measurements',
    categoryId: 'land-plots',
    seoTitle: 'Understanding Land Measurements — Standard & Regional Area Systems',
    seoDescription:
      'Learn how land areas are measured globally using metric, imperial, and regional units, why boundary shape matters, and how to verify plot dimensions.',
    intro:
      'Accurate land measurement prevents costly pricing errors, boundary disputes, and construction overruns. Because real estate markets mix metric, imperial, and traditional local units, always confirm exact definitions before calculating price per unit.',
    readTimeMinutes: 5,
    sections: [
      {
        heading: 'Three Main Measurement Systems',
        paragraphs: [
          'Understanding which system appears on a deed versus a local listing avoids conversion mistakes.',
        ],
        bullets: [
          'Metric System (SI): Square metres (sq m) and hectares (1 ha = 10,000 sq m).',
          'Imperial System: Square feet (sq ft), square yards (sq yd), and acres (1 acre = 43,560 sq ft).',
          'Traditional Regional Units (South Asia): Bigha, Guntha, Katha, Marla, Kanal, Cent, and Gaj—many of which vary in exact size by state or district.',
        ],
      },
      {
        heading: 'Measured Area vs. Deed Area',
        paragraphs: [
          'Never assume a plot’s physical fenced area matches old paper records. Have a qualified licensed surveyor verify actual boundary lengths, diagonal measurements, and easements before purchase.',
        ],
      },
    ],
    keyTakeaways: [
      'Always convert unfamiliar units into standardized sq m or sq ft for price comparisons.',
      'Traditional units like Bigha vary by region—confirm the exact local sq ft factor.',
      'Irregular four-sided plots cannot be multiplied as simple length × width.',
    ],
    faqs: [
      {
        question: 'Why does a slight unit-conversion error matter so much on land?',
        answer:
          'On larger parcels, even a 5% area discrepancy multiplies across the entire rate per sq ft or acre, significantly altering total payable value.',
      },
    ],
    relatedToolSlugs: ['land-area-calculator', 'plot-area-calculator', 'square-feet-to-square-metre-converter'],
    relatedGuideSlugs: ['acre-hectare-sqft-sqm', 'understanding-different-land-units', 'plot-area-calculation'],
  },
  {
    slug: 'acre-hectare-sqft-sqm',
    title: 'Acre, Hectare, Square Feet and Square Metre',
    categoryId: 'land-plots',
    seoTitle: 'Acre, Hectare, Square Feet & Square Metre Conversion Guide',
    seoDescription:
      'Exact international conversion factors linking acres, hectares, square feet, square metres, and square yards with worked property examples.',
    intro:
      'Acres, hectares, square feet, and square metres have fixed, internationally standardized definitions—unlike region-dependent local land units. Memorizing or bookmarking these exact factors prevents mispricing cross-border or mixed-unit deals.',
    readTimeMinutes: 4,
    sections: [
      {
        heading: 'Exact Standard Conversion Table',
        paragraphs: [
          'These mathematical constants are identical everywhere in the world:',
        ],
        bullets: [
          '1 square metre (sq m) = 10.7639104 square feet (sq ft)',
          '1 square yard (sq yd / standard Gaj) = 9 square feet (sq ft)',
          '1 acre = 43,560 sq ft = 4,840 sq yd = 4,046.8564 sq m',
          '1 hectare = 10,000 sq m = 107,639.104 sq ft ≈ 2.47105 acres',
          '1 acre ≈ 0.404686 hectares',
        ],
      },
    ],
    example: {
      title: 'Quick Plot Conversion Example',
      details:
        'A 2.5-acre parcel equals 2.5 × 43,560 = 108,900 sq ft, or 2.5 × 0.40468564 ≈ 1.0117 hectares (10,117.14 sq m).',
    },
    keyTakeaways: [
      'A hectare is roughly 2.47 times larger than an acre.',
      'Use full decimal precision during calculation and round only the final displayed figure.',
      'Standardized units provide the safest basis for official price comparisons.',
    ],
    faqs: [
      {
        question: 'Which unit is standard for urban apartments vs. farmland?',
        answer:
          'Urban homes commonly use sq ft or sq m, while larger tracts and farmland commonly use acres or hectares.',
      },
    ],
    relatedToolSlugs: ['acre-to-hectare-converter', 'acre-to-square-feet-converter', 'square-feet-to-square-metre-converter'],
    relatedGuideSlugs: ['understanding-land-measurements', 'understanding-different-land-units'],
  },
  {
    slug: 'understanding-different-land-units',
    title: 'Understanding Different Land Units',
    categoryId: 'land-plots',
    seoTitle: 'Understanding Different Land Units — Bigha, Gaj, Guntha, Cent & More',
    seoDescription:
      'Learn why regional land units such as Bigha, Katha, Guntha, Cent, Marla, and Kanal vary across Indian states and how to avoid conversion errors.',
    intro:
      'Across South Asia and regional property markets, listings still quote historic units like Bigha, Katha, Marla, Kanal, Guntha, and Cent. Many of these have no single nationwide size—using the wrong regional multiplier is a frequent source of expensive land disputes.',
    readTimeMinutes: 5,
    jurisdictionNote:
      'Bigha, Katha, and Biswa vary substantially across Indian states—and sometimes even between districts or Pucca vs. Katcha Bigha. Never assume one universal Bigha value; always verify the exact local factor from state revenue records.',
    sections: [
      {
        heading: 'Units That Vary by Region',
        paragraphs: [
          'Always ask the seller and local revenue office which exact square-feet equivalent applies in that district.',
        ],
        bullets: [
          'Bigha: Varies widely across states (for instance, commonly smaller in parts of West Bengal or Assam and larger in parts of Rajasthan, Uttar Pradesh, or Punjab—never assume one fixed number).',
          'Katha & Biswa: Sub-units of Bigha whose size depends directly on the local Bigha definition.',
          'Marla & Kanal: Traditional north-Indian units where 1 Kanal = 20 Marlas, though Marla definitions can differ across historical municipal surveys.',
        ],
      },
      {
        heading: 'More Commonly Standardized Regional Units',
        paragraphs: [
          'Even for units often quoted with standard figures, confirm local deed phrasing:',
        ],
        bullets: [
          'Cent: Commonly 1/100 of an acre (435.6 sq ft).',
          'Guntha (Gunta): Commonly 1/40 of an acre (1,089 sq ft).',
          'Gaj (Square Yard): Commonly 9 sq ft.',
        ],
      },
    ],
    keyTakeaways: [
      'Never use a single universal conversion factor for Bigha across different Indian states.',
      'Convert every regional quote into exact sq ft or sq m inside written contracts.',
      'Cross-verify historical deed units with official revenue/survey records.',
    ],
    faqs: [
      {
        question: 'How should I write land area in a sale agreement?',
        answer:
          'State the standardized metric/imperial area (sq m or sq ft) alongside any traditional local unit to remove ambiguity.',
      },
    ],
    relatedToolSlugs: ['land-area-calculator', 'plot-area-calculator'],
    relatedGuideSlugs: ['understanding-land-measurements', 'acre-hectare-sqft-sqm', 'land-conversion-basics'],
  },
  {
    slug: 'plot-area-calculation',
    title: 'Plot Area Calculation',
    categoryId: 'land-plots',
    seoTitle: 'Plot Area Calculation — Rectangular, Triangular & Irregular Shapes',
    seoDescription:
      'Step-by-step methods to calculate accurate plot areas for rectangular, L-shaped, triangular, and irregular four-sided land parcels.',
    intro:
      'Many real-world plots are not perfect rectangles. Using simple average-side multiplication on an irregular trapezoid or quadrilateral introduces measurable error—breaking shapes into right triangles or using surveyor coordinates yields far better accuracy.',
    readTimeMinutes: 5,
    sections: [
      {
        heading: 'Standard Plot Geometries',
        paragraphs: [
          'Measure all four outer sides plus at least one diagonal line on-site before calculating.',
        ],
        bullets: [
          'Rectangle / Square: Area = Length × Width.',
          'Right Triangle: Area = ½ × Base × Height.',
          'Irregular Four-Sided Plot: Split into two triangles along a measured diagonal and apply Heron’s formula to each triangle, then sum both areas.',
          'L-Shaped Plot: Divide cleanly into two non-overlapping rectangles and add their areas.',
        ],
      },
    ],
    example: {
      title: 'Simple Rectangular Plot Example',
      details:
        'A residential plot measuring 30 ft frontage × 50 ft depth equals 1,500 sq ft (166.67 sq yd or ~139.35 sq m).',
    },
    keyTakeaways: [
      'Measure front, back, left, right, and diagonal lines physically—never rely on rough pacing.',
      'Be cautious of rough "average length × average width" shortcuts on skewed plots.',
      'For formal boundary disputes or registry deeds, engage a licensed land surveyor.',
    ],
    faqs: [
      {
        question: 'Why does average length × average width overstate irregular plot area?',
        answer:
          'Unless opposing sides are perpendicular and aligned nicely, averaging opposite sides mathematically overestimates the true enclosed area.',
      },
    ],
    relatedToolSlugs: ['plot-area-calculator', 'land-area-calculator'],
    relatedGuideSlugs: ['understanding-land-measurements', 'land-ownership-verification'],
  },
  {
    slug: 'land-conversion-basics',
    title: 'Land Conversion Basics',
    categoryId: 'land-plots',
    seoTitle: 'Land Conversion Basics — Change of Land Use & NA Approvals Explained',
    seoDescription:
      'Understand land-use conversion (agricultural to non-agricultural/residential/commercial), why official approvals are essential, and key buyer checks.',
    intro:
      'Land conversion has two meanings in real estate: converting measurement units (e.g., acres to sq ft) and legally converting official land-use classification (e.g., agricultural to residential or commercial). Confusing or skipping legal land-use conversion can stop construction entirely.',
    readTimeMinutes: 5,
    jurisdictionNote:
      'Change of Land Use (CLU) / Non-Agricultural (NA) conversion laws, fees, and restrictions are governed by state and local municipal authorities in India—and by local zoning boards elsewhere.',
    sections: [
      {
        heading: 'Why Legal Conversion Matters',
        paragraphs: [
          'Building a home, apartment, or warehouse on unconverted agricultural land violates local land laws, risks demolition notices, prevents utility connections, and disqualifies the property from bank mortgage financing.',
        ],
      },
      {
        heading: 'Verify Official Conversion Orders',
        paragraphs: [
          'When buying plotted layouts advertised as residential, ask to see the official Non-Agricultural (NA) / Change of Land Use order, approved layout plan from the town-planning authority, and matching revenue record entries.',
        ],
      },
    ],
    keyTakeaways: [
      'Unit conversion is math; land-use conversion is a formal government approval.',
      'Always verify official NA / CLU and layout approval orders before buying plots.',
      'Banks generally require approved residential zoning to sanction plot or home construction loans.',
    ],
    faqs: [
      {
        question: 'Can anyone automatically convert agricultural land into residential plots?',
        answer:
          'No. Eligibility depends on master-plan zoning, road access, environmental rules, and state land-ceiling restrictions.',
      },
    ],
    relatedToolSlugs: ['land-area-calculator', 'construction-cost-estimator'],
    relatedGuideSlugs: ['agricultural-vs-residential-land', 'understanding-land-records'],
  },
  {
    slug: 'agricultural-vs-residential-land',
    title: 'Agricultural vs Residential Land',
    categoryId: 'land-plots',
    seoTitle: 'Agricultural vs Residential Land — Key Legal, Loan & Usage Differences',
    seoDescription:
      'Compare agricultural and residential land across permitted usage, zoning restrictions, buyer eligibility, mortgage financing, and infrastructure.',
    intro:
      'Raw agricultural plots often look far cheaper per square foot than developed residential plots, attracting unwary buyers. However, zoning restrictions, buyer eligibility rules, and lack of utilities make the two asset classes fundamentally different.',
    readTimeMinutes: 5,
    jurisdictionNote:
      'Several Indian states restrict who may purchase agricultural land (for example, permitting only registered agriculturists in certain states). Always check applicable state tenancy and land-reform laws.',
    sections: [
      {
        heading: 'Permitted Use & Infrastructure',
        paragraphs: [
          'Agricultural land is designated for farming and allied activities and typically lacks paved access roads, municipal drainage, drinking water lines, and approved building layouts. Residential plots sit inside approved urban or village development zones with defined setbacks and utility access.',
        ],
      },
      {
        heading: 'Financing & Liquidity',
        paragraphs: [
          'Standard home loans apply to approved residential plots and houses, whereas non-farming buyers generally cannot obtain residential mortgages for agricultural parcels.',
        ],
      },
    ],
    keyTakeaways: [
      'Lower headline price on agricultural land reflects restricted use and missing infrastructure.',
      'Check state-specific buyer eligibility rules before signing agricultural land agreements.',
      'Never buy agricultural parcels assuming guaranteed residential conversion later.',
    ],
    faqs: [
      {
        question: 'Are farmhouses allowed on agricultural land?',
        answer:
          'Rules differ strictly by state and district—many restrict built-up coverage tightly and prohibit full commercial or multi-family housing.',
      },
    ],
    relatedToolSlugs: ['acre-to-hectare-converter', 'acre-to-square-feet-converter'],
    relatedGuideSlugs: ['land-conversion-basics', 'understanding-land-records', 'types-of-real-estate-properties'],
  },
  {
    slug: 'understanding-land-records',
    title: 'Understanding Land Records',
    categoryId: 'land-plots',
    seoTitle: 'Understanding Land Records — Revenue Extracts, Survey Maps & Title',
    seoDescription:
      'Learn what land records contain—including parcel survey numbers, ownership entries, area, crop/land type, and encumbrances—and how they differ from title deeds.',
    intro:
      'Land records capture administrative details about parcels—survey or khasra numbers, boundaries, recorded cultivators/owners, area, and land classification. While essential for verification, buyers must understand both what they show and their limitations.',
    readTimeMinutes: 5,
    jurisdictionNote:
      'Land record names in India vary by state: e.g., 7/12 (Satbara) and 8A in Maharashtra, Khatauni/Khasra in Uttar Pradesh and Rajasthan, RTC/Pahani in Karnataka, and Patta/Chitta in Tamil Nadu.',
    sections: [
      {
        heading: 'Key Fields to Check on a Land Record',
        paragraphs: [
          'Compare every printed field against the seller’s registered deed and physical site:',
        ],
        bullets: [
          'Unique survey / plot / khasra / khata number',
          'Recorded owner names and exact fractional shares',
          'Total area and official measurement unit',
          'Land classification (agricultural, non-agricultural, government/poramboke, forest)',
          'Pending remarks on mortgages, court stays, or acquisition notices',
        ],
      },
    ],
    keyTakeaways: [
      'Revenue records support tax and administrative tracking; cross-check them alongside registered deeds.',
      'Digitized state portals make preliminary viewing convenient, though certified copies remain safer for transactions.',
      'Match survey numbers physically on official village/cadastral maps.',
    ],
    faqs: [
      {
        question: 'Can a parcel have mismatched names between the sale deed and revenue record?',
        answer:
          'Yes—if mutation was never completed after an earlier sale or inheritance. Resolve discrepancies before purchasing.',
      },
    ],
    relatedToolSlugs: ['land-area-calculator', 'plot-area-calculator'],
    relatedGuideSlugs: ['land-ownership-verification', 'property-mutation', 'understanding-property-documents'],
  },
  {
    slug: 'land-ownership-verification',
    title: 'Land Ownership Verification',
    categoryId: 'land-plots',
    seoTitle: 'Land Ownership Verification — Checks Before Buying Any Plot',
    seoDescription:
      'Protect yourself from boundary disputes and fraudulent plot sales with a clear checklist for verifying land title, physical possession, access road, and liens.',
    intro:
      'Vacant land carries higher fraud and encroachment risk than occupied apartments because there is often no resident society overseeing daily records. Thorough title, survey, and neighbor checks are non-negotiable before purchasing a plot.',
    readTimeMinutes: 5,
    sections: [
      {
        heading: 'Core Verification Steps for Vacant Land',
        paragraphs: [
          'Pair documentary research with an on-ground physical survey:',
        ],
        bullets: [
          'Verify continuous registered title chain and fresh Encumbrance Certificate.',
          'Confirm clear physical possession with zero encroachments or unrecorded tenants.',
          'Check direct legal road access (avoid landlocked plots relying on informal neighbor paths).',
          'Cross-check municipal master plan for proposed road widening, green-belt, or acquisition zones.',
          'Verify all legal heirs sign if the land is ancestral or inherited property.',
        ],
      },
    ],
    keyTakeaways: [
      'Confirm legal access road width and municipal setback rules before buying.',
      'Talk politely with adjacent plot owners to double-check boundary markers and local history.',
      'Never buy land relying solely on notarized or unregistered Power of Attorney documents.',
    ],
    faqs: [
      {
        question: 'Should I fence a vacant plot right after buying?',
        answer:
          'Securing clear boundaries with compliant fencing and signage after taking lawful possession helps deter accidental encroachment.',
      },
    ],
    relatedToolSlugs: ['plot-area-calculator', 'property-registration-cost-estimator'],
    relatedGuideSlugs: ['understanding-land-records', 'how-to-verify-property-documents', 'land-conversion-basics'],
  },
];
