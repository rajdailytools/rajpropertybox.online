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

/* 1. Loan-to-Value (LTV) Calculator */
export function LoanToValueCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defPrice = selectedCountry?.defaultPropertyPrice ?? 450000;
  const [propertyValue, setPropertyValue] = useState(String(defPrice));
  const [loanAmount, setLoanAmount] = useState(String(Math.round(defPrice * 0.8)));

  const negError = hasNegativeInput(propertyValue, loanAmount) ? 'Values must be non-negative.' : null;
  const calc = useMemo(() => {
    const val = clampNonNegative(propertyValue);
    const loan = clampNonNegative(loanAmount);
    const ltv = val > 0 ? (loan / val) * 100 : 0;
    const equity = Math.max(0, val - loan);
    const equityPct = val > 0 ? (equity / val) * 100 : 0;
    return { val, loan, ltv, equity, equityPct };
  }, [propertyValue, loanAmount]);

  const summary = `LTV Calculation (${currency})\nProperty Value: ${formatCurrency(calc.val, currency)}\nLoan Amount: ${formatCurrency(calc.loan, currency)}\nLTV Ratio: ${formatPercent(calc.ltv, 2)}\nEquity: ${formatCurrency(calc.equity, currency)} (${formatPercent(calc.equityPct, 2)})`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.loan}
      copySummaryText={summary}
      downloadFileName="loan-to-value.txt"
      downloadContent={summary}
      onReset={() => {
        setPropertyValue(String(defPrice));
        setLoanAmount(String(Math.round(defPrice * 0.8)));
      }}
      disclaimer="Lenders use the lower of purchase price or appraised value when determining official LTV limits."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="ltv-val" label={`Property Value (${currency})`}>
            <input id="ltv-val" type="number" min="0" value={propertyValue} onChange={(e) => setPropertyValue(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="ltv-loan" label={`Loan / Mortgage Amount (${currency})`}>
            <input id="ltv-loan" type="number" min="0" value={loanAmount} onChange={(e) => setLoanAmount(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="pt-2">
            <div className="flex justify-between text-xs font-semibold text-slate-600 dark:text-slate-300 mb-1.5">
              <span>Loan ({formatPercent(Math.min(100, calc.ltv), 1)})</span>
              <span>Equity ({formatPercent(Math.max(0, calc.equityPct), 1)})</span>
            </div>
            <div className="h-3 w-full rounded-full bg-slate-200 dark:bg-[#071B3D] overflow-hidden flex">
              <div className="h-full bg-gradient-to-r from-[#00B8FF] to-[#8B35FF]" style={{ width: `${Math.min(100, calc.ltv)}%` }} />
              <div className="h-full bg-gradient-to-r from-[#00D68F] to-[#00F5D4]" style={{ width: `${Math.max(0, 100 - Math.min(100, calc.ltv))}%` }} />
            </div>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Loan-to-Value (LTV)"
            value={formatPercent(calc.ltv, 2)}
            accent={calc.ltv <= 80 ? 'green' : 'blue'}
            subtext={calc.ltv <= 80 ? 'Lower risk band (≤80% LTV)' : 'High LTV — verify lender PMI/deposit rules'}
          />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Property Equity" value={formatCurrency(calc.equity, currency)} />
            <ResultMetricRow label="Equity Share" value={formatPercent(calc.equityPct, 2)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 2. Mortgage Payoff Calculator */
export function MortgagePayoffCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defLoan = Math.round((selectedCountry?.defaultPropertyPrice ?? 450000) * 0.7);
  const [balance, setBalance] = useState(String(defLoan));
  const [annualRate, setAnnualRate] = useState(String(selectedCountry?.defaultLoanRate ?? 6.5));
  const [monthlyPayment, setMonthlyPayment] = useState(String(Math.round(computeMonthlyPayment(defLoan, selectedCountry?.defaultLoanRate ?? 6.5, 240) * 1.15)));

  const negError = hasNegativeInput(balance, annualRate, monthlyPayment) ? 'Values must be non-negative.' : null;
  const calc = useMemo(() => {
    const p = clampNonNegative(balance);
    const r = clampNonNegative(annualRate) / 12 / 100;
    const pay = clampNonNegative(monthlyPayment);
    const minInterest = p * r;
    if (p === 0) return { months: 0, totalInterest: 0, totalPaid: 0, coversInterest: true, minInterest };
    if (pay <= minInterest) return { months: Infinity, totalInterest: Infinity, totalPaid: Infinity, coversInterest: false, minInterest };
    let bal = p;
    let totalInterest = 0;
    let months = 0;
    while (bal > 0.01 && months < 1200) {
      months += 1;
      const interest = bal * r;
      totalInterest += interest;
      bal = Math.max(0, bal - (pay - interest));
    }
    return { months, totalInterest, totalPaid: p + totalInterest, coversInterest: true, minInterest };
  }, [balance, annualRate, monthlyPayment]);

  const summary = calc.coversInterest
    ? `Mortgage Payoff (${currency})\nTime to Payoff: ${calc.months} months (${formatNumber(calc.months / 12, 1)} yrs)\nRemaining Interest: ${formatCurrency(calc.totalInterest, currency)}\nTotal Remaining Cost: ${formatCurrency(calc.totalPaid, currency)}`
    : `Payment does not cover monthly interest (${formatCurrency(calc.minInterest, currency)}).`;

  return (
    <CalculatorShell
      validationError={negError ?? (!calc.coversInterest ? `Increase monthly payment above ${formatCurrency(calc.minInterest, currency)} to cover monthly interest.` : null)}
      convertibleAmount={Number.isFinite(calc.totalInterest) ? calc.totalInterest : 0}
      copySummaryText={summary}
      downloadFileName="mortgage-payoff.txt"
      downloadContent={summary}
      onReset={() => {
        setBalance(String(defLoan));
        setAnnualRate(String(selectedCountry?.defaultLoanRate ?? 6.5));
        setMonthlyPayment(String(Math.round(computeMonthlyPayment(defLoan, selectedCountry?.defaultLoanRate ?? 6.5, 240) * 1.15)));
      }}
      disclaimer="Estimate assumes a fixed interest rate and consistent monthly payment applied directly to interest then principal."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="mp-bal" label={`Remaining Mortgage Balance (${currency})`}>
            <input id="mp-bal" type="number" min="0" value={balance} onChange={(e) => setBalance(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="mp-rate" label="Annual Interest Rate (%)">
              <input id="mp-rate" type="number" min="0" max="40" step="0.05" value={annualRate} onChange={(e) => setAnnualRate(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
            <FieldWrapper id="mp-pay" label={`Planned Monthly Payment (${currency})`}>
              <input id="mp-pay" type="number" min="0" value={monthlyPayment} onChange={(e) => setMonthlyPayment(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Estimated Payoff Timeline"
            value={calc.coversInterest ? `${formatNumber(calc.months / 12, 1)} Years` : 'Payment Too Low'}
            accent={calc.coversInterest ? 'green' : 'blue'}
            subtext={calc.coversInterest ? `${calc.months} monthly payments remaining` : `Min interest/mo: ${formatCurrency(calc.minInterest, currency)}`}
          />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Remaining Interest" value={calc.coversInterest ? formatCurrency(calc.totalInterest, currency) : '—'} />
            <ResultMetricRow label="Total Remaining Repayment" value={calc.coversInterest ? formatCurrency(calc.totalPaid, currency) : '—'} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 3. Interest Comparison Calculator */
export function InterestComparisonCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defLoan = Math.round((selectedCountry?.defaultPropertyPrice ?? 400000) * 0.8);
  const [principal, setPrincipal] = useState(String(defLoan));
  const [rateA, setRateA] = useState(String(selectedCountry?.defaultLoanRate ?? 6.5));
  const [yearsA, setYearsA] = useState('25');
  const [rateB, setRateB] = useState(String(Math.max(1, (selectedCountry?.defaultLoanRate ?? 6.5) - 0.75).toFixed(2)));
  const [yearsB, setYearsB] = useState('20');

  const negError = hasNegativeInput(principal, rateA, yearsA, rateB, yearsB) ? 'Inputs must be non-negative.' : null;
  const calc = useMemo(() => {
    const p = clampNonNegative(principal);
    const mA = Math.round(clampNonNegative(yearsA) * 12);
    const mB = Math.round(clampNonNegative(yearsB) * 12);
    const emiA = computeMonthlyPayment(p, clampNonNegative(rateA), mA);
    const emiB = computeMonthlyPayment(p, clampNonNegative(rateB), mB);
    const intA = Math.max(0, emiA * mA - p);
    const intB = Math.max(0, emiB * mB - p);
    const diffInt = Math.abs(intA - intB);
    const cheaper = intA < intB ? 'Loan Offer A' : intB < intA ? 'Loan Offer B' : 'Equal Interest';
    return { emiA, emiB, intA, intB, diffInt, cheaper };
  }, [principal, rateA, yearsA, rateB, yearsB]);

  const summary = `Loan Interest Comparison (${currency})\nOffer A: ${formatCurrency(calc.emiA, currency)}/mo | Total Interest ${formatCurrency(calc.intA, currency)}\nOffer B: ${formatCurrency(calc.emiB, currency)}/mo | Total Interest ${formatCurrency(calc.intB, currency)}\nLower Total Interest: ${calc.cheaper} (saves ${formatCurrency(calc.diffInt, currency)})`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.diffInt}
      copySummaryText={summary}
      downloadFileName="interest-comparison.txt"
      downloadContent={summary}
      onReset={() => {
        setPrincipal(String(defLoan));
        setRateA(String(selectedCountry?.defaultLoanRate ?? 6.5));
        setYearsA('25');
        setRateB(String(Math.max(1, (selectedCountry?.defaultLoanRate ?? 6.5) - 0.75).toFixed(2)));
        setYearsB('20');
      }}
      disclaimer="Excludes lender origination, legal, and processing fees. Compare full APR disclosures before signing."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="ic-p" label={`Loan Principal (${currency})`}>
            <input id="ic-p" type="number" min="0" value={principal} onChange={(e) => setPrincipal(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="rounded-xl p-4 bg-[#00B8FF]/8 border border-[#00B8FF]/25 space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#0284C7] dark:text-[#00B8FF]">Loan Offer A</div>
              <FieldWrapper id="ic-ra" label="Interest Rate (%)">
                <input id="ic-ra" type="number" min="0" max="40" step="0.05" value={rateA} onChange={(e) => setRateA(e.target.value)} className={INPUT_CLASS} />
              </FieldWrapper>
              <FieldWrapper id="ic-ya" label="Term (Years)">
                <input id="ic-ya" type="number" min="1" max="50" value={yearsA} onChange={(e) => setYearsA(e.target.value)} className={INPUT_CLASS} />
              </FieldWrapper>
            </div>
            <div className="rounded-xl p-4 bg-[#8B35FF]/8 border border-[#8B35FF]/25 space-y-3">
              <div className="text-xs font-extrabold uppercase tracking-wider text-[#7C3AED] dark:text-[#C084FC]">Loan Offer B</div>
              <FieldWrapper id="ic-rb" label="Interest Rate (%)">
                <input id="ic-rb" type="number" min="0" max="40" step="0.05" value={rateB} onChange={(e) => setRateB(e.target.value)} className={INPUT_CLASS} />
              </FieldWrapper>
              <FieldWrapper id="ic-yb" label="Term (Years)">
                <input id="ic-yb" type="number" min="1" max="50" value={yearsB} onChange={(e) => setYearsB(e.target.value)} className={INPUT_CLASS} />
              </FieldWrapper>
            </div>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Lower Total Interest"
            value={calc.cheaper}
            accent="green"
            subtext={`Estimated interest savings: ${formatCurrency(calc.diffInt, currency)}`}
          />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Offer A Monthly EMI" value={formatCurrency(calc.emiA, currency)} />
            <ResultMetricRow label="Offer A Total Interest" value={formatCurrency(calc.intA, currency)} />
            <ResultMetricRow label="Offer B Monthly EMI" value={formatCurrency(calc.emiB, currency)} />
            <ResultMetricRow label="Offer B Total Interest" value={formatCurrency(calc.intB, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 4. Gross Rental Yield Calculator */
export function GrossRentalYieldCalculator() {
  const { currency, selectedCountry } = useCountry();
  const [price, setPrice] = useState(String(selectedCountry?.defaultPropertyPrice ?? 350000));
  const [monthlyRent, setMonthlyRent] = useState(String(selectedCountry?.defaultMonthlyRent ?? 1800));

  const negError = hasNegativeInput(price, monthlyRent) ? 'Price and rent must be non-negative.' : null;
  const calc = useMemo(() => {
    const p = clampNonNegative(price);
    const annual = clampNonNegative(monthlyRent) * 12;
    const yieldPct = p > 0 ? (annual / p) * 100 : 0;
    const grm = annual > 0 ? p / annual : 0;
    return { annual, yieldPct, grm };
  }, [price, monthlyRent]);

  const summary = `Gross Rental Yield (${currency})\nAnnual Rent: ${formatCurrency(calc.annual, currency)}\nGross Yield: ${formatPercent(calc.yieldPct, 2)}\nGross Rent Multiplier: ${calc.grm.toFixed(1)}×`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.annual}
      copySummaryText={summary}
      downloadFileName="gross-rental-yield.txt"
      downloadContent={summary}
      onReset={() => {
        setPrice(String(selectedCountry?.defaultPropertyPrice ?? 350000));
        setMonthlyRent(String(selectedCountry?.defaultMonthlyRent ?? 1800));
      }}
      disclaimer="Gross yield excludes vacancy, taxes, maintenance, and financing costs. Compare with Net Rental Yield for real take-home return."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="gry-p" label={`Property Purchase Price (${currency})`}>
            <input id="gry-p" type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="gry-r" label={`Expected Monthly Rent (${currency})`}>
            <input id="gry-r" type="number" min="0" value={monthlyRent} onChange={(e) => setMonthlyRent(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Gross Rental Yield"
            value={formatPercent(calc.yieldPct, 2)}
            accent="green"
            subtext={`Annual gross rent: ${formatCurrency(calc.annual, currency)}`}
          />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Gross Rent Multiplier" value={`${calc.grm.toFixed(1)}×`} emphasize />
            <ResultMetricRow label="Monthly Rent" value={formatCurrency(clampNonNegative(monthlyRent), currency)} />
          </div>
        </div>
      }
    />
  );
}

/* 5. Capital Gain Estimator (User-Entered Tax Rate) */
export function CapitalGainEstimator() {
  const { currency, selectedCountry } = useCountry();
  const defPrice = selectedCountry?.defaultPropertyPrice ?? 400000;
  const [purchasePrice, setPurchasePrice] = useState(String(defPrice));
  const [improvements, setImprovements] = useState(String(Math.round(defPrice * 0.05)));
  const [salePrice, setSalePrice] = useState(String(Math.round(defPrice * 1.3)));
  const [sellingCosts, setSellingCosts] = useState(String(Math.round(defPrice * 0.04)));
  const [taxRatePct, setTaxRatePct] = useState('0');

  const negError = hasNegativeInput(purchasePrice, improvements, salePrice, sellingCosts, taxRatePct)
    ? 'All capital gain inputs must be non-negative.'
    : null;
  const calc = useMemo(() => {
    const costBasis = clampNonNegative(purchasePrice) + clampNonNegative(improvements);
    const netSale = Math.max(0, clampNonNegative(salePrice) - clampNonNegative(sellingCosts));
    const gain = netSale - costBasis;
    const tax = gain > 0 ? gain * (Math.min(70, clampNonNegative(taxRatePct)) / 100) : 0;
    const afterTax = gain - tax;
    return { costBasis, netSale, gain, tax, afterTax };
  }, [purchasePrice, improvements, salePrice, sellingCosts, taxRatePct]);

  const summary = `Capital Gain Estimate (${currency})\nCost Basis: ${formatCurrency(calc.costBasis, currency)}\nNet Sale Proceeds: ${formatCurrency(calc.netSale, currency)}\nPre-Tax Gain/Loss: ${formatCurrency(calc.gain, currency)}\nEst. Tax (${taxRatePct}% manual rate): ${formatCurrency(calc.tax, currency)}\nAfter-Tax Gain: ${formatCurrency(calc.afterTax, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.afterTax}
      copySummaryText={summary}
      downloadFileName="capital-gain-estimate.txt"
      downloadContent={summary}
      onReset={() => {
        setPurchasePrice(String(defPrice)); setImprovements(String(Math.round(defPrice * 0.05)));
        setSalePrice(String(Math.round(defPrice * 1.3))); setSellingCosts(String(Math.round(defPrice * 0.04))); setTaxRatePct('0');
      }}
      disclaimer="Capital gains exemptions, indexation, and holding-period tax brackets vary strictly by country. Enter your applicable tax rate manually—consult a tax advisor."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="cg-p" label={`Original Purchase Price (${currency})`}>
            <input id="cg-p" type="number" min="0" value={purchasePrice} onChange={(e) => setPurchasePrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cg-imp" label={`Capital Improvements / Buy Costs (${currency})`}>
            <input id="cg-imp" type="number" min="0" value={improvements} onChange={(e) => setImprovements(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cg-s" label={`Sale Price (${currency})`}>
            <input id="cg-s" type="number" min="0" value={salePrice} onChange={(e) => setSalePrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cg-sc" label={`Selling Costs / Brokerage (${currency})`}>
            <input id="cg-sc" type="number" min="0" value={sellingCosts} onChange={(e) => setSellingCosts(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="sm:col-span-2">
            <FieldWrapper id="cg-t" label="Estimated Tax Rate (%)" hint="Manual user input — no auto tax rule">
              <input id="cg-t" type="number" min="0" max="70" step="0.5" value={taxRatePct} onChange={(e) => setTaxRatePct(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Estimated After-Tax Gain"
            value={formatCurrency(calc.afterTax, currency)}
            accent={calc.afterTax >= 0 ? 'green' : 'blue'}
            subtext={`Pre-tax gain/loss: ${formatCurrency(calc.gain, currency)}`}
          />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Adjusted Cost Basis" value={formatCurrency(calc.costBasis, currency)} />
            <ResultMetricRow label="Net Sale Price" value={formatCurrency(calc.netSale, currency)} />
            <ResultMetricRow label="Estimated Tax (Manual Rate)" value={`−${formatCurrency(calc.tax, currency)}`} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 6. Total Property Purchase Cost Calculator */
export function TotalPropertyPurchaseCostCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defPrice = selectedCountry?.defaultPropertyPrice ?? 450000;
  const [price, setPrice] = useState(String(defPrice));
  const [taxPct, setTaxPct] = useState('0');
  const [regPct, setRegPct] = useState('1');
  const [brokerPct, setBrokerPct] = useState('0');
  const [legalFlat, setLegalFlat] = useState('0');
  const [moveRenovate, setMoveRenovate] = useState('0');

  const negError = hasNegativeInput(price, taxPct, regPct, brokerPct, legalFlat, moveRenovate) ? 'All inputs must be non-negative.' : null;
  const calc = useMemo(() => {
    const p = clampNonNegative(price);
    const tax = p * (Math.min(50, clampNonNegative(taxPct)) / 100);
    const reg = p * (Math.min(50, clampNonNegative(regPct)) / 100);
    const broker = p * (Math.min(20, clampNonNegative(brokerPct)) / 100);
    const extras = clampNonNegative(legalFlat) + clampNonNegative(moveRenovate);
    const added = tax + reg + broker + extras;
    return { p, tax, reg, broker, extras, added, total: p + added, addPct: p > 0 ? (added / p) * 100 : 0 };
  }, [price, taxPct, regPct, brokerPct, legalFlat, moveRenovate]);

  const summary = `Total Purchase Cost (${currency})\nPrice: ${formatCurrency(calc.p, currency)}\nExtra Charges (${formatPercent(calc.addPct, 2)}): ${formatCurrency(calc.added, currency)}\nAll-In Total Cost: ${formatCurrency(calc.total, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.total}
      copySummaryText={summary}
      downloadFileName="total-purchase-cost.txt"
      downloadContent={summary}
      onReset={() => {
        setPrice(String(defPrice)); setTaxPct('0'); setRegPct('1'); setBrokerPct('0'); setLegalFlat('0'); setMoveRenovate('0');
      }}
      disclaimer="Enter your local stamp duty/transfer tax, registry, legal, and brokerage percentages manually."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="tpc-p" label={`Property Purchase Price (${currency})`}>
            <input id="tpc-p" type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="tpc-t" label="Stamp / Transfer Tax (%)" hint="Manual local rate">
            <input id="tpc-t" type="number" min="0" max="50" step="0.1" value={taxPct} onChange={(e) => setTaxPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="tpc-r" label="Registration Fee (%)">
            <input id="tpc-r" type="number" min="0" max="50" step="0.1" value={regPct} onChange={(e) => setRegPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="tpc-b" label="Buyer Brokerage / Agent (%)">
            <input id="tpc-b" type="number" min="0" max="20" step="0.1" value={brokerPct} onChange={(e) => setBrokerPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="tpc-l" label={`Legal / Inspection / Appraisal (${currency})`}>
            <input id="tpc-l" type="number" min="0" value={legalFlat} onChange={(e) => setLegalFlat(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="tpc-m" label={`Moving / Initial Repairs (${currency})`}>
            <input id="tpc-m" type="number" min="0" value={moveRenovate} onChange={(e) => setMoveRenovate(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="All-In Purchase Cost"
            value={formatCurrency(calc.total, currency)}
            subtext={`Includes +${formatPercent(calc.addPct, 2)} in extra costs`}
          />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Stamp / Transfer Tax" value={formatCurrency(calc.tax, currency)} />
            <ResultMetricRow label="Registration Fee" value={formatCurrency(calc.reg, currency)} />
            <ResultMetricRow label="Brokerage" value={formatCurrency(calc.broker, currency)} />
            <ResultMetricRow label="Legal / Move-in / Repairs" value={formatCurrency(calc.extras, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 7. Closing Cost Calculator */
export function ClosingCostCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defPrice = selectedCountry?.defaultPropertyPrice ?? 450000;
  const [homePrice, setHomePrice] = useState(String(defPrice));
  const [lenderFee, setLenderFee] = useState('0');
  const [titleEscrow, setTitleEscrow] = useState('0');
  const [inspectionAppraisal, setInspectionAppraisal] = useState('0');
  const [transferTaxPct, setTransferTaxPct] = useState('0');
  const [prepaidReserve, setPrepaidReserve] = useState('0');

  const negError = hasNegativeInput(homePrice, lenderFee, titleEscrow, inspectionAppraisal, transferTaxPct, prepaidReserve)
    ? 'All closing cost inputs must be non-negative.'
    : null;
  const calc = useMemo(() => {
    const p = clampNonNegative(homePrice);
    const tax = p * (Math.min(40, clampNonNegative(transferTaxPct)) / 100);
    const total = tax + clampNonNegative(lenderFee) + clampNonNegative(titleEscrow) + clampNonNegative(inspectionAppraisal) + clampNonNegative(prepaidReserve);
    const pct = p > 0 ? (total / p) * 100 : 0;
    return { tax, total, pct };
  }, [homePrice, lenderFee, titleEscrow, inspectionAppraisal, transferTaxPct, prepaidReserve]);

  const summary = `Closing Cost Estimate (${currency})\nTotal Closing Costs: ${formatCurrency(calc.total, currency)} (${formatPercent(calc.pct, 2)} of price)`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.total}
      copySummaryText={summary}
      downloadFileName="closing-costs.txt"
      downloadContent={summary}
      onReset={() => {
        setHomePrice(String(defPrice)); setLenderFee('0'); setTitleEscrow('0');
        setInspectionAppraisal('0'); setTransferTaxPct('0'); setPrepaidReserve('0');
      }}
      disclaimer="Enter actual loan estimate / notary quote items. No jurisdiction-specific rates are assumed."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="cc2-p" label={`Property Price (${currency})`}>
            <input id="cc2-p" type="number" min="0" value={homePrice} onChange={(e) => setHomePrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cc2-t" label="Transfer / Stamp Tax (%)" hint="Manual rate">
            <input id="cc2-t" type="number" min="0" max="40" step="0.1" value={transferTaxPct} onChange={(e) => setTransferTaxPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cc2-l" label={`Lender / Origination Fee (${currency})`}>
            <input id="cc2-l" type="number" min="0" value={lenderFee} onChange={(e) => setLenderFee(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cc2-te" label={`Title / Escrow / Notary (${currency})`}>
            <input id="cc2-te" type="number" min="0" value={titleEscrow} onChange={(e) => setTitleEscrow(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cc2-i" label={`Inspection & Appraisal (${currency})`}>
            <input id="cc2-i" type="number" min="0" value={inspectionAppraisal} onChange={(e) => setInspectionAppraisal(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cc2-pre" label={`Prepaid Tax / Insurance Escrow (${currency})`}>
            <input id="cc2-pre" type="number" min="0" value={prepaidReserve} onChange={(e) => setPrepaidReserve(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Estimated Closing Costs"
            value={formatCurrency(calc.total, currency)}
            subtext={`Equals ${formatPercent(calc.pct, 2)} of purchase price`}
          />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Transfer / Stamp Tax" value={formatCurrency(calc.tax, currency)} />
            <ResultMetricRow label="Other Closing Fees" value={formatCurrency(calc.total - calc.tax, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 8. Property Tax Estimator */
export function PropertyTaxEstimator() {
  const { currency, selectedCountry } = useCountry();
  const defPrice = selectedCountry?.defaultPropertyPrice ?? 450000;
  const [assessedValue, setAssessedValue] = useState(String(defPrice));
  const [annualRatePct, setAnnualRatePct] = useState('1.0');
  const [exemptions, setExemptions] = useState('0');
  const [localCessFlat, setLocalCessFlat] = useState('0');

  const negError = hasNegativeInput(assessedValue, annualRatePct, exemptions, localCessFlat) ? 'Values must be non-negative.' : null;
  const calc = useMemo(() => {
    const taxable = Math.max(0, clampNonNegative(assessedValue) - clampNonNegative(exemptions));
    const annualTax = taxable * (Math.min(20, clampNonNegative(annualRatePct)) / 100) + clampNonNegative(localCessFlat);
    return { taxable, annualTax, monthlyTax: annualTax / 12 };
  }, [assessedValue, annualRatePct, exemptions, localCessFlat]);

  const summary = `Property Tax Estimate (${currency})\nTaxable Value: ${formatCurrency(calc.taxable, currency)}\nAnnual Tax (${annualRatePct}% manual rate): ${formatCurrency(calc.annualTax, currency)}\nMonthly Reserve: ${formatCurrency(calc.monthlyTax, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.annualTax}
      copySummaryText={summary}
      downloadFileName="property-tax-estimate.txt"
      downloadContent={summary}
      onReset={() => {
        setAssessedValue(String(defPrice)); setAnnualRatePct('1.0'); setExemptions('0'); setLocalCessFlat('0');
      }}
      disclaimer="Annual property tax rates, millage assessments, and homestead exemptions differ by municipality. Enter your local published rate manually."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="pt-v" label={`Assessed Property Value (${currency})`}>
            <input id="pt-v" type="number" min="0" value={assessedValue} onChange={(e) => setAssessedValue(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pt-r" label="Annual Tax Rate (%)" hint="Manual municipal rate">
            <input id="pt-r" type="number" min="0" max="20" step="0.05" value={annualRatePct} onChange={(e) => setAnnualRatePct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pt-ex" label={`Exemptions / Deductions (${currency})`}>
            <input id="pt-ex" type="number" min="0" value={exemptions} onChange={(e) => setExemptions(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pt-c" label={`Fixed Municipal Charges (${currency})`}>
            <input id="pt-c" type="number" min="0" value={localCessFlat} onChange={(e) => setLocalCessFlat(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Estimated Annual Tax"
            value={formatCurrency(calc.annualTax, currency)}
            subtext={`Set aside ${formatCurrency(calc.monthlyTax, currency)} per month`}
          />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Taxable Base Value" value={formatCurrency(calc.taxable, currency)} />
            <ResultMetricRow label="Monthly Equivalent" value={formatCurrency(calc.monthlyTax, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 9. Acre to Hectare Converter */
export function AcreToHectareConverter() {
  const [acres, setAcres] = useState('1');
  const [hectares, setHectares] = useState('0.4047');

  const negError = hasNegativeInput(acres, hectares) ? 'Area values must be non-negative.' : null;
  const FACTOR = 0.40468564224;

  const onAcres = (val: string) => {
    setAcres(val);
    const n = parseFloat(val);
    if (Number.isFinite(n) && n >= 0) setHectares((n * FACTOR).toFixed(5));
    else if (val === '') setHectares('');
  };
  const onHectares = (val: string) => {
    setHectares(val);
    const n = parseFloat(val);
    if (Number.isFinite(n) && n >= 0) setAcres((n / FACTOR).toFixed(5));
    else if (val === '') setAcres('');
  };

  const aVal = clampNonNegative(acres);
  const hVal = clampNonNegative(hectares);
  const summary = `Acre ↔ Hectare Conversion\n${formatNumber(aVal, 4)} acres = ${formatNumber(hVal, 5)} hectares\nExact factor: 1 acre = 0.40468564224 hectares`;

  return (
    <CalculatorShell
      showCurrencySelector={false}
      validationError={negError}
      copySummaryText={summary}
      downloadFileName="acre-to-hectare.txt"
      downloadContent={summary}
      onReset={() => { setAcres('1'); setHectares('0.4047'); }}
      disclaimer="Exact international conversion: 1 Acre = 0.40468564224 Hectares (1 Hectare ≈ 2.4710538 Acres)."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="a2h-ac" label="Acres">
            <input id="a2h-ac" type="number" min="0" step="any" value={acres} onChange={(e) => onAcres(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="a2h-ha" label="Hectares (ha)">
            <input id="a2h-ha" type="number" min="0" step="any" value={hectares} onChange={(e) => onHectares(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Equivalent Hectares"
            value={`${formatNumber(hVal, 4)} ha`}
            subtext={`From ${formatNumber(aVal, 4)} acre(s)`}
          />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Square Metres" value={formatNumber(hVal * 10000, 2)} />
            <ResultMetricRow label="Square Feet" value={formatNumber(aVal * 43560, 2)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 10. Renovation Cost Calculator */
export function RenovationCostCalculator() {
  const { currency } = useCountry();
  const [kitchen, setKitchen] = useState('15000');
  const [bathroom, setBathroom] = useState('8000');
  const [floorPaint, setFloorPaint] = useState('6000');
  const [electricalPlumbing, setElectricalPlumbing] = useState('4500');
  const [contingencyPct, setContingencyPct] = useState('15');

  const negError = hasNegativeInput(kitchen, bathroom, floorPaint, electricalPlumbing, contingencyPct) ? 'Costs must be non-negative.' : null;
  const calc = useMemo(() => {
    const subtotal = clampNonNegative(kitchen) + clampNonNegative(bathroom) + clampNonNegative(floorPaint) + clampNonNegative(electricalPlumbing);
    const cont = subtotal * (Math.min(50, clampNonNegative(contingencyPct)) / 100);
    return { subtotal, cont, total: subtotal + cont };
  }, [kitchen, bathroom, floorPaint, electricalPlumbing, contingencyPct]);

  const summary = `Renovation Budget (${currency})\nSubtotal: ${formatCurrency(calc.subtotal, currency)}\nContingency (${contingencyPct}%): ${formatCurrency(calc.cont, currency)}\nTotal Budget: ${formatCurrency(calc.total, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.total}
      copySummaryText={summary}
      downloadFileName="renovation-cost.txt"
      downloadContent={summary}
      onReset={() => { setKitchen('15000'); setBathroom('8000'); setFloorPaint('6000'); setElectricalPlumbing('4500'); setContingencyPct('15'); }}
      disclaimer="Enter actual written contractor quotes per trade. Renovation contingencies of 10%–20% help absorb unforeseen structural findings."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="ren-k" label={`Kitchen Upgrade (${currency})`}>
            <input id="ren-k" type="number" min="0" value={kitchen} onChange={(e) => setKitchen(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="ren-b" label={`Bathrooms (${currency})`}>
            <input id="ren-b" type="number" min="0" value={bathroom} onChange={(e) => setBathroom(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="ren-f" label={`Flooring & Painting (${currency})`}>
            <input id="ren-f" type="number" min="0" value={floorPaint} onChange={(e) => setFloorPaint(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="ren-e" label={`Electrical & Plumbing (${currency})`}>
            <input id="ren-e" type="number" min="0" value={electricalPlumbing} onChange={(e) => setElectricalPlumbing(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="sm:col-span-2">
            <FieldWrapper id="ren-c" label="Contingency Reserve (%)">
              <input id="ren-c" type="number" min="0" max="50" value={contingencyPct} onChange={(e) => setContingencyPct(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary label="Total Renovation Budget" value={formatCurrency(calc.total, currency)} subtext={`Includes ${contingencyPct}% buffer`} />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Direct Scope Subtotal" value={formatCurrency(calc.subtotal, currency)} />
            <ResultMetricRow label="Contingency Reserve" value={formatCurrency(calc.cont, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 11. Commercial Property ROI Calculator */
export function CommercialPropertyRoiCalculator() {
  const { currency } = useCountry();
  const [price, setPrice] = useState('1200000');
  const [equityPct, setEquityPct] = useState('35');
  const [annualGrossRent, setAnnualGrossRent] = useState('120000');
  const [vacancyPct, setVacancyPct] = useState('7');
  const [opEx, setOpEx] = useState('28000');
  const [annualDebtService, setAnnualDebtService] = useState('56000');

  const negError = hasNegativeInput(price, equityPct, annualGrossRent, vacancyPct, opEx, annualDebtService) ? 'All inputs must be non-negative.' : null;
  const calc = useMemo(() => {
    const p = clampNonNegative(price);
    const equity = p * (Math.min(100, clampNonNegative(equityPct)) / 100);
    const effective = clampNonNegative(annualGrossRent) * (1 - Math.min(100, clampNonNegative(vacancyPct)) / 100);
    const noi = effective - clampNonNegative(opEx);
    const debt = clampNonNegative(annualDebtService);
    const cashFlow = noi - debt;
    const capRate = p > 0 ? (noi / p) * 100 : 0;
    const coc = equity > 0 ? (cashFlow / equity) * 100 : 0;
    const dscr = debt > 0 ? noi / debt : 0;
    return { equity, noi, cashFlow, capRate, coc, dscr };
  }, [price, equityPct, annualGrossRent, vacancyPct, opEx, annualDebtService]);

  const summary = `Commercial Property ROI (${currency})\nNOI: ${formatCurrency(calc.noi, currency)}\nCap Rate: ${formatPercent(calc.capRate, 2)}\nCash-on-Cash Return: ${formatPercent(calc.coc, 2)}\nDSCR: ${calc.dscr.toFixed(2)}×`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.noi}
      copySummaryText={summary}
      downloadFileName="commercial-property-roi.txt"
      downloadContent={summary}
      onReset={() => { setPrice('1200000'); setEquityPct('35'); setAnnualGrossRent('120000'); setVacancyPct('7'); setOpEx('28000'); setAnnualDebtService('56000'); }}
      disclaimer="Pre-tax commercial real estate underwriting model. Excludes tenant improvement allowances, leasing commissions, and capital reserves unless entered inside operating expenses."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="com-p" label={`Asset Price (${currency})`}>
            <input id="com-p" type="number" min="0" value={price} onChange={(e) => setPrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="com-eq" label="Equity Down Payment (%)">
            <input id="com-eq" type="number" min="0" max="100" value={equityPct} onChange={(e) => setEquityPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="com-gr" label={`Annual Gross Lease Income (${currency})`}>
            <input id="com-gr" type="number" min="0" value={annualGrossRent} onChange={(e) => setAnnualGrossRent(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="com-v" label="Vacancy Allowance (%)">
            <input id="com-v" type="number" min="0" max="100" value={vacancyPct} onChange={(e) => setVacancyPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="com-ox" label={`Annual Operating Expenses (${currency})`}>
            <input id="com-ox" type="number" min="0" value={opEx} onChange={(e) => setOpEx(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="com-ds" label={`Annual Debt Service (${currency})`}>
            <input id="com-ds" type="number" min="0" value={annualDebtService} onChange={(e) => setAnnualDebtService(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Cash-on-Cash Return"
            value={formatPercent(calc.coc, 2)}
            accent={calc.cashFlow >= 0 ? 'green' : 'blue'}
            subtext={`Cap Rate: ${formatPercent(calc.capRate, 2)} | DSCR: ${calc.dscr.toFixed(2)}×`}
          />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Annual NOI" value={formatCurrency(calc.noi, currency)} />
            <ResultMetricRow label="Cash Equity Invested" value={formatCurrency(calc.equity, currency)} />
            <ResultMetricRow label="Annual Cash Flow" value={formatCurrency(calc.cashFlow, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 12. Real Estate Commission Calculator */
export function RealEstateCommissionCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defPrice = selectedCountry?.defaultPropertyPrice ?? 450000;
  const [salePrice, setSalePrice] = useState(String(defPrice));
  const [totalCommPct, setTotalCommPct] = useState('4');
  const [sellerSharePct, setSellerSharePct] = useState('50');

  const negError = hasNegativeInput(salePrice, totalCommPct, sellerSharePct) ? 'Values must be non-negative.' : null;
  const calc = useMemo(() => {
    const p = clampNonNegative(salePrice);
    const total = p * (Math.min(25, clampNonNegative(totalCommPct)) / 100);
    const listingAgent = total * (Math.min(100, clampNonNegative(sellerSharePct)) / 100);
    const buyerAgent = total - listingAgent;
    return { total, listingAgent, buyerAgent, netAfterComm: Math.max(0, p - total) };
  }, [salePrice, totalCommPct, sellerSharePct]);

  const summary = `Commission Split (${currency})\nSale Price: ${formatCurrency(clampNonNegative(salePrice), currency)}\nTotal Commission (${totalCommPct}%): ${formatCurrency(calc.total, currency)}\nListing Side: ${formatCurrency(calc.listingAgent, currency)} | Buyer Side: ${formatCurrency(calc.buyerAgent, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.total}
      copySummaryText={summary}
      downloadFileName="real-estate-commission.txt"
      downloadContent={summary}
      onReset={() => { setSalePrice(String(defPrice)); setTotalCommPct('4'); setSellerSharePct('50'); }}
      disclaimer="Real estate brokerage commissions are negotiable and vary by market. Enter the exact percentage from your listing or buyer agreement."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="rc-p" label={`Property Sale Price (${currency})`}>
            <input id="rc-p" type="number" min="0" value={salePrice} onChange={(e) => setSalePrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="rc-c" label="Total Commission Rate (%)">
              <input id="rc-c" type="number" min="0" max="25" step="0.1" value={totalCommPct} onChange={(e) => setTotalCommPct(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
            <FieldWrapper id="rc-s" label="Listing Agent Share of Total (%)">
              <input id="rc-s" type="number" min="0" max="100" step="1" value={sellerSharePct} onChange={(e) => setSellerSharePct(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary label="Total Brokerage Fee" value={formatCurrency(calc.total, currency)} subtext={`Seller nets ${formatCurrency(calc.netAfterComm, currency)} before loan/tax`} />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Listing Side Commission" value={formatCurrency(calc.listingAgent, currency)} />
            <ResultMetricRow label="Buyer Side Commission" value={formatCurrency(calc.buyerAgent, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 13. Cash-on-Cash Return Calculator */
export function CashOnCashReturnCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defPrice = selectedCountry?.defaultPropertyPrice ?? 400000;
  const [downPayment, setDownPayment] = useState(String(Math.round(defPrice * 0.2)));
  const [closingRehab, setClosingRehab] = useState(String(Math.round(defPrice * 0.05)));
  const [annualCashFlow, setAnnualCashFlow] = useState(String(Math.round((selectedCountry?.defaultMonthlyRent ?? 2000) * 3.5)));

  const negError = hasNegativeInput(downPayment, closingRehab) ? 'Cash invested amounts must be non-negative.' : null;
  const calc = useMemo(() => {
    const invested = clampNonNegative(downPayment) + clampNonNegative(closingRehab);
    const cf = Number.isFinite(parseFloat(annualCashFlow)) ? parseFloat(annualCashFlow) : 0;
    const coc = invested > 0 ? (cf / invested) * 100 : 0;
    return { invested, cf, coc, payback: cf > 0 ? invested / cf : null };
  }, [downPayment, closingRehab, annualCashFlow]);

  const summary = `Cash-on-Cash Return (${currency})\nTotal Cash Invested: ${formatCurrency(calc.invested, currency)}\nAnnual Pre-Tax Cash Flow: ${formatCurrency(calc.cf, currency)}\nCash-on-Cash Return: ${formatPercent(calc.coc, 2)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.cf}
      copySummaryText={summary}
      downloadFileName="cash-on-cash-return.txt"
      downloadContent={summary}
      onReset={() => {
        setDownPayment(String(Math.round(defPrice * 0.2)));
        setClosingRehab(String(Math.round(defPrice * 0.05)));
        setAnnualCashFlow(String(Math.round((selectedCountry?.defaultMonthlyRent ?? 2000) * 3.5)));
      }}
      disclaimer="Cash-on-cash measures annual pre-tax cash return against out-of-pocket cash only—it excludes appreciation and tax benefits."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="coc-d" label={`Down Payment (${currency})`}>
            <input id="coc-d" type="number" min="0" value={downPayment} onChange={(e) => setDownPayment(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="coc-c" label={`Closing Costs & Initial Rehab (${currency})`}>
            <input id="coc-c" type="number" min="0" value={closingRehab} onChange={(e) => setClosingRehab(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="coc-cf" label={`Annual Pre-Tax Net Cash Flow (${currency})`} hint="After mortgage & expenses">
            <input id="coc-cf" type="number" step="any" value={annualCashFlow} onChange={(e) => setAnnualCashFlow(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Cash-on-Cash Return"
            value={formatPercent(calc.coc, 2)}
            accent={calc.coc >= 0 ? 'green' : 'blue'}
            subtext={calc.payback ? `Simple cash payback: ${formatNumber(calc.payback, 1)} yrs` : 'Positive cash flow required for payback'}
          />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Total Cash Invested" value={formatCurrency(calc.invested, currency)} />
            <ResultMetricRow label="Monthly Net Cash Flow" value={formatCurrency(calc.cf / 12, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 14. Property Portfolio Planner */
export function PropertyPortfolioPlanner() {
  const { currency } = useCountry();
  const [rows, setRows] = useState([
    { name: 'Property 1', value: '420000', debt: '240000', rent: '2200' },
    { name: 'Property 2', value: '310000', debt: '185000', rent: '1750' },
  ]);

  const totals = useMemo(() => {
    const value = rows.reduce((sum, r) => sum + clampNonNegative(r.value), 0);
    const debt = rows.reduce((sum, r) => sum + clampNonNegative(r.debt), 0);
    const annualRent = rows.reduce((sum, r) => sum + clampNonNegative(r.rent) * 12, 0);
    const equity = value - debt;
    const ltv = value > 0 ? (debt / value) * 100 : 0;
    const grossYield = value > 0 ? (annualRent / value) * 100 : 0;
    return { value, debt, equity, ltv, annualRent, grossYield };
  }, [rows]);

  const summary = `Portfolio Summary (${currency})\nTotal Value: ${formatCurrency(totals.value, currency)}\nTotal Debt: ${formatCurrency(totals.debt, currency)}\nNet Equity: ${formatCurrency(totals.equity, currency)} (LTV ${formatPercent(totals.ltv, 1)})\nGross Annual Rent: ${formatCurrency(totals.annualRent, currency)}`;

  return (
    <CalculatorShell
      convertibleAmount={totals.equity}
      copySummaryText={summary}
      downloadFileName="property-portfolio-summary.txt"
      downloadContent={summary}
      onReset={() => setRows([
        { name: 'Property 1', value: '420000', debt: '240000', rent: '2200' },
        { name: 'Property 2', value: '310000', debt: '185000', rent: '1750' },
      ])}
      disclaimer="Portfolio totals reflect only the values you enter locally in your browser; nothing is uploaded or stored on any server."
      inputsPanel={
        <div className="space-y-3">
          {rows.map((row, idx) => (
            <div key={idx} className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 p-3 rounded-xl bg-[#00B8FF]/6 border border-[#00B8FF]/20">
              <input aria-label={`Property ${idx + 1} name`} value={row.name} onChange={(e) => setRows((p) => p.map((it, i) => (i === idx ? { ...it, name: e.target.value } : it)))} className={INPUT_CLASS} />
              <input aria-label={`Property ${idx + 1} value`} type="number" min="0" placeholder="Value" value={row.value} onChange={(e) => setRows((p) => p.map((it, i) => (i === idx ? { ...it, value: e.target.value } : it)))} className={INPUT_CLASS} />
              <input aria-label={`Property ${idx + 1} debt`} type="number" min="0" placeholder="Debt" value={row.debt} onChange={(e) => setRows((p) => p.map((it, i) => (i === idx ? { ...it, debt: e.target.value } : it)))} className={INPUT_CLASS} />
              <input aria-label={`Property ${idx + 1} monthly rent`} type="number" min="0" placeholder="Rent/mo" value={row.rent} onChange={(e) => setRows((p) => p.map((it, i) => (i === idx ? { ...it, rent: e.target.value } : it)))} className={INPUT_CLASS} />
            </div>
          ))}
          <div className="flex flex-wrap gap-2">
            {rows.length < 6 && (
              <button
                type="button"
                onClick={() => setRows((p) => [...p, { name: `Property ${p.length + 1}`, value: '0', debt: '0', rent: '0' }])}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-[#00B8FF]/15 text-[#0284C7] dark:text-[#00F5D4] border border-[#00B8FF]/35 hover:bg-[#00B8FF]/25"
              >
                + Add Property
              </button>
            )}
            {rows.length > 1 && (
              <button
                type="button"
                onClick={() => setRows((p) => p.slice(0, -1))}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white/10 text-slate-600 dark:text-slate-300 border border-slate-300/40 dark:border-white/15"
              >
                Remove Last
              </button>
            )}
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary label="Total Net Equity" value={formatCurrency(totals.equity, currency)} accent="green" subtext={`Portfolio LTV: ${formatPercent(totals.ltv, 1)}`} />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Gross Portfolio Value" value={formatCurrency(totals.value, currency)} />
            <ResultMetricRow label="Total Mortgage Debt" value={formatCurrency(totals.debt, currency)} />
            <ResultMetricRow label="Gross Annual Rent" value={formatCurrency(totals.annualRent, currency)} />
            <ResultMetricRow label="Blended Gross Yield" value={formatPercent(totals.grossYield, 2)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 15. Rental Occupancy Calculator */
export function RentalOccupancyCalculator() {
  const [totalUnits, setTotalUnits] = useState('4');
  const [daysInPeriod, setDaysInPeriod] = useState('365');
  const [vacantUnitDays, setVacantUnitDays] = useState('70');

  const negError = hasNegativeInput(totalUnits, daysInPeriod, vacantUnitDays) ? 'Values must be non-negative.' : null;
  const calc = useMemo(() => {
    const capacity = clampNonNegative(totalUnits) * clampNonNegative(daysInPeriod);
    const vacant = Math.min(capacity, clampNonNegative(vacantUnitDays));
    const occupied = Math.max(0, capacity - vacant);
    const occRate = capacity > 0 ? (occupied / capacity) * 100 : 0;
    const vacRate = capacity > 0 ? (vacant / capacity) * 100 : 0;
    return { capacity, occupied, vacant, occRate, vacRate };
  }, [totalUnits, daysInPeriod, vacantUnitDays]);

  const summary = `Rental Occupancy Rate\nTotal Unit-Days: ${calc.capacity}\nOccupied Unit-Days: ${calc.occupied}\nOccupancy Rate: ${formatPercent(calc.occRate, 2)} | Vacancy Rate: ${formatPercent(calc.vacRate, 2)}`;

  return (
    <CalculatorShell
      showCurrencySelector={false}
      validationError={negError}
      copySummaryText={summary}
      downloadFileName="rental-occupancy.txt"
      downloadContent={summary}
      onReset={() => { setTotalUnits('4'); setDaysInPeriod('365'); setVacantUnitDays('70'); }}
      disclaimer="Works for long-term leases or short-term vacation rentals across any reporting period (30, 90, or 365 days)."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="ro-u" label="Total Number of Units / Rooms">
            <input id="ro-u" type="number" min="0" value={totalUnits} onChange={(e) => setTotalUnits(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="ro-d" label="Days in Period">
              <input id="ro-d" type="number" min="1" value={daysInPeriod} onChange={(e) => setDaysInPeriod(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
            <FieldWrapper id="ro-v" label="Total Vacant Unit-Days">
              <input id="ro-v" type="number" min="0" value={vacantUnitDays} onChange={(e) => setVacantUnitDays(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary label="Physical Occupancy Rate" value={formatPercent(calc.occRate, 2)} accent="green" subtext={`Vacancy rate: ${formatPercent(calc.vacRate, 2)}`} />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Occupied Unit-Days" value={formatNumber(calc.occupied, 0)} />
            <ResultMetricRow label="Available Capacity" value={formatNumber(calc.capacity, 0)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 16. Property Expense Calculator */
export function PropertyExpenseCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defRent = selectedCountry?.defaultMonthlyRent ?? 2200;
  const [monthlyRent, setMonthlyRent] = useState(String(defRent));
  const [annualTax, setAnnualTax] = useState(String(Math.round(defRent * 0.9)));
  const [annualInsurance, setAnnualInsurance] = useState(String(Math.round(defRent * 0.4)));
  const [annualMaintenance, setAnnualMaintenance] = useState(String(Math.round(defRent * 1.1)));
  const [annualHoa, setAnnualHoa] = useState('0');
  const [annualUtilities, setAnnualUtilities] = useState('0');

  const negError = hasNegativeInput(monthlyRent, annualTax, annualInsurance, annualMaintenance, annualHoa, annualUtilities) ? 'All inputs must be non-negative.' : null;
  const calc = useMemo(() => {
    const grossAnnual = clampNonNegative(monthlyRent) * 12;
    const totalAnnual = clampNonNegative(annualTax) + clampNonNegative(annualInsurance) + clampNonNegative(annualMaintenance) + clampNonNegative(annualHoa) + clampNonNegative(annualUtilities);
    const ratio = grossAnnual > 0 ? (totalAnnual / grossAnnual) * 100 : 0;
    return { grossAnnual, totalAnnual, monthlyAvg: totalAnnual / 12, ratio };
  }, [monthlyRent, annualTax, annualInsurance, annualMaintenance, annualHoa, annualUtilities]);

  const summary = `Annual Property Expense Summary (${currency})\nTotal Annual Operating Expenses: ${formatCurrency(calc.totalAnnual, currency)}\nMonthly Reserve Average: ${formatCurrency(calc.monthlyAvg, currency)}\nOperating Expense Ratio: ${formatPercent(calc.ratio, 2)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.totalAnnual}
      copySummaryText={summary}
      downloadFileName="property-expenses.txt"
      downloadContent={summary}
      onReset={() => {
        setMonthlyRent(String(defRent)); setAnnualTax(String(Math.round(defRent * 0.9)));
        setAnnualInsurance(String(Math.round(defRent * 0.4))); setAnnualMaintenance(String(Math.round(defRent * 1.1)));
        setAnnualHoa('0'); setAnnualUtilities('0');
      }}
      disclaimer="Excludes mortgage principal and interest. Enter owner-paid operating expenses only."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="pe-r" label={`Monthly Gross Rent (${currency})`}>
            <input id="pe-r" type="number" min="0" value={monthlyRent} onChange={(e) => setMonthlyRent(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pe-t" label={`Annual Property Tax (${currency})`}>
            <input id="pe-t" type="number" min="0" value={annualTax} onChange={(e) => setAnnualTax(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pe-i" label={`Annual Insurance (${currency})`}>
            <input id="pe-i" type="number" min="0" value={annualInsurance} onChange={(e) => setAnnualInsurance(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pe-m" label={`Annual Maintenance & Repairs (${currency})`}>
            <input id="pe-m" type="number" min="0" value={annualMaintenance} onChange={(e) => setAnnualMaintenance(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pe-h" label={`Annual HOA / Strata (${currency})`}>
            <input id="pe-h" type="number" min="0" value={annualHoa} onChange={(e) => setAnnualHoa(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pe-u" label={`Annual Owner-Paid Utilities (${currency})`}>
            <input id="pe-u" type="number" min="0" value={annualUtilities} onChange={(e) => setAnnualUtilities(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary label="Annual Operating Expenses" value={formatCurrency(calc.totalAnnual, currency)} subtext={`Monthly average: ${formatCurrency(calc.monthlyAvg, currency)}`} />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Expense Ratio (% of Rent)" value={formatPercent(calc.ratio, 2)} emphasize />
            <ResultMetricRow label="Pre-Debt NOI" value={formatCurrency(calc.grossAnnual - calc.totalAnnual, currency)} />
          </div>
        </div>
      }
    />
  );
}

/* 17. Property Equity Calculator */
export function PropertyEquityCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defPrice = selectedCountry?.defaultPropertyPrice ?? 500000;
  const [marketValue, setMarketValue] = useState(String(defPrice));
  const [mortgageBalance, setMortgageBalance] = useState(String(Math.round(defPrice * 0.55)));
  const [otherLiens, setOtherLiens] = useState('0');
  const [targetLtvPct, setTargetLtvPct] = useState('80');

  const negError = hasNegativeInput(marketValue, mortgageBalance, otherLiens, targetLtvPct) ? 'Values must be non-negative.' : null;
  const calc = useMemo(() => {
    const val = clampNonNegative(marketValue);
    const totalDebt = clampNonNegative(mortgageBalance) + clampNonNegative(otherLiens);
    const equity = val - totalDebt;
    const eqPct = val > 0 ? (equity / val) * 100 : 0;
    const maxTotalLoan = val * (Math.min(100, clampNonNegative(targetLtvPct)) / 100);
    const usableEquity = Math.max(0, maxTotalLoan - totalDebt);
    return { val, totalDebt, equity, eqPct, usableEquity };
  }, [marketValue, mortgageBalance, otherLiens, targetLtvPct]);

  const summary = `Property Equity (${currency})\nTotal Equity: ${formatCurrency(calc.equity, currency)} (${formatPercent(calc.eqPct, 2)})\nUsable Equity at ${targetLtvPct}% LTV: ${formatCurrency(calc.usableEquity, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.equity}
      copySummaryText={summary}
      downloadFileName="property-equity.txt"
      downloadContent={summary}
      onReset={() => { setMarketValue(String(defPrice)); setMortgageBalance(String(Math.round(defPrice * 0.55))); setOtherLiens('0'); setTargetLtvPct('80'); }}
      disclaimer="Usable equity depends on lender underwriting, appraisal value, income verification, and local maximum LTV rules."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="eq-v" label={`Estimated Market Value (${currency})`}>
            <input id="eq-v" type="number" min="0" value={marketValue} onChange={(e) => setMarketValue(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="eq-m" label={`Remaining Mortgage Balance (${currency})`}>
            <input id="eq-m" type="number" min="0" value={mortgageBalance} onChange={(e) => setMortgageBalance(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="eq-o" label={`Other Loans / Liens (${currency})`}>
            <input id="eq-o" type="number" min="0" value={otherLiens} onChange={(e) => setOtherLiens(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="eq-l" label="Target Max LTV (%)">
            <input id="eq-l" type="number" min="0" max="100" value={targetLtvPct} onChange={(e) => setTargetLtvPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary label="Total Home Equity" value={formatCurrency(calc.equity, currency)} accent={calc.equity >= 0 ? 'green' : 'blue'} subtext={`Ownership share: ${formatPercent(calc.eqPct, 2)}`} />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label="Total Debt / Liens" value={formatCurrency(calc.totalDebt, currency)} />
            <ResultMetricRow label={`Usable Equity (at ${targetLtvPct}% LTV)`} value={formatCurrency(calc.usableEquity, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 18. Commercial Cap Rate Calculator */
export function CommercialCapRateCalculator() {
  const { currency } = useCountry();
  const [annualNoi, setAnnualNoi] = useState('96000');
  const [propertyValue, setPropertyValue] = useState('1500000');
  const [targetCapPct, setTargetCapPct] = useState('6.5');

  const negError = hasNegativeInput(annualNoi, propertyValue, targetCapPct) ? 'Values must be non-negative.' : null;
  const calc = useMemo(() => {
    const noi = clampNonNegative(annualNoi);
    const val = clampNonNegative(propertyValue);
    const cap = val > 0 ? (noi / val) * 100 : 0;
    const tCap = clampNonNegative(targetCapPct);
    const impliedValue = tCap > 0 ? noi / (tCap / 100) : 0;
    return { cap, impliedValue };
  }, [annualNoi, propertyValue, targetCapPct]);

  const summary = `Commercial Cap Rate (${currency})\nCap Rate: ${formatPercent(calc.cap, 2)}\nImplied Value at ${targetCapPct}% Target Cap: ${formatCurrency(calc.impliedValue, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.impliedValue}
      copySummaryText={summary}
      downloadFileName="commercial-cap-rate.txt"
      downloadContent={summary}
      onReset={() => { setAnnualNoi('96000'); setPropertyValue('1500000'); setTargetCapPct('6.5'); }}
      disclaimer="Cap rate reflects unleveraged first-year NOI return and excludes mortgage debt, taxes, and capital improvements."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="cr-noi" label={`Annual Net Operating Income — NOI (${currency})`}>
            <input id="cr-noi" type="number" min="0" value={annualNoi} onChange={(e) => setAnnualNoi(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cr-val" label={`Property Value / Asking Price (${currency})`}>
            <input id="cr-val" type="number" min="0" value={propertyValue} onChange={(e) => setPropertyValue(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cr-tgt" label="Target Cap Rate for Valuation Check (%)">
            <input id="cr-tgt" type="number" min="0.1" max="30" step="0.1" value={targetCapPct} onChange={(e) => setTargetCapPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary label="Capitalization Rate (Cap Rate)" value={formatPercent(calc.cap, 2)} accent="green" subtext="NOI ÷ Property Value" />
          <div className="rounded-2xl border border-[#00B8FF]/20 bg-white/70 dark:bg-[#040D22]/85 px-5 py-3">
            <ResultMetricRow label={`Implied Value at ${targetCapPct}% Cap`} value={formatCurrency(calc.impliedValue, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}
