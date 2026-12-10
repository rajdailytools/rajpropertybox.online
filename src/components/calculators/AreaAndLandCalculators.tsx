import { useMemo, useState } from 'react';
import { ArrowLeftRight, Plus, Trash2 } from 'lucide-react';
import {
  CalculatorShell,
  FieldWrapper,
  INPUT_CLASS,
  ResultCardPrimary,
  ResultMetricRow,
  SELECT_CLASS,
} from './CalculatorShell';
import { clampNonNegative, formatNumber, formatPercent } from '../../utils/formatters';

const SQFT_PER_SQM = 10.7639104167;
const SQM_PER_SQFT = 0.09290304;

/* ============================================================
   TOOL 8: Carpet Area Calculator
   ============================================================ */
interface RoomRow {
  id: string;
  name: string;
  length: string;
  width: string;
}

const DEFAULT_ROOMS: RoomRow[] = [
  { id: 'r1', name: 'Living & Dining Room', length: '16', width: '11' },
  { id: 'r2', name: 'Master Bedroom', length: '13', width: '11' },
  { id: 'r3', name: 'Second Bedroom', length: '11', width: '10' },
  { id: 'r4', name: 'Kitchen', length: '9', width: '8' },
  { id: 'r5', name: 'Bathroom 1', length: '7', width: '5' },
  { id: 'r6', name: 'Bathroom 2', length: '7', width: '5' },
];

