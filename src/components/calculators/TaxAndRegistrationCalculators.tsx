import { useState } from 'react';
import {
  CalculatorShell,
  FieldWrapper,
  INPUT_CLASS,
  ResultCardPrimary,
  ResultMetricRow,
  SELECT_CLASS,
} from './CalculatorShell';
import { clampNonNegative, formatCurrency, formatPercent } from '../../utils/formatters';

/* ============================================================
   TOOL 3: Property Registration Cost Calculator
   ============================================================ */
interface RegistrationStatePreset {
  id: string;
  label: string;
  ratePercent: number;
  maxCap: number | null;
  sourceNote: string;
}

const REGISTRATION_PRESETS: RegistrationStatePreset[] = [
  {
    id: 'custom',
    label: 'Custom / Manual Rate (User-Provided Estimate)',
    ratePercent: 1.0,
    maxCap: null,
    sourceNote: 'User-entered custom registration fee rate.',
  },
  {
    id: 'maharashtra',
    label: 'Maharashtra — Reference Preset (1%, cap ₹30,000 above ₹30L)',
    ratePercent: 1.0,
    maxCap: 30000,
    sourceNote: 'Reference: IGR Maharashtra Registration Fee Schedule (verify current notification).',
  },
  {
    id: 'delhi',
    label: 'Delhi — Reference Preset (1% standard deed)',
    ratePercent: 1.0,
    maxCap: null,
    sourceNote: 'Reference: Revenue Dept. NCT Delhi (plus pasting/scanning charges; verify latest schedule).',
  },
  {
    id: 'karnataka',
    label: 'Karnataka — Reference Preset (1% standard sale deed)',
    ratePercent: 1.0,
    maxCap: null,
    sourceNote: 'Reference: Department of Stamps & Registration, Karnataka (Kaveri portal).',
  },
  {
    id: 'uttar-pradesh',
    label: 'Uttar Pradesh — Reference Preset (1% standard sale deed)',
    ratePercent: 1.0,
    maxCap: null,
    sourceNote: 'Reference: IGRSUP Uttar Pradesh Registration Fee Table (verify applicable rebates).',
  },
  {
    id: 'tamil-nadu',
    label: 'Tamil Nadu — Reference Preset (2% sale deed reference)',
    ratePercent: 2.0,
    maxCap: null,
    sourceNote: 'Reference: TNREGINET Tamil Nadu Registration Schedule (verify latest GO revisions).',
  },
];

