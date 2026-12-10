import { useMemo, useState } from 'react';
import { Plus, Trash2 } from 'lucide-react';
import {
  CalculatorShell,
  FieldWrapper,
  INPUT_CLASS,
  ResultCardPrimary,
  ResultMetricRow,
  SELECT_CLASS,
} from './CalculatorShell';
import { clampNonNegative, formatCurrency, formatNumber, formatPercent } from '../../utils/formatters';

/* ============================================================
   TOOL 1: Property Value Calculator
   ============================================================ */
export function PropertyValueCalculator() {
  const [area, setArea] = useState('1200');
  const [unit, setUnit] = useState<'sqft' | 'sqm' | 'sqyd'>('sqft');
  const [pricePerUnit, setPricePerUnit] = useState('6500');
  const [parkingCharges, setParkingCharges] = useState('250000');
  const [plcCharges, setPlcCharges] = useState('100000');
  const [otherCharges, setOtherCharges] = useState('0');

  const areaVal = clampNonNegative(area);
  const rateVal = clampNonNegative(pricePerUnit);
  const parkingVal = clampNonNegative(parkingCharges);
  const plcVal = clampNonNegative(plcCharges);
  const otherVal = clampNonNegative(otherCharges);

  const areaInSqFt =
    unit === 'sqft' ? areaVal : unit === 'sqm' ? areaVal * 10.7639104 : areaVal * 9;
  const baseValue = areaVal * rateVal;
  const totalAdditional = parkingVal + plcVal + otherVal;
  const totalEstimatedValue = baseValue + totalAdditional;
  const effectivePerSqFt = areaInSqFt > 0 ? totalEstimatedValue / areaInSqFt : 0;

  const unitLabel = unit === 'sqft' ? 'sq ft' : unit === 'sqm' ? 'sq m' : 'sq yd';

  const summaryText = [
    'Property Value Estimate (RajPropertyBox)',
    `Area: ${formatNumber(areaVal, 2)} ${unitLabel} (${formatNumber(areaInSqFt, 2)} sq ft)`,
    `Quoted Rate: ${formatCurrency(rateVal)} per ${unitLabel}`,
    `Base Property Value: ${formatCurrency(baseValue)}`,
    `Additional Charges: ${formatCurrency(totalAdditional)}`,
    `Total Estimated Property Value: ${formatCurrency(totalEstimatedValue)}`,
    `Effective Cost per Sq Ft: ${formatCurrency(effectivePerSqFt)}`,
    'Note: Mathematical estimate only — not a formal bank or government valuation.',
  ].join('\n');

  const handleReset = () => {
    setArea('1200');
    setUnit('sqft');
    setPricePerUnit('6500');
    setParkingCharges('250000');
    setPlcCharges('100000');
    setOtherCharges('0');
  };

  return (
    <CalculatorShell
      onReset={handleReset}
      copySummaryText={summaryText}
      downloadFileName="property-value-estimate.txt"
      downloadContent={summaryText}
      disclaimer="Estimate Only: This figure is a mathematical cost estimate from your entered area, rate, and charges. It is not a certified property valuation or formal market appraisal."
      inputsPanel={
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="pv-area" label="Property Area">
              <input
                id="pv-area"
                type="number"
                min="0"
                step="any"
                value={area}
                onChange={(e) => setArea(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="pv-unit" label="Area Unit">
              <select
                id="pv-unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value as 'sqft' | 'sqm' | 'sqyd')}
                className={SELECT_CLASS}
              >
                <option value="sqft">Square Feet (sq ft)</option>
                <option value="sqm">Square Metres (sq m)</option>
                <option value="sqyd">Square Yards / Gaj (sq yd)</option>
              </select>
            </FieldWrapper>
          </div>

          <FieldWrapper id="pv-rate" label={`Price per ${unitLabel} (₹)`}>
            <input
              id="pv-rate"
              type="number"
              min="0"
              step="any"
              value={pricePerUnit}
              onChange={(e) => setPricePerUnit(e.target.value)}
              className={INPUT_CLASS}
            />
          </FieldWrapper>

          <div className="pt-2 border-t border-[#172D25]/8 dark:border-[#84A98C]/12">
            <p className="text-xs font-bold tracking-wider uppercase text-[#526B61] dark:text-[#84A98C] mb-3">
              Optional Additional Charges (₹)
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <FieldWrapper id="pv-parking" label="Parking / Club">
                <input
                  id="pv-parking"
                  type="number"
                  min="0"
                  value={parkingCharges}
                  onChange={(e) => setParkingCharges(e.target.value)}
                  className={INPUT_CLASS}
                />
              </FieldWrapper>
              <FieldWrapper id="pv-plc" label="PLC / Floor Rise">
                <input
                  id="pv-plc"
                  type="number"
                  min="0"
                  value={plcCharges}
                  onChange={(e) => setPlcCharges(e.target.value)}
                  className={INPUT_CLASS}
                />
              </FieldWrapper>
              <FieldWrapper id="pv-other" label="Other Charges">
                <input
                  id="pv-other"
                  type="number"
                  min="0"
                  value={otherCharges}
                  onChange={(e) => setOtherCharges(e.target.value)}
                  className={INPUT_CLASS}
                />
              </FieldWrapper>
            </div>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Total Estimated Property Value"
            value={formatCurrency(totalEstimatedValue)}
            subtext={`Estimated effective rate: ${formatCurrency(effectivePerSqFt)} per sq ft`}
          />
          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4">
            <ResultMetricRow label="Base Property Value" value={formatCurrency(baseValue)} />
            <ResultMetricRow label="Additional Charges" value={formatCurrency(totalAdditional)} />
            <ResultMetricRow label="Equivalent Area (sq ft)" value={`${formatNumber(areaInSqFt, 2)} sq ft`} />
            <ResultMetricRow
              label="Equivalent Area (sq m)"
              value={`${formatNumber(areaInSqFt * 0.09290304, 2)} sq m`}
            />
            <ResultMetricRow
              label="Effective Rate / sq ft"
              value={formatCurrency(effectivePerSqFt)}
              emphasize
            />
          </div>
        </div>
      }
    />
  );
}

/* ============================================================
   TOOL 2: Home Loan EMI Calculator
   ============================================================ */
interface YearlyAmortizationRow {
  year: number;
  principalPaid: number;
  interestPaid: number;
  totalPayment: number;
  closingBalance: number;
}

export function HomeLoanEmiCalculator() {
  const [loanAmount, setLoanAmount] = useState('5000000');
  const [annualRate, setAnnualRate] = useState('8.5');
  const [tenureValue, setTenureValue] = useState('20');
  const [tenureUnit, setTenureUnit] = useState<'years' | 'months'>('years');
  const [showSchedule, setShowSchedule] = useState(true);

  const principal = clampNonNegative(loanAmount);
  const rateAnnual = Math.min(clampNonNegative(annualRate), 40);
  const rawTenure = clampNonNegative(tenureValue);
  const totalMonths = Math.min(
    Math.round(tenureUnit === 'years' ? rawTenure * 12 : rawTenure),
    600
  );

  const calculation = useMemo(() => {
    if (principal <= 0 || totalMonths <= 0) {
      return {
        emi: 0,
        totalInterest: 0,
        totalPayment: 0,
        principalPercent: 0,
        interestPercent: 0,
        schedule: [] as YearlyAmortizationRow[],
      };
    }

    const monthlyRate = rateAnnual / 12 / 100;
    let emi = 0;

    if (monthlyRate === 0) {
      emi = principal / totalMonths;
    } else {
      const factor = Math.pow(1 + monthlyRate, totalMonths);
      emi = (principal * monthlyRate * factor) / (factor - 1);
    }

    let balance = principal;
    let cumulativeInterest = 0;
    const schedule: YearlyAmortizationRow[] = [];

    let yearPrincipal = 0;
    let yearInterest = 0;

    for (let month = 1; month <= totalMonths; month++) {
      const interestForMonth = balance * monthlyRate;
      let principalForMonth = emi - interestForMonth;
      if (principalForMonth > balance || month === totalMonths) {
        principalForMonth = balance;
      }
      balance = Math.max(0, balance - principalForMonth);
      yearPrincipal += principalForMonth;
      yearInterest += interestForMonth;
      cumulativeInterest += interestForMonth;

      if (month % 12 === 0 || month === totalMonths) {
        schedule.push({
          year: Math.ceil(month / 12),
          principalPaid: yearPrincipal,
          interestPaid: yearInterest,
          totalPayment: yearPrincipal + yearInterest,
          closingBalance: balance,
        });
        yearPrincipal = 0;
        yearInterest = 0;
      }
    }

    const totalPayment = principal + cumulativeInterest;
    const principalPercent = totalPayment > 0 ? (principal / totalPayment) * 100 : 0;
    const interestPercent = totalPayment > 0 ? (cumulativeInterest / totalPayment) * 100 : 0;

    return {
      emi,
      totalInterest: cumulativeInterest,
      totalPayment,
      principalPercent,
      interestPercent,
      schedule,
    };
  }, [principal, rateAnnual, totalMonths]);

  const csvSchedule = useMemo(() => {
    const header = 'Year,Principal Paid (INR),Interest Paid (INR),Total Payment (INR),Closing Balance (INR)';
    const rows = calculation.schedule.map(
      (r) =>
        `${r.year},${Math.round(r.principalPaid)},${Math.round(r.interestPaid)},${Math.round(
          r.totalPayment
        )},${Math.round(r.closingBalance)}`
    );
    return [header, ...rows].join('\n');
  }, [calculation.schedule]);

  const copySummary = [
    'Home Loan EMI Summary (RajPropertyBox)',
    `Loan Principal: ${formatCurrency(principal)}`,
    `Annual Interest Rate: ${rateAnnual.toFixed(2)}%`,
    `Tenure: ${totalMonths} months (${(totalMonths / 12).toFixed(1)} years)`,
    `Monthly EMI: ${formatCurrency(calculation.emi)}`,
    `Total Interest Payable: ${formatCurrency(calculation.totalInterest)}`,
    `Total Repayment: ${formatCurrency(calculation.totalPayment)}`,
  ].join('\n');

  const handleReset = () => {
    setLoanAmount('5000000');
    setAnnualRate('8.5');
    setTenureValue('20');
    setTenureUnit('years');
  };

  return (
    <CalculatorShell
      onReset={handleReset}
      copySummaryText={copySummary}
      downloadFileName="home-loan-amortization.csv"
      downloadContent={csvSchedule}
      downloadMimeType="text/csv;charset=utf-8"
      disclaimer="Standard Reducing-Balance Formula: Monthly EMI = [P × r × (1+r)^n] / [(1+r)^n − 1]. Rounded to nearest rupee in display; actual bank schedules may vary slightly by disbursement date and floating rate changes."
      inputsPanel={
        <div className="space-y-5">
          <FieldWrapper id="emi-principal" label="Home Loan Amount (₹)" hint="Max ₹50 Cr">
            <input
              id="emi-principal"
              type="number"
              min="0"
              step="50000"
              value={loanAmount}
              onChange={(e) => setLoanAmount(e.target.value)}
              className={INPUT_CLASS}
            />
            <input
              aria-label="Home Loan Amount Slider"
              type="range"
              min="100000"
              max="50000000"
              step="100000"
              value={Math.min(Math.max(principal, 100000), 50000000)}
              onChange={(e) => setLoanAmount(e.target.value)}
              className="w-full accent-[#064E3B] dark:accent-[#C5A059] mt-2"
            />
          </FieldWrapper>

          <FieldWrapper id="emi-rate" label="Annual Interest Rate (% p.a.)" hint="0% to 40%">
            <input
              id="emi-rate"
              type="number"
              min="0"
              max="40"
              step="0.05"
              value={annualRate}
              onChange={(e) => setAnnualRate(e.target.value)}
              className={INPUT_CLASS}
            />
            <input
              aria-label="Annual Interest Rate Slider"
              type="range"
              min="1"
              max="20"
              step="0.05"
              value={Math.min(Math.max(rateAnnual, 1), 20)}
              onChange={(e) => setAnnualRate(e.target.value)}
              className="w-full accent-[#064E3B] dark:accent-[#C5A059] mt-2"
            />
          </FieldWrapper>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="sm:col-span-2">
              <FieldWrapper id="emi-tenure" label="Loan Tenure" hint={`${totalMonths} months`}>
                <input
                  id="emi-tenure"
                  type="number"
                  min="1"
                  max={tenureUnit === 'years' ? 40 : 480}
                  value={tenureValue}
                  onChange={(e) => setTenureValue(e.target.value)}
                  className={INPUT_CLASS}
                />
              </FieldWrapper>
            </div>
            <FieldWrapper id="emi-tenure-unit" label="Tenure Unit">
              <select
                id="emi-tenure-unit"
                value={tenureUnit}
                onChange={(e) => {
                  const nextUnit = e.target.value as 'years' | 'months';
                  if (nextUnit === 'months' && tenureUnit === 'years') {
                    setTenureValue(String(Math.round(clampNonNegative(tenureValue) * 12)));
                  } else if (nextUnit === 'years' && tenureUnit === 'months') {
                    setTenureValue(String(Math.max(1, Math.round(clampNonNegative(tenureValue) / 12))));
                  }
                  setTenureUnit(nextUnit);
                }}
                className={SELECT_CLASS}
              >
                <option value="years">Years</option>
                <option value="months">Months</option>
              </select>
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Estimated Monthly EMI"
            value={formatCurrency(calculation.emi)}
            subtext={`Across ${totalMonths} monthly instalments at ${rateAnnual.toFixed(2)}% p.a.`}
          />

          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4 space-y-3">
            <div>
              <div className="flex justify-between text-xs font-semibold mb-1.5">
                <span className="text-[#064E3B] dark:text-[#84A98C]">
                  Principal ({formatPercent(calculation.principalPercent, 1)})
                </span>
                <span className="text-[#9E7830] dark:text-[#D9BA7C]">
                  Interest ({formatPercent(calculation.interestPercent, 1)})
                </span>
              </div>
              <div className="w-full h-2.5 rounded-full bg-[#172D25]/10 dark:bg-white/10 overflow-hidden flex">
                <div
                  className="bg-[#064E3B] dark:bg-[#84A98C] h-full transition-all duration-200"
                  style={{ width: `${calculation.principalPercent}%` }}
                />
                <div
                  className="bg-[#C5A059] h-full transition-all duration-200"
                  style={{ width: `${calculation.interestPercent}%` }}
                />
              </div>
            </div>

            <div className="pt-1">
              <ResultMetricRow label="Principal Amount" value={formatCurrency(principal)} />
              <ResultMetricRow label="Total Interest Payable" value={formatCurrency(calculation.totalInterest)} />
              <ResultMetricRow
                label="Total Repayment (P + I)"
                value={formatCurrency(calculation.totalPayment)}
                emphasize
              />
            </div>
          </div>
        </div>
      }
      extraContent={
        calculation.schedule.length > 0 ? (
          <div className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 overflow-hidden">
            <div className="px-5 sm:px-7 py-4 border-b border-[#172D25]/8 dark:border-[#84A98C]/12 flex items-center justify-between gap-4">
              <h2 className="text-base sm:text-lg font-bold text-[#172D25] dark:text-[#F3F7F4]">
                Year-by-Year Amortization Summary
              </h2>
              <button
                type="button"
                onClick={() => setShowSchedule((prev) => !prev)}
                className="text-xs font-semibold text-[#064E3B] dark:text-[#C5A059] hover:underline"
              >
                {showSchedule ? 'Hide Schedule' : 'Show Schedule'}
              </button>
            </div>
            {showSchedule && (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#F7F8F5] dark:bg-[#12231D] text-xs font-bold text-[#4F685E] dark:text-[#9BB3A9] uppercase tracking-wider">
                      <th className="py-3 px-4 sm:px-6">Year</th>
                      <th className="py-3 px-4 text-right">Principal Paid</th>
                      <th className="py-3 px-4 text-right">Interest Paid</th>
                      <th className="py-3 px-4 text-right">Total Paid</th>
                      <th className="py-3 px-4 sm:px-6 text-right">Closing Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#172D25]/8 dark:divide-[#84A98C]/12 text-sm">
                    {calculation.schedule.map((row) => (
                      <tr
                        key={row.year}
                        className="hover:bg-[#064E3B]/[0.02] dark:hover:bg-white/[0.02]"
                      >
                        <td className="py-3 px-4 sm:px-6 font-semibold text-[#172D25] dark:text-[#EEF3F0]">
                          Year {row.year}
                        </td>
                        <td className="py-3 px-4 text-right font-numeric text-[#172D25] dark:text-[#EEF3F0]">
                          {formatCurrency(row.principalPaid)}
                        </td>
                        <td className="py-3 px-4 text-right font-numeric text-[#8D6A27] dark:text-[#D9BA7C]">
                          {formatCurrency(row.interestPaid)}
                        </td>
                        <td className="py-3 px-4 text-right font-numeric text-[#172D25] dark:text-[#EEF3F0]">
                          {formatCurrency(row.totalPayment)}
                        </td>
                        <td className="py-3 px-4 sm:px-6 text-right font-numeric font-semibold text-[#064E3B] dark:text-[#84A98C]">
                          {formatCurrency(row.closingBalance)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : null
      }
    />
  );
}

/* ============================================================
   TOOL 16: Real Estate Brokerage Calculator
   ============================================================ */
export function RealEstateBrokerageCalculator() {
  const [propertyValue, setPropertyValue] = useState('8500000');
  const [feeMode, setFeeMode] = useState<'percentage' | 'fixed'>('percentage');
  const [brokerageRate, setBrokerageRate] = useState('1');
  const [fixedFee, setFixedFee] = useState('100000');
  const [includeTax, setIncludeTax] = useState(true);
  const [taxRate, setTaxRate] = useState('18');

  const dealValue = clampNonNegative(propertyValue);
  const ratePct = clampNonNegative(brokerageRate);
  const fixedAmt = clampNonNegative(fixedFee);
  const taxPct = includeTax ? clampNonNegative(taxRate) : 0;

  const baseBrokerage = feeMode === 'percentage' ? (dealValue * ratePct) / 100 : fixedAmt;
  const taxAmount = (baseBrokerage * taxPct) / 100;
  const totalBrokerage = baseBrokerage + taxAmount;
  const effectivePct = dealValue > 0 ? (totalBrokerage / dealValue) * 100 : 0;

  const summary = [
    'Real Estate Brokerage Estimate (RajPropertyBox)',
    `Transaction Value: ${formatCurrency(dealValue)}`,
    `Fee Type: ${feeMode === 'percentage' ? `${ratePct}% Percentage` : 'Fixed Fee'}`,
    `Base Brokerage: ${formatCurrency(baseBrokerage)}`,
    `Tax / GST (${taxPct}%): ${formatCurrency(taxAmount)}`,
    `Total Brokerage Payable: ${formatCurrency(totalBrokerage)} (${effectivePct.toFixed(2)}% of property value)`,
  ].join('\n');

  const handleReset = () => {
    setPropertyValue('8500000');
    setFeeMode('percentage');
    setBrokerageRate('1');
    setFixedFee('100000');
    setIncludeTax(true);
    setTaxRate('18');
  };

  return (
    <CalculatorShell
      onReset={handleReset}
      copySummaryText={summary}
      downloadFileName="real-estate-brokerage-estimate.txt"
      downloadContent={summary}
      disclaimer="No Universal Rate: Real estate brokerage is negotiable between client and agent. GST applies only if the agent/agency is GST-registered."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="brk-value" label="Property Transaction Value (₹)">
            <input
              id="brk-value"
              type="number"
              min="0"
              step="50000"
              value={propertyValue}
              onChange={(e) => setPropertyValue(e.target.value)}
              className={INPUT_CLASS}
            />
          </FieldWrapper>

          <div>
            <span className="block text-sm font-semibold text-[#172D25] dark:text-[#EEF3F0] mb-2">
              Brokerage Structure
            </span>
            <div className="inline-flex rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] p-1 border border-[#172D25]/10 dark:border-[#84A98C]/20">
              <button
                type="button"
                onClick={() => setFeeMode('percentage')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  feeMode === 'percentage'
                    ? 'bg-[#064E3B] text-white'
                    : 'text-[#4F685E] dark:text-[#A8BEB5]'
                }`}
              >
                Percentage (%)
              </button>
              <button
                type="button"
                onClick={() => setFeeMode('fixed')}
                className={`px-4 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  feeMode === 'fixed'
                    ? 'bg-[#064E3B] text-white'
                    : 'text-[#4F685E] dark:text-[#A8BEB5]'
                }`}
              >
                Fixed Fee (₹)
              </button>
            </div>
          </div>

          {feeMode === 'percentage' ? (
            <FieldWrapper
              id="brk-pct"
              label="Agreed Brokerage Rate (%)"
              hint="Enter your negotiated rate"
            >
              <input
                id="brk-pct"
                type="number"
                min="0"
                max="20"
                step="0.1"
                value={brokerageRate}
                onChange={(e) => setBrokerageRate(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          ) : (
            <FieldWrapper id="brk-fixed" label="Fixed Brokerage Amount (₹)">
              <input
                id="brk-fixed"
                type="number"
                min="0"
                step="1000"
                value={fixedFee}
                onChange={(e) => setFixedFee(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          )}

          <div className="pt-2 border-t border-[#172D25]/8 dark:border-[#84A98C]/12 space-y-3">
            <label className="inline-flex items-center gap-2.5 text-sm font-semibold text-[#172D25] dark:text-[#EEF3F0] cursor-pointer">
              <input
                type="checkbox"
                checked={includeTax}
                onChange={(e) => setIncludeTax(e.target.checked)}
                className="w-4 h-4 accent-[#064E3B] rounded"
              />
              Include Tax / GST on Brokerage
            </label>
            {includeTax && (
              <FieldWrapper id="brk-tax" label="Tax / GST Rate (%)" hint="Commonly 18% if GST-registered">
                <input
                  id="brk-tax"
                  type="number"
                  min="0"
                  max="50"
                  step="0.5"
                  value={taxRate}
                  onChange={(e) => setTaxRate(e.target.value)}
                  className={INPUT_CLASS}
                />
              </FieldWrapper>
            )}
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Total Estimated Brokerage"
            value={formatCurrency(totalBrokerage)}
            subtext={`Effective ${formatPercent(effectivePct, 2)} of transaction value`}
          />
          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4">
            <ResultMetricRow label="Property Transaction Value" value={formatCurrency(dealValue)} />
            <ResultMetricRow label="Base Brokerage Fee" value={formatCurrency(baseBrokerage)} />
            <ResultMetricRow
              label={`Applicable Tax (${taxPct}%)`}
              value={formatCurrency(taxAmount)}
            />
            <ResultMetricRow
              label="Total Payable"
              value={formatCurrency(totalBrokerage)}
              emphasize
            />
          </div>
        </div>
      }
    />
  );
}

/* ============================================================
   TOOL 18: Property Comparison Calculator
   ============================================================ */
interface ComparedProperty {
  id: string;
  name: string;
  price: string;
  areaSqFt: string;
  monthlyMaintenance: string;
  expectedMonthlyRent: string;
}

const DEFAULT_COMPARED_PROPERTIES: ComparedProperty[] = [
  {
    id: 'prop-1',
    name: 'Property A (2BHK Greenview)',
    price: '8200000',
    areaSqFt: '1150',
    monthlyMaintenance: '3500',
    expectedMonthlyRent: '27000',
  },
  {
    id: 'prop-2',
    name: 'Property B (2BHK Skyline)',
    price: '9400000',
    areaSqFt: '1320',
    monthlyMaintenance: '5500',
    expectedMonthlyRent: '30000',
  },
];

export function PropertyComparisonCalculator() {
  const [properties, setProperties] = useState<ComparedProperty[]>(DEFAULT_COMPARED_PROPERTIES);

  const metrics = useMemo(() => {
    return properties.map((p) => {
      const price = clampNonNegative(p.price);
      const area = clampNonNegative(p.areaSqFt);
      const maint = clampNonNegative(p.monthlyMaintenance);
      const rent = clampNonNegative(p.expectedMonthlyRent);

      const pricePerSqFt = area > 0 ? price / area : 0;
      const annualRent = rent * 12;
      const annualMaint = maint * 12;
      const netAnnualRent = annualRent - annualMaint;
      const grossYield = price > 0 ? (annualRent / price) * 100 : 0;
      const netYield = price > 0 ? (netAnnualRent / price) * 100 : 0;

      return {
        ...p,
        priceNum: price,
        areaNum: area,
        maintNum: maint,
        rentNum: rent,
        pricePerSqFt,
        annualMaint,
        netAnnualRent,
        grossYield,
        netYield,
      };
    });
  }, [properties]);

  const lowestRateId = useMemo(() => {
    const valid = metrics.filter((m) => m.pricePerSqFt > 0);
    if (valid.length === 0) return null;
    return valid.reduce((best, cur) => (cur.pricePerSqFt < best.pricePerSqFt ? cur : best)).id;
  }, [metrics]);

  const highestYieldId = useMemo(() => {
    const valid = metrics.filter((m) => m.priceNum > 0);
    if (valid.length === 0) return null;
    return valid.reduce((best, cur) => (cur.netYield > best.netYield ? cur : best)).id;
  }, [metrics]);

  const updateProperty = (id: string, field: keyof ComparedProperty, value: string) => {
    setProperties((prev) => prev.map((p) => (p.id === id ? { ...p, [field]: value } : p)));
  };

  const addProperty = () => {
    if (properties.length >= 4) return;
    const nextLetter = String.fromCharCode(65 + properties.length);
    setProperties((prev) => [
      ...prev,
      {
        id: `prop-${Date.now()}`,
        name: `Property ${nextLetter}`,
        price: '7500000',
        areaSqFt: '1050',
        monthlyMaintenance: '3000',
        expectedMonthlyRent: '24000',
      },
    ]);
  };

  const removeProperty = (id: string) => {
    if (properties.length <= 2) return;
    setProperties((prev) => prev.filter((p) => p.id !== id));
  };

  const csvContent = useMemo(() => {
    const header =
      'Property,Purchase Price (INR),Area (sq ft),Price per Sq Ft (INR),Monthly Maintenance (INR),Expected Monthly Rent (INR),Gross Yield (%),Net Yield (%)';
    const rows = metrics.map(
      (m) =>
        `"${m.name.replace(/"/g, '""')}",${m.priceNum},${m.areaNum},${Math.round(
          m.pricePerSqFt
        )},${m.maintNum},${m.rentNum},${m.grossYield.toFixed(2)},${m.netYield.toFixed(2)}`
    );
    return [header, ...rows].join('\n');
  }, [metrics]);

  const copySummary = metrics
    .map(
      (m) =>
        `${m.name}: ${formatCurrency(m.priceNum)} | ${formatNumber(m.areaNum, 0)} sq ft (${formatCurrency(
          m.pricePerSqFt
        )}/sq ft) | Gross Yield ${m.grossYield.toFixed(2)}% | Net Yield ${m.netYield.toFixed(2)}%`
    )
    .join('\n');

  return (
    <CalculatorShell
      onReset={() => setProperties(DEFAULT_COMPARED_PROPERTIES)}
      copySummaryText={copySummary}
      downloadFileName="property-comparison.csv"
      downloadContent={csvContent}
      downloadMimeType="text/csv;charset=utf-8"
      disclaimer="Use the same area definition (preferably RERA carpet area) for every property to keep price per sq ft and yield comparisons accurate."
      inputsPanel={
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-sm font-semibold text-[#172D25] dark:text-[#EEF3F0]">
              Shortlisted Properties ({properties.length}/4)
            </span>
            <button
              type="button"
              onClick={addProperty}
              disabled={properties.length >= 4}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#064E3B] text-white hover:bg-[#053E2F] disabled:opacity-45 transition-colors whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Property
            </button>
          </div>

          <div className="space-y-4">
            {properties.map((prop, index) => (
              <div
                key={prop.id}
                className="rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <input
                    aria-label={`Property ${index + 1} Name`}
                    type="text"
                    value={prop.name}
                    onChange={(e) => updateProperty(prop.id, 'name', e.target.value)}
                    className="font-semibold text-sm bg-transparent border-b border-transparent focus:border-[#064E3B] dark:focus:border-[#C5A059] focus:outline-none text-[#172D25] dark:text-[#F3F7F4] w-full max-w-xs"
                  />
                  {properties.length > 2 && (
                    <button
                      type="button"
                      onClick={() => removeProperty(prop.id)}
                      aria-label={`Remove ${prop.name}`}
                      className="p-1.5 rounded-lg text-[#647D73] hover:text-red-600 dark:hover:text-red-400 transition-colors"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <FieldWrapper id={`${prop.id}-price`} label="Price (₹)">
                    <input
                      id={`${prop.id}-price`}
                      type="number"
                      min="0"
                      value={prop.price}
                      onChange={(e) => updateProperty(prop.id, 'price', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </FieldWrapper>
                  <FieldWrapper id={`${prop.id}-area`} label="Area (sq ft)">
                    <input
                      id={`${prop.id}-area`}
                      type="number"
                      min="0"
                      value={prop.areaSqFt}
                      onChange={(e) => updateProperty(prop.id, 'areaSqFt', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </FieldWrapper>
                  <FieldWrapper id={`${prop.id}-maint`} label="Maint./mo (₹)">
                    <input
                      id={`${prop.id}-maint`}
                      type="number"
                      min="0"
                      value={prop.monthlyMaintenance}
                      onChange={(e) => updateProperty(prop.id, 'monthlyMaintenance', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </FieldWrapper>
                  <FieldWrapper id={`${prop.id}-rent`} label="Rent/mo (₹)">
                    <input
                      id={`${prop.id}-rent`}
                      type="number"
                      min="0"
                      value={prop.expectedMonthlyRent}
                      onChange={(e) => updateProperty(prop.id, 'expectedMonthlyRent', e.target.value)}
                      className={INPUT_CLASS}
                    />
                  </FieldWrapper>
                </div>
              </div>
            ))}
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Highest Net Rental Yield"
            value={
              metrics.find((m) => m.id === highestYieldId)
                ? formatPercent(metrics.find((m) => m.id === highestYieldId)!.netYield, 2)
                : '0.00%'
            }
            subtext={
              metrics.find((m) => m.id === highestYieldId)?.name ?? 'Enter valid property prices'
            }
          />
          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4">
            <ResultMetricRow
              label="Lowest Price / sq ft"
              value={
                metrics.find((m) => m.id === lowestRateId)
                  ? `${formatCurrency(metrics.find((m) => m.id === lowestRateId)!.pricePerSqFt)} (${
                      metrics.find((m) => m.id === lowestRateId)!.name
                    })`
                  : '—'
              }
              emphasize
            />
            {metrics.map((m) => (
              <ResultMetricRow
                key={m.id}
                label={m.name}
                value={`${formatCurrency(m.pricePerSqFt)}/sq ft · ${formatPercent(m.netYield, 2)}`}
              />
            ))}
          </div>
        </div>
      }
      extraContent={
        <div className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 overflow-hidden">
          <div className="px-5 sm:px-7 py-4 border-b border-[#172D25]/8 dark:border-[#84A98C]/12">
            <h2 className="text-base sm:text-lg font-bold text-[#172D25] dark:text-[#F3F7F4]">
              Side-by-Side Property Comparison Matrix
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#F7F8F5] dark:bg-[#12231D] text-xs font-bold text-[#4F685E] dark:text-[#9BB3A9] uppercase tracking-wider">
                  <th className="py-3 px-4 sm:px-6">Metric</th>
                  {metrics.map((m) => (
                    <th key={m.id} className="py-3 px-4 text-right whitespace-nowrap">
                      {m.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#172D25]/8 dark:divide-[#84A98C]/12 text-sm">
                <tr>
                  <td className="py-3 px-4 sm:px-6 font-medium text-[#4F685E] dark:text-[#A4B9B0]">Purchase Price</td>
                  {metrics.map((m) => (
                    <td key={m.id} className="py-3 px-4 text-right font-numeric font-semibold">
                      {formatCurrency(m.priceNum)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 sm:px-6 font-medium text-[#4F685E] dark:text-[#A4B9B0]">Area (sq ft)</td>
                  {metrics.map((m) => (
                    <td key={m.id} className="py-3 px-4 text-right font-numeric">
                      {formatNumber(m.areaNum, 0)} sq ft
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 sm:px-6 font-medium text-[#4F685E] dark:text-[#A4B9B0]">Price per Sq Ft</td>
                  {metrics.map((m) => (
                    <td
                      key={m.id}
                      className={`py-3 px-4 text-right font-numeric ${
                        m.id === lowestRateId
                          ? 'font-bold text-[#064E3B] dark:text-[#84A98C]'
                          : ''
                      }`}
                    >
                      {formatCurrency(m.pricePerSqFt)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 sm:px-6 font-medium text-[#4F685E] dark:text-[#A4B9B0]">Annual Maintenance</td>
                  {metrics.map((m) => (
                    <td key={m.id} className="py-3 px-4 text-right font-numeric">
                      {formatCurrency(m.annualMaint)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 sm:px-6 font-medium text-[#4F685E] dark:text-[#A4B9B0]">Expected Annual Rent</td>
                  {metrics.map((m) => (
                    <td key={m.id} className="py-3 px-4 text-right font-numeric">
                      {formatCurrency(m.rentNum * 12)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3 px-4 sm:px-6 font-medium text-[#4F685E] dark:text-[#A4B9B0]">Gross Rental Yield</td>
                  {metrics.map((m) => (
                    <td key={m.id} className="py-3 px-4 text-right font-numeric">
                      {formatPercent(m.grossYield, 2)}
                    </td>
                  ))}
                </tr>
                <tr className="bg-[#064E3B]/[0.03] dark:bg-white/[0.03]">
                  <td className="py-3 px-4 sm:px-6 font-bold text-[#172D25] dark:text-[#F3F7F4]">Net Rental Yield</td>
                  {metrics.map((m) => (
                    <td
                      key={m.id}
                      className={`py-3 px-4 text-right font-numeric font-bold ${
                        m.id === highestYieldId
                          ? 'text-[#064E3B] dark:text-[#D9BA7C]'
                          : 'text-[#172D25] dark:text-[#EEF3F0]'
                      }`}
                    >
                      {formatPercent(m.netYield, 2)}
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      }
    />
  );
}
