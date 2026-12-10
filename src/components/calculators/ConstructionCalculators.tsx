import { useMemo, useState } from 'react';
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
   TOOL 13: Construction Cost Calculator
   ============================================================ */
const QUALITY_TIERS = [
  { id: 'economy', label: 'Economy Finish (Reference ₹1,600/sq ft)', defaultRateSqFt: 1600 },
  { id: 'standard', label: 'Standard Finish (Reference ₹1,950/sq ft)', defaultRateSqFt: 1950 },
  { id: 'premium', label: 'Premium Finish (Reference ₹2,450/sq ft)', defaultRateSqFt: 2450 },
  { id: 'luxury', label: 'Luxury Custom Finish (Reference ₹3,200/sq ft)', defaultRateSqFt: 3200 },
];

export function ConstructionCostCalculator() {
  const [builtUpArea, setBuiltUpArea] = useState('1800');
  const [unit, setUnit] = useState<'sqft' | 'sqm'>('sqft');
  const [tier, setTier] = useState('standard');
  const [ratePerUnit, setRatePerUnit] = useState('1950');
  const [architectFees, setArchitectFees] = useState('120000');
  const [approvalsAndUtilities, setApprovalsAndUtilities] = useState('130000');
  const [contingencyPct, setContingencyPct] = useState('5');

  const area = clampNonNegative(builtUpArea);
  const rate = clampNonNegative(ratePerUnit);
  const arch = clampNonNegative(architectFees);
  const approvals = clampNonNegative(approvalsAndUtilities);
  const contPct = Math.min(clampNonNegative(contingencyPct), 50);

  const areaSqFt = unit === 'sqft' ? area : area * 10.7639104;
  const baseConstructionCost = area * rate;
  const additionalTotal = arch + approvals;
  const subtotal = baseConstructionCost + additionalTotal;
  const contingencyAmount = (subtotal * contPct) / 100;
  const grandTotal = subtotal + contingencyAmount;
  const effectivePerSqFt = areaSqFt > 0 ? grandTotal / areaSqFt : 0;

  // Indicative industry civil split (approx 68% materials, 32% labour)
  const estMaterials = baseConstructionCost * 0.68;
  const estLabour = baseConstructionCost * 0.32;

  const handleTierChange = (nextTier: string) => {
    setTier(nextTier);
    const found = QUALITY_TIERS.find((t) => t.id === nextTier);
    if (found) {
      const rateVal =
        unit === 'sqft'
          ? found.defaultRateSqFt
          : Math.round(found.defaultRateSqFt * 10.7639104);
      setRatePerUnit(String(rateVal));
    }
  };

  const handleUnitChange = (nextUnit: 'sqft' | 'sqm') => {
    if (nextUnit === unit) return;
    const currentRate = clampNonNegative(ratePerUnit);
    if (nextUnit === 'sqm') {
      setRatePerUnit(String(Math.round(currentRate * 10.7639104)));
    } else {
      setRatePerUnit(String(Math.round(currentRate / 10.7639104)));
    }
    setUnit(nextUnit);
  };

  const unitLabel = unit === 'sqft' ? 'sq ft' : 'sq m';

  const summary = [
    'House Construction Cost Estimate (RajPropertyBox)',
    `Built-up Area: ${formatNumber(area, 2)} ${unitLabel} (${formatNumber(areaSqFt, 0)} sq ft)`,
    `Specification Tier: ${tier} | Editable Rate: ${formatCurrency(rate)}/${unitLabel}`,
    `Base Civil & Finishing Cost: ${formatCurrency(baseConstructionCost)}`,
    `Additional Expenses (Design + Approvals): ${formatCurrency(additionalTotal)}`,
    `Contingency Reserve (${contPct}%): ${formatCurrency(contingencyAmount)}`,
    `Total Estimated Construction Budget: ${formatCurrency(grandTotal)}`,
    `Effective Cost per Sq Ft: ${formatCurrency(effectivePerSqFt)}`,
    'Note: Indicative estimate only; obtain a contractor BOQ for binding quotes.',
  ].join('\n');

  return (
    <CalculatorShell
      onReset={() => {
        setBuiltUpArea('1800');
        setUnit('sqft');
        setTier('standard');
        setRatePerUnit('1950');
        setArchitectFees('120000');
        setApprovalsAndUtilities('130000');
        setContingencyPct('5');
      }}
      copySummaryText={summary}
      downloadFileName="construction-cost-estimate.txt"
      downloadContent={summary}
      disclaimer="Estimate Only — Not Guaranteed Pricing: Construction costs depend heavily on city, steel/cement prices, soil foundation depth, and material brands. Always verify with a local civil engineer BOQ."
      inputsPanel={
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="cc-area" label={`Total Built-up Area (${unitLabel})`} hint="All floors combined">
              <input
                id="cc-area"
                type="number"
                min="0"
                step="any"
                value={builtUpArea}
                onChange={(e) => setBuiltUpArea(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="cc-unit" label="Area Unit">
              <select
                id="cc-unit"
                value={unit}
                onChange={(e) => handleUnitChange(e.target.value as 'sqft' | 'sqm')}
                className={SELECT_CLASS}
              >
                <option value="sqft">Square Feet (sq ft)</option>
                <option value="sqm">Square Metres (sq m)</option>
              </select>
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="cc-tier" label="Construction Specification">
              <select
                id="cc-tier"
                value={tier}
                onChange={(e) => handleTierChange(e.target.value)}
                className={SELECT_CLASS}
              >
                {QUALITY_TIERS.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.label}
                  </option>
                ))}
              </select>
            </FieldWrapper>
            <FieldWrapper
              id="cc-rate"
              label={`Editable Cost per ${unitLabel} (₹)`}
              hint="Adjust to local rate"
            >
              <input
                id="cc-rate"
                type="number"
                min="0"
                step="50"
                value={ratePerUnit}
                onChange={(e) => setRatePerUnit(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FieldWrapper id="cc-arch" label="Architect / Structural (₹)">
              <input
                id="cc-arch"
                type="number"
                min="0"
                step="5000"
                value={architectFees}
                onChange={(e) => setArchitectFees(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="cc-app" label="Approvals / Compound (₹)">
              <input
                id="cc-app"
                type="number"
                min="0"
                step="5000"
                value={approvalsAndUtilities}
                onChange={(e) => setApprovalsAndUtilities(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="cc-cont" label="Contingency (%)">
              <input
                id="cc-cont"
                type="number"
                min="0"
                max="50"
                step="1"
                value={contingencyPct}
                onChange={(e) => setContingencyPct(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Estimated Total Construction Cost"
            value={formatCurrency(grandTotal)}
            subtext={`All-in effective rate: ${formatCurrency(effectivePerSqFt)} per sq ft`}
          />
          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4">
            <ResultMetricRow label="Base Construction Cost" value={formatCurrency(baseConstructionCost)} />
            <ResultMetricRow label="Indicative Materials (~68%)" value={formatCurrency(estMaterials)} />
            <ResultMetricRow label="Indicative Labour (~32%)" value={formatCurrency(estLabour)} />
            <ResultMetricRow label="Additional Expenses" value={formatCurrency(additionalTotal)} />
            <ResultMetricRow
              label={`Contingency (${contPct}%)`}
              value={formatCurrency(contingencyAmount)}
              emphasize
            />
          </div>
        </div>
      }
    />
  );
}

/* ============================================================
   TOOL 14: House Building Budget Calculator
   ============================================================ */
interface BudgetStage {
  id: string;
  label: string;
  percent: number;
  amount: number;
}

const DEFAULT_STAGES: Array<{ id: string; label: string; percent: number }> = [
  { id: 'foundation', label: 'Foundation & Excavation', percent: 12 },
  { id: 'structure', label: 'RCC Structure & Roof Slab', percent: 24 },
  { id: 'brickwork', label: 'Brickwork & Plastering', percent: 14 },
  { id: 'flooring', label: 'Flooring & Tiling', percent: 12 },
  { id: 'electrical', label: 'Electrical Work & Fittings', percent: 8 },
  { id: 'plumbing', label: 'Plumbing & Sanitaryware', percent: 8 },
  { id: 'painting', label: 'Painting & Waterproofing', percent: 7 },
  { id: 'finishing', label: 'Doors, Windows & Finishing', percent: 15 },
];

export function HouseBuildingBudgetCalculator() {
  const [mode, setMode] = useState<'percent' | 'amount'>('percent');
  const [targetBudget, setTargetBudget] = useState('4000000');
  const [stages, setStages] = useState<BudgetStage[]>(() =>
    DEFAULT_STAGES.map((s) => ({
      ...s,
      amount: Math.round((4000000 * s.percent) / 100),
    }))
  );

  const budgetVal = clampNonNegative(targetBudget);

  const computedStages = useMemo(() => {
    if (mode === 'percent') {
      return stages.map((s) => ({
        ...s,
        computedAmount: (budgetVal * s.percent) / 100,
        computedPercent: s.percent,
      }));
    }
    const sumAmount = stages.reduce((acc, s) => acc + s.amount, 0);
    return stages.map((s) => ({
      ...s,
      computedAmount: s.amount,
      computedPercent: sumAmount > 0 ? (s.amount / sumAmount) * 100 : 0,
    }));
  }, [mode, budgetVal, stages]);

  const totalPct = computedStages.reduce((acc, s) => acc + s.computedPercent, 0);
  const totalAmount = computedStages.reduce((acc, s) => acc + s.computedAmount, 0);
  const pctWarning =
    mode === 'percent' && Math.abs(totalPct - 100) > 0.05
      ? `Stage percentages currently total ${totalPct.toFixed(1)}% instead of 100%. Adjust values or click "Normalize to 100%".`
      : null;

  const handleStageChange = (id: string, raw: string) => {
    const val = clampNonNegative(raw);
    setStages((prev) =>
      prev.map((s) => {
        if (s.id !== id) return s;
        if (mode === 'percent') {
          return { ...s, percent: val, amount: Math.round((budgetVal * val) / 100) };
        }
        return { ...s, amount: val };
      })
    );
  };

  const switchMode = (nextMode: 'percent' | 'amount') => {
    if (nextMode === mode) return;
    if (nextMode === 'amount') {
      setStages((prev) =>
        prev.map((s) => ({ ...s, amount: Math.round((budgetVal * s.percent) / 100) }))
      );
    } else {
      const sum = stages.reduce((acc, s) => acc + s.amount, 0);
      setTargetBudget(String(Math.round(sum)));
      setStages((prev) =>
        prev.map((s) => ({
          ...s,
          percent: sum > 0 ? Number(((s.amount / sum) * 100).toFixed(2)) : 0,
        }))
      );
    }
    setMode(nextMode);
  };

  const normalizePercentages = () => {
    const sum = stages.reduce((acc, s) => acc + s.percent, 0);
    if (sum <= 0) return;
    setStages((prev) =>
      prev.map((s) => ({
        ...s,
        percent: Number(((s.percent / sum) * 100).toFixed(2)),
      }))
    );
  };

  const csvContent = useMemo(() => {
    const header = 'Construction Stage,Allocation (%),Estimated Amount (INR)';
    const rows = computedStages.map(
      (s) => `"${s.label}",${s.computedPercent.toFixed(2)},${Math.round(s.computedAmount)}`
    );
    return [header, ...rows, `"Total Estimated Budget",${totalPct.toFixed(2)},${Math.round(totalAmount)}`].join('\n');
  }, [computedStages, totalPct, totalAmount]);

  const copySummary = [
    'House Building Budget Breakdown (RajPropertyBox)',
    ...computedStages.map(
      (s) => `${s.label}: ${s.computedPercent.toFixed(1)}% — ${formatCurrency(s.computedAmount)}`
    ),
    `Total Estimated Budget: ${formatCurrency(totalAmount)}`,
  ].join('\n');

  const handleReset = () => {
    setMode('percent');
    setTargetBudget('4000000');
    setStages(
      DEFAULT_STAGES.map((s) => ({
        ...s,
        amount: Math.round((4000000 * s.percent) / 100),
      }))
    );
  };

  return (
    <CalculatorShell
      onReset={handleReset}
      copySummaryText={copySummary}
      downloadFileName="house-building-budget.csv"
      downloadContent={csvContent}
      downloadMimeType="text/csv;charset=utf-8"
      validationError={pctWarning}
      disclaimer="All 8 construction stage percentages and rupee amounts are fully editable. Adjust shares for deep soil foundations, multi-storey RCC work, or bespoke interior finishes."
      inputsPanel={
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] p-1 border border-[#172D25]/10 dark:border-[#84A98C]/20">
              <button
                type="button"
                onClick={() => switchMode('percent')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  mode === 'percent'
                    ? 'bg-[#064E3B] text-white'
                    : 'text-[#4F685E] dark:text-[#A8BEB5]'
                }`}
              >
                Edit by Percentage (%)
              </button>
              <button
                type="button"
                onClick={() => switchMode('amount')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  mode === 'amount'
                    ? 'bg-[#064E3B] text-white'
                    : 'text-[#4F685E] dark:text-[#A8BEB5]'
                }`}
              >
                Edit by Direct Amount (₹)
              </button>
            </div>

            {mode === 'percent' && Math.abs(totalPct - 100) > 0.05 && (
              <button
                type="button"
                onClick={normalizePercentages}
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#C5A059] text-[#172D25] hover:bg-[#B89249] transition-colors whitespace-nowrap"
              >
                Normalize to 100%
              </button>
            )}
          </div>

          {mode === 'percent' && (
            <FieldWrapper id="hbb-total" label="Target Total Construction Budget (₹)">
              <input
                id="hbb-total"
                type="number"
                min="0"
                step="50000"
                value={targetBudget}
                onChange={(e) => setTargetBudget(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {computedStages.map((stage) => (
              <FieldWrapper
                key={stage.id}
                id={`hbb-${stage.id}`}
                label={stage.label}
                hint={
                  mode === 'percent'
                    ? formatCurrency(stage.computedAmount)
                    : formatPercent(stage.computedPercent, 1)
                }
              >
                <input
                  id={`hbb-${stage.id}`}
                  type="number"
                  min="0"
                  step={mode === 'percent' ? '0.5' : '10000'}
                  value={mode === 'percent' ? stage.percent : stage.amount}
                  onChange={(e) => handleStageChange(stage.id, e.target.value)}
                  className={INPUT_CLASS}
                />
              </FieldWrapper>
            ))}
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Total Estimated Building Budget"
            value={formatCurrency(totalAmount)}
            subtext={`Sum of all 8 stages (${formatPercent(totalPct, 1)} allocated)`}
          />

          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4 space-y-3">
            {computedStages.map((stage) => (
              <div key={stage.id} className="space-y-1">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-[#3C564C] dark:text-[#C7D7D0]">
                    {stage.label}
                  </span>
                  <span className="font-numeric font-semibold text-[#172D25] dark:text-[#F3F7F4]">
                    {formatCurrency(stage.computedAmount)} ({stage.computedPercent.toFixed(1)}%)
                  </span>
                </div>
                <div className="w-full h-1.5 rounded-full bg-[#172D25]/10 dark:bg-white/10 overflow-hidden">
                  <div
                    className="h-full bg-[#064E3B] dark:bg-[#C5A059] rounded-full transition-all duration-200"
                    style={{ width: `${Math.min(100, Math.max(0, stage.computedPercent))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      }
    />
  );
}

/* ============================================================
   TOOL 17: Home Renovation Cost Calculator
   ============================================================ */
const ROOM_OPTIONS = [
  { id: 'kitchen', label: 'Kitchen Remodel', defaultArea: 120, matRate: 1550, labRate: 550 },
  { id: 'bathroom', label: 'Bathroom Remodel', defaultArea: 55, matRate: 1700, labRate: 650 },
  { id: 'living', label: 'Living & Dining Room', defaultArea: 280, matRate: 650, labRate: 280 },
  { id: 'bedroom', label: 'Bedroom Upgrade', defaultArea: 180, matRate: 700, labRate: 300 },
  { id: 'full-home', label: 'Full Home Renovation', defaultArea: 1100, matRate: 850, labRate: 350 },
  { id: 'exterior', label: 'Exterior / Facade & Waterproofing', defaultArea: 600, matRate: 320, labRate: 180 },
];

const SCOPE_MULTIPLIER: Record<string, { label: string; factor: number }> = {
  cosmetic: { label: 'Cosmetic Refresh (Paint, Lighting, Minor Fixes)', factor: 0.6 },
  standard: { label: 'Standard Remodel (Flooring, Fixtures, Carpentry)', factor: 1.0 },
  complete: { label: 'Complete Overhaul (Civil, Plumbing, Electrical, Bespoke)', factor: 1.45 },
};

export function HomeRenovationCostCalculator() {
  const [roomId, setRoomId] = useState('kitchen');
  const [scope, setScope] = useState<'cosmetic' | 'standard' | 'complete'>('standard');
  const [areaSqFt, setAreaSqFt] = useState('120');
  const [materialCost, setMaterialCost] = useState('186000');
  const [labourCost, setLabourCost] = useState('66000');
  const [additionalExpenses, setAdditionalExpenses] = useState('45000');
  const [contingencyPct, setContingencyPct] = useState('10');

  const applyPresetEstimates = (nextRoomId: string, nextScope: 'cosmetic' | 'standard' | 'complete', customArea?: number) => {
    const room = ROOM_OPTIONS.find((r) => r.id === nextRoomId) ?? ROOM_OPTIONS[0];
    const mult = SCOPE_MULTIPLIER[nextScope].factor;
    const targetArea = customArea ?? room.defaultArea;
    if (customArea === undefined) {
      setAreaSqFt(String(room.defaultArea));
    }
    setMaterialCost(String(Math.round(targetArea * room.matRate * mult)));
    setLabourCost(String(Math.round(targetArea * room.labRate * mult)));
  };

  const area = clampNonNegative(areaSqFt);
  const mat = clampNonNegative(materialCost);
  const lab = clampNonNegative(labourCost);
  const add = clampNonNegative(additionalExpenses);
  const contPct = Math.min(clampNonNegative(contingencyPct), 50);

  const subtotal = mat + lab + add;
  const contingencyAmt = (subtotal * contPct) / 100;
  const grandTotal = subtotal + contingencyAmt;
  const costPerSqFt = area > 0 ? grandTotal / area : 0;

  const activeRoom = ROOM_OPTIONS.find((r) => r.id === roomId) ?? ROOM_OPTIONS[0];

  const summary = [
    'Home Renovation Budget Estimate (RajPropertyBox)',
    `Room / Space: ${activeRoom.label} (${SCOPE_MULTIPLIER[scope].label})`,
    `Area: ${area} sq ft`,
    `Material Cost: ${formatCurrency(mat)}`,
    `Labour Cost: ${formatCurrency(lab)}`,
    `Additional Expenses (Fixtures/Demolition/Design): ${formatCurrency(add)}`,
    `Contingency (${contPct}%): ${formatCurrency(contingencyAmt)}`,
    `Total Estimated Renovation Budget: ${formatCurrency(grandTotal)} (${formatCurrency(costPerSqFt)}/sq ft)`,
  ].join('\n');

  return (
    <CalculatorShell
      onReset={() => {
        setRoomId('kitchen');
        setScope('standard');
        setAreaSqFt('120');
        setMaterialCost('186000');
        setLabourCost('66000');
        setAdditionalExpenses('45000');
        setContingencyPct('10');
      }}
      copySummaryText={summary}
      downloadFileName="home-renovation-budget.txt"
      downloadContent={summary}
      disclaimer="Indicative Remodel Budget: Changing room or renovation type populates editable starting estimates; replace material and labour fields with your actual contractor quotes."
      inputsPanel={
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="ren-room" label="Room / Space Selection">
              <select
                id="ren-room"
                value={roomId}
                onChange={(e) => {
                  const next = e.target.value;
                  setRoomId(next);
                  applyPresetEstimates(next, scope);
                }}
                className={SELECT_CLASS}
              >
                {ROOM_OPTIONS.map((r) => (
                  <option key={r.id} value={r.id}>
                    {r.label}
                  </option>
                ))}
              </select>
            </FieldWrapper>
            <FieldWrapper id="ren-scope" label="Renovation Type">
              <select
                id="ren-scope"
                value={scope}
                onChange={(e) => {
                  const next = e.target.value as 'cosmetic' | 'standard' | 'complete';
                  setScope(next);
                  applyPresetEstimates(roomId, next, clampNonNegative(areaSqFt));
                }}
                className={SELECT_CLASS}
              >
                {Object.entries(SCOPE_MULTIPLIER).map(([key, item]) => (
                  <option key={key} value={key}>
                    {item.label}
                  </option>
                ))}
              </select>
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="ren-area" label="Renovation Area (sq ft)">
              <input
                id="ren-area"
                type="number"
                min="0"
                value={areaSqFt}
                onChange={(e) => {
                  setAreaSqFt(e.target.value);
                  applyPresetEstimates(roomId, scope, clampNonNegative(e.target.value));
                }}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="ren-cont" label="Contingency Reserve (%)" hint="Recommended 10%–15%">
              <input
                id="ren-cont"
                type="number"
                min="0"
                max="50"
                value={contingencyPct}
                onChange={(e) => setContingencyPct(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <FieldWrapper id="ren-mat" label="Material Cost (₹)">
              <input
                id="ren-mat"
                type="number"
                min="0"
                step="1000"
                value={materialCost}
                onChange={(e) => setMaterialCost(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="ren-lab" label="Labour Cost (₹)">
              <input
                id="ren-lab"
                type="number"
                min="0"
                step="1000"
                value={labourCost}
                onChange={(e) => setLabourCost(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="ren-add" label="Additional Expenses (₹)" hint="Fixtures, debris, design">
              <input
                id="ren-add"
                type="number"
                min="0"
                step="1000"
                value={additionalExpenses}
                onChange={(e) => setAdditionalExpenses(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Total Estimated Renovation Budget"
            value={formatCurrency(grandTotal)}
            subtext={`Approx. ${formatCurrency(costPerSqFt)} per sq ft · ${activeRoom.label}`}
          />
          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4">
            <ResultMetricRow label="Material Cost" value={formatCurrency(mat)} />
            <ResultMetricRow label="Labour Cost" value={formatCurrency(lab)} />
            <ResultMetricRow label="Additional Expenses" value={formatCurrency(add)} />
            <ResultMetricRow label={`Contingency (${contPct}%)`} value={formatCurrency(contingencyAmt)} />
            <ResultMetricRow label="Estimated Grand Total" value={formatCurrency(grandTotal)} emphasize />
          </div>
        </div>
      }
    />
  );
}