export function PropertyRegistrationCostCalculator() {
  const [propertyValue, setPropertyValue] = useState('7500000');
  const [selectedState, setSelectedState] = useState('maharashtra');
  const [manualRate, setManualRate] = useState('1.0');
  const [manualCap, setManualCap] = useState('');
  const [legalCharges, setLegalCharges] = useState('10000');
  const [filingCharges, setFilingCharges] = useState('5000');

  const preset =
    REGISTRATION_PRESETS.find((p) => p.id === selectedState) ?? REGISTRATION_PRESETS[0];
  const isManual = selectedState === 'custom';

  const propVal = clampNonNegative(propertyValue);
  const effectiveRate = isManual ? clampNonNegative(manualRate) : preset.ratePercent;
  const activeCap = isManual
    ? manualCap.trim() === ''
      ? null
      : clampNonNegative(manualCap)
    : preset.maxCap;

  const rawFee = (propVal * effectiveRate) / 100;
  const registrationFee = activeCap !== null && activeCap > 0 ? Math.min(rawFee, activeCap) : rawFee;
  const capApplied = activeCap !== null && activeCap > 0 && rawFee > activeCap;

  const legalVal = clampNonNegative(legalCharges);
  const filingVal = clampNonNegative(filingCharges);
  const totalCost = registrationFee + legalVal + filingVal;
  const effectiveTotalPct = propVal > 0 ? (totalCost / propVal) * 100 : 0;

  const summary = [
    'Property Registration Cost Estimate (RajPropertyBox)',
    `Mode: ${preset.label}`,
    `Property Value: ${formatCurrency(propVal)}`,
    `Registration Rate Applied: ${effectiveRate.toFixed(2)}%${capApplied ? ` (capped at ${formatCurrency(activeCap!)})` : ''}`,
    `Estimated Registration Fee: ${formatCurrency(registrationFee)}`,
    `Legal & Drafting Charges: ${formatCurrency(legalVal)}`,
    `E-Filing / Scanning / Other: ${formatCurrency(filingVal)}`,
    `Total Estimated Cost: ${formatCurrency(totalCost)}`,
    `Basis: ${preset.sourceNote}`,
  ].join('\n');

  const handleReset = () => {
    setPropertyValue('7500000');
    setSelectedState('maharashtra');
    setManualRate('1.0');
    setManualCap('');
    setLegalCharges('10000');
    setFilingCharges('5000');
  };

  return (
    <CalculatorShell
      onReset={handleReset}
      copySummaryText={summary}
      downloadFileName="property-registration-estimate.txt"
      downloadContent={summary}
      disclaimer={`${preset.sourceNote} Statutory registration fees vary by state and deed type and are subject to official revision; verify exact payable fees on your state IGR portal before e-challan payment.`}
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper
            id="reg-val"
            label="Property Value / Circle Value (₹)"
            hint="Use whichever is higher"
          >
            <input
              id="reg-val"
              type="number"
              min="0"
              step="50000"
              value={propertyValue}
              onChange={(e) => setPropertyValue(e.target.value)}
              className={INPUT_CLASS}
            />
          </FieldWrapper>

          <FieldWrapper id="reg-state" label="State Reference or Manual Rate">
            <select
              id="reg-state"
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className={SELECT_CLASS}
            >
              {REGISTRATION_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </FieldWrapper>

          {isManual && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] p-4 border border-[#172D25]/10 dark:border-[#84A98C]/15">
              <FieldWrapper id="reg-custom-rate" label="Manual Registration Rate (%)">
                <input
                  id="reg-custom-rate"
                  type="number"
                  min="0"
                  max="15"
                  step="0.1"
                  value={manualRate}
                  onChange={(e) => setManualRate(e.target.value)}
                  className={INPUT_CLASS}
                />
              </FieldWrapper>
              <FieldWrapper id="reg-custom-cap" label="Optional Statutory Cap (₹)" hint="Leave blank if none">
                <input
                  id="reg-custom-cap"
                  type="number"
                  min="0"
                  placeholder="No cap"
                  value={manualCap}
                  onChange={(e) => setManualCap(e.target.value)}
                  className={INPUT_CLASS}
                />
              </FieldWrapper>
            </div>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="reg-legal" label="Legal / Deed Drafting Charges (₹)">
              <input
                id="reg-legal"
                type="number"
                min="0"
                step="1000"
                value={legalCharges}
                onChange={(e) => setLegalCharges(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="reg-filing" label="Scanning / E-Filing / Mutation (₹)">
              <input
                id="reg-filing"
                type="number"
                min="0"
                step="500"
                value={filingCharges}
                onChange={(e) => setFilingCharges(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label={isManual ? 'User-Provided Registration Estimate' : 'Estimated Registration Cost'}
            value={formatCurrency(totalCost)}
            subtext={`Total equals ${formatPercent(effectiveTotalPct, 2)} of property value${
              capApplied ? ' (state fee cap applied)' : ''
            }`}
          />
          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4">
            <ResultMetricRow label="Registration Rate Applied" value={formatPercent(effectiveRate, 2)} />
            <ResultMetricRow label="Estimated Registration Fee" value={formatCurrency(registrationFee)} />
            <ResultMetricRow label="Legal & Drafting Charges" value={formatCurrency(legalVal)} />
            <ResultMetricRow label="Filing & Other Charges" value={formatCurrency(filingVal)} />
            <ResultMetricRow label="Total Estimated Cost" value={formatCurrency(totalCost)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* ============================================================
   TOOL 4: Stamp Duty Calculator
   ============================================================ */
interface StampDutyPreset {
  id: string;
  label: string;
  rates: {
    male: number;
    female: number;
    joint: number;
  };
  cessDefault: number;
  source: string;
}

const STAMP_DUTY_PRESETS: StampDutyPreset[] = [
  {
    id: 'custom',
    label: 'Custom / Manual Rate Entry (Recommended for Exact Local Rate)',
    rates: { male: 6.0, female: 5.0, joint: 5.5 },
    cessDefault: 0,
    source: 'User-provided rate estimate (verify against your local Sub-Registrar / IGR portal).',
  },
  {
    id: 'delhi',
    label: 'Delhi — Municipal Reference (Male 6% / Female 4% / Joint 5%)',
    rates: { male: 6.0, female: 4.0, joint: 5.0 },
    cessDefault: 0,
    source: 'Reference: Delhi Stamp Act & MCD Transfer Duty baseline (verify current NCT Delhi schedule).',
  },
  {
    id: 'maharashtra-mumbai',
    label: 'Maharashtra (Urban Metro Reference: Male 6% / Female 5%)',
    rates: { male: 5.0, female: 4.0, joint: 5.0 },
    cessDefault: 1.0,
    source: 'Reference: IGR Maharashtra baseline + 1% Metro Cess where applicable (verify local municipal notification).',
  },
  {
    id: 'uttar-pradesh',
    label: 'Uttar Pradesh — Reference (7% baseline; verify women rebate cap)',
    rates: { male: 7.0, female: 6.0, joint: 6.5 },
    cessDefault: 0,
    source: 'Reference: IGRSUP Uttar Pradesh baseline (note: UP female concession may be capped on value slabs; verify latest GO).',
  },
  {
    id: 'karnataka',
    label: 'Karnataka — Reference (>₹45L slab: 5% + surcharge/cess)',
    rates: { male: 5.0, female: 5.0, joint: 5.0 },
    cessDefault: 0.6,
    source: 'Reference: Karnataka Stamp Act baseline for >₹45L properties (surcharge/cess varies by local body; verify Kaveri portal).',
  },
  {
    id: 'tamil-nadu',
    label: 'Tamil Nadu — Reference (7% conveyance deed baseline)',
    rates: { male: 7.0, female: 7.0, joint: 7.0 },
    cessDefault: 0,
    source: 'Reference: TNREGINET Tamil Nadu conveyance stamp duty baseline (verify latest state notification).',
  },
];

export function StampDutyCalculator() {
  const [propertyValue, setPropertyValue] = useState('8000000');
  const [stateId, setStateId] = useState('custom');
  const [propertyCategory, setPropertyCategory] = useState<'residential' | 'commercial' | 'plot'>('residential');
  const [buyerCategory, setBuyerCategory] = useState<'male' | 'female' | 'joint'>('female');
  const [manualRate, setManualRate] = useState('5.0');
  const [cessRate, setCessRate] = useState('0');

  const preset = STAMP_DUTY_PRESETS.find((p) => p.id === stateId) ?? STAMP_DUTY_PRESETS[0];
  const isManual = stateId === 'custom';

  const propVal = clampNonNegative(propertyValue);
  const baseRate = isManual ? clampNonNegative(manualRate) : preset.rates[buyerCategory];
  const cessPct = isManual ? clampNonNegative(cessRate) : preset.cessDefault;

  const baseDuty = (propVal * baseRate) / 100;
  const cessAmount = (propVal * cessPct) / 100;
  const totalDuty = baseDuty + cessAmount;
  const effectivePct = baseRate + cessPct;

  const summary = [
    'Stamp Duty Estimate (RajPropertyBox)',
    `Schedule: ${preset.label}`,
    `Property Category: ${propertyCategory} | Buyer Category: ${buyerCategory}`,
    `Property Value: ${formatCurrency(propVal)}`,
    `Stamp Duty Rate: ${baseRate.toFixed(2)}%${cessPct > 0 ? ` + ${cessPct.toFixed(2)}% local cess/surcharge` : ''}`,
    `Base Stamp Duty: ${formatCurrency(baseDuty)}`,
    `Local Cess / Surcharge: ${formatCurrency(cessAmount)}`,
    `Estimated Total Stamp Duty: ${formatCurrency(totalDuty)}`,
    `Source / Basis: ${preset.source}`,
  ].join('\n');

  const handleReset = () => {
    setPropertyValue('8000000');
    setStateId('custom');
    setPropertyCategory('residential');
    setBuyerCategory('female');
    setManualRate('5.0');
    setCessRate('0');
  };

  return (
    <CalculatorShell
      onReset={handleReset}
      copySummaryText={summary}
      downloadFileName="stamp-duty-estimate.txt"
      downloadContent={summary}
      disclaimer={`${preset.source} Commercial properties, gram panchayat vs. municipal limits, and slab caps may alter actual duty. Confirm current rates on your official state IGR website before payment.`}
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper
            id="sd-val"
            label="Property Value / Ready Reckoner Value (₹)"
            hint="Whichever is higher"
          >
            <input
              id="sd-val"
              type="number"
              min="0"
              step="50000"
              value={propertyValue}
              onChange={(e) => setPropertyValue(e.target.value)}
              className={INPUT_CLASS}
            />
          </FieldWrapper>

          <FieldWrapper id="sd-state" label="State Reference or Manual Mode">
            <select
              id="sd-state"
              value={stateId}
              onChange={(e) => setStateId(e.target.value)}
              className={SELECT_CLASS}
            >
              {STAMP_DUTY_PRESETS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </select>
          </FieldWrapper>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="sd-prop-cat" label="Property Category">
              <select
                id="sd-prop-cat"
                value={propertyCategory}
                onChange={(e) =>
                  setPropertyCategory(e.target.value as 'residential' | 'commercial' | 'plot')
                }
                className={SELECT_CLASS}
              >
                <option value="residential">Residential Flat / House</option>
                <option value="commercial">Commercial Office / Shop</option>
                <option value="plot">Residential / Land Plot</option>
              </select>
            </FieldWrapper>
            <FieldWrapper id="sd-buyer-cat" label="Buyer Category">
              <select
                id="sd-buyer-cat"
                value={buyerCategory}
                onChange={(e) => setBuyerCategory(e.target.value as 'male' | 'female' | 'joint')}
                className={SELECT_CLASS}
              >
                <option value="male">Male Buyer</option>
                <option value="female">Female Buyer</option>
                <option value="joint">Joint Ownership (Male + Female)</option>
              </select>
            </FieldWrapper>
          </div>

          {isManual && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] p-4 border border-[#172D25]/10 dark:border-[#84A98C]/15">
              <FieldWrapper id="sd-manual-rate" label="Your Local Stamp Duty Rate (%)">
                <input
                  id="sd-manual-rate"
                  type="number"
                  min="0"
                  max="20"
                  step="0.1"
                  value={manualRate}
                  onChange={(e) => setManualRate(e.target.value)}
                  className={INPUT_CLASS}
                />
              </FieldWrapper>
              <FieldWrapper id="sd-cess" label="Metro / Local Cess (%)" hint="Optional">
                <input
                  id="sd-cess"
                  type="number"
                  min="0"
                  max="5"
                  step="0.1"
                  value={cessRate}
                  onChange={(e) => setCessRate(e.target.value)}
                  className={INPUT_CLASS}
                />
              </FieldWrapper>
            </div>
          )}
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label={isManual ? 'User-Entered Stamp Duty Estimate' : 'Estimated Stamp Duty'}
            value={formatCurrency(totalDuty)}
            subtext={`Effective duty rate: ${formatPercent(effectivePct, 2)} (${buyerCategory} · ${propertyCategory})`}
          />
          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4">
            <ResultMetricRow label="Base Stamp Duty Rate" value={formatPercent(baseRate, 2)} />
            <ResultMetricRow label="Base Stamp Duty Amount" value={formatCurrency(baseDuty)} />
            <ResultMetricRow
              label={`Local / Metro Cess (${cessPct.toFixed(2)}%)`}
              value={formatCurrency(cessAmount)}
            />
            <ResultMetricRow
              label="Total Estimated Stamp Duty"
              value={formatCurrency(totalDuty)}
              emphasize
            />
          </div>
        </div>
      }
    />
  );
}

/* ============================================================
   TOOL 5: Property Tax Calculator
   ============================================================ */
export function PropertyTaxCalculator() {
  const [location, setLocation] = useState('Municipal Corporation Area');
  const [propertyType, setPropertyType] = useState<'self-occupied' | 'rented' | 'commercial'>('self-occupied');
  const [method, setMethod] = useState<'uav' | 'direct'>('uav');
  const [areaSqFt, setAreaSqFt] = useState('1200');
  const [baseUav, setBaseUav] = useState('30');
  const [ageFactor, setAgeFactor] = useState('0.9');
  const [taxRatePct, setTaxRatePct] = useState('12');
  const [directRatePerSqFt, setDirectRatePerSqFt] = useState('3.5');

  const occupancyMultiplier =
    propertyType === 'self-occupied' ? 1.0 : propertyType === 'rented' ? 1.5 : 2.5;

  const area = clampNonNegative(areaSqFt);
  const uav = clampNonNegative(baseUav);
  const age = Math.min(Math.max(clampNonNegative(ageFactor), 0.1), 1.5);
  const taxPct = clampNonNegative(taxRatePct);
  const directRate = clampNonNegative(directRatePerSqFt);

  const annualValue = area * uav * occupancyMultiplier * age;
  const annualTax =
    method === 'uav' ? (annualValue * taxPct) / 100 : area * directRate * occupancyMultiplier;
  const monthlyEquivalent = annualTax / 12;

  const summary = [
    'Estimated Municipal Property Tax (RajPropertyBox)',
    `Location: ${location || 'Not specified'}`,
    `Property Type: ${propertyType} (Occupancy factor: ${occupancyMultiplier}x)`,
    `Area: ${area} sq ft`,
    `Method: ${method === 'uav' ? 'Unit Area Value (UAV)' : 'Direct Rate per Sq Ft'}`,
    `Estimated Annual Property Tax: ${formatCurrency(annualTax)}`,
    `Monthly Equivalent: ${formatCurrency(monthlyEquivalent)}`,
    'Note: Local municipal rules, rebates, and surcharges vary by city.',
  ].join('\n');

  const handleReset = () => {
    setLocation('Municipal Corporation Area');
    setPropertyType('self-occupied');
    setMethod('uav');
    setAreaSqFt('1200');
    setBaseUav('30');
    setAgeFactor('0.9');
    setTaxRatePct('12');
    setDirectRatePerSqFt('3.5');
  };

  return (
    <CalculatorShell
      onReset={handleReset}
      copySummaryText={summary}
      downloadFileName="property-tax-estimate.txt"
      downloadContent={summary}
      disclaimer="Local Municipal Rules Vary: Municipal corporations use different formulas (UAV, Capital Value, or Annual Rental Value) with distinct zone categories, rebates, and cesses. Enter figures from your municipal notice for closest accuracy."
      inputsPanel={
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="pt-loc" label="City / Municipality Label">
              <input
                id="pt-loc"
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                placeholder="e.g., Pune, Bengaluru, Lucknow"
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="pt-type" label="Property Usage Type">
              <select
                id="pt-type"
                value={propertyType}
                onChange={(e) =>
                  setPropertyType(e.target.value as 'self-occupied' | 'rented' | 'commercial')
                }
                className={SELECT_CLASS}
              >
                <option value="self-occupied">Residential — Self-Occupied (1.0x)</option>
                <option value="rented">Residential — Rented Out (1.5x)</option>
                <option value="commercial">Commercial / Office / Shop (2.5x)</option>
              </select>
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="pt-area" label="Built-up / Covered Area (sq ft)">
              <input
                id="pt-area"
                type="number"
                min="0"
                value={areaSqFt}
                onChange={(e) => setAreaSqFt(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="pt-method" label="Assessment Method">
              <select
                id="pt-method"
                value={method}
                onChange={(e) => setMethod(e.target.value as 'uav' | 'direct')}
                className={SELECT_CLASS}
              >
                <option value="uav">Unit Area Value (UAV Formula)</option>
                <option value="direct">Direct Annual Rate per Sq Ft</option>
              </select>
            </FieldWrapper>
          </div>

          {method === 'uav' ? (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FieldWrapper id="pt-uav" label="Base UAV (₹/sq ft)">
                <input
                  id="pt-uav"
                  type="number"
                  min="0"
                  step="1"
                  value={baseUav}
                  onChange={(e) => setBaseUav(e.target.value)}
                  className={INPUT_CLASS}
                />
              </FieldWrapper>
              <FieldWrapper id="pt-age" label="Age Factor" hint="0.5 – 1.0">
                <input
                  id="pt-age"
                  type="number"
                  min="0.1"
                  max="1.5"
                  step="0.05"
                  value={ageFactor}
                  onChange={(e) => setAgeFactor(e.target.value)}
                  className={INPUT_CLASS}
                />
              </FieldWrapper>
              <FieldWrapper id="pt-taxpct" label="Municipal Tax Rate (%)">
                <input
                  id="pt-taxpct"
                  type="number"
                  min="0"
                  max="40"
                  step="0.5"
                  value={taxRatePct}
                  onChange={(e) => setTaxRatePct(e.target.value)}
                  className={INPUT_CLASS}
                />
              </FieldWrapper>
            </div>
          ) : (
            <FieldWrapper
              id="pt-direct"
              label="Base Annual Tax Rate per Sq Ft (₹)"
              hint="Adjusted by usage factor"
            >
              <input
                id="pt-direct"
                type="number"
                min="0"
                step="0.1"
                value={directRatePerSqFt}
                onChange={(e) => setDirectRatePerSqFt(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          )}
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Estimated Annual Property Tax"
            value={formatCurrency(annualTax)}
            subtext={`Monthly equivalent: ${formatCurrency(monthlyEquivalent)} · ${location || 'Local Municipality'}`}
          />
          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4">
            <ResultMetricRow label="Occupancy / Usage Factor" value={`${occupancyMultiplier.toFixed(1)}×`} />
            {method === 'uav' && (
              <ResultMetricRow label="Assessed Annual Value" value={formatCurrency(annualValue)} />
            )}
            <ResultMetricRow
              label="Effective Tax per Sq Ft / Yr"
              value={area > 0 ? formatCurrency(annualTax / area, 'INR', 2) : '₹0.00'}
            />
            <ResultMetricRow
              label="Estimated Annual Tax"
              value={formatCurrency(annualTax)}
              emphasize
            />
          </div>
        </div>
      }
    />
  );
}
