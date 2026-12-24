import type { PropertyGuide } from './guidesTypes';

/**
 * Guides Part 4:
 * - Property Finance and Legal Guides (10 guides)
 * - Rental Property Guides (7 guides)
 */
export const GUIDES_PART_4: PropertyGuide[] = [
  /* ===================== PROPERTY FINANCE AND LEGAL GUIDES (10) ===================== */
  {
    slug: 'property-tax-basics',
    title: 'Property Tax Basics',
    categoryId: 'finance-legal',
    seoTitle: 'Property Tax Basics — Municipal Taxes, Assessments & Compliance',
    seoDescription:
      'Understand recurring annual property taxes, how local municipalities calculate them, why rates differ by city, and how keeping receipts protects owners.',
    intro:
      'Property tax is a recurring local levy payable to a city municipality, panchayat, or county authority to fund civic services such as roads, drainage, street lighting, and sanitation. It is distinct from one-time stamp duty paid at purchase.',
    readTimeMinutes: 4,
    jurisdictionNote:
      'Property tax formulas and rates are determined locally by municipal corporations and councils—not uniformly at the national level. Always verify current assessments on your official municipal portal.',
    sections: [
      {
        heading: 'Common Calculation Methods',
        paragraphs: [
          'Municipalities generally compute annual tax using one of three systems: Unit Area Value (based on area, location zone, use, and age), Annual Rental Value (estimated achievable rent), or Capital Value (market/assessed property value).',
        ],
      },
      {
        heading: 'Why Timely Payment Matters',
        paragraphs: [
          'Unpaid property tax accumulates penalties and interest and can block resale clearances, society NOCs, or utility upgrades. Keep digital and paper copies of every paid receipt—and update the owner’s name via mutation after purchase.',
        ],
      },
    ],
    keyTakeaways: [
      'Property tax is an annual recurring municipal cost, separate from purchase stamp duty.',
      'Residential owner-occupied and commercial properties typically carry different rates.',
      'Confirm zero tax arrears before closing any resale purchase.',
    ],
    faqs: [
      {
        question: 'Can I estimate property tax using one fixed national rate?',
        answer:
          'No—enter your specific municipal rate manually inside calculators for a realistic estimate.',
      },
    ],
    relatedToolSlugs: ['property-tax-estimator', 'property-expense-calculator'],
    relatedGuideSlugs: ['property-mutation', 'stamp-duty-explained'],
  },
  {
    slug: 'stamp-duty-explained',
    title: 'Stamp Duty Explained',
    categoryId: 'finance-legal',
    seoTitle: 'Stamp Duty Explained — Transfer Tax Rules, Circle Value & Concessions',
    seoDescription:
      'Learn what stamp duty is, how governments determine taxable value using agreement vs. guideline value, and why rates differ by state and deed type.',
    intro:
      'Stamp duty is a legal tax levied on written instruments—such as sale deeds, gift deeds, lease agreements, and mortgage deeds—to make them legally valid and admissible as evidence in court.',
    readTimeMinutes: 5,
    jurisdictionNote:
      'In India, stamp duty on property conveyances is a state subject. Each state sets its own schedule, exemptions, surcharges, and e-stamping rules.',
    sections: [
      {
        heading: 'Agreement Value vs. Guideline/Circle Value',
        paragraphs: [
          'Authorities generally calculate stamp duty on the higher of declared transaction price or published official minimum valuation (circle rate / ready reckoner / guidance value).',
        ],
      },
      {
        heading: 'Paying Safely via Official Channels',
        paragraphs: [
          'Most states now require e-stamping, authorized treasury challans, or bank franking. Keep official payment certificates attached permanently to your registered deed.',
        ],
      },
    ],
    keyTakeaways: [
      'Verify exact current stamp duty percentage from official state registration portals.',
      'Different deed types (sale, gift, partition, lease) carry different duty formulas.',
      'Always budget duty upfront as lenders typically do not finance stamp duty directly.',
    ],
    faqs: [
      {
        question: 'Does an unstamped agreement carry full legal enforceability?',
        answer:
          'Improperly stamped instruments can face impoundment, penalties, and evidentiary restrictions until deficient duty and fines are paid.',
      },
    ],
    relatedToolSlugs: ['stamp-duty-calculator', 'closing-cost-calculator'],
    relatedGuideSlugs: ['stamp-duty-and-registration-charges', 'registration-charges'],
  },
  {
    slug: 'registration-charges',
    title: 'Registration Charges',
    categoryId: 'finance-legal',
    seoTitle: 'Registration Charges Explained — Deed Filing Fees & Local Caps',
    seoDescription:
      'Understand property registration charges, how they differ from stamp duty, common percentage vs. flat fee caps, and receipt verification.',
    intro:
      'Registration charges are administrative fees collected by the Sub-Registrar or land registry office to verify identities, record the deed permanently in public books, and issue certified copies. They are paid alongside—but separately from—stamp duty.',
    readTimeMinutes: 4,
    jurisdictionNote:
      'Under India’s Registration Act, 1908, registration framework is central while fee percentages and maximum rupee caps are set individually by state governments.',
    sections: [
      {
        heading: 'Percentage vs. Capped Fees',
        paragraphs: [
          'Some states levy a flat percentage (e.g., 1%) of property value with no ceiling, while others impose a maximum cap or tiered slabs. Additional nominal scanning, biometric, or certified-copy charges may also apply.',
        ],
      },
    ],
    keyTakeaways: [
      'Budget registration charges separately from stamp duty and legal drafting fees.',
      'Check whether your state applies a flat fee cap on high-value deeds.',
      'Always obtain the official numbered registration receipt after execution.',
    ],
    faqs: [
      {
        question: 'Is registration charge paid by the buyer or seller?',
        answer:
          'By custom in most residential sales, the buyer pays stamp duty and registration charges—unless the written agreement explicitly specifies otherwise.',
      },
    ],
    relatedToolSlugs: ['property-registration-cost-estimator', 'total-property-purchase-cost-calculator'],
    relatedGuideSlugs: ['understanding-property-registration', 'stamp-duty-explained'],
  },
  {
    slug: 'property-loan-interest',
    title: 'Property Loan Interest',
    categoryId: 'finance-legal',
    seoTitle: 'Property Loan Interest — Simple vs Reducing Balance & Reset Rules',
    seoDescription:
      'Learn how reducing-balance mortgage interest works, how rate resets affect EMIs and tenures, and how to compare effective loan offers fairly.',
    intro:
      'Over a 20- to 30-year property loan, cumulative interest paid can easily match or exceed the original borrowed principal. Understanding how interest accrues lets you spot expensive terms and trim total borrowing cost significantly.',
    readTimeMinutes: 5,
    sections: [
      {
        heading: 'Reducing-Balance vs. Flat-Rate Quotes',
        paragraphs: [
          'Reputable home loans calculate interest on the **monthly reducing balance**—meaning every rupee of principal repaid stops accruing interest going forward. Be cautious of flat-rate quotes, which dramatically understate effective annual interest cost.',
        ],
      },
      {
        heading: 'Benchmark Spreads & Reset Frequency',
        paragraphs: [
          'Floating-rate mortgages tie to an external benchmark plus a lender spread. Check how often rates reset (monthly, quarterly, annually) and whether you can request a rate conversion when market rates drop.',
        ],
      },
    ],
    keyTakeaways: [
      'Always compare effective annual percentage rates on a reducing-balance basis.',
      'Ask lenders in writing about benchmark index, spread, and reset schedule.',
      'Review your loan rate annually against current market offers for refinancing savings.',
    ],
    faqs: [
      {
        question: 'Does a 0.5% lower interest rate really save much?',
        answer:
          'Yes—across a 20- to 30-year mortgage, even a 0.5% rate reduction can save hundreds of thousands in cumulative interest.',
      },
    ],
    relatedToolSlugs: ['loan-interest-calculator', 'interest-comparison-calculator', 'home-loan-prepayment-calculator'],
    relatedGuideSlugs: ['home-loan-emi-explained', 'mortgage-basics'],
  },
  {
    slug: 'mortgage-basics',
    title: 'Mortgage Basics',
    categoryId: 'finance-legal',
    seoTitle: 'Mortgage Basics — Collateral, PITI, Escrow & Discharge',
    seoDescription:
      'Understand mortgage structure from application to lien discharge, including principal, interest, taxes, insurance (PITI), LTV, and foreclosure protection.',
    intro:
      'A mortgage is a secured loan where immovable property backs the lender’s advance. While you retain lawful possession and usage rights during repayment, the lender holds a registered security interest (lien) until the final payment clears.',
    readTimeMinutes: 5,
    sections: [
      {
        heading: 'Understanding PITI in Full Monthly Housing Cost',
        paragraphs: [
          'In markets like the US, UK, and Canada, lenders discuss PITI: **Principal + Interest + Property Taxes + Home Insurance**. Even where taxes and insurance are paid separately (such as India), budgeting all four gives the honest monthly housing cost.',
        ],
      },
      {
        heading: 'Loan Closure & Lien Release',
        paragraphs: [
          'Once your final EMI clears, always collect the lender’s **No Objection Certificate / Loan Closure Letter**, retrieve every original title deed deposited, and register a **Deed of Reconveyance / Memorandum of Satisfaction** so the mortgage no longer shows as an active encumbrance.',
        ],
      },
    ],
    keyTakeaways: [
      'Always budget taxes and insurance alongside principal and interest.',
      'Verify mortgage release formally in public registry records after final payoff.',
      'Protect your credit profile by avoiding late EMI payments.',
    ],
    faqs: [
      {
        question: 'Can a paid-off loan still show on an Encumbrance Certificate?',
        answer:
          'Yes—until the formal mortgage release/discharge document is registered with the Sub-Registrar.',
      },
    ],
    relatedToolSlugs: ['mortgage-calculator', 'mortgage-amortization-calculator', 'mortgage-payoff-calculator', 'loan-to-value-calculator'],
    relatedGuideSlugs: ['home-loan-basics', 'encumbrance-certificate'],
  },
  {
    slug: 'understanding-sale-deeds',
    title: 'Understanding Sale Deeds',
    categoryId: 'finance-legal',
    seoTitle: 'Understanding Sale Deeds — Essential Clauses & Buyer Verification',
    seoDescription:
      'Learn what a registered sale deed must contain—party details, title trace, property schedule, consideration, indemnity, and possession clauses.',
    intro:
      'The Sale Deed (Conveyance Deed) is the foundational legal document that formally transfers ownership from seller to buyer. Carefully checking every clause before execution prevents future title defects or boundary ambiguity.',
    readTimeMinutes: 5,
    sections: [
      {
        heading: 'Core Clauses to Check in Any Sale Deed',
        paragraphs: [
          'Read the complete draft line by line with your lawyer prior to registration day:',
        ],
        bullets: [
          'Exact legal names, addresses, ages, and IDs of all buyers and sellers',
          'Clear recital describing how the seller originally acquired valid title',
          'Precise property schedule: plot/flat number, floor, survey number, exact area, and all four boundaries',
          'Total sale consideration, exact payment references (cheque/NEFT/RTGS numbers), and acknowledgment',
          'Encumbrance-free declaration, indemnity clause, and delivery of vacant/actual possession date',
        ],
      },
    ],
    keyTakeaways: [
      'Check every spelling, digit, area figure, and boundary line before signing.',
      'Record exact traceable bank payment details directly inside the deed.',
      'Safeguard the original registered sale deed in fireproof/bank-locker storage.',
    ],
    faqs: [
      {
        question: 'When does ownership legally transfer?',
        answer:
          'Upon proper execution, full agreed consideration (per deed terms), and registration of the sale deed under applicable law.',
      },
    ],
    relatedToolSlugs: ['property-registration-cost-estimator', 'stamp-duty-calculator'],
    relatedGuideSlugs: ['agreement-to-sell-vs-sale-deed', 'understanding-property-registration'],
  },
  {
    slug: 'agreement-to-sell-vs-sale-deed',
    title: 'Agreement to Sell vs Sale Deed',
    categoryId: 'finance-legal',
    seoTitle: 'Agreement to Sell vs Sale Deed — Crucial Legal Differences',
    seoDescription:
      'Understand the difference between an Agreement to Sell (promise to transfer) and a registered Sale Deed (actual transfer of ownership).',
    intro:
      'Buyers sometimes assume signing an Agreement to Sell makes them the legal owner. In reality, those two documents perform completely different roles at different stages of a property transaction.',
    readTimeMinutes: 4,
    jurisdictionNote:
      'Under India’s Transfer of Property Act, 1882 (a central law), an Agreement to Sell by itself does not create ownership title; state rules govern stamp duty and mandatory registration requirements on agreements.',
    sections: [
      {
        heading: 'Side-by-Side Comparison',
        paragraphs: [
          'Know exactly where each document sits in your closing timeline:',
        ],
        bullets: [
          'Agreement to Sell: Future-oriented contract setting price, payment milestones, conditions, and target closing date. Ownership has NOT yet transferred.',
          'Sale Deed: Final executed and registered conveyance instrument transferring legal title, rights, and possession immediately upon registration.',
        ],
      },
    ],
    keyTakeaways: [
      'Always define deposit forfeiture, delay, and title-failure refund terms inside the Agreement to Sell.',
      'An Agreement to Sell alone does not grant full ownership title.',
      'Proceed smoothly from agreement to registered sale deed once all conditions clear.',
    ],
    faqs: [
      {
        question: 'Does an Agreement to Sell need to be registered?',
        answer:
          'Mandatory registration and stamp duty rules on Agreements to Sell vary by Indian state and whether possession is handed over—check locally with a lawyer.',
      },
    ],
    relatedToolSlugs: ['stamp-duty-calculator', 'property-registration-cost-estimator'],
    relatedGuideSlugs: ['understanding-sale-deeds', 'understanding-property-registration'],
  },
  {
    slug: 'encumbrance-certificate',
    title: 'Encumbrance Certificate',
    categoryId: 'finance-legal',
    seoTitle: 'Encumbrance Certificate (EC) — What It Shows & Limitations',
    seoDescription:
      'Learn what an Encumbrance Certificate verifies, how to obtain it from a Sub-Registrar portal, and why additional legal checks are still essential.',
    intro:
      'An Encumbrance Certificate (EC) is an official extract issued by the Sub-Registrar confirming whether any registered transactions, mortgages, liens, or charges appear against a property during a chosen search period.',
    readTimeMinutes: 4,
    jurisdictionNote:
      'EC formats and online portals vary by Indian state (often Form 15 listing transactions or Form 16 "Nil EC"). Keep in mind that unregistered disputes or oral claims do NOT appear on an EC.',
    sections: [
      {
        heading: 'What an EC Checks — and What It Misses',
        paragraphs: [
          'Requesting an EC covering 13–30 years confirms registered sales, gifts, partitions, and bank mortgages. However, an EC will NOT reveal pending unregistered civil suits, private family claims, unpaid utility bills, or informal tenancies—which is why full legal due diligence remains vital.',
        ],
      },
    ],
    keyTakeaways: [
      'Always match the EC property description and survey number precisely to the deed.',
      'A "Nil EC" confirms no registered encumbrances for the searched dates—not total freedom from all disputes.',
      'Pair EC review with tax receipts, physical possession checks, and an advocate’s title search.',
    ],
    faqs: [
      {
        question: 'When should I pull a fresh EC?',
        answer:
          'Pull one early during due diligence and verify again just before final sale deed registration.',
      },
    ],
    relatedToolSlugs: ['property-registration-cost-estimator'],
    relatedGuideSlugs: ['how-to-verify-property-documents', 'understanding-property-documents'],
  },
  {
    slug: 'property-mutation',
    title: 'Property Mutation',
    categoryId: 'finance-legal',
    seoTitle: 'Property Mutation Explained — Updating Tax & Revenue Records',
    seoDescription:
      'Learn what property mutation (Dakhil Kharij) is, why it must be completed right after registration or inheritance, and what documents are typically needed.',
    intro:
      'Property mutation (often called Dakhil Kharij in parts of India) updates local municipal or revenue office records so property tax assessments reflect the new owner after a sale, gift, or inheritance.',
    readTimeMinutes: 4,
    jurisdictionNote:
      'Mutation procedures, fees, and online portals differ by state and municipal corporation. Remember: mutation records tax liability and possession—it does NOT substitute for a registered title deed.',
    sections: [
      {
        heading: 'Why Complete Mutation Promptly',
        paragraphs: [
          'Without mutation, municipal tax bills remain in the previous owner’s name, complicating future utility transfers, building approvals, compensation claims, and resale underwriting.',
        ],
        bullets: [
          'Typical documents: Registered sale/gift deed (or will/succession documents), latest tax receipt, seller/applicant ID, application form, and indemnity affidavit where requested.',
        ],
      },
    ],
    keyTakeaways: [
      'Apply for mutation shortly after completing deed registration.',
      'Keep the official mutation extract/certificate together with your registered deed.',
      'Mutation updates administrative tax records; registered deeds govern legal title.',
    ],
    faqs: [
      {
        question: 'Does mutation alone prove legal ownership?',
        answer:
          'No. Courts consistently distinguish administrative revenue/mutation entries from conclusive registered title deeds.',
      },
    ],
    relatedToolSlugs: ['property-tax-estimator'],
    relatedGuideSlugs: ['property-tax-basics', 'understanding-land-records', 'understanding-property-registration'],
  },
  {
    slug: 'rera-basics-and-buyer-awareness',
    title: 'RERA Basics and Property Buyer Awareness',
    categoryId: 'finance-legal',
    seoTitle: 'RERA Basics & Buyer Awareness — Central Framework & State Portals',
    seoDescription:
      'Learn how India’s Real Estate (Regulation and Development) Act (RERA) promotes buyer transparency, carpet-area disclosures, and official project verification.',
    intro:
      'Enacted to boost accountability and transparency in real estate development, the Real Estate (Regulation and Development) Act, 2016 (RERA) establishes buyer-protection standards across covered projects in India.',
    readTimeMinutes: 5,
    jurisdictionNote:
      'RERA is a **central framework Act**, while **rules, registration portals, fee structures, and dispute authorities are administered separately by each State and Union Territory**. Always verify details directly on your official state RERA website.',
    sections: [
      {
        heading: 'Core Buyer-Awareness Highlights',
        paragraphs: [
          'Before paying an advance for an applicable under-construction project in India, verify these items on the official state RERA portal:',
        ],
        bullets: [
          'Valid project RERA registration number and registered agent credentials (where applicable)',
          'Quoted net usable **carpet area** rather than vague super built-up claims',
          'Published sanctioned building plans, approved timeline, and declared completion date',
          'Quarterly progress updates, pending litigations, and escrow-account disclosures required under applicable rules',
        ],
      },
    ],
    keyTakeaways: [
      'Check project numbers strictly on official government `.gov.in` state RERA portals.',
      'Verify whether a small project or completed resale unit falls within or outside RERA registration thresholds.',
      'Consult a qualified property lawyer for project-specific legal complaints or contract terms.',
    ],
    faqs: [
      {
        question: 'Does every single resale house require RERA registration?',
        answer:
          'No. RERA generally targets covered new/ongoing developments and registered real estate agents—specific exemptions and thresholds apply under the Act and state rules.',
      },
    ],
    relatedToolSlugs: ['total-property-purchase-cost-calculator', 'price-per-square-foot-calculator'],
    relatedGuideSlugs: ['built-up-vs-carpet-vs-super-built-up-area', 'flat-buying-guide', 'how-to-verify-property-documents'],
  },

  /* ===================== RENTAL PROPERTY GUIDES (7) ===================== */
  {
    slug: 'how-to-rent-a-property',
    title: 'How to Rent a Property',
    categoryId: 'rental',
    seoTitle: 'How to Rent a Property — Practical Guide for Tenants & Landlords',
    seoDescription:
      'Follow a smooth rental checklist: budgeting monthly rent plus deposits, inspecting condition, verifying ownership, reviewing lease terms, and documenting handover.',
    intro:
      'Whether you are leasing a first apartment or placing a new tenant, following a clear written checklist prevents misunderstandings over deposits, maintenance, repairs, and move-out deductions.',
    readTimeMinutes: 5,
    sections: [
      {
        heading: 'Key Steps Before Moving In',
        paragraphs: [
          'Never skip written documentation even when renting from an acquaintance:',
        ],
        bullets: [
          'Budget total monthly housing cost: base rent + maintenance + utilities + parking.',
          'Inspect water pressure, electrical switches, appliances, and existing wall marks—record dated photos.',
          'Verify landlord ownership/authorization and society move-in rules.',
          'Sign a clear written rental/leave-and-license agreement detailing rent, escalation, deposit, lock-in, and notice period.',
        ],
      },
    ],
    keyTakeaways: [
      'Document move-in condition with timestamped photos shared by both parties.',
      'Pay rent and security deposits through traceable banking channels for clear receipts.',
      'Confirm notice-period and painting/repair deduction terms before signing.',
    ],
    faqs: [
      {
        question: 'Should I pay a booking deposit before seeing the property inside?',
        answer:
          'No—never transfer advance money before inspecting the unit physically and verifying the landlord’s identity and authority.',
      },
    ],
    relatedToolSlugs: ['security-deposit-calculator', 'rental-income-calculator'],
    relatedGuideSlugs: ['rental-agreement-basics', 'security-deposit-explained', 'tenant-and-landlord-responsibilities'],
  },
  {
    slug: 'how-to-calculate-monthly-rent',
    title: 'How to Calculate Monthly Rent',
    categoryId: 'rental',
    seoTitle: 'How to Calculate Monthly Rent — Fair Market Pricing & Budget Guide',
    seoDescription:
      'Estimate fair monthly rent using local comparable listings, property size, furnishing level, maintenance inclusion, and target tenant affordability.',
    intro:
      'Setting rent too high leaves a unit sitting empty—losing far more income than a modest discount would cost. Setting rent thoughtfully blends comparable listings with practical adjustments for condition and included charges.',
    readTimeMinutes: 4,
    sections: [
      {
        heading: 'Practical Rent-Setting Steps',
        paragraphs: [
          'Check 4–6 similar nearby active rentals and note whether quoted rent includes monthly society maintenance or parking. Adjust modestly upward for fresh condition, higher desirable floors, or quality furnishings, and modestly downward for walk-up floors or busy road noise.',
        ],
      },
      {
        heading: 'Why Overpricing Backfires',
        paragraphs: [
          'On a 20,000/month unit, asking 22,000 and staying empty for 2 extra months loses 40,000—wiping out an entire 20 months of the extra 2,000 premium.',
        ],
      },
    ],
    keyTakeaways: [
      'Benchmark comparable rentals on an identical basis (furnished vs. unfurnished, maintenance included vs. extra).',
      'Promptly filling a unit at fair rent beats extended vacancy chasing peak prices.',
      'Budget annual rent escalations transparently in writing.',
    ],
    faqs: [
      {
        question: 'Can I set rent strictly as a fixed percentage of property price?',
        answer:
          'Market rent follows tenant demand and competing supply—not the owner’s purchase price or loan EMI.',
      },
    ],
    relatedToolSlugs: ['rental-income-calculator', 'property-vacancy-loss-calculator', 'rental-yield-calculator'],
    relatedGuideSlugs: ['rental-income-calculation', 'gross-vs-net-rental-yield'],
  },
  {
    slug: 'rental-agreement-basics',
    title: 'Rental Agreement Basics',
    categoryId: 'rental',
    seoTitle: 'Rental Agreement Basics — Essential Clauses, Tenure & Registration',
    seoDescription:
      'Learn the must-have clauses inside a residential or commercial lease agreement, including rent due date, escalation, deposit refund, notice period, and repairs.',
    intro:
      'A clear written rental agreement protects both tenant and landlord by spelling out rights, timelines, and costs before any disagreement occurs.',
    readTimeMinutes: 5,
    jurisdictionNote:
      'Stamp duty and registration requirements for rental/leave-and-license agreements vary by state and lease duration (for instance, leases exceeding 11–12 months commonly trigger mandatory registration rules under applicable law).',
    sections: [
      {
        heading: 'Essential Clauses to Include',
        paragraphs: [
          'Check every item before signing:',
        ],
        bullets: [
          'Full legal names, IDs, and exact property address + included parking/appliances inventory',
          'Start date, total tenure, monthly rent amount, due date, and payment mode',
          'Security deposit amount, allowable deductions, and exact refund timeline after handover',
          'Lock-in period, early-exit terms, notice period, and annual renewal escalation rate',
          'Responsibility split for minor vs. major structural repairs, utility bills, and society fees',
        ],
      },
    ],
    keyTakeaways: [
      'Always keep a fully signed copy of the agreement plus fixture inventory.',
      'Specify exact deposit refund days post move-out.',
      'Verify local e-stamping or registration rules for your lease duration.',
    ],
    faqs: [
      {
        question: 'Why are many residential leases drafted for 11 months in India?',
        answer:
          'Shorter 11-month terms are commonly used to align with annual renewals and certain state registration thresholds—though local Model Tenancy or Leave & License rules still vary by state.',
      },
    ],
    relatedToolSlugs: ['security-deposit-calculator', 'rental-income-calculator'],
    relatedGuideSlugs: ['tenant-and-landlord-responsibilities', 'security-deposit-explained'],
  },
  {
    slug: 'security-deposit-explained',
    title: 'Security Deposit Explained',
    categoryId: 'rental',
    seoTitle: 'Security Deposit Explained — Purpose, Deductions & Refund Best Practices',
    seoDescription:
      'Understand how rental security deposits work, normal wear and tear vs. chargeable damage, legal caps where applicable, and smooth refund checklists.',
    intro:
      'A security deposit is a refundable sum held by the landlord during a lease to guard against unpaid rent, unsettled utility bills, or damage beyond ordinary wear and tear.',
    readTimeMinutes: 4,
    jurisdictionNote:
      'Customary security deposit amounts vary sharply by city and country (ranging from 1 month’s rent to several months’ rent), and some states or cities impose statutory caps.',
    sections: [
      {
        heading: 'Normal Wear & Tear vs. Actual Damage',
        paragraphs: [
          'Faded paint, minor wall scuff marks, and ordinary aging of fittings are normal wear and tear. Broken glass, damaged appliances from misuse, missing keys, or unpaid electricity/society bills are legitimately deductible with supporting receipts.',
        ],
      },
    ],
    keyTakeaways: [
      'Pay deposits via bank transfer and keep the exact sum stated in the written lease.',
      'Take entry and exit walkthrough photos together to avoid disputes.',
      'Provide itemized receipts for any legitimate deduction.',
    ],
    faqs: [
      {
        question: 'Does a security deposit earn interest?',
        answer:
          'In most jurisdictions residential deposits are interest-free unless local tenancy law or a specific lease clause states otherwise.',
      },
    ],
    relatedToolSlugs: ['security-deposit-calculator'],
    relatedGuideSlugs: ['rental-agreement-basics', 'how-to-rent-a-property'],
  },
  {
    slug: 'tenant-and-landlord-responsibilities',
    title: 'Tenant and Landlord Responsibilities',
    categoryId: 'rental',
    seoTitle: 'Tenant and Landlord Responsibilities — Repairs, Bills & Privacy',
    seoDescription:
      'Clarify standard expectations between tenants and landlords covering maintenance, structural repairs, utilities, peaceful enjoyment, and notice periods.',
    intro:
      'Most rental disputes stem from unspoken assumptions over who pays for a leaking pipe, a broken geyser, or exterior repainting. Defining responsibilities clearly promotes respectful, long-term tenancies.',
    readTimeMinutes: 4,
    sections: [
      {
        heading: 'Typical Split of Duties',
        paragraphs: [
          'Always override defaults explicitly inside the written agreement if both sides agree otherwise:',
        ],
        bullets: [
          'Landlord: Deliver habitable premises, handle major structural/roof/concealed plumbing repairs, respect tenant privacy (reasonable notice before inspections), and return refundable deposit on time.',
          'Tenant: Pay rent and assigned utilities punctually, handle minor day-to-day upkeep (bulbs, tap washers, cleanliness), avoid unauthorized structural changes, and return the unit in good condition minus normal wear.',
        ],
      },
    ],
    keyTakeaways: [
      'Report leaks or electrical hazards immediately in writing to limit damage.',
      'Keep clear receipts for pre-approved tenant-paid landlord repairs.',
      'Schedule periodic inspections politely with advance notice.',
    ],
    faqs: [
      {
        question: 'Can a landlord enter an occupied rented home unannounced?',
        answer:
          'Except in genuine emergencies (fire, burst pipe), landlords should always provide reasonable advance notice as specified in the lease or local tenancy rules.',
      },
    ],
    relatedToolSlugs: ['property-expense-calculator', 'property-management-cost-calculator'],
    relatedGuideSlugs: ['rental-agreement-basics', 'rental-property-management'],
  },
  {
    slug: 'rental-income-calculation',
    title: 'Rental Income Calculation',
    categoryId: 'rental',
    seoTitle: 'Rental Income Calculation — Gross, Effective & Net Landlord Income',
    seoDescription:
      'Calculate realistic annual rental income by adjusting gross rent for vacancy loss, operating expenses, maintenance reserves, and mortgage payments.',
    intro:
      'Multiplying monthly rent by 12 gives only your maximum theoretical gross rent—not what lands in your bank account. Calculating effective and net income gives an honest view of property performance.',
    readTimeMinutes: 4,
    sections: [
      {
        heading: 'Step-by-Step Rental Income Waterfall',
        paragraphs: [
          'Walk through each line cleanly for annual budgeting:',
        ],
        bullets: [
          'Potential Gross Rent = Monthly Rent × 12 (+ parking or ancillary income)',
          'Effective Gross Income = Potential Gross Rent − Vacancy & Collection Loss',
          'Net Operating Income (NOI) = Effective Gross Income − Operating Expenses (tax, insurance, maintenance, management)',
          'Pre-Tax Cash Flow = NOI − Annual Mortgage Payments (EMI)',
        ],
      },
    ],
    keyTakeaways: [
      'Never skip vacancy loss—even strong markets experience changeover gaps.',
      'Track receipts for tax-deductible repairs and eligible expenses with a tax professional.',
      'Review income statements annually alongside market rents.',
    ],
    faqs: [
      {
        question: 'Is a tenant’s refundable security deposit considered rental income?',
        answer:
          'No—refundable deposits are liabilities held in trust until move-out unless legitimately retained to cover arrears or damages.',
      },
    ],
    relatedToolSlugs: ['rental-income-calculator', 'rental-property-cash-flow-calculator', 'rental-occupancy-calculator'],
    relatedGuideSlugs: ['gross-vs-net-rental-yield', 'rental-yield-calculation'],
  },
  {
    slug: 'rental-property-management',
    title: 'Rental Property Management',
    categoryId: 'rental',
    seoTitle: 'Rental Property Management — Maintenance, Records & Renewal Tips',
    seoDescription:
      'Practical tips for managing rental properties efficiently: preventive maintenance, digital record-keeping, fair renewals, and evaluating management fees.',
    intro:
      'Good property management protects physical asset value, keeps reliable tenants longer, and reduces stressful emergency calls. Simple digital records and preventive maintenance pay for themselves quickly.',
    readTimeMinutes: 4,
    sections: [
      {
        heading: 'High-Impact Management Habits',
        paragraphs: [
          'Focus on steady systems rather than reactive fixes:',
        ],
        bullets: [
          'Keep a cloud folder with lease agreements, IDs, tax receipts, warranties, and annual rent ledgers.',
          'Service water heaters, AC units, plumbing seals, and terrace waterproofing proactively before peak seasons.',
          'Initiate lease renewal discussions 45–60 days before expiry to avoid abrupt vacancies.',
          'Compare management agency fees and scope carefully if delegating leasing or upkeep.',
        ],
      },
    ],
    keyTakeaways: [
      'Preventive maintenance costs far less than emergency water or electrical repairs.',
      'Clear communication builds tenant trust and lengthens average stays.',
      'Track every property expense separately to measure honest net return.',
    ],
    faqs: [
      {
        question: 'What does a typical property manager handle?',
        answer:
          'Depending on agreement, managers handle marketing, tenant screening, rent collection, routine maintenance coordination, move-in/out inspections, and lease renewals.',
      },
    ],
    relatedToolSlugs: ['property-management-cost-calculator', 'property-expense-calculator', 'property-vacancy-loss-calculator'],
    relatedGuideSlugs: ['rental-property-investment', 'tenant-and-landlord-responsibilities'],
  },
];
