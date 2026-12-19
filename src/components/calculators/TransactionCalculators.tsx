import { useMemo, useState } from 'react';
import {
  CalculatorShell,
  FieldWrapper,
  INPUT_CLASS,
  ResultCardPrimary,
  ResultMetricRow,
} from './CalculatorShell';
import { useCountry } from '../../context/CountryContext';
import {
  clampNonNegative,
  computeMonthlyPayment,
  formatCurrency,
  formatNumber,
  formatPercent,
  hasNegativeInput,
} from '../../utils/formatters';

/* 1. Property Registration Cost Estimator */
export function PropertyRegistrationCostEstimator() {
  const { currency, selectedCountry } = useCountry();
  const [propertyValue, setPropertyValue] = useState(String(selectedCountry?.defaultPropertyPrice ?? 450000));
  const [registrationFeePct, setRegistrationFeePct] = useState('1');
  const [legalFeeFlat, setLegalFeeFlat] = useState('0');
  const [notaryTitleFees, setNotaryTitleFees] = useState('0');
  const [miscFees, setMiscFees] = useState('0');

  const negError = hasNegativeInput(propertyValue, registrationFeePct, legalFeeFlat, notaryTitleFees, miscFees)
    ? 'All values and rates must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const val = clampNonNegative(propertyValue);
    const regFee = val * (Math.min(50, clampNonNegative(registrationFeePct)) / 100);
    const legal = clampNonNegative(legalFeeFlat);
    const notary = clampNonNegative(notaryTitleFees);
    const misc = clampNonNegative(miscFees);
    const total = regFee + legal + notary + misc;
    const pctOfValue = val > 0 ? (total / val) * 100 : 0;
    return { val, regFee, legal, notary, misc, total, pctOfValue };
  }, [propertyValue, registrationFeePct, legalFeeFlat, notaryTitleFees, miscFees]);

  const summary = `Registration Cost Estimate (${currency})\nProperty Value: ${formatCurrency(calc.val, currency)}\nRegistration Fee (${registrationFeePct}%): ${formatCurrency(calc.regFee, currency)}\nTotal Estimated Cost: ${formatCurrency(calc.total, currency)} (${formatPercent(calc.pctOfValue, 2)} of value)\nNote: User-entered rates only.`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.total}
      copySummaryText={summary}
      downloadFileName="property-registration-cost.txt"
      downloadContent={summary}
      onReset={() => {
        setPropertyValue(String(selectedCountry?.defaultPropertyPrice ?? 450000));
        setRegistrationFeePct('1'); setLegalFeeFlat('0'); setNotaryTitleFees('0'); setMiscFees('0');
      }}
      disclaimer={
        selectedCountry?.taxDisclosure ??
        'Registration fees, notary charges, and deed costs differ by country, state, and city. Enter the exact official percentage or flat fee from your local land registry.'
      }
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="reg-val" label={`Property Value / Deed Basis (${currency})`}>
            <input id="reg-val" type="number" min="0" value={propertyValue} onChange={(e) => setPropertyValue(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="reg-pct" label="Registration Fee Rate (%)" hint="Manual local rate">
            <input id="reg-pct" type="number" min="0" max="50" step="0.1" value={registrationFeePct} onChange={(e) => setRegistrationFeePct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="reg-leg" label={`Legal / Conveyancing Fee (${currency})`}>
            <input id="reg-leg" type="number" min="0" value={legalFeeFlat} onChange={(e) => setLegalFeeFlat(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="reg-not" label={`Notary / Title / Filing Fee (${currency})`}>
            <input id="reg-not" type="number" min="0" value={notaryTitleFees} onChange={(e) => setNotaryTitleFees(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="sm:col-span-2">
            <FieldWrapper id="reg-misc" label={`Other Fixed Charges (${currency})`}>
              <input id="reg-misc" type="number" min="0" value={miscFees} onChange={(e) => setMiscFees(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Total Registration Cost"
            value={formatCurrency(calc.total, currency)}
            subtext={`Equals ${formatPercent(calc.pctOfValue, 2)} of property value`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Percentage Registration Fee" value={formatCurrency(calc.regFee, currency)} />
            <ResultMetricRow label="Legal / Conveyancing" value={formatCurrency(calc.legal, currency)} />
            <ResultMetricRow label="Notary / Title / Filing" value={formatCurrency(calc.notary, currency)} />
            <ResultMetricRow label="Other Fixed Charges" value={formatCurrency(calc.misc, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 2. Stamp Duty Calculator (Manual Rates Only) */
export function StampDutyCalculator() {
  const { currency, selectedCountry } = useCountry();
  const [propertyValue, setPropertyValue] = useState(String(selectedCountry?.defaultPropertyPrice ?? 450000));
  const [dutyRatePct, setDutyRatePct] = useState('0');
  const [surchargePct, setSurchargePct] = useState('0');
  const [rebateFlat, setRebateFlat] = useState('0');

  const negError = hasNegativeInput(propertyValue, dutyRatePct, surchargePct, rebateFlat)
    ? 'All stamp duty inputs must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const val = clampNonNegative(propertyValue);
    const baseDuty = val * (Math.min(50, clampNonNegative(dutyRatePct)) / 100);
    const surcharge = val * (Math.min(50, clampNonNegative(surchargePct)) / 100);
    const rebate = clampNonNegative(rebateFlat);
    const netDuty = Math.max(0, baseDuty + surcharge - rebate);
    const effectiveRate = val > 0 ? (netDuty / val) * 100 : 0;
    return { val, baseDuty, surcharge, rebate, netDuty, effectiveRate };
  }, [propertyValue, dutyRatePct, surchargePct, rebateFlat]);

  const summary = `Stamp / Transfer Duty Estimate (${currency})\nProperty Value: ${formatCurrency(calc.val, currency)}\nDuty Rate: ${dutyRatePct}% + Surcharge ${surchargePct}%\nRebate/Concession: ${formatCurrency(calc.rebate, currency)}\nEstimated Net Duty: ${formatCurrency(calc.netDuty, currency)} (Effective ${formatPercent(calc.effectiveRate, 2)})`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.netDuty}
      copySummaryText={summary}
      downloadFileName="stamp-duty-estimate.txt"
      downloadContent={summary}
      onReset={() => {
        setPropertyValue(String(selectedCountry?.defaultPropertyPrice ?? 450000));
        setDutyRatePct('0'); setSurchargePct('0'); setRebateFlat('0');
      }}
      disclaimer={
        selectedCountry?.taxDisclosure ??
        'NO pre-loaded government tax rates are built in. Stamp duty / transfer tax brackets and exemptions vary by jurisdiction and change frequently. Enter your official applicable rate manually.'
      }
      inputsPanel={
        <div className="space-y-4">
          <div className="rounded-xl p-3.5 bg-[#FEF3C7]/60 dark:bg-[#78350F]/25 border border-[#D4A017]/40 text-xs text-[#78350F] dark:text-[#FDE68A]">
            To prevent outdated or inaccurate tax figures, enter the exact stamp/transfer duty percentage published by your local tax authority.
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="sdty-v" label={`Property Value (${currency})`}>
              <input id="sdty-v" type="number" min="0" value={propertyValue} onChange={(e) => setPropertyValue(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
            <FieldWrapper id="sdty-r" label="Stamp / Transfer Duty Rate (%)" hint="Required manual rate">
              <input id="sdty-r" type="number" min="0" max="50" step="0.05" value={dutyRatePct} onChange={(e) => setDutyRatePct(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
            <FieldWrapper id="sdty-s" label="Additional Surcharge / Cess (%)" hint="Optional">
              <input id="sdty-s" type="number" min="0" max="50" step="0.05" value={surchargePct} onChange={(e) => setSurchargePct(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
            <FieldWrapper id="sdty-reb" label={`Concession / Rebate (${currency})`} hint="Flat deduction">
              <input id="sdty-reb" type="number" min="0" value={rebateFlat} onChange={(e) => setRebateFlat(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Estimated Net Duty"
            value={formatCurrency(calc.netDuty, currency)}
            subtext={`Effective rate: ${formatPercent(calc.effectiveRate, 2)}`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Base Duty" value={formatCurrency(calc.baseDuty, currency)} />
            <ResultMetricRow label="Surcharge / Cess" value={formatCurrency(calc.surcharge, currency)} />
            <ResultMetricRow label="Less Concession / Rebate" value={`−${formatCurrency(calc.rebate, currency)}`} />
            <ResultMetricRow label="Total Buyer Outlay (Price + Duty)" value={formatCurrency(calc.val + calc.netDuty, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 3. Real Estate Investment Calculator (Leveraged Multi-Year) */
export function RealEstateInvestmentCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defPrice = selectedCountry?.defaultPropertyPrice ?? 450000;
  const defRent = selectedCountry?.defaultMonthlyRent ?? 2200;

  const [purchasePrice, setPurchasePrice] = useState(String(defPrice));
  const [downPct, setDownPct] = useState('25');
  const [closingPct, setClosingPct] = useState('3');
  const [loanRate, setLoanRate] = useState(String(selectedCountry?.defaultLoanRate ?? 6));
  const [loanYears, setLoanYears] = useState('25');
  const [monthlyRent, setMonthlyRent] = useState(String(defRent));
  const [opExPct, setOpExPct] = useState('25');
  const [annualGrowth, setAnnualGrowth] = useState('3.5');
  const [holdYears, setHoldYears] = useState('7');

  const negError = hasNegativeInput(purchasePrice, downPct, closingPct, loanRate, loanYears, monthlyRent, opExPct, holdYears)
    ? 'Investment inputs (except growth rate) must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const p = clampNonNegative(purchasePrice);
    const down = p * (Math.min(100, clampNonNegative(downPct)) / 100);
    const closing = p * (Math.min(30, clampNonNegative(closingPct)) / 100);
    const cashInvested = down + closing;
    const loan = Math.max(0, p - down);
    const rAnn = clampNonNegative(loanRate);
    const rMon = rAnn / 12 / 100;
    const totalLoanMonths = Math.max(12, Math.round(clampNonNegative(loanYears) * 12));
    const emi = computeMonthlyPayment(loan, rAnn, totalLoanMonths);

    const holdYrs = Math.min(40, Math.max(1, Math.round(clampNonNegative(holdYears))));
    const holdMonths = holdYrs * 12;
    const annualNoi = clampNonNegative(monthlyRent) * 12 * (1 - Math.min(100, clampNonNegative(opExPct)) / 100);
    const annualDebt = emi * 12;
    const annualCf = annualNoi - annualDebt;

    let balance = loan;
    for (let m = 0; m < Math.min(holdMonths, totalLoanMonths); m += 1) {
      const interest = balance * rMon;
      const prin = Math.min(balance, emi - interest);
      balance = Math.max(0, balance - prin);
    }

    const g = Number.isFinite(parseFloat(annualGrowth)) ? parseFloat(annualGrowth) / 100 : 0;
    const exitValue = p * Math.pow(Math.max(0, 1 + g), holdYrs);
    const netSaleProceeds = exitValue * 0.96 - balance;
    const totalCashFlow = annualCf * holdYrs;
    const totalProfit = netSaleProceeds + totalCashFlow - cashInvested;
    const totalRoi = cashInvested > 0 ? (totalProfit / cashInvested) * 100 : 0;
    const capRate = p > 0 ? (annualNoi / p) * 100 : 0;
    const coc = cashInvested > 0 ? (annualCf / cashInvested) * 100 : 0;

    return { cashInvested, emi, annualNoi, annualCf, capRate, coc, exitValue, balance, totalProfit, totalRoi };
  }, [purchasePrice, downPct, closingPct, loanRate, loanYears, monthlyRent, opExPct, annualGrowth, holdYears]);

  const summary = `Real Estate Investment Model (${currency})\nCash Invested: ${formatCurrency(calc.cashInvested, currency)}\nCap Rate: ${formatPercent(calc.capRate, 2)} | Cash-on-Cash: ${formatPercent(calc.coc, 2)}\nTotal Leveraged Profit (${holdYears} yrs): ${formatCurrency(calc.totalProfit, currency)}\nTotal Equity ROI: ${formatPercent(calc.totalRoi, 2)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.totalProfit}
      copySummaryText={summary}
      downloadFileName="real-estate-investment.txt"
      downloadContent={summary}
      onReset={() => {
        setPurchasePrice(String(defPrice)); setDownPct('25'); setClosingPct('3');
        setLoanRate(String(selectedCountry?.defaultLoanRate ?? 6)); setLoanYears('25');
        setMonthlyRent(String(defRent)); setOpExPct('25'); setAnnualGrowth('3.5'); setHoldYears('7');
      }}
      disclaimer="Hypothetical leveraged investment projection (assumes 4% selling cost at exit; excludes income/capital gains taxes). Real estate carries market and liquidity risk."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="rei-p" label={`Purchase Price (${currency})`}>
            <input id="rei-p" type="number" min="0" value={purchasePrice} onChange={(e) => setPurchasePrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="rei-d" label="Down Payment (%)">
            <input id="rei-d" type="number" min="0" max="100" value={downPct} onChange={(e) => setDownPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="rei-c" label="Closing Costs (%)">
            <input id="rei-c" type="number" min="0" max="30" step="0.25" value={closingPct} onChange={(e) => setClosingPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="rei-lr" label="Loan Interest Rate (%)">
            <input id="rei-lr" type="number" min="0" max="40" step="0.1" value={loanRate} onChange={(e) => setLoanRate(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="rei-ly" label="Loan Term (Years)">
            <input id="rei-ly" type="number" min="1" max="40" value={loanYears} onChange={(e) => setLoanYears(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="rei-r" label={`Monthly Gross Rent (${currency})`}>
            <input id="rei-r" type="number" min="0" value={monthlyRent} onChange={(e) => setMonthlyRent(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="rei-op" label="Operating Expenses + Vacancy (%)">
            <input id="rei-op" type="number" min="0" max="90" value={opExPct} onChange={(e) => setOpExPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="rei-g" label="Assumed Annual Growth (%)">
            <input id="rei-g" type="number" min="-15" max="20" step="0.1" value={annualGrowth} onChange={(e) => setAnnualGrowth(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="sm:col-span-2">
            <FieldWrapper id="rei-h" label="Holding Period (Years)">
              <input id="rei-h" type="number" min="1" max="40" value={holdYears} onChange={(e) => setHoldYears(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label={`Total Equity ROI (${holdYears || 0} yrs)`}
            value={formatPercent(calc.totalRoi, 2)}
            accent={calc.totalProfit >= 0 ? 'green' : 'blue'}
            subtext={`Net profit: ${formatCurrency(calc.totalProfit, currency)}`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Initial Cash Invested" value={formatCurrency(calc.cashInvested, currency)} />
            <ResultMetricRow label="Cap Rate (NOI / Price)" value={formatPercent(calc.capRate, 2)} />
            <ResultMetricRow label="Year-1 Cash-on-Cash" value={formatPercent(calc.coc, 2)} />
            <ResultMetricRow label="Annual Net Cash Flow" value={formatCurrency(calc.annualCf, currency)} />
            <ResultMetricRow label="Est. Exit Property Value" value={formatCurrency(calc.exitValue, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 4. Property Break-Even Calculator */
export function PropertyBreakEvenCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defPrice = selectedCountry?.defaultPropertyPrice ?? 450000;
  const defRent = selectedCountry?.defaultMonthlyRent ?? 2200;

  const [purchasePrice, setPurchasePrice] = useState(String(defPrice));
  const [buyingCostPct, setBuyingCostPct] = useState('4');
  const [sellingCostPct, setSellingCostPct] = useState('3');
  const [monthlyOwnershipCost, setMonthlyOwnershipCost] = useState(String(Math.round(defRent * 0.4)));
  const [monthlyRentBenefit, setMonthlyRentBenefit] = useState(String(defRent));
  const [annualGrowth, setAnnualGrowth] = useState('3.5');

  const negError = hasNegativeInput(purchasePrice, buyingCostPct, sellingCostPct, monthlyOwnershipCost, monthlyRentBenefit)
    ? 'Inputs (except growth rate) must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const p = clampNonNegative(purchasePrice);
    const buyCost = p * (Math.min(30, clampNonNegative(buyingCostPct)) / 100);
    const sellPct = Math.min(30, clampNonNegative(sellingCostPct)) / 100;
    const netMonthlyBenefit = clampNonNegative(monthlyRentBenefit) - clampNonNegative(monthlyOwnershipCost);
    const g = Number.isFinite(parseFloat(annualGrowth)) ? parseFloat(annualGrowth) / 100 : 0;

    let breakEvenMonths: number | null = null;
    for (let m = 1; m <= 600; m += 1) {
      const valueAtM = p * Math.pow(Math.max(0, 1 + g), m / 12);
      const netSaleAtM = valueAtM * (1 - sellPct);
      const cumulativeNetPosition = netSaleAtM + netMonthlyBenefit * m - (p + buyCost);
      if (cumulativeNetPosition >= 0) {
        breakEvenMonths = m;
        break;
      }
    }

    const roundTripCosts = buyCost + p * sellPct;
    return {
      buyCost,
      roundTripCosts,
      netMonthlyBenefit,
      breakEvenMonths,
      breakEvenYears: breakEvenMonths !== null ? breakEvenMonths / 12 : null,
    };
  }, [purchasePrice, buyingCostPct, sellingCostPct, monthlyOwnershipCost, monthlyRentBenefit, annualGrowth]);

  const summary = `Property Break-Even Estimate (${currency})\nUpfront + Exit Costs (est.): ${formatCurrency(calc.roundTripCosts, currency)}\nNet Monthly Rent Advantage: ${formatCurrency(calc.netMonthlyBenefit, currency)}\nEstimated Break-Even Horizon: ${calc.breakEvenYears !== null ? `${formatNumber(calc.breakEvenYears, 1)} years (${calc.breakEvenMonths} months)` : 'Over 50 years with current inputs'}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.roundTripCosts}
      copySummaryText={summary}
      downloadFileName="property-break-even.txt"
      downloadContent={summary}
      onReset={() => {
        setPurchasePrice(String(defPrice)); setBuyingCostPct('4'); setSellingCostPct('3');
        setMonthlyOwnershipCost(String(Math.round(defRent * 0.4))); setMonthlyRentBenefit(String(defRent)); setAnnualGrowth('3.5');
      }}
      disclaimer="Finds the earliest month where net sale proceeds plus cumulative net rental savings cover purchase price and transaction costs."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="be-p" label={`Purchase Price (${currency})`}>
            <input id="be-p" type="number" min="0" value={purchasePrice} onChange={(e) => setPurchasePrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="be-g" label="Assumed Annual Growth (%)">
            <input id="be-g" type="number" min="-10" max="20" step="0.1" value={annualGrowth} onChange={(e) => setAnnualGrowth(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="be-bc" label="Buying Closing Costs (%)">
            <input id="be-bc" type="number" min="0" max="30" step="0.25" value={buyingCostPct} onChange={(e) => setBuyingCostPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="be-sc" label="Selling Costs (%)">
            <input id="be-sc" type="number" min="0" max="30" step="0.25" value={sellingCostPct} onChange={(e) => setSellingCostPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="be-mc" label={`Monthly Ownership Costs (${currency})`} hint="Tax, maint., HOA, interest">
            <input id="be-mc" type="number" min="0" value={monthlyOwnershipCost} onChange={(e) => setMonthlyOwnershipCost(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="be-mr" label={`Monthly Rent Earned / Saved (${currency})`}>
            <input id="be-mr" type="number" min="0" value={monthlyRentBenefit} onChange={(e) => setMonthlyRentBenefit(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Estimated Break-Even Horizon"
            value={calc.breakEvenYears !== null ? `${formatNumber(calc.breakEvenYears, 1)} Years` : '> 50 Years'}
            accent="green"
            subtext={calc.breakEvenMonths !== null ? `Approx. ${calc.breakEvenMonths} months` : 'Adjust growth or rent inputs'}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Buying Closing Costs" value={formatCurrency(calc.buyCost, currency)} />
            <ResultMetricRow label="Est. Round-Trip Costs" value={formatCurrency(calc.roundTripCosts, currency)} />
            <ResultMetricRow label="Net Monthly Carry Benefit" value={formatCurrency(calc.netMonthlyBenefit, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}