export function CarpetAreaCalculator() {
  const [unit, setUnit] = useState<'ft' | 'm'>('ft');
  const [rooms, setRooms] = useState<RoomRow[]>(DEFAULT_ROOMS);

  const computedRooms = useMemo(() => {
    return rooms.map((room) => {
      const l = clampNonNegative(room.length);
      const w = clampNonNegative(room.width);
      const areaNative = l * w;
      const areaSqFt = unit === 'ft' ? areaNative : areaNative * SQFT_PER_SQM;
      const areaSqM = unit === 'm' ? areaNative : areaNative * SQM_PER_SQFT;
      return { ...room, l, w, areaNative, areaSqFt, areaSqM };
    });
  }, [rooms, unit]);

  const totalSqFt = computedRooms.reduce((acc, r) => acc + r.areaSqFt, 0);
  const totalSqM = computedRooms.reduce((acc, r) => acc + r.areaSqM, 0);

  const updateRoom = (id: string, field: keyof RoomRow, value: string) => {
    setRooms((prev) => prev.map((r) => (r.id === id ? { ...r, [field]: value } : r)));
  };

  const addRoom = () => {
    setRooms((prev) => [
      ...prev,
      { id: `r-${Date.now()}`, name: `Room ${prev.length + 1}`, length: '10', width: '10' },
    ]);
  };

  const removeRoom = (id: string) => {
    if (rooms.length <= 1) return;
    setRooms((prev) => prev.filter((r) => r.id !== id));
  };

  const summary = [
    'Room-Wise Carpet Area Schedule (RajPropertyBox)',
    ...computedRooms.map(
      (r) =>
        `${r.name}: ${r.l} × ${r.w} ${unit} = ${formatNumber(r.areaSqFt, 2)} sq ft (${formatNumber(
          r.areaSqM,
          2
        )} sq m)`
    ),
    `Total Carpet Area: ${formatNumber(totalSqFt, 2)} sq ft | ${formatNumber(totalSqM, 2)} sq m`,
  ].join('\n');

  return (
    <CalculatorShell
      onReset={() => {
        setUnit('ft');
        setRooms(DEFAULT_ROOMS);
      }}
      copySummaryText={summary}
      downloadFileName="carpet-area-room-schedule.txt"
      downloadContent={summary}
      disclaimer="Room-wise sum covers rectangular interior room dimensions. RERA carpet area includes internal partition walls and excludes external walls, balconies, and common lobbies."
      inputsPanel={
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="inline-flex rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] p-1 border border-[#172D25]/10 dark:border-[#84A98C]/20">
              <button
                type="button"
                onClick={() => setUnit('ft')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  unit === 'ft' ? 'bg-[#064E3B] text-white' : 'text-[#4F685E] dark:text-[#A8BEB5]'
                }`}
              >
                Feet (ft)
              </button>
              <button
                type="button"
                onClick={() => setUnit('m')}
                className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                  unit === 'm' ? 'bg-[#064E3B] text-white' : 'text-[#4F685E] dark:text-[#A8BEB5]'
                }`}
              >
                Metres (m)
              </button>
            </div>

            <button
              type="button"
              onClick={addRoom}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#064E3B] text-white hover:bg-[#053E2F] transition-colors whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              Add Room
            </button>
          </div>

          <div className="space-y-2.5">
            {computedRooms.map((room) => (
              <div
                key={room.id}
                className="grid grid-cols-12 gap-2 items-center p-3 rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15"
              >
                <div className="col-span-12 sm:col-span-5">
                  <input
                    aria-label="Room Name"
                    type="text"
                    value={room.name}
                    onChange={(e) => updateRoom(room.id, 'name', e.target.value)}
                    className="w-full rounded-lg bg-white dark:bg-[#162B24] border border-[#172D25]/12 dark:border-[#84A98C]/20 px-2.5 py-2 text-xs sm:text-sm font-medium text-[#172D25] dark:text-[#F3F7F4]"
                  />
                </div>
                <div className="col-span-5 sm:col-span-3">
                  <input
                    aria-label={`${room.name} Length (${unit})`}
                    type="number"
                    min="0"
                    step="any"
                    placeholder={`L (${unit})`}
                    value={room.length}
                    onChange={(e) => updateRoom(room.id, 'length', e.target.value)}
                    className="w-full rounded-lg bg-white dark:bg-[#162B24] border border-[#172D25]/12 dark:border-[#84A98C]/20 px-2.5 py-2 text-xs sm:text-sm font-numeric text-[#172D25] dark:text-[#F3F7F4]"
                  />
                </div>
                <div className="col-span-5 sm:col-span-3">
                  <input
                    aria-label={`${room.name} Width (${unit})`}
                    type="number"
                    min="0"
                    step="any"
                    placeholder={`W (${unit})`}
                    value={room.width}
                    onChange={(e) => updateRoom(room.id, 'width', e.target.value)}
                    className="w-full rounded-lg bg-white dark:bg-[#162B24] border border-[#172D25]/12 dark:border-[#84A98C]/20 px-2.5 py-2 text-xs sm:text-sm font-numeric text-[#172D25] dark:text-[#F3F7F4]"
                  />
                </div>
                <div className="col-span-2 sm:col-span-1 flex justify-end">
                  <button
                    type="button"
                    onClick={() => removeRoom(room.id)}
                    disabled={rooms.length <= 1}
                    aria-label={`Remove ${room.name}`}
                    className="p-1.5 rounded-lg text-[#647D73] hover:text-red-600 disabled:opacity-30 transition-colors"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Total Calculated Carpet Area"
            value={`${formatNumber(totalSqFt, 2)} sq ft`}
            subtext={`Equivalent to ${formatNumber(totalSqM, 2)} sq m across ${rooms.length} spaces`}
          />
          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4 max-h-80 overflow-y-auto">
            {computedRooms.map((room) => (
              <ResultMetricRow
                key={room.id}
                label={room.name || 'Unnamed Room'}
                value={
                  unit === 'ft'
                    ? `${formatNumber(room.areaSqFt, 2)} sq ft`
                    : `${formatNumber(room.areaSqM, 2)} sq m`
                }
              />
            ))}
          </div>
        </div>
      }
    />
  );
}

/* ============================================================
   TOOL 9: Built-up Area Calculator
   ============================================================ */
export function BuiltUpAreaCalculator() {
  const [unit, setUnit] = useState<'sqft' | 'sqm'>('sqft');
  const [carpetArea, setCarpetArea] = useState('900');
  const [wallMode, setWallMode] = useState<'direct' | 'percent'>('direct');
  const [wallAreaDirect, setWallAreaDirect] = useState('110');
  const [wallPercent, setWallPercent] = useState('12');
  const [balconyArea, setBalconyArea] = useState('90');
  const [utilityArea, setUtilityArea] = useState('0');

  const carpet = clampNonNegative(carpetArea);
  const wall =
    wallMode === 'direct'
      ? clampNonNegative(wallAreaDirect)
      : (carpet * clampNonNegative(wallPercent)) / 100;
  const balcony = clampNonNegative(balconyArea);
  const utility = clampNonNegative(utilityArea);
  const builtUp = carpet + wall + balcony + utility;

  const builtUpSqFt = unit === 'sqft' ? builtUp : builtUp * SQFT_PER_SQM;
  const builtUpSqM = unit === 'sqm' ? builtUp : builtUp * SQM_PER_SQFT;
  const efficiencyPct = builtUp > 0 ? (carpet / builtUp) * 100 : 0;
  const unitLabel = unit === 'sqft' ? 'sq ft' : 'sq m';

  const summary = [
    'Built-up Area Calculation (RajPropertyBox)',
    `Carpet Area: ${formatNumber(carpet, 2)} ${unitLabel}`,
    `Wall Area: ${formatNumber(wall, 2)} ${unitLabel}`,
    `Balcony & Utility Areas: ${formatNumber(balcony + utility, 2)} ${unitLabel}`,
    `Total Built-up Area: ${formatNumber(builtUp, 2)} ${unitLabel} (${formatNumber(builtUpSqFt, 2)} sq ft / ${formatNumber(builtUpSqM, 2)} sq m)`,
    `Carpet-to-Built-up Efficiency: ${efficiencyPct.toFixed(2)}%`,
  ].join('\n');

  return (
    <CalculatorShell
      onReset={() => {
        setUnit('sqft');
        setCarpetArea('900');
        setWallMode('direct');
        setWallAreaDirect('110');
        setWallPercent('12');
        setBalconyArea('90');
        setUtilityArea('0');
      }}
      copySummaryText={summary}
      downloadFileName="built-up-area-estimate.txt"
      downloadContent={summary}
      disclaimer="Built-up Area = Carpet Area + Wall Area + Exclusive Balcony/Utility Areas. Verify exact plinth measurements from approved architectural plans."
      inputsPanel={
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="bua-carpet" label={`Carpet Area (${unitLabel})`}>
              <input
                id="bua-carpet"
                type="number"
                min="0"
                step="any"
                value={carpetArea}
                onChange={(e) => setCarpetArea(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="bua-unit" label="Area Unit">
              <select
                id="bua-unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value as 'sqft' | 'sqm')}
                className={SELECT_CLASS}
              >
                <option value="sqft">Square Feet (sq ft)</option>
                <option value="sqm">Square Metres (sq m)</option>
              </select>
            </FieldWrapper>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="bua-wall-mode" label="Wall Area Input Method">
              <select
                id="bua-wall-mode"
                value={wallMode}
                onChange={(e) => setWallMode(e.target.value as 'direct' | 'percent')}
                className={SELECT_CLASS}
              >
                <option value="direct">Exact Wall Area ({unitLabel})</option>
                <option value="percent">Estimated % of Carpet Area</option>
              </select>
            </FieldWrapper>
            {wallMode === 'direct' ? (
              <FieldWrapper id="bua-wall-dir" label={`Wall Area (${unitLabel})`}>
                <input
                  id="bua-wall-dir"
                  type="number"
                  min="0"
                  step="any"
                  value={wallAreaDirect}
                  onChange={(e) => setWallAreaDirect(e.target.value)}
                  className={INPUT_CLASS}
                />
              </FieldWrapper>
            ) : (
              <FieldWrapper id="bua-wall-pct" label="Wall Area (% of Carpet)" hint="Typical 10%–15%">
                <input
                  id="bua-wall-pct"
                  type="number"
                  min="0"
                  max="50"
                  step="0.5"
                  value={wallPercent}
                  onChange={(e) => setWallPercent(e.target.value)}
                  className={INPUT_CLASS}
                />
              </FieldWrapper>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="bua-balc" label={`Exclusive Balcony Area (${unitLabel})`}>
              <input
                id="bua-balc"
                type="number"
                min="0"
                step="any"
                value={balconyArea}
                onChange={(e) => setBalconyArea(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="bua-util" label={`Other Included Utility / Terrace (${unitLabel})`}>
              <input
                id="bua-util"
                type="number"
                min="0"
                step="any"
                value={utilityArea}
                onChange={(e) => setUtilityArea(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Calculated Built-up Area"
            value={`${formatNumber(builtUp, 2)} ${unitLabel}`}
            subtext={`Carpet efficiency: ${formatPercent(efficiencyPct, 1)} of built-up area`}
          />
          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4">
            <ResultMetricRow label="Carpet Area" value={`${formatNumber(carpet, 2)} ${unitLabel}`} />
            <ResultMetricRow label="Wall Area" value={`${formatNumber(wall, 2)} ${unitLabel}`} />
            <ResultMetricRow
              label="Balcony & Other Included"
              value={`${formatNumber(balcony + utility, 2)} ${unitLabel}`}
            />
            <ResultMetricRow label="In Square Feet" value={`${formatNumber(builtUpSqFt, 2)} sq ft`} />
            <ResultMetricRow label="In Square Metres" value={`${formatNumber(builtUpSqM, 2)} sq m`} emphasize />
          </div>
        </div>
      }
    />
  );
}

/* ============================================================
   TOOL 10: Super Built-up Area Calculator
   ============================================================ */
export function SuperBuiltUpAreaCalculator() {
  const [mode, setMode] = useState<'forward' | 'reverse'>('forward');
  const [unit, setUnit] = useState<'sqft' | 'sqm'>('sqft');
  const [inputArea, setInputArea] = useState('1100');
  const [loadingPct, setLoadingPct] = useState('25');

  const val = clampNonNegative(inputArea);
  const loading = clampNonNegative(loadingPct);
  const multiplier = 1 + loading / 100;

  const builtUp = mode === 'forward' ? val : multiplier > 0 ? val / multiplier : 0;
  const superBuiltUp = mode === 'forward' ? val * multiplier : val;
  const commonAreaShare = Math.max(0, superBuiltUp - builtUp);
  const commonSharePctOfTotal = superBuiltUp > 0 ? (commonAreaShare / superBuiltUp) * 100 : 0;
  const unitLabel = unit === 'sqft' ? 'sq ft' : 'sq m';

  const summary = [
    'Super Built-up Area Calculation (RajPropertyBox)',
    `Built-up Area: ${formatNumber(builtUp, 2)} ${unitLabel}`,
    `Common Area Loading Factor: ${loading.toFixed(2)}% (Multiplier: ${multiplier.toFixed(4)}x)`,
    `Proportionate Common Area: ${formatNumber(commonAreaShare, 2)} ${unitLabel}`,
    `Super Built-up Area: ${formatNumber(superBuiltUp, 2)} ${unitLabel}`,
  ].join('\n');

  return (
    <CalculatorShell
      onReset={() => {
        setMode('forward');
        setUnit('sqft');
        setInputArea('1100');
        setLoadingPct('25');
      }}
      copySummaryText={summary}
      downloadFileName="super-built-up-area.txt"
      downloadContent={summary}
      disclaimer="Formula: Super Built-up Area = Built-up Area × (1 + Loading % ÷ 100). Under RERA, buyers must verify exact carpet area in the sale agreement."
      inputsPanel={
        <div className="space-y-4">
          <div className="inline-flex rounded-xl bg-[#F7F8F5] dark:bg-[#101F1A] p-1 border border-[#172D25]/10 dark:border-[#84A98C]/20">
            <button
              type="button"
              onClick={() => setMode('forward')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                mode === 'forward'
                  ? 'bg-[#064E3B] text-white'
                  : 'text-[#4F685E] dark:text-[#A8BEB5]'
              }`}
            >
              Built-up → Super Built-up
            </button>
            <button
              type="button"
              onClick={() => setMode('reverse')}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap ${
                mode === 'reverse'
                  ? 'bg-[#064E3B] text-white'
                  : 'text-[#4F685E] dark:text-[#A8BEB5]'
              }`}
            >
              Super Built-up → Built-up
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper
              id="sbu-area"
              label={mode === 'forward' ? `Built-up Area (${unitLabel})` : `Super Built-up Area (${unitLabel})`}
            >
              <input
                id="sbu-area"
                type="number"
                min="0"
                step="any"
                value={inputArea}
                onChange={(e) => setInputArea(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="sbu-unit" label="Area Unit">
              <select
                id="sbu-unit"
                value={unit}
                onChange={(e) => setUnit(e.target.value as 'sqft' | 'sqm')}
                className={SELECT_CLASS}
              >
                <option value="sqft">Square Feet (sq ft)</option>
                <option value="sqm">Square Metres (sq m)</option>
              </select>
            </FieldWrapper>
          </div>

          <FieldWrapper
            id="sbu-loading"
            label="Common Area Loading Percentage (%)"
            hint="Typical range: 15% – 35%"
          >
            <input
              id="sbu-loading"
              type="number"
              min="0"
              max="100"
              step="0.5"
              value={loadingPct}
              onChange={(e) => setLoadingPct(e.target.value)}
              className={INPUT_CLASS}
            />
            <input
              aria-label="Loading Percentage Slider"
              type="range"
              min="0"
              max="60"
              step="1"
              value={Math.min(loading, 60)}
              onChange={(e) => setLoadingPct(e.target.value)}
              className="w-full accent-[#064E3B] dark:accent-[#C5A059] mt-2"
            />
          </FieldWrapper>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label={mode === 'forward' ? 'Super Built-up Area' : 'Underlying Built-up Area'}
            value={`${formatNumber(mode === 'forward' ? superBuiltUp : builtUp, 2)} ${unitLabel}`}
            subtext={`Common area share: ${formatNumber(commonAreaShare, 2)} ${unitLabel} (${formatPercent(
              commonSharePctOfTotal,
              1
            )} of saleable area)`}
          />
          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4">
            <ResultMetricRow label="Built-up Area" value={`${formatNumber(builtUp, 2)} ${unitLabel}`} />
            <ResultMetricRow label="Loading Factor" value={`${formatPercent(loading, 2)} (${multiplier.toFixed(2)}×)`} />
            <ResultMetricRow
              label="Proportionate Common Area"
              value={`${formatNumber(commonAreaShare, 2)} ${unitLabel}`}
            />
            <ResultMetricRow
              label="Super Built-up Area"
              value={`${formatNumber(superBuiltUp, 2)} ${unitLabel}`}
              emphasize
            />
          </div>
        </div>
      }
    />
  );
}

/* ============================================================
   TOOL 11: Land Area Converter (with Mandatory Regional Bigha)
   ============================================================ */
interface BighaRegion {
  id: string;
  label: string;
  sqFtPerBigha: number;
  note: string;
}

const BIGHA_REGIONS: BighaRegion[] = [
  {
    id: 'up-pucca',
    label: 'Uttar Pradesh / Rajasthan (Pucca Bigha — 27,225 sq ft)',
    sqFtPerBigha: 27225,
    note: '1 Pucca Bigha = 3,025 sq yd = 27,225 sq ft (5/8 Acre).',
  },
  {
    id: 'bihar-jharkhand',
    label: 'Bihar / Jharkhand (27,220 sq ft)',
    sqFtPerBigha: 27220,
    note: 'Standard Bihar/Jharkhand Bigha ≈ 27,220 sq ft (20 Katha).',
  },
  {
    id: 'gujarat',
    label: 'Gujarat (17,424 sq ft)',
    sqFtPerBigha: 17424,
    note: 'Standard Gujarat Bigha = 1,936 sq yd = 17,424 sq ft (0.4 Acre).',
  },
  {
    id: 'west-bengal',
    label: 'West Bengal / Assam (14,400 sq ft)',
    sqFtPerBigha: 14400,
    note: 'Standard West Bengal / Assam Bigha = 1,600 sq yd = 14,400 sq ft.',
  },
  {
    id: 'madhya-pradesh',
    label: 'Madhya Pradesh (12,000 sq ft)',
    sqFtPerBigha: 12000,
    note: 'Common Madhya Pradesh Bigha = 12,000 sq ft (confirm district revenue norm).',
  },
  {
    id: 'punjab-haryana',
    label: 'Punjab / Haryana / Himachal (9,070 sq ft)',
    sqFtPerBigha: 9070,
    note: 'Standard Kuccha/Regional Bigha ≈ 9,070 sq ft (confirm local Tehsil Jamabandi).',
  },
  {
    id: 'custom-bigha',
    label: 'Custom Regional Bigha (Enter Exact Sq Ft)',
    sqFtPerBigha: 27225,
    note: 'Uses your custom district sq ft per Bigha conversion factor.',
  },
];

type LandUnitKey = 'sqft' | 'sqm' | 'sqyd' | 'acre' | 'hectare' | 'guntha' | 'cent' | 'bigha';

export function LandAreaConverter() {
  const [inputValue, setInputValue] = useState('1');
  const [sourceUnit, setSourceUnit] = useState<LandUnitKey>('acre');
  const [bighaRegionId, setBighaRegionId] = useState('up-pucca');
  const [customBighaSqFt, setCustomBighaSqFt] = useState('27225');

  const region = BIGHA_REGIONS.find((r) => r.id === bighaRegionId) ?? BIGHA_REGIONS[0];
  const bighaSqFt =
    bighaRegionId === 'custom-bigha'
      ? Math.max(1, clampNonNegative(customBighaSqFt))
      : region.sqFtPerBigha;

  const factorsInSqFt: Record<LandUnitKey, number> = {
    sqft: 1,
    sqm: SQFT_PER_SQM,
    sqyd: 9,
    acre: 43560,
    hectare: 10000 * SQFT_PER_SQM,
    guntha: 1089,
    cent: 435.6,
    bigha: bighaSqFt,
  };

  const val = clampNonNegative(inputValue);
  const totalSqFt = val * factorsInSqFt[sourceUnit];

  const rows: Array<{ key: LandUnitKey; label: string; value: number }> = [
    { key: 'sqft', label: 'Square Feet (sq ft)', value: totalSqFt / factorsInSqFt.sqft },
    { key: 'sqm', label: 'Square Metres (sq m)', value: totalSqFt / factorsInSqFt.sqm },
    { key: 'sqyd', label: 'Square Yards / Gaj (sq yd)', value: totalSqFt / factorsInSqFt.sqyd },
    { key: 'acre', label: 'Acres', value: totalSqFt / factorsInSqFt.acre },
    { key: 'hectare', label: 'Hectares (ha)', value: totalSqFt / factorsInSqFt.hectare },
    { key: 'guntha', label: 'Guntha (1,089 sq ft)', value: totalSqFt / factorsInSqFt.guntha },
    { key: 'cent', label: 'Cent (435.6 sq ft)', value: totalSqFt / factorsInSqFt.cent },
    {
      key: 'bigha',
      label: `Bigha (${formatNumber(bighaSqFt, 0)} sq ft/Bigha)`,
      value: totalSqFt / factorsInSqFt.bigha,
    },
  ];

  const summary = [
    'Land Area Conversion (RajPropertyBox)',
    `Input: ${val} ${sourceUnit}`,
    `Regional Bigha Standard: ${region.label} (${formatNumber(bighaSqFt, 0)} sq ft)`,
    ...rows.map((r) => `${r.label}: ${formatNumber(r.value, 4)}`),
  ].join('\n');

  return (
    <CalculatorShell
      onReset={() => {
        setInputValue('1');
        setSourceUnit('acre');
        setBighaRegionId('up-pucca');
        setCustomBighaSqFt('27225');
      }}
      copySummaryText={summary}
      downloadFileName="land-area-conversion.txt"
      downloadContent={summary}
      disclaimer={`Important Regional Notice: Bigha and Biswa vary significantly by Indian state and even district. Active assumption: ${region.note} Always verify official Khatauni / Jamabandi / 7-12 land records in Acres, Hectares, or Square Metres.`}
      inputsPanel={
        <div className="space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="la-val" label="Land Area Value">
              <input
                id="la-val"
                type="number"
                min="0"
                step="any"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="la-unit" label="From Unit">
              <select
                id="la-unit"
                value={sourceUnit}
                onChange={(e) => setSourceUnit(e.target.value as LandUnitKey)}
                className={SELECT_CLASS}
              >
                <option value="sqft">Square Feet (sq ft)</option>
                <option value="sqm">Square Metres (sq m)</option>
                <option value="sqyd">Square Yards / Gaj (sq yd)</option>
                <option value="acre">Acres</option>
                <option value="hectare">Hectares (ha)</option>
                <option value="guntha">Guntha</option>
                <option value="cent">Cent</option>
                <option value="bigha">Bigha (Regional)</option>
              </select>
            </FieldWrapper>
          </div>

          <FieldWrapper
            id="la-bigha-region"
            label="Regional Bigha Standard (Required for Bigha)"
          >
            <select
              id="la-bigha-region"
              value={bighaRegionId}
              onChange={(e) => setBighaRegionId(e.target.value)}
              className={SELECT_CLASS}
            >
              {BIGHA_REGIONS.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.label}
                </option>
              ))}
            </select>
          </FieldWrapper>

          {bighaRegionId === 'custom-bigha' && (
            <FieldWrapper id="la-custom-bigha" label="Custom 1 Bigha = Square Feet">
              <input
                id="la-custom-bigha"
                type="number"
                min="1"
                step="any"
                value={customBighaSqFt}
                onChange={(e) => setCustomBighaSqFt(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
          )}
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label="Standardized Square Feet"
            value={`${formatNumber(totalSqFt, 2)} sq ft`}
            subtext={`= ${formatNumber(totalSqFt * SQM_PER_SQFT, 2)} sq m · ${formatNumber(
              totalSqFt / 43560,
              4
            )} Acres`}
          />
          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4">
            {rows.map((r) => (
              <ResultMetricRow
                key={r.key}
                label={r.label}
                value={formatNumber(r.value, 4)}
                emphasize={r.key === 'bigha' || r.key === 'acre'}
              />
            ))}
          </div>
        </div>
      }
    />
  );
}

/* ============================================================
   TOOL 12: Square Feet to Square Meter Converter
   ============================================================ */
export function SqFtToSqMeterConverter() {
  const [direction, setDirection] = useState<'sqft-to-sqm' | 'sqm-to-sqft'>('sqft-to-sqm');
  const [value, setValue] = useState('1000');
  const [decimals, setDecimals] = useState(2);

  const num = clampNonNegative(value);
  const converted =
    direction === 'sqft-to-sqm' ? num * SQM_PER_SQFT : num * SQFT_PER_SQM;

  const fromLabel = direction === 'sqft-to-sqm' ? 'Square Feet (sq ft)' : 'Square Metres (sq m)';
  const toLabel = direction === 'sqft-to-sqm' ? 'Square Metres (sq m)' : 'Square Feet (sq ft)';
  const toShort = direction === 'sqft-to-sqm' ? 'sq m' : 'sq ft';
  const fromShort = direction === 'sqft-to-sqm' ? 'sq ft' : 'sq m';

  const formattedResult = `${converted.toLocaleString('en-IN', {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  })} ${toShort}`;

  const summary = `${num} ${fromShort} = ${formattedResult}`;

  const quickTableValues =
    direction === 'sqft-to-sqm'
      ? [100, 250, 500, 750, 1000, 1200, 1500, 2000, 2500]
      : [10, 25, 50, 75, 100, 120, 150, 200, 250];

  return (
    <CalculatorShell
      onReset={() => {
        setDirection('sqft-to-sqm');
        setValue('1000');
        setDecimals(2);
      }}
      copySummaryText={summary}
      disclaimer="Exact International Factor: 1 sq ft = 0.09290304 sq m | 1 sq m = 10.7639104167 sq ft."
      inputsPanel={
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-sm font-semibold text-[#172D25] dark:text-[#EEF3F0]">
              {fromLabel} → {toLabel}
            </span>
            <button
              type="button"
              onClick={() =>
                setDirection((prev) =>
                  prev === 'sqft-to-sqm' ? 'sqm-to-sqft' : 'sqft-to-sqm'
                )
              }
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-[#064E3B] text-white hover:bg-[#053E2F] transition-colors whitespace-nowrap"
            >
              <ArrowLeftRight className="w-3.5 h-3.5" />
              Swap Direction
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <FieldWrapper id="conv-val" label={`Enter Value (${fromShort})`}>
              <input
                id="conv-val"
                type="number"
                min="0"
                step="any"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className={INPUT_CLASS}
              />
            </FieldWrapper>
            <FieldWrapper id="conv-dec" label="Decimal Places">
              <select
                id="conv-dec"
                value={decimals}
                onChange={(e) => setDecimals(Number(e.target.value))}
                className={SELECT_CLASS}
              >
                <option value={2}>2 Decimal Places</option>
                <option value={3}>3 Decimal Places</option>
                <option value={4}>4 Decimal Places</option>
                <option value={6}>6 Decimal Places</option>
              </select>
            </FieldWrapper>
          </div>
        </div>
      }
      resultsPanel={
        <div className="space-y-4">
          <ResultCardPrimary
            label={`Converted Area (${toShort})`}
            value={formattedResult}
            subtext={`${formatNumber(num, decimals)} ${fromShort} = ${formattedResult}`}
          />
          <div className="rounded-2xl bg-[#F7F8F5] dark:bg-[#101F1A] border border-[#172D25]/10 dark:border-[#84A98C]/15 p-4">
            <ResultMetricRow
              label="Equivalent in Square Yards (Gaj)"
              value={`${formatNumber(
                direction === 'sqft-to-sqm' ? num / 9 : (num * SQFT_PER_SQM) / 9,
                decimals
              )} sq yd`}
            />
            <ResultMetricRow
              label="Equivalent in Acres"
              value={`${formatNumber(
                direction === 'sqft-to-sqm' ? num / 43560 : (num * SQFT_PER_SQM) / 43560,
                4
              )} acres`}
            />
          </div>
        </div>
      }
      extraContent={
        <div className="rounded-2xl bg-white dark:bg-[#162B24] border border-[#172D25]/10 dark:border-[#84A98C]/15 overflow-hidden">
          <div className="px-5 sm:px-7 py-4 border-b border-[#172D25]/8 dark:border-[#84A98C]/12">
            <h2 className="text-base sm:text-lg font-bold text-[#172D25] dark:text-[#F3F7F4]">
              Quick Reference Table ({fromShort} to {toShort})
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 divide-y sm:divide-y-0 sm:divide-x divide-[#172D25]/8 dark:divide-[#84A98C]/12">
            {quickTableValues.map((v) => {
              const out = direction === 'sqft-to-sqm' ? v * SQM_PER_SQFT : v * SQFT_PER_SQM;
              return (
                <div key={v} className="px-5 py-3 flex items-center justify-between text-sm">
                  <span className="font-numeric font-semibold text-[#172D25] dark:text-[#EEF3F0]">
                    {formatNumber(v, 0)} {fromShort}
                  </span>
                  <span className="font-numeric text-[#064E3B] dark:text-[#D9BA7C] font-semibold">
                    {out.toFixed(decimals)} {toShort}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      }
    />
  );
}
