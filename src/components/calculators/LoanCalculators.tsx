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

/* 1. Home Loan EMI Calculator */
export function HomeLoanEmiCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defLoan = Math.round((selectedCountry?.defaultPropertyPrice ?? 450000) * 0.8);
  const defRate = selectedCountry?.defaultLoanRate ?? 6.5;
  const defYears = selectedCountry?.defaultLoanYears ?? 25;

  const [principal, setPrincipal] = useState(String(defLoan));
  const [annualRate, setAnnualRate] = useState(String(defRate));
  const [tenureYears, setTenureYears] = useState(String(defYears));

  const negError = hasNegativeInput(principal, annualRate, tenureYears)
    ? 'Loan amount, interest rate, and tenure must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const p = clampNonNegative(principal);
    const r = clampNonNegative(annualRate);
    const months = Math.max(0, Math.round(clampNonNegative(tenureYears) * 12));
    const emi = computeMonthlyPayment(p, r, months);
    const totalPayment = emi * months;
    const totalInterest = Math.max(0, totalPayment - p);
    const interestShare = totalPayment > 0 ? (totalInterest / totalPayment) * 100 : 0;
    return { p, months, emi, totalPayment, totalInterest, interestShare };
  }, [principal, annualRate, tenureYears]);

  const summary = `Home Loan EMI (${currency})\nLoan Amount: ${formatCurrency(calc.p, currency)}\nInterest Rate: ${annualRate}% p.a. | Tenure: ${tenureYears} years\nMonthly EMI: ${formatCurrency(calc.emi, currency)}\nTotal Interest: ${formatCurrency(calc.totalInterest, currency)}\nTotal Payment: ${formatCurrency(calc.totalPayment, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.emi}
      copySummaryText={summary}
      downloadFileName="home-loan-emi.txt"
      downloadContent={summary}
      onReset={() => {
        setPrincipal(String(defLoan));
        setAnnualRate(String(defRate));
        setTenureYears(String(defYears));
      }}
      disclaimer="Assumes a fixed interest rate with monthly compounding. Floating-rate resets, lender fees, and insurance are not included."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="emi-p" label={`Loan Amount (${currency})`}>
            <input id="emi-p" type="number" min="0" step="any" value={principal} onChange={(e) => setPrincipal(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="emi-r" label="Annual Interest Rate (%)" hint="0% allowed">
              <input id="emi-r" type="number" min="0" max="40" step="0.05" value={annualRate} onChange={(e) => setAnnualRate(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
            <FieldWrapper id="emi-y" label="Loan Tenure (Years)">
              <input id="emi-y" type="number" min="1" max="50" step="1" value={tenureYears} onChange={(e) => setTenureYears(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
          <div className="pt-2">
            <div className="flex justify-between text-xs font-semibold text-[#475569] dark:text-[#94A3B8] mb-1.5">
              <span>Principal ({formatPercent(100 - calc.interestShare, 1)})</span>
              <span>Interest ({formatPercent(calc.interestShare, 1)})</span>
            </div>
            <div className="w-full h-3 rounded-full bg-[#D4A017]/30 overflow-hidden flex">
              <div className="h-full bg-[#1E3A8A] dark:bg-[#60A5FA]" style={{ width: `${Math.max(0, 100 - calc.interestShare)}%` }} />
              <div className="h-full bg-[#D4A017]" style={{ width: `${Math.max(0, calc.interestShare)}%` }} />
            </div>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Monthly EMI"
            value={formatCurrency(calc.emi, currency)}
            subtext={`Across ${calc.months} monthly installments`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Principal Amount" value={formatCurrency(calc.p, currency)} />
            <ResultMetricRow label="Total Interest Payable" value={formatCurrency(calc.totalInterest, currency)} />
            <ResultMetricRow label="Total Amount Payable" value={formatCurrency(calc.totalPayment, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 2. Mortgage Calculator */
export function MortgageCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defPrice = selectedCountry?.defaultPropertyPrice ?? 450000;
  const [homePrice, setHomePrice] = useState(String(defPrice));
  const [downPct, setDownPct] = useState('20');
  const [annualRate, setAnnualRate] = useState(String(selectedCountry?.defaultLoanRate ?? 6.5));
  const [termYears, setTermYears] = useState(String(selectedCountry?.defaultLoanYears ?? 30));
  const [annualTax, setAnnualTax] = useState('0');
  const [annualInsurance, setAnnualInsurance] = useState('0');
  const [monthlyHoa, setMonthlyHoa] = useState('0');

  const negError = hasNegativeInput(homePrice, downPct, annualRate, termYears, annualTax, annualInsurance, monthlyHoa)
    ? 'Mortgage inputs must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const price = clampNonNegative(homePrice);
    const dPct = Math.min(100, clampNonNegative(downPct));
    const downPayment = price * (dPct / 100);
    const loanAmount = Math.max(0, price - downPayment);
    const months = Math.max(0, Math.round(clampNonNegative(termYears) * 12));
    const pi = computeMonthlyPayment(loanAmount, clampNonNegative(annualRate), months);
    const mTax = clampNonNegative(annualTax) / 12;
    const mIns = clampNonNegative(annualInsurance) / 12;
    const mHoa = clampNonNegative(monthlyHoa);
    const totalMonthly = pi + mTax + mIns + mHoa;
    const totalInterest = Math.max(0, pi * months - loanAmount);
    return { downPayment, loanAmount, pi, mTax, mIns, mHoa, totalMonthly, totalInterest };
  }, [homePrice, downPct, annualRate, termYears, annualTax, annualInsurance, monthlyHoa]);

  const summary = `Mortgage Payment Summary (${currency})\nHome Price: ${formatCurrency(clampNonNegative(homePrice), currency)}\nDown Payment: ${formatCurrency(calc.downPayment, currency)} (${downPct}%)\nLoan Amount: ${formatCurrency(calc.loanAmount, currency)}\nPrincipal & Interest: ${formatCurrency(calc.pi, currency)}/mo\nTotal Monthly Payment (PITI+HOA): ${formatCurrency(calc.totalMonthly, currency)}/mo`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.totalMonthly}
      copySummaryText={summary}
      downloadFileName="mortgage-payment-summary.txt"
      downloadContent={summary}
      onReset={() => {
        setHomePrice(String(defPrice)); setDownPct('20'); setAnnualRate(String(selectedCountry?.defaultLoanRate ?? 6.5));
        setTermYears(String(selectedCountry?.defaultLoanYears ?? 30)); setAnnualTax('0'); setAnnualInsurance('0'); setMonthlyHoa('0');
      }}
      disclaimer="Property taxes, insurance, and HOA dues are optional user-entered values. Standard monthly compounding is used (Canadian/UK mortgage compounding conventions may vary)."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="mtg-price" label={`Home Price (${currency})`}>
            <input id="mtg-price" type="number" min="0" value={homePrice} onChange={(e) => setHomePrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="mtg-down" label="Down Payment (%)">
            <input id="mtg-down" type="number" min="0" max="100" step="0.5" value={downPct} onChange={(e) => setDownPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="mtg-rate" label="Annual Interest Rate (%)">
            <input id="mtg-rate" type="number" min="0" max="40" step="0.05" value={annualRate} onChange={(e) => setAnnualRate(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="mtg-term" label="Term (Years)">
            <input id="mtg-term" type="number" min="1" max="50" step="1" value={termYears} onChange={(e) => setTermYears(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="mtg-tax" label={`Annual Property Tax (${currency})`}>
            <input id="mtg-tax" type="number" min="0" value={annualTax} onChange={(e) => setAnnualTax(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="mtg-ins" label={`Annual Insurance (${currency})`}>
            <input id="mtg-ins" type="number" min="0" value={annualInsurance} onChange={(e) => setAnnualInsurance(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="sm:col-span-2">
            <FieldWrapper id="mtg-hoa" label={`Monthly HOA / Service Fee (${currency})`}>
              <input id="mtg-hoa" type="number" min="0" value={monthlyHoa} onChange={(e) => setMonthlyHoa(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Estimated Monthly Payment"
            value={formatCurrency(calc.totalMonthly, currency)}
            subtext={`P&I: ${formatCurrency(calc.pi, currency)}/mo`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Loan Amount" value={formatCurrency(calc.loanAmount, currency)} />
            <ResultMetricRow label="Down Payment" value={formatCurrency(calc.downPayment, currency)} />
            <ResultMetricRow label="Monthly Tax & Insurance" value={formatCurrency(calc.mTax + calc.mIns, currency)} />
            <ResultMetricRow label="Monthly HOA / Service Fee" value={formatCurrency(calc.mHoa, currency)} />
            <ResultMetricRow label="Total Interest Over Term" value={formatCurrency(calc.totalInterest, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 3. Home Loan Eligibility Calculator */
export function HomeLoanEligibilityCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defIncome = Math.round((selectedCountry?.defaultMonthlyRent ?? 2400) * 3.5);
  const [monthlyIncome, setMonthlyIncome] = useState(String(defIncome));
  const [existingEmis, setExistingEmis] = useState('0');
  const [maxFoirPct, setMaxFoirPct] = useState('45');
  const [annualRate, setAnnualRate] = useState(String(selectedCountry?.defaultLoanRate ?? 6.5));
  const [tenureYears, setTenureYears] = useState(String(selectedCountry?.defaultLoanYears ?? 25));

  const negError = hasNegativeInput(monthlyIncome, existingEmis, maxFoirPct, annualRate, tenureYears)
    ? 'Income, obligations, ratio, rate, and tenure must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const inc = clampNonNegative(monthlyIncome);
    const ex = clampNonNegative(existingEmis);
    const foir = Math.min(85, clampNonNegative(maxFoirPct)) / 100;
    const maxEmi = Math.max(0, inc * foir - ex);
    const months = Math.max(0, Math.round(clampNonNegative(tenureYears) * 12));
    const r = clampNonNegative(annualRate) / 12 / 100;
    let eligibleLoan = 0;
    if (months > 0 && maxEmi > 0) {
      if (r === 0) {
        eligibleLoan = maxEmi * months;
      } else {
        const factor = Math.pow(1 + r, months);
        eligibleLoan = maxEmi * ((factor - 1) / (r * factor));
      }
    }
    return { maxEmi, eligibleLoan, totalCap: inc * foir };
  }, [monthlyIncome, existingEmis, maxFoirPct, annualRate, tenureYears]);

  const summary = `Home Loan Eligibility (${currency})\nMonthly Net Income: ${formatCurrency(clampNonNegative(monthlyIncome), currency)}\nMax Eligible Monthly EMI: ${formatCurrency(calc.maxEmi, currency)}\nIndicative Loan Eligibility: ${formatCurrency(calc.eligibleLoan, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.eligibleLoan}
      copySummaryText={summary}
      downloadFileName="loan-eligibility.txt"
      downloadContent={summary}
      onReset={() => {
        setMonthlyIncome(String(defIncome)); setExistingEmis('0'); setMaxFoirPct('45');
        setAnnualRate(String(selectedCountry?.defaultLoanRate ?? 6.5)); setTenureYears(String(selectedCountry?.defaultLoanYears ?? 25));
      }}
      disclaimer="Indicative estimate only. Actual lender approval depends on credit score, employment history, debt-to-income underwriting rules, and property valuation."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="elg-inc" label={`Monthly Net Income (${currency})`}>
            <input id="elg-inc" type="number" min="0" value={monthlyIncome} onChange={(e) => setMonthlyIncome(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="elg-ex" label={`Existing Monthly Debts / EMIs (${currency})`}>
            <input id="elg-ex" type="number" min="0" value={existingEmis} onChange={(e) => setExistingEmis(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="elg-foir" label="Max Debt-to-Income Ratio (%)" hint="Commonly 35%–50%">
            <input id="elg-foir" type="number" min="0" max="85" step="1" value={maxFoirPct} onChange={(e) => setMaxFoirPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="elg-rate" label="Annual Interest Rate (%)">
            <input id="elg-rate" type="number" min="0" max="40" step="0.05" value={annualRate} onChange={(e) => setAnnualRate(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="sm:col-span-2">
            <FieldWrapper id="elg-yrs" label="Loan Tenure (Years)">
              <input id="elg-yrs" type="number" min="1" max="50" step="1" value={tenureYears} onChange={(e) => setTenureYears(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Indicative Loan Eligibility"
            value={formatCurrency(calc.eligibleLoan, currency)}
            accent="green"
            subtext={`Based on ${formatCurrency(calc.maxEmi, currency)}/mo available payment`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Total Monthly Debt Cap" value={formatCurrency(calc.totalCap, currency)} />
            <ResultMetricRow label="Less Existing Obligations" value={`−${formatCurrency(clampNonNegative(existingEmis), currency)}`} />
            <ResultMetricRow label="Available EMI Capacity" value={formatCurrency(calc.maxEmi, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 4. Home Loan Affordability Calculator */
export function HomeLoanAffordabilityCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defIncome = Math.round((selectedCountry?.defaultMonthlyRent ?? 2400) * 3.5);
  const defDown = Math.round((selectedCountry?.defaultPropertyPrice ?? 450000) * 0.2);

  const [monthlyIncome, setMonthlyIncome] = useState(String(defIncome));
  const [monthlyDebts, setMonthlyDebts] = useState('0');
  const [downPaymentCash, setDownPaymentCash] = useState(String(defDown));
  const [annualRate, setAnnualRate] = useState(String(selectedCountry?.defaultLoanRate ?? 6.5));
  const [tenureYears, setTenureYears] = useState(String(selectedCountry?.defaultLoanYears ?? 25));
  const [housingRatioPct, setHousingRatioPct] = useState('30');
  const [monthlyNonLoanCosts, setMonthlyNonLoanCosts] = useState('0');

  const negError = hasNegativeInput(monthlyIncome, monthlyDebts, downPaymentCash, annualRate, tenureYears, housingRatioPct, monthlyNonLoanCosts)
    ? 'All affordability inputs must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const inc = clampNonNegative(monthlyIncome);
    const debts = clampNonNegative(monthlyDebts);
    const down = clampNonNegative(downPaymentCash);
    const housingPct = Math.min(75, clampNonNegative(housingRatioPct)) / 100;
    const nonLoan = clampNonNegative(monthlyNonLoanCosts);
    const budgetForHousing = Math.max(0, Math.min(inc * housingPct, inc * 0.43 - debts));
    const maxPi = Math.max(0, budgetForHousing - nonLoan);
    const months = Math.max(0, Math.round(clampNonNegative(tenureYears) * 12));
    const r = clampNonNegative(annualRate) / 12 / 100;
    let maxLoan = 0;
    if (months > 0 && maxPi > 0) {
      if (r === 0) maxLoan = maxPi * months;
      else {
        const f = Math.pow(1 + r, months);
        maxLoan = maxPi * ((f - 1) / (r * f));
      }
    }
    const maxHomePrice = maxLoan + down;
    return { budgetForHousing, maxPi, maxLoan, maxHomePrice, down };
  }, [monthlyIncome, monthlyDebts, downPaymentCash, annualRate, tenureYears, housingRatioPct, monthlyNonLoanCosts]);

  const summary = `Home Affordability (${currency})\nEstimated Max Home Price: ${formatCurrency(calc.maxHomePrice, currency)}\nMax Mortgage Loan: ${formatCurrency(calc.maxLoan, currency)}\nDown Payment Cash: ${formatCurrency(calc.down, currency)}\nMonthly Housing Budget: ${formatCurrency(calc.budgetForHousing, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.maxHomePrice}
      copySummaryText={summary}
      downloadFileName="home-affordability.txt"
      downloadContent={summary}
      onReset={() => {
        setMonthlyIncome(String(defIncome)); setMonthlyDebts('0'); setDownPaymentCash(String(defDown));
        setAnnualRate(String(selectedCountry?.defaultLoanRate ?? 6.5)); setTenureYears(String(selectedCountry?.defaultLoanYears ?? 25));
        setHousingRatioPct('30'); setMonthlyNonLoanCosts('0');
      }}
      disclaimer="Applies conservative housing-expense caps (your chosen % vs. 43% total debt ceiling) for planning only. Always keep an emergency reserve separate from down payment funds."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="aff-inc" label={`Monthly Gross/Net Income (${currency})`}>
            <input id="aff-inc" type="number" min="0" value={monthlyIncome} onChange={(e) => setMonthlyIncome(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="aff-debt" label={`Monthly Non-Housing Debts (${currency})`}>
            <input id="aff-debt" type="number" min="0" value={monthlyDebts} onChange={(e) => setMonthlyDebts(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="aff-down" label={`Available Down Payment (${currency})`}>
            <input id="aff-down" type="number" min="0" value={downPaymentCash} onChange={(e) => setDownPaymentCash(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="aff-ratio" label="Housing Budget Ratio (%)">
            <input id="aff-ratio" type="number" min="5" max="75" step="1" value={housingRatioPct} onChange={(e) => setHousingRatioPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="aff-rate" label="Interest Rate (% p.a.)">
            <input id="aff-rate" type="number" min="0" max="40" step="0.05" value={annualRate} onChange={(e) => setAnnualRate(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="aff-term" label="Term (Years)">
            <input id="aff-term" type="number" min="1" max="50" step="1" value={tenureYears} onChange={(e) => setTenureYears(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="sm:col-span-2">
            <FieldWrapper id="aff-nonloan" label={`Est. Monthly Tax + Insurance + HOA (${currency})`}>
              <input id="aff-nonloan" type="number" min="0" value={monthlyNonLoanCosts} onChange={(e) => setMonthlyNonLoanCosts(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Estimated Affordable Price"
            value={formatCurrency(calc.maxHomePrice, currency)}
            subtext={`Loan: ${formatCurrency(calc.maxLoan, currency)} + Down Payment`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Max Monthly Housing Budget" value={formatCurrency(calc.budgetForHousing, currency)} />
            <ResultMetricRow label="Available for Principal & Interest" value={formatCurrency(calc.maxPi, currency)} />
            <ResultMetricRow label="Down Payment Applied" value={formatCurrency(calc.down, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 5. Home Loan Down Payment Calculator */
export function HomeLoanDownPaymentCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defPrice = selectedCountry?.defaultPropertyPrice ?? 450000;
  const [propertyPrice, setPropertyPrice] = useState(String(defPrice));
  const [downPct, setDownPct] = useState('20');
  const [closingPct, setClosingPct] = useState('3');
  const [currentSavings, setCurrentSavings] = useState(String(Math.round(defPrice * 0.1)));
  const [monthlySaving, setMonthlySaving] = useState(String(Math.round((selectedCountry?.defaultMonthlyRent ?? 2000) * 0.8)));

  const negError = hasNegativeInput(propertyPrice, downPct, closingPct, currentSavings, monthlySaving)
    ? 'All inputs must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const p = clampNonNegative(propertyPrice);
    const dAmt = p * (Math.min(100, clampNonNegative(downPct)) / 100);
    const cAmt = p * (Math.min(50, clampNonNegative(closingPct)) / 100);
    const totalUpfront = dAmt + cAmt;
    const loanNeeded = Math.max(0, p - dAmt);
    const saved = clampNonNegative(currentSavings);
    const shortfall = Math.max(0, totalUpfront - saved);
    const mSave = clampNonNegative(monthlySaving);
    const monthsToGoal = shortfall > 0 && mSave > 0 ? Math.ceil(shortfall / mSave) : 0;
    return { dAmt, cAmt, totalUpfront, loanNeeded, shortfall, monthsToGoal };
  }, [propertyPrice, downPct, closingPct, currentSavings, monthlySaving]);

  const summary = `Down Payment Plan (${currency})\nProperty Price: ${formatCurrency(clampNonNegative(propertyPrice), currency)}\nDown Payment (${downPct}%): ${formatCurrency(calc.dAmt, currency)}\nClosing Reserve (${closingPct}%): ${formatCurrency(calc.cAmt, currency)}\nTotal Cash Needed: ${formatCurrency(calc.totalUpfront, currency)}\nShortfall: ${formatCurrency(calc.shortfall, currency)} (${calc.monthsToGoal} months)`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.totalUpfront}
      copySummaryText={summary}
      downloadFileName="down-payment-plan.txt"
      downloadContent={summary}
      onReset={() => {
        setPropertyPrice(String(defPrice)); setDownPct('20'); setClosingPct('3');
        setCurrentSavings(String(Math.round(defPrice * 0.1)));
        setMonthlySaving(String(Math.round((selectedCountry?.defaultMonthlyRent ?? 2000) * 0.8)));
      }}
      disclaimer="Does not include interest earned on savings or future property price changes while saving."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="dp-price" label={`Target Property Price (${currency})`}>
            <input id="dp-price" type="number" min="0" value={propertyPrice} onChange={(e) => setPropertyPrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="dp-pct" label="Down Payment (%)">
            <input id="dp-pct" type="number" min="0" max="100" step="0.5" value={downPct} onChange={(e) => setDownPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="dp-cls" label="Est. Closing Costs (%)" hint="Manual input">
            <input id="dp-cls" type="number" min="0" max="50" step="0.25" value={closingPct} onChange={(e) => setClosingPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="dp-saved" label={`Current Savings (${currency})`}>
            <input id="dp-saved" type="number" min="0" value={currentSavings} onChange={(e) => setCurrentSavings(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="sm:col-span-2">
            <FieldWrapper id="dp-ms" label={`Monthly Savings Contribution (${currency})`}>
              <input id="dp-ms" type="number" min="0" value={monthlySaving} onChange={(e) => setMonthlySaving(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Total Upfront Cash Needed"
            value={formatCurrency(calc.totalUpfront, currency)}
            subtext={calc.shortfall > 0 ? `Shortfall: ${formatCurrency(calc.shortfall, currency)}` : 'Savings cover your target!'}
            accent={calc.shortfall === 0 ? 'green' : 'blue'}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Down Payment" value={formatCurrency(calc.dAmt, currency)} />
            <ResultMetricRow label="Closing Cost Reserve" value={formatCurrency(calc.cAmt, currency)} />
            <ResultMetricRow label="Resulting Loan Amount" value={formatCurrency(calc.loanNeeded, currency)} />
            <ResultMetricRow
              label="Months to Reach Goal"
              value={calc.shortfall === 0 ? 'Ready' : calc.monthsToGoal > 0 ? `${calc.monthsToGoal} mos (${formatNumber(calc.monthsToGoal / 12, 1)} yrs)` : 'Enter monthly saving'}
              emphasize
            />
          </div>
        </div>
      }
    />
  );
}

/* 6. Loan Interest Calculator */
export function LoanInterestCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defLoan = Math.round((selectedCountry?.defaultPropertyPrice ?? 400000) * 0.75);
  const [principal, setPrincipal] = useState(String(defLoan));
  const [annualRate, setAnnualRate] = useState(String(selectedCountry?.defaultLoanRate ?? 6.5));
  const [years, setYears] = useState('20');

  const negError = hasNegativeInput(principal, annualRate, years)
    ? 'Principal, interest rate, and duration must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const p = clampNonNegative(principal);
    const r = clampNonNegative(annualRate);
    const y = clampNonNegative(years);
    const months = Math.round(y * 12);
    const emi = computeMonthlyPayment(p, r, months);
    const amortTotal = emi * months;
    const amortInterest = Math.max(0, amortTotal - p);
    const simpleInterest = p * (r / 100) * y;
    const ratio = p > 0 ? (amortInterest / p) * 100 : 0;
    return { p, emi, amortTotal, amortInterest, simpleInterest, ratio };
  }, [principal, annualRate, years]);

  const summary = `Loan Interest Comparison (${currency})\nPrincipal: ${formatCurrency(calc.p, currency)}\nAmortized Loan Total Interest: ${formatCurrency(calc.amortInterest, currency)}\nSimple Interest Equivalent: ${formatCurrency(calc.simpleInterest, currency)}\nInterest-to-Principal Ratio: ${formatPercent(calc.ratio, 1)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.amortInterest}
      copySummaryText={summary}
      downloadFileName="loan-interest.txt"
      downloadContent={summary}
      onReset={() => {
        setPrincipal(String(defLoan)); setAnnualRate(String(selectedCountry?.defaultLoanRate ?? 6.5)); setYears('20');
      }}
      disclaimer="Amortized interest uses standard reducing-balance monthly payments. Simple interest is shown strictly for mathematical comparison."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="li-p" label={`Loan Principal (${currency})`}>
            <input id="li-p" type="number" min="0" value={principal} onChange={(e) => setPrincipal(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="li-r" label="Annual Interest Rate (%)">
              <input id="li-r" type="number" min="0" max="40" step="0.05" value={annualRate} onChange={(e) => setAnnualRate(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
            <FieldWrapper id="li-y" label="Loan Duration (Years)">
              <input id="li-y" type="number" min="1" max="50" step="1" value={years} onChange={(e) => setYears(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Total Amortized Interest"
            value={formatCurrency(calc.amortInterest, currency)}
            subtext={`Equals ${formatPercent(calc.ratio, 1)} of principal`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Monthly Payment (Amortized)" value={formatCurrency(calc.emi, currency)} />
            <ResultMetricRow label="Total Repaid (Principal + Interest)" value={formatCurrency(calc.amortTotal, currency)} />
            <ResultMetricRow label="Simple Interest Comparison" value={formatCurrency(calc.simpleInterest, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 7. Home Loan Prepayment Calculator */
export function HomeLoanPrepaymentCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defLoan = Math.round((selectedCountry?.defaultPropertyPrice ?? 450000) * 0.8);
  const [principal, setPrincipal] = useState(String(defLoan));
  const [annualRate, setAnnualRate] = useState(String(selectedCountry?.defaultLoanRate ?? 6.5));
  const [tenureYears, setTenureYears] = useState('25');
  const [extraMonthly, setExtraMonthly] = useState(String(Math.round(defLoan * 0.001)));
  const [annualLumpSum, setAnnualLumpSum] = useState('0');

  const negError = hasNegativeInput(principal, annualRate, tenureYears, extraMonthly, annualLumpSum)
    ? 'All loan and prepayment inputs must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const p = clampNonNegative(principal);
    const rAnnual = clampNonNegative(annualRate);
    const r = rAnnual / 12 / 100;
    const baseMonths = Math.max(0, Math.round(clampNonNegative(tenureYears) * 12));
    const baseEmi = computeMonthlyPayment(p, rAnnual, baseMonths);
    const baseInterest = Math.max(0, baseEmi * baseMonths - p);

    const extraM = clampNonNegative(extraMonthly);
    const lumpY = clampNonNegative(annualLumpSum);

    let balance = p;
    let totalIntNew = 0;
    let monthsNew = 0;
    while (balance > 0.01 && monthsNew < baseMonths + 1) {
      monthsNew += 1;
      const interest = balance * r;
      totalIntNew += interest;
      let principalPaid = baseEmi - interest + extraM;
      if (monthsNew % 12 === 0 && lumpY > 0) principalPaid += lumpY;
      if (principalPaid >= balance) {
        balance = 0;
        break;
      }
      balance -= principalPaid;
    }

    const interestSaved = Math.max(0, baseInterest - totalIntNew);
    const monthsSaved = Math.max(0, baseMonths - monthsNew);
    return { baseEmi, baseInterest, totalIntNew, interestSaved, baseMonths, monthsNew, monthsSaved };
  }, [principal, annualRate, tenureYears, extraMonthly, annualLumpSum]);

  const summary = `Home Loan Prepayment Savings (${currency})\nInterest Saved: ${formatCurrency(calc.interestSaved, currency)}\nTime Saved: ${calc.monthsSaved} months (${formatNumber(calc.monthsSaved / 12, 1)} years)\nNew Payoff Time: ${formatNumber(calc.monthsNew / 12, 1)} years`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.interestSaved}
      copySummaryText={summary}
      downloadFileName="loan-prepayment-savings.txt"
      downloadContent={summary}
      onReset={() => {
        setPrincipal(String(defLoan)); setAnnualRate(String(selectedCountry?.defaultLoanRate ?? 6.5));
        setTenureYears('25'); setExtraMonthly(String(Math.round(defLoan * 0.001))); setAnnualLumpSum('0');
      }}
      disclaimer="Assumes extra payments reduce principal directly with zero prepayment penalties. Verify your lender's prepayment terms before making lump-sum payments."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="pre-p" label={`Loan Balance / Principal (${currency})`}>
            <input id="pre-p" type="number" min="0" value={principal} onChange={(e) => setPrincipal(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pre-r" label="Annual Interest Rate (%)">
            <input id="pre-r" type="number" min="0" max="40" step="0.05" value={annualRate} onChange={(e) => setAnnualRate(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pre-y" label="Remaining / Original Tenure (Years)">
            <input id="pre-y" type="number" min="1" max="50" step="1" value={tenureYears} onChange={(e) => setTenureYears(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pre-em" label={`Extra Monthly Payment (${currency})`}>
            <input id="pre-em" type="number" min="0" value={extraMonthly} onChange={(e) => setExtraMonthly(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="sm:col-span-2">
            <FieldWrapper id="pre-ly" label={`Extra Annual Lump Sum (${currency})`} hint="Applied every 12th month">
              <input id="pre-ly" type="number" min="0" value={annualLumpSum} onChange={(e) => setAnnualLumpSum(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Estimated Interest Saved"
            value={formatCurrency(calc.interestSaved, currency)}
            accent="green"
            subtext={`Time saved: ${calc.monthsSaved} months (${formatNumber(calc.monthsSaved / 12, 1)} yrs)`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Standard Monthly EMI" value={formatCurrency(calc.baseEmi, currency)} />
            <ResultMetricRow label="Original Total Interest" value={formatCurrency(calc.baseInterest, currency)} />
            <ResultMetricRow label="Interest With Prepayments" value={formatCurrency(calc.totalIntNew, currency)} />
            <ResultMetricRow label="New Payoff Horizon" value={`${formatNumber(calc.monthsNew / 12, 1)} yrs (${calc.monthsNew} mos)`} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 8. Mortgage Amortization Calculator */
export function MortgageAmortizationCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defLoan = Math.round((selectedCountry?.defaultPropertyPrice ?? 450000) * 0.8);
  const [principal, setPrincipal] = useState(String(defLoan));
  const [annualRate, setAnnualRate] = useState(String(selectedCountry?.defaultLoanRate ?? 6.5));
  const [termYears, setTermYears] = useState('20');

  const negError = hasNegativeInput(principal, annualRate, termYears)
    ? 'Loan amount, rate, and term must be non-negative.'
    : null;

  const schedule = useMemo(() => {
    const p = clampNonNegative(principal);
    const rAnnual = clampNonNegative(annualRate);
    const r = rAnnual / 12 / 100;
    const yearsCount = Math.min(50, Math.max(0, Math.round(clampNonNegative(termYears))));
    const months = yearsCount * 12;
    const emi = computeMonthlyPayment(p, rAnnual, months);

    let balance = p;
    let totalInterest = 0;
    const yearly: Array<{ year: number; principalPaid: number; interestPaid: number; endingBalance: number }> = [];

    for (let y = 1; y <= yearsCount; y += 1) {
      let yPrin = 0;
      let yInt = 0;
      for (let m = 0; m < 12; m += 1) {
        if (balance <= 0.01) break;
        const intPart = balance * r;
        const prinPart = Math.min(balance, emi - intPart);
        yInt += intPart;
        yPrin += prinPart;
        balance = Math.max(0, balance - prinPart);
      }
      totalInterest += yInt;
      yearly.push({ year: y, principalPaid: yPrin, interestPaid: yInt, endingBalance: balance });
    }
    return { emi, totalInterest, totalPaid: p + totalInterest, yearly };
  }, [principal, annualRate, termYears]);

  const csvContent = [
    'Year,Principal Paid,Interest Paid,Ending Balance',
    ...schedule.yearly.map(
      (row) => `${row.year},${row.principalPaid.toFixed(2)},${row.interestPaid.toFixed(2)},${row.endingBalance.toFixed(2)}`
    ),
  ].join('\n');

  const summary = `Mortgage Amortization (${currency})\nMonthly Payment: ${formatCurrency(schedule.emi, currency)}\nTotal Interest: ${formatCurrency(schedule.totalInterest, currency)}\nTotal Paid: ${formatCurrency(schedule.totalPaid, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={schedule.emi}
      copySummaryText={summary}
      downloadFileName="mortgage-amortization-schedule.csv"
      downloadContent={csvContent}
      downloadMimeType="text/csv;charset=utf-8"
      onReset={() => {
        setPrincipal(String(defLoan)); setAnnualRate(String(selectedCountry?.defaultLoanRate ?? 6.5)); setTermYears('20');
      }}
      disclaimer="Annual amortization summary derived from standard fixed-rate monthly compounding. Download CSV for the full year-by-year table."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <FieldWrapper id="am-p" label={`Loan Amount (${currency})`}>
            <input id="am-p" type="number" min="0" value={principal} onChange={(e) => setPrincipal(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="am-r" label="Interest Rate (%)">
            <input id="am-r" type="number" min="0" max="40" step="0.05" value={annualRate} onChange={(e) => setAnnualRate(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="am-y" label="Term (Years)">
            <input id="am-y" type="number" min="1" max="50" step="1" value={termYears} onChange={(e) => setTermYears(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Fixed Monthly Payment"
            value={formatCurrency(schedule.emi, currency)}
            subtext={`Total interest: ${formatCurrency(schedule.totalInterest, currency)}`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Principal" value={formatCurrency(clampNonNegative(principal), currency)} />
            <ResultMetricRow label="Total Paid" value={formatCurrency(schedule.totalPaid, currency)} emphasize />
          </div>
        </div>
      }
      extraContent={
        schedule.yearly.length > 0 && (
          <div className="rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 p-5 sm:p-6 overflow-x-auto">
            <h3 className="text-base font-bold text-[#1E293B] dark:text-[#F8FAFC] mb-4">Annual Amortization Schedule</h3>
            <table className="w-full text-sm text-left min-w-[520px]">
              <thead>
                <tr className="border-b border-[#1E293B]/10 dark:border-[#60A5FA]/15 text-xs uppercase tracking-wider text-[#64748B] dark:text-[#94A3B8]">
                  <th className="py-2.5 pr-4">Year</th>
                  <th className="py-2.5 pr-4 text-right">Principal Paid</th>
                  <th className="py-2.5 pr-4 text-right">Interest Paid</th>
                  <th className="py-2.5 text-right">Ending Balance</th>
                </tr>
              </thead>
              <tbody>
                {schedule.yearly.map((row) => (
                  <tr key={row.year} className="border-b border-[#1E293B]/6 dark:border-[#60A5FA]/10">
                    <td className="py-2.5 pr-4 font-medium text-[#1E293B] dark:text-[#E2E8F0]">Year {row.year}</td>
                    <td className="py-2.5 pr-4 text-right font-numeric text-[#15803D] dark:text-[#4ADE80]">{formatCurrency(row.principalPaid, currency)}</td>
                    <td className="py-2.5 pr-4 text-right font-numeric text-[#B45309] dark:text-[#D4A017]">{formatCurrency(row.interestPaid, currency)}</td>
                    <td className="py-2.5 text-right font-numeric text-[#1E293B] dark:text-[#E2E8F0]">{formatCurrency(row.endingBalance, currency)}</td>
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
