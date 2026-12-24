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
  hasNegativeInput,
} from '../../utils/formatters';

const AREA_TO_SQFT: Record<string, { label: string; factor: number }> = {
  sqft: { label: 'Square Feet (sq ft)', factor: 1 },
  sqm: { label: 'Square Metres (sq m)', factor: 10.7639104167 },
  sqyd: { label: 'Square Yards / Gaj', factor: 9 },
  acre: { label: 'Acres', factor: 43560 },
  hectare: { label: 'Hectares', factor: 107639.104167 },
  bigha_std: { label: 'Bigha (UP Pucca · 27,225 sq ft — varies by state)', factor: 27225 },
  katha_std: { label: 'Katha (UP/Bihar Pucca · 1,361.25 sq ft — varies by state)', factor: 1361.25 },
};

/* 1. Land Area Calculator */
export function LandAreaCalculator() {
  const [value, setValue] = useState('1');
  const [fromUnit, setFromUnit] = useState('acre');

  const negError = hasNegativeInput(value) ? 'Area value must be non-negative.' : null;

  const conversions = useMemo(() => {
    const val = clampNonNegative(value);
    const sqft = val * (AREA_TO_SQFT[fromUnit]?.factor ?? 1);
    return Object.entries(AREA_TO_SQFT).map(([key, meta]) => ({
      key,
      label: meta.label,
      converted: sqft / meta.factor,
    }));
  }, [value, fromUnit]);

  const sqMetres = conversions.find((c) => c.key === 'sqm')?.converted ?? 0;
  const sqFeet = conversions.find((c) => c.key === 'sqft')?.converted ?? 0;

  const summary = `Land Area Conversion (${value} ${AREA_TO_SQFT[fromUnit]?.label})\n${conversions
    .map((c) => `${c.label}: ${formatNumber(c.converted, 4)}`)
    .join('\n')}`;

  return (
    <CalculatorShell
      showCurrencySelector={false}
      validationError={negError}
      copySummaryText={summary}
      downloadFileName="land-area-conversion.txt"
      downloadContent={summary}
      onReset={() => {
        setValue('1');
        setFromUnit('acre');
      }}
      disclaimer="SI and Imperial conversions are exact international standards. Regional units such as Bigha and Katha vary by state and district—confirm your local revenue standard."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="la-val" label="Land Area Value">
            <input id="la-val" type="number" min="0" step="any" value={value} onChange={(e) => setValue(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="la-unit" label="Input Unit">
            <select id="la-unit" value={fromUnit} onChange={(e) => setFromUnit(e.target.value)} className={SELECT_CLASS}>
              {Object.entries(AREA_TO_SQFT).map(([key, meta]) => (
                <option key={key} value={key}>{meta.label}</option>
              ))}
            </select>
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label={fromUnit === 'sqm' ? 'Square Feet Equivalent' : 'Square Metres Equivalent'}
            value={fromUnit === 'sqm' ? `${formatNumber(sqFeet, 2)} sq ft` : `${formatNumber(sqMetres, 2)} sq m`}
            subtext={`Also equals ${formatNumber(sqFeet, 2)} sq ft`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            {conversions.map((c) => (
              <ResultMetricRow
                key={c.key}
                label={c.label}
                value={formatNumber(c.converted, c.converted < 1 ? 5 : 2)}
                emphasize={c.key === fromUnit}
              />
            ))}
          </div>
        </div>
      }
    />
  );
}

/* 2. Plot Area Calculator */
export function PlotAreaCalculator() {
  const [unit, setUnit] = useState<'ft' | 'm'>('ft');
  const [shape, setShape] = useState<'rect' | 'trap'>('rect');
  const [lengthA, setLengthA] = useState('50');
  const [lengthB, setLengthB] = useState('50');
  const [widthA, setWidthA] = useState('30');
  const [widthB, setWidthB] = useState('30');

  const negError = hasNegativeInput(lengthA, lengthB, widthA, widthB)
    ? 'All side dimensions must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const la = clampNonNegative(lengthA);
    const lb = shape === 'trap' ? clampNonNegative(lengthB) : la;
    const wa = clampNonNegative(widthA);
    const wb = shape === 'trap' ? clampNonNegative(widthB) : wa;
    const rawArea = ((la + lb) / 2) * ((wa + wb) / 2);
    const sqFt = unit === 'ft' ? rawArea : rawArea * 10.7639104167;
    const sqM = unit === 'm' ? rawArea : rawArea * 0.09290304;
    const sqYd = sqFt / 9;
    const acres = sqFt / 43560;
    const perimeter = la + lb + wa + wb;
    return { sqFt, sqM, sqYd, acres, perimeter };
  }, [unit, shape, lengthA, lengthB, widthA, widthB]);

  const summary = `Plot Area Calculation\nSq Feet: ${formatNumber(calc.sqFt, 2)}\nSq Metres: ${formatNumber(calc.sqM, 2)}\nSq Yards / Gaj: ${formatNumber(calc.sqYd, 2)}\nAcres: ${formatNumber(calc.acres, 5)}\nPerimeter: ${formatNumber(calc.perimeter, 2)} ${unit}`;

  return (
    <CalculatorShell
      showCurrencySelector={false}
      validationError={negError}
      copySummaryText={summary}
      downloadFileName="plot-area.txt"
      downloadContent={summary}
      onReset={() => {
        setUnit('ft'); setShape('rect'); setLengthA('50'); setLengthB('50'); setWidthA('30'); setWidthB('30');
      }}
      disclaimer="Opposite-side averaging approximates slightly irregular four-sided plots. For angled polygons, legal surveys, or boundary disputes, rely on a licensed surveyor."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="pa-shape" label="Plot Shape">
            <select id="pa-shape" value={shape} onChange={(e) => setShape(e.target.value as 'rect' | 'trap')} className={SELECT_CLASS}>
              <option value="rect">Rectangle / Square</option>
              <option value="trap">4-Sided Irregular (Average Sides)</option>
            </select>
          </FieldWrapper>
          <FieldWrapper id="pa-unit" label="Dimension Unit">
            <select id="pa-unit" value={unit} onChange={(e) => setUnit(e.target.value as 'ft' | 'm')} className={SELECT_CLASS}>
              <option value="ft">Feet (ft)</option>
              <option value="m">Metres (m)</option>
            </select>
          </FieldWrapper>
          <FieldWrapper id="pa-la" label={shape === 'rect' ? `Length (${unit})` : `Side 1 / Front (${unit})`}>
            <input id="pa-la" type="number" min="0" step="any" value={lengthA} onChange={(e) => setLengthA(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pa-wa" label={shape === 'rect' ? `Width (${unit})` : `Side 3 / Left (${unit})`}>
            <input id="pa-wa" type="number" min="0" step="any" value={widthA} onChange={(e) => setWidthA(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          {shape === 'trap' && (
            <>
              <FieldWrapper id="pa-lb" label={`Side 2 / Back (${unit})`}>
                <input id="pa-lb" type="number" min="0" step="any" value={lengthB} onChange={(e) => setLengthB(e.target.value)} className={INPUT_CLASS} />
              </FieldWrapper>
              <FieldWrapper id="pa-wb" label={`Side 4 / Right (${unit})`}>
                <input id="pa-wb" type="number" min="0" step="any" value={widthB} onChange={(e) => setWidthB(e.target.value)} className={INPUT_CLASS} />
              </FieldWrapper>
            </>
          )}
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Total Plot Area"
            value={unit === 'ft' ? `${formatNumber(calc.sqFt, 2)} sq ft` : `${formatNumber(calc.sqM, 2)} sq m`}
            subtext={`Perimeter: ${formatNumber(calc.perimeter, 2)} ${unit}`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Square Feet (sq ft)" value={formatNumber(calc.sqFt, 2)} />
            <ResultMetricRow label="Square Metres (sq m)" value={formatNumber(calc.sqM, 2)} />
            <ResultMetricRow label="Square Yards / Gaj" value={formatNumber(calc.sqYd, 2)} />
            <ResultMetricRow label="Acres" value={formatNumber(calc.acres, 5)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 3. Square Feet to Square Metre Converter */
export function SqFtToSqMetreConverter() {
  const [sqFt, setSqFt] = useState('1000');
  const [sqM, setSqM] = useState('92.903');

  const negError = hasNegativeInput(sqFt, sqM) ? 'Area values must be non-negative.' : null;

  const handleSqFt = (val: string) => {
    setSqFt(val);
    const n = parseFloat(val);
    if (Number.isFinite(n) && n >= 0) setSqM((n * 0.09290304).toFixed(4));
    else if (val === '') setSqM('');
  };

  const handleSqM = (val: string) => {
    setSqM(val);
    const n = parseFloat(val);
    if (Number.isFinite(n) && n >= 0) setSqFt((n * 10.7639104167).toFixed(4));
    else if (val === '') setSqFt('');
  };

  const ftVal = clampNonNegative(sqFt);
  const mVal = clampNonNegative(sqM);
  const summary = `Sq Ft ↔ Sq Metre Conversion\n${formatNumber(ftVal, 4)} sq ft = ${formatNumber(mVal, 4)} sq m\nExact factor: 1 sq ft = 0.09290304 sq m`;

  return (
    <CalculatorShell
      showCurrencySelector={false}
      validationError={negError}
      copySummaryText={summary}
      downloadFileName="sqft-to-sqm.txt"
      downloadContent={summary}
      onReset={() => {
        setSqFt('1000');
        setSqM('92.903');
      }}
      disclaimer="Uses the exact international foot definition: 1 sq ft = 0.09290304 sq m (1 sq m ≈ 10.7639104 sq ft)."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="s2m-ft" label="Square Feet (sq ft)">
            <input id="s2m-ft" type="number" min="0" step="any" value={sqFt} onChange={(e) => handleSqFt(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="s2m-m" label="Square Metres (sq m)">
            <input id="s2m-m" type="number" min="0" step="any" value={sqM} onChange={(e) => handleSqM(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Instant Conversion"
            value={`${formatNumber(mVal, 3)} sq m`}
            subtext={`Equals ${formatNumber(ftVal, 2)} sq ft`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Square Yards" value={formatNumber(ftVal / 9, 2)} />
            <ResultMetricRow label="Acres" value={formatNumber(ftVal / 43560, 5)} />
            <ResultMetricRow label="Hectares" value={formatNumber(mVal / 10000, 5)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 4. Acre to Square Feet Converter */
export function AcreToSqFtConverter() {
  const [acres, setAcres] = useState('1');
  const [sqFt, setSqFt] = useState('43560');

  const negError = hasNegativeInput(acres, sqFt) ? 'Area values must be non-negative.' : null;

  const handleAcres = (val: string) => {
    setAcres(val);
    const n = parseFloat(val);
    if (Number.isFinite(n) && n >= 0) setSqFt((n * 43560).toFixed(2));
    else if (val === '') setSqFt('');
  };

  const handleSqFt = (val: string) => {
    setSqFt(val);
    const n = parseFloat(val);
    if (Number.isFinite(n) && n >= 0) setAcres((n / 43560).toFixed(6));
    else if (val === '') setAcres('');
  };

  const aVal = clampNonNegative(acres);
  const fVal = clampNonNegative(sqFt);
  const summary = `Acre ↔ Sq Ft Conversion\n${formatNumber(aVal, 5)} acres = ${formatNumber(fVal, 2)} sq ft\nExact factor: 1 acre = 43,560 sq ft`;

  return (
    <CalculatorShell
      showCurrencySelector={false}
      validationError={negError}
      copySummaryText={summary}
      downloadFileName="acre-to-sqft.txt"
      downloadContent={summary}
      onReset={() => {
        setAcres('1');
        setSqFt('43560');
      }}
      disclaimer="Uses the exact international acre definition: 1 acre = 43,560 sq ft = 4,840 sq yd ≈ 4,046.856 sq m."
      inputsPanel={
        <div className="space-y-4">
          <FieldWrapper id="a2f-ac" label="Acres">
            <input id="a2f-ac" type="number" min="0" step="any" value={acres} onChange={(e) => handleAcres(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="a2f-ft" label="Square Feet (sq ft)">
            <input id="a2f-ft" type="number" min="0" step="any" value={sqFt} onChange={(e) => handleSqFt(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Equivalent Square Feet"
            value={`${formatNumber(fVal, 2)} sq ft`}
            subtext={`From ${formatNumber(aVal, 5)} acre(s)`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Square Yards" value={formatNumber(aVal * 4840, 2)} />
            <ResultMetricRow label="Square Metres" value={formatNumber(aVal * 4046.8564224, 2)} />
            <ResultMetricRow label="Hectares" value={formatNumber(aVal * 0.4046856422, 4)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 5. Construction Cost Estimator */
export function ConstructionCostEstimator() {
  const { currency, areaUnit } = useCountry();
  const [unit, setUnit] = useState<'sqft' | 'sqm'>(areaUnit);
  const [builtUpArea, setBuiltUpArea] = useState(areaUnit === 'sqm' ? '150' : '1600');
  const [costPerUnit, setCostPerUnit] = useState(areaUnit === 'sqm' ? '1800' : '160');
  const [floors, setFloors] = useState('1');
  const [architectFeePct, setArchitectFeePct] = useState('5');
  const [contingencyPct, setContingencyPct] = useState('10');

  const negError = hasNegativeInput(builtUpArea, costPerUnit, floors, architectFeePct, contingencyPct)
    ? 'Construction inputs must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const area = clampNonNegative(builtUpArea) * Math.max(0, clampNonNegative(floors));
    const baseCost = area * clampNonNegative(costPerUnit);
    const designFee = baseCost * (Math.min(50, clampNonNegative(architectFeePct)) / 100);
    const contingency = (baseCost + designFee) * (Math.min(50, clampNonNegative(contingencyPct)) / 100);
    const totalCost = baseCost + designFee + contingency;
    return { area, baseCost, designFee, contingency, totalCost };
  }, [builtUpArea, costPerUnit, floors, architectFeePct, contingencyPct]);

  const unitLabel = unit === 'sqm' ? 'sq m' : 'sq ft';
  const summary = `Construction Cost Estimate (${currency})\nTotal Built-Up Area: ${formatNumber(calc.area, 0)} ${unitLabel}\nBase Build Cost: ${formatCurrency(calc.baseCost, currency)}\nDesign/Permits (${architectFeePct}%): ${formatCurrency(calc.designFee, currency)}\nContingency (${contingencyPct}%): ${formatCurrency(calc.contingency, currency)}\nTotal Budget: ${formatCurrency(calc.totalCost, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.totalCost}
      copySummaryText={summary}
      downloadFileName="construction-cost-estimate.txt"
      downloadContent={summary}
      onReset={() => {
        setUnit(areaUnit); setBuiltUpArea(areaUnit === 'sqm' ? '150' : '1600');
        setCostPerUnit(areaUnit === 'sqm' ? '1800' : '160'); setFloors('1');
        setArchitectFeePct('5'); setContingencyPct('10');
      }}
      disclaimer="No live or regional contractor rates are assumed. Replace the default unit rate with written quotes from local licensed builders or quantity surveyors."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="cc-unit" label="Area Unit">
            <select id="cc-unit" value={unit} onChange={(e) => setUnit(e.target.value as 'sqft' | 'sqm')} className={SELECT_CLASS}>
              <option value="sqft">Square Feet (sq ft)</option>
              <option value="sqm">Square Metres (sq m)</option>
            </select>
          </FieldWrapper>
          <FieldWrapper id="cc-floors" label="Number of Floors">
            <input id="cc-floors" type="number" min="1" max="20" step="1" value={floors} onChange={(e) => setFloors(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cc-area" label={`Area per Floor (${unitLabel})`}>
            <input id="cc-area" type="number" min="0" value={builtUpArea} onChange={(e) => setBuiltUpArea(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cc-rate" label={`Builder Rate per ${unitLabel} (${currency})`} hint="Enter local quote">
            <input id="cc-rate" type="number" min="0" value={costPerUnit} onChange={(e) => setCostPerUnit(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cc-arch" label="Architect / Permits (%)">
            <input id="cc-arch" type="number" min="0" max="50" step="0.5" value={architectFeePct} onChange={(e) => setArchitectFeePct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="cc-cont" label="Contingency Reserve (%)">
            <input id="cc-cont" type="number" min="0" max="50" step="0.5" value={contingencyPct} onChange={(e) => setContingencyPct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Total Estimated Budget"
            value={formatCurrency(calc.totalCost, currency)}
            subtext={`${formatNumber(calc.area, 0)} ${unitLabel} total built-up area`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Base Construction Cost" value={formatCurrency(calc.baseCost, currency)} />
            <ResultMetricRow label="Architect & Permits" value={formatCurrency(calc.designFee, currency)} />
            <ResultMetricRow label="Contingency Buffer" value={formatCurrency(calc.contingency, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 6. Building Material Cost Estimator */
export function BuildingMaterialCostEstimator() {
  const { currency } = useCountry();
  const [cementQty, setCementQty] = useState('250');
  const [cementRate, setCementRate] = useState('12');
  const [steelQty, setSteelQty] = useState('3500');
  const [steelRate, setSteelRate] = useState('1.1');
  const [sandQty, setSandQty] = useState('120');
  const [sandRate, setSandRate] = useState('25');
  const [brickQty, setBrickQty] = useState('8000');
  const [brickRate, setBrickRate] = useState('0.45');
  const [wastagePct, setWastagePct] = useState('7');

  const negError = hasNegativeInput(cementQty, cementRate, steelQty, steelRate, sandQty, sandRate, brickQty, brickRate, wastagePct)
    ? 'Quantities, unit prices, and wastage percentage must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const cement = clampNonNegative(cementQty) * clampNonNegative(cementRate);
    const steel = clampNonNegative(steelQty) * clampNonNegative(steelRate);
    const sand = clampNonNegative(sandQty) * clampNonNegative(sandRate);
    const brick = clampNonNegative(brickQty) * clampNonNegative(brickRate);
    const subtotal = cement + steel + sand + brick;
    const wastage = subtotal * (Math.min(50, clampNonNegative(wastagePct)) / 100);
    return { cement, steel, sand, brick, subtotal, wastage, total: subtotal + wastage };
  }, [cementQty, cementRate, steelQty, steelRate, sandQty, sandRate, brickQty, brickRate, wastagePct]);

  const summary = `Building Material Estimate (${currency})\nCement: ${formatCurrency(calc.cement, currency)}\nSteel: ${formatCurrency(calc.steel, currency)}\nSand & Aggregates: ${formatCurrency(calc.sand, currency)}\nBricks / Blocks: ${formatCurrency(calc.brick, currency)}\nWastage (${wastagePct}%): ${formatCurrency(calc.wastage, currency)}\nTotal: ${formatCurrency(calc.total, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.total}
      copySummaryText={summary}
      downloadFileName="building-material-estimate.txt"
      downloadContent={summary}
      onReset={() => {
        setCementQty('250'); setCementRate('12'); setSteelQty('3500'); setSteelRate('1.1');
        setSandQty('120'); setSandRate('25'); setBrickQty('8000'); setBrickRate('0.45'); setWastagePct('7');
      }}
      disclaimer="Enter actual supplier quantities and unit rates for your region. No live commodity pricing is used."
      inputsPanel={
        <div className="space-y-3">
          {[
            { id: 'c', label: 'Cement (Bags)', q: cementQty, setQ: setCementQty, r: cementRate, setR: setCementRate },
            { id: 's', label: 'Steel (kg / lb)', q: steelQty, setQ: setSteelQty, r: steelRate, setR: setSteelRate },
            { id: 'a', label: 'Sand & Aggregates (units)', q: sandQty, setQ: setSandQty, r: sandRate, setR: setSandRate },
            { id: 'b', label: 'Bricks / Blocks (pcs)', q: brickQty, setQ: setBrickQty, r: brickRate, setR: setBrickRate },
          ].map((row) => (
            <div key={row.id} className="grid grid-cols-2 gap-3">
              <FieldWrapper id={`bm-q-${row.id}`} label={`${row.label} Qty`}>
                <input id={`bm-q-${row.id}`} type="number" min="0" step="any" value={row.q} onChange={(e) => row.setQ(e.target.value)} className={INPUT_CLASS} />
              </FieldWrapper>
              <FieldWrapper id={`bm-r-${row.id}`} label={`Unit Price (${currency})`}>
                <input id={`bm-r-${row.id}`} type="number" min="0" step="any" value={row.r} onChange={(e) => row.setR(e.target.value)} className={INPUT_CLASS} />
              </FieldWrapper>
            </div>
          ))}
          <FieldWrapper id="bm-w" label="Wastage / Breakage Allowance (%)">
            <input id="bm-w" type="number" min="0" max="50" step="0.5" value={wastagePct} onChange={(e) => setWastagePct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Total Material Cost"
            value={formatCurrency(calc.total, currency)}
            subtext={`Includes ${wastagePct}% wastage buffer`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Cement" value={formatCurrency(calc.cement, currency)} />
            <ResultMetricRow label="Steel" value={formatCurrency(calc.steel, currency)} />
            <ResultMetricRow label="Sand & Aggregates" value={formatCurrency(calc.sand, currency)} />
            <ResultMetricRow label="Bricks / Blocks" value={formatCurrency(calc.brick, currency)} />
            <ResultMetricRow label="Wastage Allowance" value={formatCurrency(calc.wastage, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 7. Paint Quantity Calculator */
export function PaintQuantityCalculator() {
  const [unit, setUnit] = useState<'sqft' | 'sqm'>('sqft');
  const [wallArea, setWallArea] = useState('1200');
  const [openingsArea, setOpeningsArea] = useState('120');
  const [coats, setCoats] = useState('2');
  const [coveragePerLitre, setCoveragePerLitre] = useState('100');
  const [wastagePct, setWastagePct] = useState('10');

  const negError = hasNegativeInput(wallArea, openingsArea, coats, coveragePerLitre, wastagePct)
    ? 'All paint inputs must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const netArea = Math.max(0, clampNonNegative(wallArea) - clampNonNegative(openingsArea));
    const totalCoatArea = netArea * Math.max(1, clampNonNegative(coats));
    const cov = clampNonNegative(coveragePerLitre);
    const litresRaw = cov > 0 ? totalCoatArea / cov : 0;
    const litresWithWaste = litresRaw * (1 + Math.min(50, clampNonNegative(wastagePct)) / 100);
    const gallonsUs = litresWithWaste / 3.78541;
    return { netArea, totalCoatArea, litresRaw, litresWithWaste, recommendedLitres: Math.ceil(litresWithWaste), gallonsUs };
  }, [wallArea, openingsArea, coats, coveragePerLitre, wastagePct]);

  const uLabel = unit === 'sqm' ? 'sq m' : 'sq ft';
  const summary = `Paint Quantity Estimate\nNet Paintable Area: ${formatNumber(calc.netArea, 1)} ${uLabel}\nCoats: ${coats}\nEstimated Paint Needed: ${formatNumber(calc.litresWithWaste, 2)} litres (${formatNumber(calc.gallonsUs, 2)} US gal)\nSuggested Purchase (rounded up): ${calc.recommendedLitres} litres`;

  return (
    <CalculatorShell
      showCurrencySelector={false}
      validationError={negError}
      copySummaryText={summary}
      downloadFileName="paint-quantity.txt"
      downloadContent={summary}
      onReset={() => {
        setUnit('sqft'); setWallArea('1200'); setOpeningsArea('120'); setCoats('2'); setCoveragePerLitre('100'); setWastagePct('10');
      }}
      disclaimer="Check the exact coverage rate printed on your paint manufacturer's label. Porous or textured surfaces often require extra primer and paint."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="pq-unit" label="Measurement Unit">
            <select
              id="pq-unit"
              value={unit}
              onChange={(e) => {
                const next = e.target.value as 'sqft' | 'sqm';
                setUnit(next);
                setCoveragePerLitre(next === 'sqm' ? '10' : '100');
              }}
              className={SELECT_CLASS}
            >
              <option value="sqft">Square Feet (sq ft)</option>
              <option value="sqm">Square Metres (sq m)</option>
            </select>
          </FieldWrapper>
          <FieldWrapper id="pq-coats" label="Number of Coats">
            <input id="pq-coats" type="number" min="1" max="6" step="1" value={coats} onChange={(e) => setCoats(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pq-area" label={`Total Wall / Ceiling Area (${uLabel})`}>
            <input id="pq-area" type="number" min="0" value={wallArea} onChange={(e) => setWallArea(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pq-open" label={`Doors & Windows Deduction (${uLabel})`}>
            <input id="pq-open" type="number" min="0" value={openingsArea} onChange={(e) => setOpeningsArea(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pq-cov" label={`Coverage per Litre (${uLabel}/L)`} hint="See paint label">
            <input id="pq-cov" type="number" min="1" step="any" value={coveragePerLitre} onChange={(e) => setCoveragePerLitre(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="pq-w" label="Wastage / Touch-Up (%)">
            <input id="pq-w" type="number" min="0" max="50" step="1" value={wastagePct} onChange={(e) => setWastagePct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Estimated Paint Required"
            value={`${formatNumber(calc.litresWithWaste, 1)} L`}
            accent="green"
            subtext={`Suggested purchase: ${calc.recommendedLitres} L (${formatNumber(calc.gallonsUs, 2)} US gal)`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Net Paintable Area" value={`${formatNumber(calc.netArea, 1)} ${uLabel}`} />
            <ResultMetricRow label="Total Coat Coverage" value={`${formatNumber(calc.totalCoatArea, 1)} ${uLabel}`} />
            <ResultMetricRow label="Base Litres (No Waste)" value={`${formatNumber(calc.litresRaw, 2)} L`} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* 8. Flooring Cost Calculator */
export function FlooringCostCalculator() {
  const { currency, areaUnit } = useCountry();
  const [unit, setUnit] = useState<'sqft' | 'sqm'>(areaUnit);
  const [length, setLength] = useState(areaUnit === 'sqm' ? '10' : '30');
  const [width, setWidth] = useState(areaUnit === 'sqm' ? '8' : '25');
  const [materialRate, setMaterialRate] = useState(areaUnit === 'sqm' ? '45' : '4.5');
  const [laborRate, setLaborRate] = useState(areaUnit === 'sqm' ? '25' : '2.5');
  const [wastagePct, setWastagePct] = useState('10');

  const negError = hasNegativeInput(length, width, materialRate, laborRate, wastagePct)
    ? 'Flooring dimensions, rates, and wastage must be non-negative.'
    : null;

  const calc = useMemo(() => {
    const netArea = clampNonNegative(length) * clampNonNegative(width);
    const grossArea = netArea * (1 + Math.min(50, clampNonNegative(wastagePct)) / 100);
    const materialCost = grossArea * clampNonNegative(materialRate);
    const laborCost = netArea * clampNonNegative(laborRate);
    return { netArea, grossArea, materialCost, laborCost, totalCost: materialCost + laborCost };
  }, [length, width, materialRate, laborRate, wastagePct]);

  const uLabel = unit === 'sqm' ? 'sq m' : 'sq ft';
  const summary = `Flooring Cost Estimate (${currency})\nNet Area: ${formatNumber(calc.netArea, 2)} ${uLabel}\nOrder Area (w/ ${wastagePct}% waste): ${formatNumber(calc.grossArea, 2)} ${uLabel}\nMaterial Cost: ${formatCurrency(calc.materialCost, currency)}\nLabor Cost: ${formatCurrency(calc.laborCost, currency)}\nTotal Estimate: ${formatCurrency(calc.totalCost, currency)}`;

  return (
    <CalculatorShell
      validationError={negError}
      convertibleAmount={calc.totalCost}
      copySummaryText={summary}
      downloadFileName="flooring-cost.txt"
      downloadContent={summary}
      onReset={() => {
        setUnit(areaUnit); setLength(areaUnit === 'sqm' ? '10' : '30'); setWidth(areaUnit === 'sqm' ? '8' : '25');
        setMaterialRate(areaUnit === 'sqm' ? '45' : '4.5'); setLaborRate(areaUnit === 'sqm' ? '25' : '2.5'); setWastagePct('10');
      }}
      disclaimer="Enter actual material and installation quotes. Subfloor leveling, trim, underlayment, and removal of old flooring should be budgeted separately."
      inputsPanel={
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FieldWrapper id="fc-unit" label="Measurement Unit">
            <select id="fc-unit" value={unit} onChange={(e) => setUnit(e.target.value as 'sqft' | 'sqm')} className={SELECT_CLASS}>
              <option value="sqft">Feet / sq ft</option>
              <option value="sqm">Metres / sq m</option>
            </select>
          </FieldWrapper>
          <FieldWrapper id="fc-waste" label="Cutting Wastage (%)">
            <input id="fc-waste" type="number" min="0" max="50" step="1" value={wastagePct} onChange={(e) => setWastagePct(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="fc-l" label={`Length (${unit === 'sqm' ? 'm' : 'ft'})`}>
            <input id="fc-l" type="number" min="0" step="any" value={length} onChange={(e) => setLength(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="fc-w" label={`Width (${unit === 'sqm' ? 'm' : 'ft'})`}>
            <input id="fc-w" type="number" min="0" step="any" value={width} onChange={(e) => setWidth(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="fc-mr" label={`Material Price / ${uLabel} (${currency})`}>
            <input id="fc-mr" type="number" min="0" step="any" value={materialRate} onChange={(e) => setMaterialRate(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
          <FieldWrapper id="fc-lr" label={`Install Labor / ${uLabel} (${currency})`}>
            <input id="fc-lr" type="number" min="0" step="any" value={laborRate} onChange={(e) => setLaborRate(e.target.value)} className={INPUT_CLASS} />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Total Flooring Cost"
            value={formatCurrency(calc.totalCost, currency)}
            subtext={`Order ${formatNumber(calc.grossArea, 1)} ${uLabel} incl. wastage`}
          />
          <div className="rounded-2xl border border-[#1E293B]/10 dark:border-[#60A5FA]/15 bg-[#F5F7FC] dark:bg-[#0E172A] px-5 py-3">
            <ResultMetricRow label="Net Room Area" value={`${formatNumber(calc.netArea, 2)} ${uLabel}`} />
            <ResultMetricRow label="Material Cost" value={formatCurrency(calc.materialCost, currency)} />
            <ResultMetricRow label="Installation Labor" value={formatCurrency(calc.laborCost, currency)} emphasize />
          </div>
        </div>
      }
    />
  );
}
