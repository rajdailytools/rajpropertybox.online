import { useState } from 'react';
import {
  CalculatorShell,
  FieldWrapper,
  INPUT_CLASS,
  ResultCardPrimary,
  ResultMetricRow,
} from './CalculatorShell';
import { clampNonNegative, formatCurrency, formatPercent } from '../../utils/formatters';

/* ============================================================
   TOOL 6: Rental Yield Calculator
   ============================================================ */
export function RentalYieldCalculator() {
  const [purchasePrice, setPurchasePrice] = useState('9000000');
  const [closingCosts, setClosingCosts] = useState('500000');
  const [monthlyRent, setMonthlyRent] = useState('28000');
  const [annualExpenses, setAnnualExpenses] = useState('54000');

  const price = clampNonNegative(purchasePrice);
  const closing = clampNonNegative(closingCosts);
  const rentMonthly = clampNonNegative(monthlyRent);
  const expensesAnnual = clampNonNegative(annualExpenses);

  const totalAcquisitionCost = price + closing;
  const grossAnnualRent = rentMonthly * 12;
  const netAnnualRent = grossAnnualRent - expensesAnnual;

  const grossYield = price > 0 ? (grossAnnualRent / price) * 100 : 0;
  const netYield = totalAcquisitionCost > 0 ? (netAnnualRent / totalAcquisitionCost) * 100 : 0;
  const paybackYears = netAnnualRent > 0 ? totalAcquisitionCost / netAnnualRent : null;

  const summary = [
    'Rental Yield Analysis (RajPropertyBox)',
    `Purchase Price: ${formatCurrency(price)} | Total Cost (with closing): ${formatCurrency(totalAcquisitionCost)}`,
    `Monthly Rent: ${formatCurrency(rentMonthly)} | Gross Annual Rent: ${formatCurrency(grossAnnualRent)}`,
    `Annual Expenses: ${formatCurrency(expensesAnnual)} | Net Annual Rent: ${formatCurrency(netAnnualRent)}`,
    `Gross Rental Yield: ${grossYield.toFixed(2)}%`,
    `Net Rental Yield: ${netYield.toFixed(2)}%`,
  ].join('\n');

  const handleReset = () => {
    setPurchasePrice('9000000');
    setClosingCosts('500000');
    setMonthlyRent('28000');
    setAnnualExpenses('54000');
  };

  return (
    <CalculatorShell
      onReset={handleReset}
      copySummaryText={summary}
      downloadFileName="rental-yield-analysis.txt"
      downloadContent={summary}
      disclaimer="Gross Yield divides gross annual rent by purchase price. Net Yield divides net annual rent (after expenses) by total acquisition cost (purchase price + closing costs)."
      inputsPanel={
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="ry-price" label="Property Purchase Price (₹)">
              <input
                id="ry-price"
                type="number"
                min="0"
                step="50000"
                value={purchasePrice}
                onChange={(e) => setPurchasePrice(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper
              id="ry-closing"
              label="Closing / Stamp Duty Costs (₹)"
              hint="Optional (used in Net Yield)"
            >
              <input
                id="ry-closing"
                type="number"
                min="0"
                step="10000"
                value={closingCosts}
                onChange={(e) => setClosingCosts(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="ry-rent" label="Monthly Rent (₹)">
              <input
                id="ry-rent"
                type="number"
                min="0"
                step="500"
                value={monthlyRent}
                onChange={(e) => setMonthlyRent(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper
              id="ry-exp"
              label="Annual Property Expenses (₹)"
              hint="Tax, maintenance, repairs, insurance"
            >
              <input
                id="ry-exp"
                type="number"
                min="0"
                step="1000"
                value={annualExpenses}
                onChange={(e) => setAnnualExpenses(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <ResultCardPrimary
              label="Net Rental Yield"
              value={formatPercent(netYield, 2)}
              subtext="After expenses & closing costs"
            />
            <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/12 dark:border-[#84A98C]/20 p-5 flex flex-col justify-center">
              <div className="text-xs font-semibold tracking-[0.05em] text-[#526B61] dark:text-[#84A98C] uppercase mb-1">
                Gross Rental Yield
              </div>
              <div className="text-2xl sm:text-3xl font-bold font-numeric text-[#172D25] dark:text-[#F3F7F4]">
                {formatPercent(grossYield, 2)}
              </div>
              <div className="mt-1.5 text-xs text-[#647D73] dark:text-[#8CA39A]">
                Before operating expenses
              </div>
            </div>
          </div>

          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4">
            <ResultMetricRow label="Gross Annual Rent" value={formatCurrency(grossAnnualRent)} />
            <ResultMetricRow label="Annual Expenses" value={formatCurrency(expensesAnnual)} />
            <ResultMetricRow label="Net Annual Rent" value={formatCurrency(netAnnualRent)} emphasize />
            <ResultMetricRow
              label="Simple Capital Payback"
              value={paybackYears ? `${paybackYears.toFixed(1)} years` : 'N/A'}
            />
          </div>
        </div>
      }
    />
  );
}

/* ============================================================
   TOOL 7: Rental Income Calculator
   ============================================================ */
export function RentalIncomeCalculator() {
  const [monthlyRent, setMonthlyRent] = useState('32000');
  const [vacancyPercent, setVacancyPercent] = useState('5');
  const [monthlyMaintenance, setMonthlyMaintenance] = useState('2500');
  const [annualPropertyTax, setAnnualPropertyTax] = useState('12000');
  const [annualRepairsOther, setAnnualRepairsOther] = useState('12000');

  const rent = clampNonNegative(monthlyRent);
  const vacancyPct = Math.min(clampNonNegative(vacancyPercent), 100);
  const maintMonthly = clampNonNegative(monthlyMaintenance);
  const propTax = clampNonNegative(annualPropertyTax);
  const otherExp = clampNonNegative(annualRepairsOther);

  const grossAnnualRent = rent * 12;
  const vacancyLoss = (grossAnnualRent * vacancyPct) / 100;
  const effectiveGrossAnnual = grossAnnualRent - vacancyLoss;
  const annualMaintenance = maintMonthly * 12;
  const totalAnnualExpenses = annualMaintenance + propTax + otherExp;
  const netAnnualIncome = effectiveGrossAnnual - totalAnnualExpenses;
  const netMonthlyIncome = netAnnualIncome / 12;
  const expenseRatio = grossAnnualRent > 0 ? ((vacancyLoss + totalAnnualExpenses) / grossAnnualRent) * 100 : 0;

  const summary = [
    'Net Rental Income Estimate (RajPropertyBox)',
    `Gross Monthly Rent: ${formatCurrency(rent)} (${formatCurrency(grossAnnualRent)}/yr)`,
    `Vacancy Allowance (${vacancyPct}%): -${formatCurrency(vacancyLoss)}/yr`,
    `Annual Maintenance: -${formatCurrency(annualMaintenance)}`,
    `Property Tax & Other Upkeep: -${formatCurrency(propTax + otherExp)}`,
    `Estimated Monthly Net Rental Income: ${formatCurrency(netMonthlyIncome)}`,
    `Estimated Annual Net Rental Income: ${formatCurrency(netAnnualIncome)}`,
  ].join('\n');

  const handleReset = () => {
    setMonthlyRent('32000');
    setVacancyPercent('5');
    setMonthlyMaintenance('2500');
    setAnnualPropertyTax('12000');
    setAnnualRepairsOther('12000');
  };

  return (
    <CalculatorShell
      onReset={handleReset}
      copySummaryText={summary}
      downloadFileName="rental-income-cashflow.txt"
      downloadContent={summary}
      disclaimer="Pre-Tax Cash Flow Estimate: Figures represent net operating rental income before income tax and mortgage EMI payments."
      inputsPanel={
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="ri-rent" label="Monthly Rent (₹)">
              <input
                id="ri-rent"
                type="number"
                min="0"
                step="500"
                value={monthlyRent}
                onChange={(e) => setMonthlyRent(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper
              id="ri-vacancy"
              label="Vacancy Allowance (%)"
              hint="8.33% ≈ 1 month/year"
            >
              <input
                id="ri-vacancy"
                type="number"
                min="0"
                max="100"
                step="0.5"
                value={vacancyPercent}
                onChange={(e) => setVacancyPercent(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FieldWrapper id="ri-maint" label="Owner Maint. / Month (₹)">
              <input
                id="ri-maint"
                type="number"
                min="0"
                step="250"
                value={monthlyMaintenance}
                onChange={(e) => setMonthlyMaintenance(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="ri-tax" label="Annual Property Tax (₹)">
              <input
                id="ri-tax"
                type="number"
                min="0"
                step="500"
                value={annualPropertyTax}
                onChange={(e) => setAnnualPropertyTax(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="ri-other" label="Annual Repairs & Other (₹)">
              <input
                id="ri-other"
                type="number"
                min="0"
                step="500"
                value={annualRepairsOther}
                onChange={(e) => setAnnualRepairsOther(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Estimated Annual Net Rental Income"
            value={formatCurrency(netAnnualIncome)}
            subtext={`Monthly Net Average: ${formatCurrency(netMonthlyIncome)} / month`}
          />
          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4">
            <ResultMetricRow label="Gross Annual Rent" value={formatCurrency(grossAnnualRent)} />
            <ResultMetricRow label={`Vacancy Allowance (${vacancyPct}%)`} value={`-${formatCurrency(vacancyLoss)}`} />
            <ResultMetricRow label="Annual Operating Expenses" value={`-${formatCurrency(totalAnnualExpenses)}`} />
            <ResultMetricRow label="Total Drag / Expense Ratio" value={formatPercent(expenseRatio, 1)} />
            <ResultMetricRow label="Monthly Net Rental Income" value={formatCurrency(netMonthlyIncome)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* ============================================================
   TOOL 15: Property Investment Return Calculator
   ============================================================ */
export function PropertyInvestmentReturnCalculator() {
  const [purchaseCost, setPurchaseCost] = useState('7000000');
  const [additionalInvestment, setAdditionalInvestment] = useState('700000');
  const [expectedSellingValue, setExpectedSellingValue] = useState('11500000');
  const [annualNetRent, setAnnualNetRent] = useState('240000');
  const [holdingYears, setHoldingYears] = useState('7');
  const [sellingCosts, setSellingCosts] = useState('150000');

  const buyCost = clampNonNegative(purchaseCost);
  const addCost = clampNonNegative(additionalInvestment);
  const sellVal = clampNonNegative(expectedSellingValue);
  const rentYearly = clampNonNegative(annualNetRent);
  const years = clampNonNegative(holdingYears);
  const exitCosts = clampNonNegative(sellingCosts);

  const totalInvested = buyCost + addCost;
  const cumulativeRent = rentYearly * years;
  const netSaleProceeds = Math.max(0, sellVal - exitCosts);
  const totalProceeds = netSaleProceeds + cumulativeRent;
  const netProfit = totalProceeds - totalInvested;
  const totalRoiPct = totalInvested > 0 ? (netProfit / totalInvested) * 100 : 0;

  const canComputeCagr = totalInvested > 0 && totalProceeds > 0 && years > 0;
  const cagrPct = canComputeCagr
    ? (Math.pow(totalProceeds / totalInvested, 1 / years) - 1) * 100
    : null;

  const summary = [
    'Property Investment Return Projection (RajPropertyBox)',
    `Total Capital Invested: ${formatCurrency(totalInvested)}`,
    `Assumed Selling Value (net of exit cost): ${formatCurrency(netSaleProceeds)}`,
    `Cumulative Net Rental Income (${years} yrs): ${formatCurrency(cumulativeRent)}`,
    `Total Proceeds: ${formatCurrency(totalProceeds)}`,
    `Estimated Profit / Loss: ${formatCurrency(netProfit)}`,
    `Total Return (ROI): ${totalRoiPct.toFixed(2)}%`,
    `Annualized Return (CAGR): ${cagrPct !== null ? `${cagrPct.toFixed(2)}%` : 'N/A'}`,
    'Disclosure: Future selling prices and rental returns are assumptions, not guarantees.',
  ].join('\n');

  const handleReset = () => {
    setPurchaseCost('7000000');
    setAdditionalInvestment('700000');
    setExpectedSellingValue('11500000');
    setAnnualNetRent('240000');
    setHoldingYears('7');
    setSellingCosts('150000');
  };

  return (
    <CalculatorShell
      onReset={handleReset}
      copySummaryText={summary}
      downloadFileName="property-investment-return.txt"
      downloadContent={summary}
      disclaimer="Assumption Disclosure: Future real estate selling values, rent stability, and holding returns are hypothetical projections based on your inputs—never guaranteed returns. Capital gains tax and loan interest are not deducted."
      inputsPanel={
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="inv-buy" label="Purchase Cost (₹)">
              <input
                id="inv-buy"
                type="number"
                min="0"
                step="50000"
                value={purchaseCost}
                onChange={(e) => setPurchaseCost(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper
              id="inv-add"
              label="Additional Investment (₹)"
              hint="Stamp duty, registration, renovation"
            >
              <input
                id="inv-add"
                type="number"
                min="0"
                step="10000"
                value={additionalInvestment}
                onChange={(e) => setAdditionalInvestment(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="inv-sell" label="Expected Selling Value (₹)">
              <input
                id="inv-sell"
                type="number"
                min="0"
                step="50000"
                value={expectedSellingValue}
                onChange={(e) => setExpectedSellingValue(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="inv-exit" label="Selling / Brokerage Costs (₹)">
              <input
                id="inv-exit"
                type="number"
                min="0"
                step="10000"
                value={sellingCosts}
                onChange={(e) => setSellingCosts(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="inv-rent" label="Annual Net Rental Income (₹/yr)">
              <input
                id="inv-rent"
                type="number"
                min="0"
                step="5000"
                value={annualNetRent}
                onChange={(e) => setAnnualNetRent(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="inv-years" label="Holding Period (Years)">
              <input
                id="inv-years"
                type="number"
                min="0"
                max="60"
                step="0.5"
                value={holdingYears}
                onChange={(e) => setHoldingYears(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label={netProfit >= 0 ? 'Estimated Net Profit' : 'Estimated Net Loss'}
            value={formatCurrency(netProfit)}
            subtext={`Total ROI: ${formatPercent(totalRoiPct, 2)} · Annualized (CAGR): ${
              cagrPct !== null ? formatPercent(cagrPct, 2) : 'N/A'
            }`}
          />
          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4">
            <ResultMetricRow label="Total Capital Invested" value={formatCurrency(totalInvested)} />
            <ResultMetricRow label="Net Sale Proceeds" value={formatCurrency(netSaleProceeds)} />
            <ResultMetricRow label="Cumulative Net Rent" value={formatCurrency(cumulativeRent)} />
            <ResultMetricRow label="Total Return Percentage" value={formatPercent(totalRoiPct, 2)} />
            <ResultMetricRow
              label="Annualized Return (CAGR)"
              value={cagrPct !== null ? formatPercent(cagrPct, 2) : 'N/A (requires >0 yrs)'}
              emphasize
            />
          </div>
        </div>
      }
    />
  );
}
