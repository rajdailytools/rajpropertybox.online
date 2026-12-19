import { useMemo, useState } from 'react';
import {
  CalculatorShell,
  FieldWrapper,
  INPUT_CLASS,
  ResultCardPrimary,
  ResultMetricRow,
  SELECT_CLASS,
} from './CalculatorShell';
import { useCountry } from '../../context/CountryContext';
import {
  clampNonNegative,
  formatCurrency,
  formatNumber,
  formatPercent,
  hasNegativeInput,
} from '../../utils/formatters';

/* 1. Property Value Estimator */
export function PropertyValueEstimator() {
  const { currency, selectedCountry, areaUnit } = useCountry();
  const basePrice = selectedCountry?.defaultPropertyPrice ?? 450000;
  const initArea = areaUnit === 'sqm' ? '120' : '1250';
  const initRate = Math.round(basePrice / Number(initArea));

  const [area, setArea] = useState(initArea);
  const [unit, setUnit] = useState<'sqft' | 'sqm'>(areaUnit);
  const [ratePerUnit, setRatePerUnit] = useState(String(initRate));
  const [conditionAdj, setConditionAdj] = useState('0');
  const [locationAdj, setLocationAdj] = useState('5');
  const [ageDepreciation, setAgeDepreciation] = useState('0');
  const [amenitiesValue, setAmenitiesValue] = useState('0');

  const negError = hasNegativeInput(area, ratePerUnit, ageDepreciation, amenitiesValue)
    ? 'Area, unit rate, depreciation percentage, and amenities value must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const a = clampNonNegative(area);
    const r = clampNonNegative(ratePerUnit);
    const cond = Number.isFinite(parseFloat(conditionAdj)) ? parseFloat(conditionAdj) : 0;
    const loc = Number.isFinite(parseFloat(locationAdj)) ? parseFloat(locationAdj) : 0;
    const dep = Math.min(95, clampNonNegative(ageDepreciation));
    const amen = clampNonNegative(amenitiesValue);

    const baseVal = a * r;
    const adjPct = cond + loc;
    const adjusted = Math.max(0, baseVal * (1 + adjPct / 100));
    const afterDep = adjusted * (1 - dep / 100);
    const total = afterDep + amen;
    const lowRange = total * 0.92;
    const highRange = total * 1.08;
    const effectiveRate = a > 0 ? total / a : 0;

    return { baseVal, adjPct, adjusted, depAmt: adjusted - afterDep, total, lowRange, highRange, effectiveRate };
  }, [area, ratePerUnit, conditionAdj, locationAdj, ageDepreciation, amenitiesValue]);

  const unitLabel = unit === 'sqm' ? 'sq m' : 'sq ft';

  const summary = `Property Value Estimate (${currency})\nArea: ${area} ${unitLabel}\nBase Rate: ${formatCurrency(clampNonNegative(ratePerUnit), currency)} / ${unitLabel}\nEstimated Value: ${formatCurrency(calc.total, currency)}\nIllustrative Range (+/-8%): ${formatCurrency(calc.lowRange, currency)} - ${formatCurrency(calc.highRange, currency)}\nNote: Estimate depends solely on user-entered comparable rates.`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.total}
      copySummaryText={summary}
      downloadFileName="property-value-estimate.txt"
      downloadContent={summary}
      onReset={() => {
        setArea(initArea);
        setUnit(areaUnit);
        setRatePerUnit(String(initRate));
        setConditionAdj('0');
        setLocationAdj('5');
        setAgeDepreciation('0');
        setAmenitiesValue('0');
      }}
      disclaimer="This estimator multiplies your area by a user-entered local market rate and adjustment percentages. It is not a certified appraisal or automated valuation model (AVM)."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="pve-area" label={`Property Area (${unitLabel})`}>
            <input id="pve-area" type="number" min="0" step="any" value={area} onChange={(e) => setArea(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pve-unit" label="Area Unit">
            <select id="pve-unit" value={unit} onChange={(e) => setUnit(e.target.value as 'sqft' | 'sqm')} className={SELECT_CLASS}>
              <option value="sqft">Square Feet (sq ft)</option>
              <option value="sqm">Square Metres (sq m)</option>
            </select>
          </FieldWrapper>
          <FieldWrapper id="pve-rate" label={`Market Rate per ${unitLabel} (${currency})`} hint="Enter local comparable rate">
            <input id="pve-rate" type="number" min="0" step="any" value={ratePerUnit} onChange={(e) => setRatePerUnit(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pve-cond" label="Condition Adjustment (%)" hint="-30% to +30%">
            <input id="pve-cond" type="number" min="-50" max="50" step="0.5" value={conditionAdj} onChange={(e) => setConditionAdj(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pve-loc" label="Location / Floor Premium (%)" hint="Can be negative">
            <input id="pve-loc" type="number" min="-50" max="100" step="0.5" value={locationAdj} onChange={(e) => setLocationAdj(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pve-dep" label="Age / Wear Deduction (%)">
            <input id="pve-dep" type="number" min="0" max="95" step="0.5" value={ageDepreciation} onChange={(e) => setAgeDepreciation(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="sm:col-span-2">
            <FieldWrapper id="pve-amen" label={`Parking / Upgrades / Amenities (${currency})`}>
              <input id="pve-amen" type="number" min="0" step="any" value={amenitiesValue} onChange={(e) => setAmenitiesValue(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Estimated Property Value"
            value={formatCurrency(calc.total, currency)}
            subtext={`Illustrative ±8% band: ${formatCurrency(calc.lowRange, currency)} – ${formatCurrency(calc.highRange, currency)}`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Base Value (Area × Rate)" value={formatCurrency(calc.baseVal, currency)} />
            <ResultMetricRow label={`Combined Adjustment (${formatPercent(calc.adjPct, 1)})`} value={formatCurrency(calc.adjusted - calc.baseVal, currency)} />
            <ResultMetricRow label="Age / Wear Deduction" value={`−${formatCurrency(calc.depAmt, currency)}`} />
            <ResultMetricRow label="Effective Rate" value={`${formatCurrency(calc.effectiveRate, currency)} / ${unitLabel}`} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 2. Price per Square Foot Calculator */
export function PricePerSqFtCalculator() {
  const { currency, selectedCountry } = useCountry();
  const [totalPrice, setTotalPrice] = useState(String(selectedCountry?.defaultPropertyPrice ?? 450000));
  const [areaSqFt, setAreaSqFt] = useState('1400');
  const [extraCosts, setExtraCosts] = useState('0');

  const negError = hasNegativeInput(totalPrice, areaSqFt, extraCosts)
    ? 'Price, area, and additional costs must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const p = clampNonNegative(totalPrice);
    const a = clampNonNegative(areaSqFt);
    const ex = clampNonNegative(extraCosts);
    const allIn = p + ex;
    const psf = a > 0 ? allIn / a : 0;
    const basePsf = a > 0 ? p / a : 0;
    const areaSqM = a * 0.09290304;
    const psm = areaSqM > 0 ? allIn / areaSqM : 0;
    return { allIn, psf, basePsf, areaSqM, psm };
  }, [totalPrice, areaSqFt, extraCosts]);

  const summary = `Price per Sq Ft (${currency})\nTotal All-In Price: ${formatCurrency(calc.allIn, currency)}\nArea: ${areaSqFt} sq ft (${formatNumber(calc.areaSqM, 2)} sq m)\nPrice / sq ft: ${formatCurrency(calc.psf, currency, 2)}\nEquivalent / sq m: ${formatCurrency(calc.psm, currency, 2)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.psf}
      copySummaryText={summary}
      downloadFileName="price-per-sqft.txt"
      downloadContent={summary}
      onReset={() => {
        setTotalPrice(String(selectedCountry?.defaultPropertyPrice ?? 450000));
        setAreaSqFt('1400');
        setExtraCosts('0');
      }}
      disclaimer="Compare properties using the same area definition (e.g., usable carpet area vs. gross floor area) so unit prices stay apples-to-apples."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="psf-price" label={`Property Price (${currency})`}>
            <input id="psf-price" type="number" min="0" step="any" value={totalPrice} onChange={(e) => setTotalPrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="psf-area" label="Area (Square Feet)">
            <input id="psf-area" type="number" min="0" step="any" value={areaSqFt} onChange={(e) => setAreaSqFt(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="psf-extra" label={`Optional Parking / Closing Costs (${currency})`}>
            <input id="psf-extra" type="number" min="0" step="any" value={extraCosts} onChange={(e) => setExtraCosts(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Price per Square Foot"
            value={`${formatCurrency(calc.psf, currency, 2)}`}
            subtext={`Per sq ft (all-in price: ${formatCurrency(calc.allIn, currency)})`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Base Price / sq ft" value={formatCurrency(calc.basePsf, currency, 2)} />
            <ResultMetricRow label="Equivalent Area (sq m)" value={`${formatNumber(calc.areaSqM, 2)} sq m`} />
            <ResultMetricRow label="Equivalent Price / sq m" value={formatCurrency(calc.psm, currency, 2)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 3. Price per Square Metre Calculator */
export function PricePerSqMCalculator() {
  const { currency, selectedCountry } = useCountry();
  const [totalPrice, setTotalPrice] = useState(String(selectedCountry?.defaultPropertyPrice ?? 380000));
  const [areaSqM, setAreaSqM] = useState('110');
  const [extraCosts, setExtraCosts] = useState('0');

  const negError = hasNegativeInput(totalPrice, areaSqM, extraCosts)
    ? 'Price, area, and additional costs must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const p = clampNonNegative(totalPrice);
    const a = clampNonNegative(areaSqM);
    const ex = clampNonNegative(extraCosts);
    const allIn = p + ex;
    const psm = a > 0 ? allIn / a : 0;
    const basePsm = a > 0 ? p / a : 0;
    const areaSqFt = a / 0.09290304;
    const psf = areaSqFt > 0 ? allIn / areaSqFt : 0;
    return { allIn, psm, basePsm, areaSqFt, psf };
  }, [totalPrice, areaSqM, extraCosts]);

  const summary = `Price per Sq Metre (${currency})\nTotal All-In Price: ${formatCurrency(calc.allIn, currency)}\nArea: ${areaSqM} sq m (${formatNumber(calc.areaSqFt, 2)} sq ft)\nPrice / sq m: ${formatCurrency(calc.psm, currency, 2)}\nEquivalent / sq ft: ${formatCurrency(calc.psf, currency, 2)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.psm}
      copySummaryText={summary}
      downloadFileName="price-per-sqm.txt"
      downloadContent={summary}
      onReset={() => {
        setTotalPrice(String(selectedCountry?.defaultPropertyPrice ?? 380000));
        setAreaSqM('110');
        setExtraCosts('0');
      }}
      disclaimer="Ensure comparable listings use the same floor-area standard (net internal area vs. gross external area)."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="psm-price" label={`Property Price (${currency})`}>
            <input id="psm-price" type="number" min="0" step="any" value={totalPrice} onChange={(e) => setTotalPrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="psm-area" label="Area (Square Metres)">
            <input id="psm-area" type="number" min="0" step="any" value={areaSqM} onChange={(e) => setAreaSqM(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="psm-extra" label={`Optional Parking / Closing Costs (${currency})`}>
            <input id="psm-extra" type="number" min="0" step="any" value={extraCosts} onChange={(e) => setExtraCosts(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Price per Square Metre"
            value={formatCurrency(calc.psm, currency, 2)}
            subtext={`Per sq m (all-in price: ${formatCurrency(calc.allIn, currency)})`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Base Price / sq m" value={formatCurrency(calc.basePsm, currency, 2)} />
            <ResultMetricRow label="Equivalent Area (sq ft)" value={`${formatNumber(calc.areaSqFt, 2)} sq ft`} />
            <ResultMetricRow label="Equivalent Price / sq ft" value={formatCurrency(calc.psf, currency, 2)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 4. Property Appreciation Calculator */
export function PropertyAppreciationCalculator() {
  const { currency, selectedCountry } = useCountry();
  const [purchasePrice, setPurchasePrice] = useState(String(selectedCountry?.defaultPropertyPrice ?? 400000));
  const [annualGrowth, setAnnualGrowth] = useState('4.5');
  const [years, setYears] = useState('10');
  const [inflationRate, setInflationRate] = useState('2.5');

  const negError = hasNegativeInput(purchasePrice, years, inflationRate)
    ? 'Purchase price, holding period, and inflation must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const p = clampNonNegative(purchasePrice);
    const g = Number.isFinite(parseFloat(annualGrowth)) ? parseFloat(annualGrowth) / 100 : 0;
    const n = Math.min(100, clampNonNegative(years));
    const inf = clampNonNegative(inflationRate) / 100;

    const futureValue = p * Math.pow(Math.max(0, 1 + g), n);
    const totalGain = futureValue - p;
    const pctGain = p > 0 ? (totalGain / p) * 100 : 0;
    const realValue = inf >= 0 ? futureValue / Math.pow(1 + inf, n) : futureValue;
    const rows = Array.from({ length: Math.min(15, Math.ceil(n)) }, (_, i) => {
      const y = i + 1;
      const val = p * Math.pow(Math.max(0, 1 + g), y);
      return { year: y, value: val, gain: val - p };
    });
    return { futureValue, totalGain, pctGain, realValue, rows };
  }, [purchasePrice, annualGrowth, years, inflationRate]);

  const summary = `Property Appreciation Projection (${currency})\nCurrent Price: ${formatCurrency(clampNonNegative(purchasePrice), currency)}\nAnnual Rate: ${annualGrowth}% | Years: ${years}\nProjected Value: ${formatCurrency(calc.futureValue, currency)}\nTotal Nominal Gain: ${formatCurrency(calc.totalGain, currency)} (${formatPercent(calc.pctGain, 1)})\nInflation-Adjusted (Real): ${formatCurrency(calc.realValue, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.futureValue}
      copySummaryText={summary}
      downloadFileName="property-appreciation.txt"
      downloadContent={summary}
      onReset={() => {
        setPurchasePrice(String(selectedCountry?.defaultPropertyPrice ?? 400000));
        setAnnualGrowth('4.5');
        setYears('10');
        setInflationRate('2.5');
      }}
      disclaimer="Annual growth rates are purely hypothetical user inputs. Real estate values fluctuate and appreciation is never guaranteed."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="app-price" label={`Current / Purchase Price (${currency})`}>
            <input id="app-price" type="number" min="0" step="any" value={purchasePrice} onChange={(e) => setPurchasePrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="app-rate" label="Assumed Annual Growth (%)" hint="Hypothetical">
            <input id="app-rate" type="number" min="-30" max="30" step="0.1" value={annualGrowth} onChange={(e) => setAnnualGrowth(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="app-years" label="Holding Period (Years)">
            <input id="app-years" type="number" min="0" max="100" step="1" value={years} onChange={(e) => setYears(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="app-inf" label="Assumed Inflation Rate (%)">
            <input id="app-inf" type="number" min="0" max="30" step="0.1" value={inflationRate} onChange={(e) => setInflationRate(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Projected Future Value"
            value={formatCurrency(calc.futureValue, currency)}
            accent={calc.totalGain >= 0 ? 'green' : 'blue'}
            subtext={`Nominal gain: ${formatCurrency(calc.totalGain, currency)} (${formatPercent(calc.pctGain, 1)})`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Inflation-Adjusted Value" value={formatCurrency(calc.realValue, currency)} emphasize />
            <ResultMetricRow label="Real Purchasing Power Change" value={formatCurrency(calc.realValue - clampNonNegative(purchasePrice), currency)} />
            <ResultMetricRow label="Compounding Horizon" value={`${years || 0} years`} />
          </div>
        </div>
      }
      extraContent={
        calc.rows.length > 0 && (
          <div className="rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-5 sm:p-6 overflow-x-auto">
            <h3 className="text-base font-bold text-[#1E293B] dark:text-[#F8FAFC] mb-4">Year-by-Year Growth Projection (First {calc.rows.length} Years)</h3>
            <table className="w-full text-sm text-left min-w-[420px]">
              <thead>
                <tr className="border-b border-[#1E293B]/10 dark:border-[#60A5FA]/15 text-xs uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  <th className="py-2.5 pr-4">Year</th>
                  <th className="py-2.5 pr-4 text-right">Projected Value</th>
                  <th className="py-2.5 text-right">Cumulative Gain</th>
                </tr>
              </thead>
              <tbody>
                {calc.rows.map((r) => (
                  <tr key={r.year} className="border-b border-[#1E293B]/6 dark:border-[#60A5FA]/10">
                    <td className="py-2.5 pr-4 font-medium text-[#1E293B] dark:text-[#E2E8F0]">Year {r.year}</td>
                    <td className="py-2.5 pr-4 text-right font-numeric text-[#1E293B] dark:text-[#E2E8F0]">{formatCurrency(r.value, currency)}</td>
                    <td className="py-2.5 text-right font-numeric text-[#15803D] dark:text-[#4ADE80]">{formatCurrency(r.gain, currency)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )
      }
    />
  );
}

/* 5. Property Depreciation Calculator */
export function PropertyDepreciationCalculator() {
  const { currency, selectedCountry } = useCountry();
  const [buildingCost, setBuildingCost] = useState(String(Math.round((selectedCountry?.defaultPropertyPrice ?? 400000) * 0.7)));
  const [salvageValue, setSalvageValue] = useState('0');
  const [usefulLife, setUsefulLife] = useState('30');
  const [method, setMethod] = useState<'straight' | 'declining'>('straight');
  const [decliningRate, setDecliningRate] = useState('5');
  const [elapsedYears, setElapsedYears] = useState('5');

  const negError = hasNegativeInput(buildingCost, salvageValue, usefulLife, decliningRate, elapsedYears)
    ? 'Cost, salvage value, useful life, rate, and elapsed years must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const cost = clampNonNegative(buildingCost);
    const salvage = Math.min(cost, clampNonNegative(salvageValue));
    const life = Math.max(1, clampNonNegative(usefulLife));
    const elapsed = Math.min(life, clampNonNegative(elapsedYears));
    const dRate = Math.min(100, clampNonNegative(decliningRate)) / 100;

    if (method === 'straight') {
      const annualDep = (cost - salvage) / life;
      const accumulated = Math.min(cost - salvage, annualDep * elapsed);
      const bookValue = Math.max(salvage, cost - accumulated);
      return { annualDep, accumulated, bookValue, firstYearDep: annualDep };
    }
    const bookValue = Math.max(salvage, cost * Math.pow(1 - dRate, elapsed));
    const accumulated = Math.max(0, cost - bookValue);
    const firstYearDep = Math.min(cost - salvage, cost * dRate);
    const nextYearDep = Math.max(0, bookValue - Math.max(salvage, bookValue * (1 - dRate)));
    return { annualDep: nextYearDep, accumulated, bookValue, firstYearDep };
  }, [buildingCost, salvageValue, usefulLife, method, decliningRate, elapsedYears]);

  const summary = `Property Depreciation (${currency})\nMethod: ${method === 'straight' ? 'Straight-Line' : 'Declining Balance'}\nDepreciable Building Cost: ${formatCurrency(clampNonNegative(buildingCost), currency)}\nAccumulated Depreciation (${elapsedYears} yrs): ${formatCurrency(calc.accumulated, currency)}\nEstimated Book Value: ${formatCurrency(calc.bookValue, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.bookValue}
      copySummaryText={summary}
      downloadFileName="property-depreciation.txt"
      downloadContent={summary}
      onReset={() => {
        setBuildingCost(String(Math.round((selectedCountry?.defaultPropertyPrice ?? 400000) * 0.7)));
        setSalvageValue('0');
        setUsefulLife('30');
        setMethod('straight');
        setDecliningRate('5');
        setElapsedYears('5');
      }}
      disclaimer="Illustrative accounting math only (excludes land value, which generally does not depreciate). Tax depreciation schedules vary by jurisdiction; consult a qualified accountant."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="dep-cost" label={`Building Value (${currency})`} hint="Exclude land">
            <input id="dep-cost" type="number" min="0" step="any" value={buildingCost} onChange={(e) => setBuildingCost(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="dep-salvage" label={`Salvage / Residual Value (${currency})`}>
            <input id="dep-salvage" type="number" min="0" step="any" value={salvageValue} onChange={(e) => setSalvageValue(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="dep-method" label="Depreciation Method">
            <select id="dep-method" value={method} onChange={(e) => setMethod(e.target.value as 'straight' | 'declining')} className={SELECT_CLASS}>
              <option value="straight">Straight-Line</option>
              <option value="declining">Declining Balance</option>
            </select>
          </FieldWrapper>
          {method === 'straight' ? (
            <FieldWrapper id="dep-life" label="Useful Life (Years)">
              <input id="dep-life" type="number" min="1" max="100" step="1" value={usefulLife} onChange={(e) => setUsefulLife(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          ) : (
            <FieldWrapper id="dep-rate" label="Annual Declining Rate (%)">
              <input id="dep-rate" type="number" min="0" max="100" step="0.5" value={decliningRate} onChange={(e) => setDecliningRate(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          )}
          <FieldWrapper id="dep-elapsed" label="Years Elapsed">
            <input id="dep-elapsed" type="number" min="0" max="100" step="1" value={elapsedYears} onChange={(e) => setElapsedYears(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Remaining Book Value"
            value={formatCurrency(calc.bookValue, currency)}
            subtext={`After ${elapsedYears || 0} years of depreciation`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="First-Year Depreciation" value={formatCurrency(calc.firstYearDep, currency)} />
            <ResultMetricRow label={method === 'straight' ? 'Annual Depreciation' : 'Next-Year Depreciation'} value={formatCurrency(calc.annualDep, currency)} />
            <ResultMetricRow label="Accumulated Depreciation" value={formatCurrency(calc.accumulated, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 6. Property Resale Value Estimator */
export function PropertyResaleValueEstimator() {
  const { currency, selectedCountry } = useCountry();
  const [purchasePrice, setPurchasePrice] = useState(String(selectedCountry?.defaultPropertyPrice ?? 450000));
  const [holdingYears, setHoldingYears] = useState('7');
  const [annualGrowth, setAnnualGrowth] = useState('4');
  const [renovations, setRenovations] = useState('15000');
  const [sellingCostPct, setSellingCostPct] = useState('3');
  const [remainingLoan, setRemainingLoan] = useState('0');

  const negError = hasNegativeInput(purchasePrice, holdingYears, renovations, sellingCostPct, remainingLoan)
    ? 'Monetary amounts, holding years, and selling cost percentage must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const p = clampNonNegative(purchasePrice);
    const n = Math.min(80, clampNonNegative(holdingYears));
    const g = Number.isFinite(parseFloat(annualGrowth)) ? parseFloat(annualGrowth) / 100 : 0;
    const reno = clampNonNegative(renovations);
    const sellPct = Math.min(50, clampNonNegative(sellingCostPct)) / 100;
    const loan = clampNonNegative(remainingLoan);

    const grossResale = (p + reno * 0.65) * Math.pow(Math.max(0, 1 + g), n);
    const sellingCosts = grossResale * sellPct;
    const netSalePrice = grossResale - sellingCosts;
    const netCashProceeds = netSalePrice - loan;
    const netProfit = netSalePrice - (p + reno);
    return { grossResale, sellingCosts, netSalePrice, netCashProceeds, netProfit };
  }, [purchasePrice, holdingYears, annualGrowth, renovations, sellingCostPct, remainingLoan]);

  const summary = `Property Resale Estimate (${currency})\nProjected Gross Resale: ${formatCurrency(calc.grossResale, currency)}\nSelling Costs: ${formatCurrency(calc.sellingCosts, currency)}\nNet Sale Proceeds (Before Loan): ${formatCurrency(calc.netSalePrice, currency)}\nEstimated Cash After Loan Payoff: ${formatCurrency(calc.netCashProceeds, currency)}\nIllustrative Net Profit/Loss (Excl. Tax): ${formatCurrency(calc.netProfit, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.netCashProceeds}
      copySummaryText={summary}
      downloadFileName="property-resale-estimate.txt"
      downloadContent={summary}
      onReset={() => {
        setPurchasePrice(String(selectedCountry?.defaultPropertyPrice ?? 450000));
        setHoldingYears('7');
        setAnnualGrowth('4');
        setRenovations('15000');
        setSellingCostPct('3');
        setRemainingLoan('0');
      }}
      disclaimer="Resale estimates exclude capital gains taxes and assume 65% value recovery on user-entered renovations as an illustrative convention. Market prices are not guaranteed."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="res-price" label={`Purchase Price (${currency})`}>
            <input id="res-price" type="number" min="0" step="any" value={purchasePrice} onChange={(e) => setPurchasePrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="res-years" label="Planned Holding Period (Years)">
            <input id="res-years" type="number" min="0" max="80" step="1" value={holdingYears} onChange={(e) => setHoldingYears(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="res-growth" label="Assumed Annual Growth (%)">
            <input id="res-growth" type="number" min="-20" max="25" step="0.1" value={annualGrowth} onChange={(e) => setAnnualGrowth(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="res-reno" label={`Renovation Cost (${currency})`}>
            <input id="res-reno" type="number" min="0" step="any" value={renovations} onChange={(e) => setRenovations(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="res-sell" label="Selling / Agent Cost (%)" hint="Manual input">
            <input id="res-sell" type="number" min="0" max="50" step="0.1" value={sellingCostPct} onChange={(e) => setSellingCostPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="res-loan" label={`Remaining Loan Payoff (${currency})`}>
            <input id="res-loan" type="number" min="0" step="any" value={remainingLoan} onChange={(e) => setRemainingLoan(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Estimated Net Proceeds"
            value={formatCurrency(calc.netCashProceeds, currency)}
            accent={calc.netProfit >= 0 ? 'green' : 'blue'}
            subtext="After user-entered selling costs & loan payoff"
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Projected Gross Resale" value={formatCurrency(calc.grossResale, currency)} />
            <ResultMetricRow label="Selling / Brokerage Costs" value={`−${formatCurrency(calc.sellingCosts, currency)}`} />
            <ResultMetricRow label="Net Sale Before Loan" value={formatCurrency(calc.netSalePrice, currency)} />
            <ResultMetricRow label="Net Gain vs. Cost (Excl. Tax)" value={formatCurrency(calc.netProfit, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 7. Property Comparison Calculator */
export function PropertyComparisonCalculator() {
  const { currency, selectedCountry, areaUnit } = useCountry();
  const basePrice = selectedCountry?.defaultPropertyPrice ?? 450000;
  const baseRent = selectedCountry?.defaultMonthlyRent ?? 2200;

  const [nameA, setNameA] = useState('Property A');
  const [priceA, setPriceA] = useState(String(basePrice));
  const [areaA, setAreaA] = useState(areaUnit === 'sqm' ? '110' : '1200');
  const [rentA, setRentA] = useState(String(baseRent));
  const [expA, setExpA] = useState(String(Math.round(baseRent * 2.5)));

  const [nameB, setNameB] = useState('Property B');
  const [priceB, setPriceB] = useState(String(Math.round(basePrice * 1.15)));
  const [areaB, setAreaB] = useState(areaUnit === 'sqm' ? '135' : '1450');
  const [rentB, setRentB] = useState(String(Math.round(baseRent * 1.2)));
  const [expB, setExpB] = useState(String(Math.round(baseRent * 3)));

  const negError = hasNegativeInput(priceA, areaA, rentA, expA, priceB, areaB, rentB, expB)
    ? 'All prices, areas, rents, and annual expenses must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const compute = (pRaw: string, aRaw: string, rRaw: string, eRaw: string) => {
      const p = clampNonNegative(pRaw);
      const a = clampNonNegative(aRaw);
      const annualRent = clampNonNegative(rRaw) * 12;
      const annualExp = clampNonNegative(eRaw);
      const noi = annualRent - annualExp;
      return {
        price: p,
        unitPrice: a > 0 ? p / a : 0,
        grossYield: p > 0 ? (annualRent / p) * 100 : 0,
        netYield: p > 0 ? (noi / p) * 100 : 0,
        noi,
      };
    };
    const a = compute(priceA, areaA, rentA, expA);
    const b = compute(priceB, areaB, rentB, expB);
    const higherNet = a.netYield > b.netYield ? nameA : b.netYield > a.netYield ? nameB : 'Tie';
    const lowerUnit =
      a.unitPrice > 0 && b.unitPrice > 0
        ? a.unitPrice < b.unitPrice
          ? nameA
          : b.unitPrice < a.unitPrice
            ? nameB
            : 'Tie'
        : '—';
    return { a, b, higherNet, lowerUnit };
  }, [priceA, areaA, rentA, expA, priceB, areaB, rentB, expB, nameA, nameB]);

  const unitLabel = areaUnit === 'sqm' ? 'sq m' : 'sq ft';
  const summary = `Property Comparison (${currency})\n${nameA}: ${formatCurrency(calc.a.price, currency)} | ${formatCurrency(calc.a.unitPrice, currency)}/${unitLabel} | Net Yield ${formatPercent(calc.a.netYield, 2)}\n${nameB}: ${formatCurrency(calc.b.price, currency)} | ${formatCurrency(calc.b.unitPrice, currency)}/${unitLabel} | Net Yield ${formatPercent(calc.b.netYield, 2)}\nHigher Net Yield: ${calc.higherNet} | Lower Unit Price: ${calc.lowerUnit}`;

  return (
    <CalculatorShell
      validationError={negError}
      copySummaryText={summary}
      downloadFileName="property-comparison.txt"
      downloadContent={summary}
      onReset={() => {
        setNameA('Property A'); setPriceA(String(basePrice)); setAreaA(areaUnit === 'sqm' ? '110' : '1200'); setRentA(String(baseRent)); setExpA(String(Math.round(baseRent * 2.5)));
        setNameB('Property B'); setPriceB(String(Math.round(basePrice * 1.15))); setAreaB(areaUnit === 'sqm' ? '135' : '1450'); setRentB(String(Math.round(baseRent * 1.2))); setExpB(String(Math.round(baseRent * 3)));
      }}
      disclaimer="Quantitative comparison omits qualitative factors such as neighborhood growth, structural condition, legal title, and personal lifestyle fit."
      inputsPanel={
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl p-4 bg-[#F5F7FC] dark:bg-[#0E172A] border border-[#1E3A8A]/15 space-y-3">
            <input aria-label="Property A label" value={nameA} onChange={(e) => setNameA(e.target.value)} className="w-full font-bold text-sm text-[#1E3A8A] dark:text-[#60A5FA] bg-transparent border-b border-[#1E3A8A]/20 pb-1 focus:outline-none" />
            <FieldWrapper id="cmp-pa" label={`Price (${currency})`}>
              <input id="cmp-pa" type="number" min="0" value={priceA} onChange={(e) => setPriceA(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
            <FieldWrapper id="cmp-aa" label={`Area (${unitLabel})`}>
              <input id="cmp-aa" type="number" min="0" value={areaA} onChange={(e) => setAreaA(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
            <FieldWrapper id="cmp-ra" label={`Monthly Rent (${currency})`}>
              <input id="cmp-ra" type="number" min="0" value={rentA} onChange={(e) => setRentA(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
            <FieldWrapper id="cmp-ea" label={`Annual Expenses (${currency})`}>
              <input id="cmp-ea" type="number" min="0" value={expA} onChange={(e) => setExpA(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
          <div className="rounded-xl p-4 bg-[#F5F7FC] dark:bg-[#0E172A] border border-[#D4A017]/30 space-y-3">
            <input aria-label="Property B label" value={nameB} onChange={(e) => setNameB(e.target.value)} className="w-full font-bold text-sm text-[#B45309] dark:text-[#D4A017] bg-transparent border-b border-[#D4A017]/30 pb-1 focus:outline-none" />
            <FieldWrapper id="cmp-pb" label={`Price (${currency})`}>
              <input id="cmp-pb" type="number" min="0" value={priceB} onChange={(e) => setPriceB(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
            <FieldWrapper id="cmp-ab" label={`Area (${unitLabel})`}>
              <input id="cmp-ab" type="number" min="0" value={areaB} onChange={(e) => setAreaB(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
            <FieldWrapper id="cmp-rb" label={`Monthly Rent (${currency})`}>
              <input id="cmp-rb" type="number" min="0" value={rentB} onChange={(e) => setRentB(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
            <FieldWrapper id="cmp-eb" label={`Annual Expenses (${currency})`}>
              <input id="cmp-eb" type="number" min="0" value={expB} onChange={(e) => setExpB(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Higher Net Rental Yield"
            value={calc.higherNet}
            accent="green"
            subtext={`Lower price per ${unitLabel}: ${calc.lowerUnit}`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-4 py-3 overflow-x-auto">
            <table className="w-full text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#1E293B]/10 dark:border-[#60A5FA]/15 text-[#64748B] dark:text-[#94A3B8]">
                  <th className="py-2 text-left">Metric</th>
                  <th className="py-2 text-right">{nameA}</th>
                  <th className="py-2 text-right">{nameB}</th>
                </tr>
              </thead>
              <tbody className="font-numeric">
                <tr className="border-b border-[#1E293B]/6 dark:border-[#60A5FA]/10">
                  <td className="py-2 font-sans text-[#475569] dark:text-[#94A3B8]">Price/{unitLabel}</td>
                  <td className="py-2 text-right">{formatCurrency(calc.a.unitPrice, currency)}</td>
                  <td className="py-2 text-right">{formatCurrency(calc.b.unitPrice, currency)}</td>
                </tr>
                <tr className="border-b border-[#1E293B]/6 dark:border-[#60A5FA]/10">
                  <td className="py-2 font-sans text-[#475569] dark:text-[#94A3B8]">Gross Yield</td>
                  <td className="py-2 text-right">{formatPercent(calc.a.grossYield, 2)}</td>
                  <td className="py-2 text-right">{formatPercent(calc.b.grossYield, 2)}</td>
                </tr>
                <tr className="border-b border-[#1E293B]/6 dark:border-[#60A5FA]/10">
                  <td className="py-2 font-sans text-[#475569] dark:text-[#94A3B8]">Net Yield</td>
                  <td className="py-2 text-right font-bold text-[#1E3A8A] dark:text-[#D4A017]">{formatPercent(calc.a.netYield, 2)}</td>
                  <td className="py-2 text-right font-bold text-[#1E3A8A] dark:text-[#D4A017]">{formatPercent(calc.b.netYield, 2)}</td>
                </tr>
                <tr>
                  <td className="py-2 font-sans text-[#475569] dark:text-[#94A3B8]">Annual NOI</td>
                  <td className="py-2 text-right">{formatCurrency(calc.a.noi, currency)}</td>
                  <td className="py-2 text-right">{formatCurrency(calc.b.noi, currency)}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
    />
  );
}

/* 8. Property Investment ROI Calculator */
export function PropertyInvestmentRoiCalculator() {
  const { currency, selectedCountry } = useCountry();
  const basePrice = selectedCountry?.defaultPropertyPrice ?? 400000;
  const [purchasePrice, setPurchasePrice] = useState(String(basePrice));
  const [closingAndRenovation, setClosingAndRenovation] = useState(String(Math.round(basePrice * 0.05)));
  const [holdingYears, setHoldingYears] = useState('5');
  const [annualNetRent, setAnnualNetRent] = useState(String(Math.round((selectedCountry?.defaultMonthlyRent ?? 2000) * 9.5)));
  const [exitPrice, setExitPrice] = useState(String(Math.round(basePrice * 1.25)));
  const [sellingCostPct, setSellingCostPct] = useState('3');

  const negError = hasNegativeInput(purchasePrice, closingAndRenovation, holdingYears, exitPrice, sellingCostPct)
    ? 'Purchase cost, closing/renovation, holding period, exit value, and selling costs must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const invested = clampNonNegative(purchasePrice) + clampNonNegative(closingAndRenovation);
    const n = Math.max(0.5, clampNonNegative(holdingYears));
    const netRentTotal = (Number.isFinite(parseFloat(annualNetRent)) ? parseFloat(annualNetRent) : 0) * n;
    const grossExit = clampNonNegative(exitPrice);
    const sellCost = grossExit * (Math.min(50, clampNonNegative(sellingCostPct)) / 100);
    const netExit = grossExit - sellCost;
    const totalProfit = netExit + netRentTotal - invested;
    const totalRoi = invested > 0 ? (totalProfit / invested) * 100 : 0;
    const endEquity = invested + totalProfit;
    const cagr = invested > 0 && endEquity > 0 ? (Math.pow(endEquity / invested, 1 / n) - 1) * 100 : 0;
    return { invested, netRentTotal, sellCost, netExit, totalProfit, totalRoi, cagr };
  }, [purchasePrice, closingAndRenovation, holdingYears, annualNetRent, exitPrice, sellingCostPct]);

  const summary = `Property Investment ROI (${currency})\nTotal Cash Invested: ${formatCurrency(calc.invested, currency)}\nNet Profit/Loss: ${formatCurrency(calc.totalProfit, currency)}\nTotal ROI: ${formatPercent(calc.totalRoi, 2)}\nAnnualized Return (CAGR): ${formatPercent(calc.cagr, 2)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.totalProfit}
      copySummaryText={summary}
      downloadFileName="property-investment-roi.txt"
      downloadContent={summary}
      onReset={() => {
        setPurchasePrice(String(basePrice));
        setClosingAndRenovation(String(Math.round(basePrice * 0.05)));
        setHoldingYears('5');
        setAnnualNetRent(String(Math.round((selectedCountry?.defaultMonthlyRent ?? 2000) * 9.5)));
        setExitPrice(String(Math.round(basePrice * 1.25)));
        setSellingCostPct('3');
      }}
      disclaimer="All-cash ROI model (excludes mortgage leverage, income tax, and capital gains tax). Past or projected returns are never guaranteed."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="roi-p" label={`Purchase Price (${currency})`}>
            <input id="roi-p" type="number" min="0" value={purchasePrice} onChange={(e) => setPurchasePrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="roi-c" label={`Closing & Renovation (${currency})`}>
            <input id="roi-c" type="number" min="0" value={closingAndRenovation} onChange={(e) => setClosingAndRenovation(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="roi-y" label="Holding Period (Years)">
            <input id="roi-y" type="number" min="0.5" max="80" step="0.5" value={holdingYears} onChange={(e) => setHoldingYears(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="roi-r" label={`Annual Net Rental Income (${currency})`}>
            <input id="roi-r" type="number" step="any" value={annualNetRent} onChange={(e) => setAnnualNetRent(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="roi-e" label={`Assumed Sale / Exit Price (${currency})`}>
            <input id="roi-e" type="number" min="0" value={exitPrice} onChange={(e) => setExitPrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="roi-s" label="Selling Costs (%)">
            <input id="roi-s" type="number" min="0" max="50" step="0.1" value={sellingCostPct} onChange={(e) => setSellingCostPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Total Property ROI"
            value={formatPercent(calc.totalRoi, 2)}
            accent={calc.totalProfit >= 0 ? 'green' : 'blue'}
            subtext={`Annualized (CAGR): ${formatPercent(calc.cagr, 2)}`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Total Cash Invested" value={formatCurrency(calc.invested, currency)} />
            <ResultMetricRow label="Total Net Rental Income" value={formatCurrency(calc.netRentTotal, currency)} />
            <ResultMetricRow label="Net Sale Proceeds" value={formatCurrency(calc.netExit, currency)} />
            <ResultMetricRow label="Total Net Profit / Loss" value={formatCurrency(calc.totalProfit, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}
