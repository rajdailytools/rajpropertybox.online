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
  formatPercent,
  hasNegativeInput,
} from '../../utils/formatters';

/* 1. Rental Yield Calculator (Gross) */
export function RentalYieldCalculator() {
  const { currency, selectedCountry } = useCountry();
  const [propertyPrice, setPropertyPrice] = useState(String(selectedCountry?.defaultPropertyPrice ?? 400000));
  const [monthlyRent, setMonthlyRent] = useState(String(selectedCountry?.defaultMonthlyRent ?? 2000));
  const [annualExpenses, setAnnualExpenses] = useState(String(Math.round((selectedCountry?.defaultMonthlyRent ?? 2000) * 2)));

  const negError = hasNegativeInput(propertyPrice, monthlyRent, annualExpenses)
    ? 'Property price, rent, and expenses must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const p = clampNonNegative(propertyPrice);
    const annualRent = clampNonNegative(monthlyRent) * 12;
    const exp = clampNonNegative(annualExpenses);
    const grossYield = p > 0 ? (annualRent / p) * 100 : 0;
    const netYield = p > 0 ? ((annualRent - exp) / p) * 100 : 0;
    const grm = annualRent > 0 ? p / annualRent : 0;
    return { annualRent, grossYield, netYield, noi: annualRent - exp, grm };
  }, [propertyPrice, monthlyRent, annualExpenses]);

  const summary = `Rental Yield (${currency})\nAnnual Gross Rent: ${formatCurrency(calc.annualRent, currency)}\nGross Rental Yield: ${formatPercent(calc.grossYield, 2)}\nNet Yield (After Expenses): ${formatPercent(calc.netYield, 2)}\nGross Rent Multiplier: ${calc.grm.toFixed(1)}×`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.annualRent}
      copySummaryText={summary}
      downloadFileName="rental-yield.txt"
      downloadContent={summary}
      onReset={() => {
        setPropertyPrice(String(selectedCountry?.defaultPropertyPrice ?? 400000));
        setMonthlyRent(String(selectedCountry?.defaultMonthlyRent ?? 2000));
        setAnnualExpenses(String(Math.round((selectedCountry?.defaultMonthlyRent ?? 2000) * 2)));
      }}
      disclaimer="Pre-tax rental yield calculation. Excludes mortgage financing, income taxes, and future market changes."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="ry-p" label={`Property Value / Purchase Price (${currency})`}>
            <input id="ry-p" type="number" min="0" value={propertyPrice} onChange={(e) => setPropertyPrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="ry-r" label={`Expected Monthly Rent (${currency})`}>
            <input id="ry-r" type="number" min="0" value={monthlyRent} onChange={(e) => setMonthlyRent(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="ry-e" label={`Optional Annual Operating Expenses (${currency})`}>
            <input id="ry-e" type="number" min="0" value={annualExpenses} onChange={(e) => setAnnualExpenses(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Gross Rental Yield"
            value={formatPercent(calc.grossYield, 2)}
            accent="green"
            subtext={`Net Yield: ${formatPercent(calc.netYield, 2)}`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Annual Gross Rent" value={formatCurrency(calc.annualRent, currency)} />
            <ResultMetricRow label="Annual Net Operating Income" value={formatCurrency(calc.noi, currency)} />
            <ResultMetricRow label="Gross Rent Multiplier" value={`${calc.grm.toFixed(1)}×`} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 2. Rental Income Calculator */
export function RentalIncomeCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defRent = selectedCountry?.defaultMonthlyRent ?? 2000;
  const [units, setUnits] = useState('1');
  const [monthlyRent, setMonthlyRent] = useState(String(defRent));
  const [otherMonthlyIncome, setOtherMonthlyIncome] = useState('0');
  const [vacancyPct, setVacancyPct] = useState('5');
  const [monthlyExpenses, setMonthlyExpenses] = useState(String(Math.round(defRent * 0.2)));

  const negError = hasNegativeInput(units, monthlyRent, otherMonthlyIncome, vacancyPct, monthlyExpenses)
    ? 'Rental income inputs must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const u = Math.max(0, clampNonNegative(units));
    const grossMonthly = u * clampNonNegative(monthlyRent) + clampNonNegative(otherMonthlyIncome);
    const vac = Math.min(100, clampNonNegative(vacancyPct)) / 100;
    const vacancyLossMonthly = grossMonthly * vac;
    const effectiveMonthly = grossMonthly - vacancyLossMonthly;
    const expM = clampNonNegative(monthlyExpenses);
    const netMonthly = effectiveMonthly - expM;
    return {
      grossMonthly,
      vacancyLossMonthly,
      effectiveMonthly,
      netMonthly,
      annualGross: grossMonthly * 12,
      annualNet: netMonthly * 12,
    };
  }, [units, monthlyRent, otherMonthlyIncome, vacancyPct, monthlyExpenses]);

  const summary = `Rental Income Estimate (${currency})\nEffective Monthly Income: ${formatCurrency(calc.effectiveMonthly, currency)}\nNet Monthly Income (Before Tax/Loan): ${formatCurrency(calc.netMonthly, currency)}\nAnnual Net Rental Income: ${formatCurrency(calc.annualNet, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.annualNet}
      copySummaryText={summary}
      downloadFileName="rental-income.txt"
      downloadContent={summary}
      onReset={() => {
        setUnits('1'); setMonthlyRent(String(defRent)); setOtherMonthlyIncome('0');
        setVacancyPct('5'); setMonthlyExpenses(String(Math.round(defRent * 0.2)));
      }}
      disclaimer="Excludes mortgage payments and personal income taxes. Use the Rental Property Cash Flow calculator to include debt service."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="ri-u" label="Number of Units">
            <input id="ri-u" type="number" min="0" step="1" value={units} onChange={(e) => setUnits(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="ri-r" label={`Monthly Rent per Unit (${currency})`}>
            <input id="ri-r" type="number" min="0" value={monthlyRent} onChange={(e) => setMonthlyRent(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="ri-o" label={`Other Monthly Income (${currency})`} hint="Parking, storage">
            <input id="ri-o" type="number" min="0" value={otherMonthlyIncome} onChange={(e) => setOtherMonthlyIncome(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="ri-v" label="Vacancy Allowance (%)">
            <input id="ri-v" type="number" min="0" max="100" step="0.5" value={vacancyPct} onChange={(e) => setVacancyPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="sm:col-span-2">
            <FieldWrapper id="ri-e" label={`Monthly Operating Expenses (${currency})`}>
              <input id="ri-e" type="number" min="0" value={monthlyExpenses} onChange={(e) => setMonthlyExpenses(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Annual Net Rental Income"
            value={formatCurrency(calc.annualNet, currency)}
            accent={calc.annualNet >= 0 ? 'green' : 'blue'}
            subtext={`${formatCurrency(calc.netMonthly, currency)} per month before tax`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Annual Gross Potential Rent" value={formatCurrency(calc.annualGross, currency)} />
            <ResultMetricRow label="Monthly Vacancy Deduction" value={`−${formatCurrency(calc.vacancyLossMonthly, currency)}`} />
            <ResultMetricRow label="Effective Monthly Income" value={formatCurrency(calc.effectiveMonthly, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 3. Net Rental Yield Calculator */
export function NetRentalYieldCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defPrice = selectedCountry?.defaultPropertyPrice ?? 400000;
  const defRent = selectedCountry?.defaultMonthlyRent ?? 2000;

  const [propertyPrice, setPropertyPrice] = useState(String(defPrice));
  const [purchaseCosts, setPurchaseCosts] = useState(String(Math.round(defPrice * 0.04)));
  const [monthlyRent, setMonthlyRent] = useState(String(defRent));
  const [vacancyPct, setVacancyPct] = useState('5');
  const [annualTax, setAnnualTax] = useState(String(Math.round(defRent * 0.8)));
  const [annualMaintenance, setAnnualMaintenance] = useState(String(Math.round(defRent * 1.2)));
  const [managementPct, setManagementPct] = useState('8');

  const negError = hasNegativeInput(propertyPrice, purchaseCosts, monthlyRent, vacancyPct, annualTax, annualMaintenance, managementPct)
    ? 'All inputs must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const totalCostBasis = clampNonNegative(propertyPrice) + clampNonNegative(purchaseCosts);
    const grossAnnualRent = clampNonNegative(monthlyRent) * 12;
    const effectiveRent = grossAnnualRent * (1 - Math.min(100, clampNonNegative(vacancyPct)) / 100);
    const mgmtFee = effectiveRent * (Math.min(100, clampNonNegative(managementPct)) / 100);
    const totalExpenses = clampNonNegative(annualTax) + clampNonNegative(annualMaintenance) + mgmtFee;
    const noi = effectiveRent - totalExpenses;
    const netYield = totalCostBasis > 0 ? (noi / totalCostBasis) * 100 : 0;
    const grossYield = clampNonNegative(propertyPrice) > 0 ? (grossAnnualRent / clampNonNegative(propertyPrice)) * 100 : 0;
    return { totalCostBasis, grossAnnualRent, effectiveRent, mgmtFee, totalExpenses, noi, netYield, grossYield };
  }, [propertyPrice, purchaseCosts, monthlyRent, vacancyPct, annualTax, annualMaintenance, managementPct]);

  const summary = `Net Rental Yield (${currency})\nTotal Cost Basis: ${formatCurrency(calc.totalCostBasis, currency)}\nEffective Annual Rent: ${formatCurrency(calc.effectiveRent, currency)}\nTotal Expenses: ${formatCurrency(calc.totalExpenses, currency)}\nAnnual NOI: ${formatCurrency(calc.noi, currency)}\nNet Rental Yield: ${formatPercent(calc.netYield, 2)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.noi}
      copySummaryText={summary}
      downloadFileName="net-rental-yield.txt"
      downloadContent={summary}
      onReset={() => {
        setPropertyPrice(String(defPrice)); setPurchaseCosts(String(Math.round(defPrice * 0.04)));
        setMonthlyRent(String(defRent)); setVacancyPct('5'); setAnnualTax(String(Math.round(defRent * 0.8)));
        setAnnualMaintenance(String(Math.round(defRent * 1.2))); setManagementPct('8');
      }}
      disclaimer="Uses all-in purchase cost basis (price + closing costs) and subtracts vacancy, taxes, maintenance, and management fees. Excludes income tax and debt service."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="nry-p" label={`Purchase Price (${currency})`}>
            <input id="nry-p" type="number" min="0" value={propertyPrice} onChange={(e) => setPropertyPrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="nry-pc" label={`Closing / Acquisition Costs (${currency})`}>
            <input id="nry-pc" type="number" min="0" value={purchaseCosts} onChange={(e) => setPurchaseCosts(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="nry-r" label={`Monthly Rent (${currency})`}>
            <input id="nry-r" type="number" min="0" value={monthlyRent} onChange={(e) => setMonthlyRent(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="nry-v" label="Vacancy Rate (%)">
            <input id="nry-v" type="number" min="0" max="100" step="0.5" value={vacancyPct} onChange={(e) => setVacancyPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="nry-t" label={`Annual Property Tax & Insurance (${currency})`}>
            <input id="nry-t" type="number" min="0" value={annualTax} onChange={(e) => setAnnualTax(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="nry-m" label={`Annual Maintenance / HOA (${currency})`}>
            <input id="nry-m" type="number" min="0" value={annualMaintenance} onChange={(e) => setAnnualMaintenance(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="sm:col-span-2">
            <FieldWrapper id="nry-mg" label="Property Management Fee (% of Collected Rent)">
              <input id="nry-mg" type="number" min="0" max="50" step="0.5" value={managementPct} onChange={(e) => setManagementPct(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Net Rental Yield"
            value={formatPercent(calc.netYield, 2)}
            accent={calc.netYield >= 0 ? 'green' : 'blue'}
            subtext={`Gross yield: ${formatPercent(calc.grossYield, 2)}`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Effective Annual Rent" value={formatCurrency(calc.effectiveRent, currency)} />
            <ResultMetricRow label="Management Fee" value={`−${formatCurrency(calc.mgmtFee, currency)}`} />
            <ResultMetricRow label="Total Operating Expenses" value={`−${formatCurrency(calc.totalExpenses, currency)}`} />
            <ResultMetricRow label="Net Operating Income (NOI)" value={formatCurrency(calc.noi, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 4. Rent vs Buy Calculator */
export function RentVsBuyCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defPrice = selectedCountry?.defaultPropertyPrice ?? 450000;
  const defRent = selectedCountry?.defaultMonthlyRent ?? 2200;

  const [homePrice, setHomePrice] = useState(String(defPrice));
  const [downPct, setDownPct] = useState('20');
  const [loanRate, setLoanRate] = useState(String(selectedCountry?.defaultLoanRate ?? 6));
  const [monthlyRent, setMonthlyRent] = useState(String(defRent));
  const [rentIncreasePct, setRentIncreasePct] = useState('3');
  const [homeApprecPct, setHomeApprecPct] = useState('3');
  const [horizonYears, setHorizonYears] = useState('7');
  const [ownerMonthlyCosts, setOwnerMonthlyCosts] = useState(String(Math.round(defRent * 0.2)));

  const negError = hasNegativeInput(homePrice, downPct, loanRate, monthlyRent, rentIncreasePct, horizonYears, ownerMonthlyCosts)
    ? 'Inputs (other than appreciation) must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const price = clampNonNegative(homePrice);
    const down = price * (Math.min(100, clampNonNegative(downPct)) / 100);
    const loan = Math.max(0, price - down);
    const rAnn = clampNonNegative(loanRate);
    const rMon = rAnn / 12 / 100;
    const months = Math.min(360, Math.max(12, Math.round(clampNonNegative(horizonYears) * 12)));
    const loanMonths = 360;
    const emi = computeMonthlyPayment(loan, rAnn, loanMonths);
    const closingBuy = price * 0.03;
    const ownerExtra = clampNonNegative(ownerMonthlyCosts);

    let balance = loan;
    let totalBuyOutflow = down + closingBuy;
    for (let m = 0; m < months; m += 1) {
      const interest = balance * rMon;
      const prin = Math.min(balance, emi - interest);
      balance = Math.max(0, balance - prin);
      totalBuyOutflow += emi + ownerExtra;
    }
    const g = Number.isFinite(parseFloat(homeApprecPct)) ? parseFloat(homeApprecPct) / 100 : 0;
    const futureHomeVal = price * Math.pow(Math.max(0, 1 + g), months / 12);
    const netSaleProceeds = futureHomeVal * 0.96 - balance;
    const netBuyCost = totalBuyOutflow - netSaleProceeds;

    let rent = clampNonNegative(monthlyRent);
    const rentGrowth = clampNonNegative(rentIncreasePct) / 100;
    let totalRentCost = 0;
    for (let y = 0; y < Math.floor(months / 12); y += 1) {
      totalRentCost += rent * 12;
      rent *= 1 + rentGrowth;
    }
    const diff = totalRentCost - netBuyCost;
    const winner = diff > 0 ? 'Buying costs less' : diff < 0 ? 'Renting costs less' : 'Even';
    return { netBuyCost, totalRentCost, futureHomeVal, netSaleProceeds, diff: Math.abs(diff), winner };
  }, [homePrice, downPct, loanRate, monthlyRent, rentIncreasePct, homeApprecPct, horizonYears, ownerMonthlyCosts]);

  const summary = `Rent vs Buy (${currency}, ${horizonYears} yrs)\nNet Cost of Buying: ${formatCurrency(calc.netBuyCost, currency)}\nTotal Cost of Renting: ${formatCurrency(calc.totalRentCost, currency)}\nResult: ${calc.winner} by ${formatCurrency(calc.diff, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.diff}
      copySummaryText={summary}
      downloadFileName="rent-vs-buy.txt"
      downloadContent={summary}
      onReset={() => {
        setHomePrice(String(defPrice)); setDownPct('20'); setLoanRate(String(selectedCountry?.defaultLoanRate ?? 6));
        setMonthlyRent(String(defRent)); setRentIncreasePct('3'); setHomeApprecPct('3');
        setHorizonYears('7'); setOwnerMonthlyCosts(String(Math.round(defRent * 0.2)));
      }}
      disclaimer="Assumes a 30-year loan term, 3% buying closing costs, and 4% selling costs for illustration. Excludes investment returns on unspent down payment cash and tax rules."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="rvb-p" label={`Home Price (${currency})`}>
            <input id="rvb-p" type="number" min="0" value={homePrice} onChange={(e) => setHomePrice(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="rvb-d" label="Down Payment (%)">
            <input id="rvb-d" type="number" min="0" max="100" value={downPct} onChange={(e) => setDownPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="rvb-lr" label="Mortgage Rate (%)">
            <input id="rvb-lr" type="number" min="0" max="40" step="0.1" value={loanRate} onChange={(e) => setLoanRate(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="rvb-r" label={`Monthly Rent (${currency})`}>
            <input id="rvb-r" type="number" min="0" value={monthlyRent} onChange={(e) => setMonthlyRent(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="rvb-ri" label="Annual Rent Increase (%)">
            <input id="rvb-ri" type="number" min="0" max="25" step="0.2" value={rentIncreasePct} onChange={(e) => setRentIncreasePct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="rvb-ha" label="Annual Home Appreciation (%)">
            <input id="rvb-ha" type="number" min="-15" max="20" step="0.2" value={homeApprecPct} onChange={(e) => setHomeApprecPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="rvb-h" label="Horizon (Years)">
            <input id="rvb-h" type="number" min="1" max="30" step="1" value={horizonYears} onChange={(e) => setHorizonYears(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="rvb-oc" label={`Owner Tax / Maint. / Mo (${currency})`}>
            <input id="rvb-oc" type="number" min="0" value={ownerMonthlyCosts} onChange={(e) => setOwnerMonthlyCosts(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label={`After ${horizonYears || 0} Years`}
            value={calc.winner}
            accent="green"
            subtext={`Estimated net difference: ${formatCurrency(calc.diff, currency)}`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Net Cost of Buying" value={formatCurrency(calc.netBuyCost, currency)} />
            <ResultMetricRow label="Total Cost of Renting" value={formatCurrency(calc.totalRentCost, currency)} />
            <ResultMetricRow label="Est. Home Equity at Exit" value={formatCurrency(calc.netSaleProceeds, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 5. Security Deposit Calculator */
export function SecurityDepositCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defRent = selectedCountry?.defaultMonthlyRent ?? 2000;
  const [monthlyRent, setMonthlyRent] = useState(String(defRent));
  const [depositMonths, setDepositMonths] = useState('2');
  const [advanceRentMonths, setAdvanceRentMonths] = useState('1');
  const [brokerageMonths, setBrokerageMonths] = useState('0');
  const [deductions, setDeductions] = useState('0');

  const negError = hasNegativeInput(monthlyRent, depositMonths, advanceRentMonths, brokerageMonths, deductions)
    ? 'All deposit and move-in inputs must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const r = clampNonNegative(monthlyRent);
    const deposit = r * clampNonNegative(depositMonths);
    const advance = r * clampNonNegative(advanceRentMonths);
    const brokerage = r * clampNonNegative(brokerageMonths);
    const moveInTotal = deposit + advance + brokerage;
    const ded = clampNonNegative(deductions);
    const netRefund = Math.max(0, deposit - ded);
    return { deposit, advance, brokerage, moveInTotal, netRefund };
  }, [monthlyRent, depositMonths, advanceRentMonths, brokerageMonths, deductions]);

  const summary = `Security Deposit & Move-In (${currency})\nRefundable Deposit: ${formatCurrency(calc.deposit, currency)}\nTotal Move-In Cash Needed: ${formatCurrency(calc.moveInTotal, currency)}\nProjected Refund After Deductions: ${formatCurrency(calc.netRefund, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.moveInTotal}
      copySummaryText={summary}
      downloadFileName="security-deposit.txt"
      downloadContent={summary}
      onReset={() => {
        setMonthlyRent(String(defRent)); setDepositMonths('2'); setAdvanceRentMonths('1'); setBrokerageMonths('0'); setDeductions('0');
      }}
      disclaimer="Security deposit caps and refund deadlines vary widely by country, state, and city. Enter the terms agreed in your lease."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="sd-r" label={`Monthly Rent (${currency})`}>
            <input id="sd-r" type="number" min="0" value={monthlyRent} onChange={(e) => setMonthlyRent(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="sd-m" label="Deposit (Months of Rent)">
            <input id="sd-m" type="number" min="0" max="24" step="0.5" value={depositMonths} onChange={(e) => setDepositMonths(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="sd-a" label="Advance Rent (Months)">
            <input id="sd-a" type="number" min="0" max="12" step="0.5" value={advanceRentMonths} onChange={(e) => setAdvanceRentMonths(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="sd-b" label="Brokerage / Agency Fee (Months)">
            <input id="sd-b" type="number" min="0" max="6" step="0.25" value={brokerageMonths} onChange={(e) => setBrokerageMonths(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="sm:col-span-2">
            <FieldWrapper id="sd-d" label={`Estimated Move-Out Deductions (${currency})`}>
              <input id="sd-d" type="number" min="0" value={deductions} onChange={(e) => setDeductions(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Total Move-In Cash"
            value={formatCurrency(calc.moveInTotal, currency)}
            subtext={`Refundable deposit: ${formatCurrency(calc.deposit, currency)}`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Advance Rent" value={formatCurrency(calc.advance, currency)} />
            <ResultMetricRow label="Agency / Brokerage Fee" value={formatCurrency(calc.brokerage, currency)} />
            <ResultMetricRow label="Est. Net Deposit Refund" value={formatCurrency(calc.netRefund, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 6. Rental Property Cash Flow Calculator */
export function RentalPropertyCashFlowCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defPrice = selectedCountry?.defaultPropertyPrice ?? 400000;
  const defRent = selectedCountry?.defaultMonthlyRent ?? 2200;

  const [monthlyRent, setMonthlyRent] = useState(String(defRent));
  const [vacancyPct, setVacancyPct] = useState('5');
  const [monthlyMortgage, setMonthlyMortgage] = useState(String(Math.round(defRent * 0.55)));
  const [monthlyTaxIns, setMonthlyTaxIns] = useState(String(Math.round(defRent * 0.12)));
  const [monthlyMaint, setMonthlyMaint] = useState(String(Math.round(defRent * 0.1)));
  const [managementPct, setManagementPct] = useState('8');
  const [cashInvested, setCashInvested] = useState(String(Math.round(defPrice * 0.25)));

  const negError = hasNegativeInput(monthlyRent, vacancyPct, monthlyMortgage, monthlyTaxIns, monthlyMaint, managementPct, cashInvested)
    ? 'Cash flow inputs must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const gross = clampNonNegative(monthlyRent);
    const effective = gross * (1 - Math.min(100, clampNonNegative(vacancyPct)) / 100);
    const mgmt = effective * (Math.min(100, clampNonNegative(managementPct)) / 100);
    const opEx = clampNonNegative(monthlyTaxIns) + clampNonNegative(monthlyMaint) + mgmt;
    const noiMonthly = effective - opEx;
    const debt = clampNonNegative(monthlyMortgage);
    const cashFlowMonthly = noiMonthly - debt;
    const cashFlowAnnual = cashFlowMonthly * 12;
    const invested = clampNonNegative(cashInvested);
    const cocReturn = invested > 0 ? (cashFlowAnnual / invested) * 100 : 0;
    const dscr = debt > 0 ? noiMonthly / debt : 0;
    return { effective, opEx, noiMonthly, cashFlowMonthly, cashFlowAnnual, cocReturn, dscr };
  }, [monthlyRent, vacancyPct, monthlyMortgage, monthlyTaxIns, monthlyMaint, managementPct, cashInvested]);

  const summary = `Rental Cash Flow (${currency})\nMonthly Cash Flow: ${formatCurrency(calc.cashFlowMonthly, currency)}\nAnnual Cash Flow: ${formatCurrency(calc.cashFlowAnnual, currency)}\nCash-on-Cash Return: ${formatPercent(calc.cocReturn, 2)}\nDSCR: ${calc.dscr.toFixed(2)}×`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.cashFlowMonthly}
      copySummaryText={summary}
      downloadFileName="rental-cash-flow.txt"
      downloadContent={summary}
      onReset={() => {
        setMonthlyRent(String(defRent)); setVacancyPct('5'); setMonthlyMortgage(String(Math.round(defRent * 0.55)));
        setMonthlyTaxIns(String(Math.round(defRent * 0.12))); setMonthlyMaint(String(Math.round(defRent * 0.1)));
        setManagementPct('8'); setCashInvested(String(Math.round(defPrice * 0.25)));
      }}
      disclaimer="Pre-tax cash flow model. Negative cash flow indicates monthly out-of-pocket contributions are required to carry the property."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="cf-r" label={`Monthly Gross Rent (${currency})`}>
            <input id="cf-r" type="number" min="0" value={monthlyRent} onChange={(e) => setMonthlyRent(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cf-v" label="Vacancy Rate (%)">
            <input id="cf-v" type="number" min="0" max="100" step="0.5" value={vacancyPct} onChange={(e) => setVacancyPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cf-m" label={`Monthly Mortgage P&I (${currency})`}>
            <input id="cf-m" type="number" min="0" value={monthlyMortgage} onChange={(e) => setMonthlyMortgage(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cf-ti" label={`Monthly Tax & Insurance (${currency})`}>
            <input id="cf-ti" type="number" min="0" value={monthlyTaxIns} onChange={(e) => setMonthlyTaxIns(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cf-mn" label={`Monthly Maint. / CapEx (${currency})`}>
            <input id="cf-mn" type="number" min="0" value={monthlyMaint} onChange={(e) => setMonthlyMaint(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cf-mg" label="Management Fee (%)">
            <input id="cf-mg" type="number" min="0" max="50" step="0.5" value={managementPct} onChange={(e) => setManagementPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <div className="sm:col-span-2">
            <FieldWrapper id="cf-ci" label={`Total Cash Invested (${currency})`} hint="Down payment + closing + rehab">
              <input id="cf-ci" type="number" min="0" value={cashInvested} onChange={(e) => setCashInvested(e.target.value)} className={INPUT_CLASS} />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Monthly Cash Flow"
            value={formatCurrency(calc.cashFlowMonthly, currency)}
            accent={calc.cashFlowMonthly >= 0 ? 'green' : 'blue'}
            subtext={`Annual: ${formatCurrency(calc.cashFlowAnnual, currency)}`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Effective Monthly Rent" value={formatCurrency(calc.effective, currency)} />
            <ResultMetricRow label="Monthly Operating Expenses" value={`−${formatCurrency(calc.opEx, currency)}`} />
            <ResultMetricRow label="Cash-on-Cash Return" value={formatPercent(calc.cocReturn, 2)} emphasize />
            <ResultMetricRow label="DSCR (NOI / Debt)" value={calc.dscr > 0 ? `${calc.dscr.toFixed(2)}×` : '—'} />
          </div>
        </div>
      }
    />
  );
}

/* 7. Property Vacancy Loss Calculator */
export function PropertyVacancyLossCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defRent = selectedCountry?.defaultMonthlyRent ?? 2000;
  const [units, setUnits] = useState('1');
  const [monthlyRent, setMonthlyRent] = useState(String(defRent));
  const [vacantDays, setVacantDays] = useState('21');
  const [turnoverCost, setTurnoverCost] = useState(String(Math.round(defRent * 0.4)));

  const negError = hasNegativeInput(units, monthlyRent, vacantDays, turnoverCost)
    ? 'Vacancy loss inputs must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const u = clampNonNegative(units);
    const annualGross = u * clampNonNegative(monthlyRent) * 12;
    const days = Math.min(365, clampNonNegative(vacantDays));
    const vacancyRate = (days / 365) * 100;
    const rentLoss = annualGross * (days / 365);
    const turnover = u * clampNonNegative(turnoverCost);
    const totalImpact = rentLoss + turnover;
    const effectiveGross = Math.max(0, annualGross - rentLoss);
    return { annualGross, vacancyRate, rentLoss, turnover, totalImpact, effectiveGross };
  }, [units, monthlyRent, vacantDays, turnoverCost]);

  const summary = `Vacancy Loss Estimate (${currency})\nAnnual Potential Rent: ${formatCurrency(calc.annualGross, currency)}\nVacancy Rate: ${formatPercent(calc.vacancyRate, 2)} (${vacantDays} days/yr)\nLost Rent: ${formatCurrency(calc.rentLoss, currency)}\nTotal Vacancy + Turnover Impact: ${formatCurrency(calc.totalImpact, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.totalImpact}
      copySummaryText={summary}
      downloadFileName="vacancy-loss.txt"
      downloadContent={summary}
      onReset={() => {
        setUnits('1'); setMonthlyRent(String(defRent)); setVacantDays('21'); setTurnoverCost(String(Math.round(defRent * 0.4)));
      }}
      disclaimer="Uses a 365-day year to convert vacant days into an annual vacancy rate. Add cleaning, painting, and leasing costs under turnover cost."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="vl-u" label="Number of Units">
            <input id="vl-u" type="number" min="0" step="1" value={units} onChange={(e) => setUnits(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="vl-r" label={`Monthly Rent per Unit (${currency})`}>
            <input id="vl-r" type="number" min="0" value={monthlyRent} onChange={(e) => setMonthlyRent(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="vl-d" label="Vacant Days per Unit per Year">
            <input id="vl-d" type="number" min="0" max="365" step="1" value={vacantDays} onChange={(e) => setVacantDays(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="vl-t" label={`Turnover / Leasing Cost per Unit (${currency})`}>
            <input id="vl-t" type="number" min="0" value={turnoverCost} onChange={(e) => setTurnoverCost(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Total Annual Vacancy Impact"
            value={formatCurrency(calc.totalImpact, currency)}
            subtext={`Vacancy rate: ${formatPercent(calc.vacancyRate, 2)}`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Lost Rent Revenue" value={formatCurrency(calc.rentLoss, currency)} />
            <ResultMetricRow label="Turnover / Leasing Costs" value={formatCurrency(calc.turnover, currency)} />
            <ResultMetricRow label="Effective Gross Income" value={formatCurrency(calc.effectiveGross, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 8. Property Management Cost Calculator */
export function PropertyManagementCostCalculator() {
  const { currency, selectedCountry } = useCountry();
  const defRent = selectedCountry?.defaultMonthlyRent ?? 2000;
  const [monthlyRent, setMonthlyRent] = useState(String(defRent));
  const [units, setUnits] = useState('1');
  const [mgmtFeePct, setMgmtFeePct] = useState('8');
  const [leasingFeePct, setLeasingFeePct] = useState('50');
  const [turnoversPerYear, setTurnoversPerYear] = useState('0.5');
  const [renewalAndMisc, setRenewalAndMisc] = useState('0');

  const negError = hasNegativeInput(monthlyRent, units, mgmtFeePct, leasingFeePct, turnoversPerYear, renewalAndMisc)
    ? 'Management cost inputs must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const u = clampNonNegative(units);
    const rent = clampNonNegative(monthlyRent);
    const annualGross = u * rent * 12;
    const annualMgmt = annualGross * (Math.min(100, clampNonNegative(mgmtFeePct)) / 100);
    const annualLeasing = u * rent * (Math.min(200, clampNonNegative(leasingFeePct)) / 100) * clampNonNegative(turnoversPerYear);
    const annualMisc = clampNonNegative(renewalAndMisc);
    const totalAnnual = annualMgmt + annualLeasing + annualMisc;
    const effectivePct = annualGross > 0 ? (totalAnnual / annualGross) * 100 : 0;
    return { annualGross, annualMgmt, annualLeasing, annualMisc, totalAnnual, totalMonthly: totalAnnual / 12, effectivePct };
  }, [monthlyRent, units, mgmtFeePct, leasingFeePct, turnoversPerYear, renewalAndMisc]);

  const summary = `Property Management Cost (${currency})\nAnnual Management Fee: ${formatCurrency(calc.annualMgmt, currency)}\nAnnual Leasing Fee: ${formatCurrency(calc.annualLeasing, currency)}\nTotal Annual Cost: ${formatCurrency(calc.totalAnnual, currency)} (${formatPercent(calc.effectivePct, 2)} of rent)`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.totalAnnual}
      copySummaryText={summary}
      downloadFileName="property-management-cost.txt"
      downloadContent={summary}
      onReset={() => {
        setMonthlyRent(String(defRent)); setUnits('1'); setMgmtFeePct('8');
        setLeasingFeePct('50'); setTurnoversPerYear('0.5'); setRenewalAndMisc('0');
      }}
      disclaimer="Enter the exact percentage and leasing fee schedule quoted by your property manager. Fees vary significantly by country and market."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="pm-r" label={`Monthly Rent per Unit (${currency})`}>
            <input id="pm-r" type="number" min="0" value={monthlyRent} onChange={(e) => setMonthlyRent(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pm-u" label="Number of Units">
            <input id="pm-u" type="number" min="0" step="1" value={units} onChange={(e) => setUnits(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pm-f" label="Monthly Management Fee (%)">
            <input id="pm-f" type="number" min="0" max="50" step="0.5" value={mgmtFeePct} onChange={(e) => setMgmtFeePct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pm-l" label="Tenant Placement Fee (% of 1 Month Rent)">
            <input id="pm-l" type="number" min="0" max="200" step="5" value={leasingFeePct} onChange={(e) => setLeasingFeePct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pm-t" label="Expected Turnovers / Unit / Year" hint="0.5 = every 2 yrs">
            <input id="pm-t" type="number" min="0" max="12" step="0.1" value={turnoversPerYear} onChange={(e) => setTurnoversPerYear(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pm-m" label={`Annual Renewal / Inspection / Misc (${currency})`}>
            <input id="pm-m" type="number" min="0" value={renewalAndMisc} onChange={(e) => setRenewalAndMisc(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Total Annual Management Cost"
            value={formatCurrency(calc.totalAnnual, currency)}
            subtext={`${formatCurrency(calc.totalMonthly, currency)}/mo (${formatPercent(calc.effectivePct, 2)} of rent)`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Ongoing Management Fees" value={formatCurrency(calc.annualMgmt, currency)} />
            <ResultMetricRow label="Amortized Placement Fees" value={formatCurrency(calc.annualLeasing, currency)} />
            <ResultMetricRow label="Other Annual Fees" value={formatCurrency(calc.annualMisc, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}
