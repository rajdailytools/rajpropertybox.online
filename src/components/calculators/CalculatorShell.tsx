import { useState, type ReactNode } from 'react';
import { AlertCircle, ArrowLeftRight, Check, Copy, Download, RotateCcw } from 'lucide-react';
import { CURRENCY_LIST, type CurrencyCode } from '../../data/countries';
import { clampNonNegative, copyToClipboard, downloadTextFile, formatCurrency } from '../../utils/formatters';
import { useCountry } from '../../context/CountryContext';

interface CalculatorShellProps {
  inputsPanel: ReactNode;
  resultsPanel: ReactNode;
  extraContent?: ReactNode;
  onReset: () => void;
  copySummaryText?: string;
  downloadFileName?: string;
  downloadContent?: string;
  downloadMimeType?: string;
  disclaimer?: string;
  validationError?: string | null;
  showCurrencySelector?: boolean;
  convertibleAmount?: number;
}

export function CalculatorShell({
  inputsPanel,
  resultsPanel,
  extraContent,
  onReset,
  copySummaryText,
  downloadFileName,
  downloadContent,
  downloadMimeType = 'text/plain;charset=utf-8',
  disclaimer,
  validationError,
  showCurrencySelector = true,
  convertibleAmount,
}: CalculatorShellProps) {
  const { currency, setCurrency } = useCountry();
  const [copied, setCopied] = useState(false);
  const [showFx, setShowFx] = useState(false);
  const [targetCurrency, setTargetCurrency] = useState<CurrencyCode>(
    currency === 'USD' ? 'EUR' : 'USD'
  );
  const [manualFxRate, setManualFxRate] = useState('1');

  const handleCopy = async () => {
    if (!copySummaryText) return;
    const ok = await copyToClipboard(copySummaryText);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    if (!downloadFileName || !downloadContent) return;
    downloadTextFile(downloadFileName, downloadContent, downloadMimeType);
  };

  const fxRate = clampNonNegative(manualFxRate);
  const hasFxAmount = typeof convertibleAmount === 'number' && Number.isFinite(convertibleAmount);

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-white dark:bg-[#111C31] border border-[#1E293B]/10 dark:border-[#60A5FA]/15 shadow-[0_4px_20px_rgba(30,58,138,0.06)] overflow-hidden">
        {/* Toolbar row */}
        <div className="px-5 sm:px-7 py-4 border-b border-[#1E293B]/8 dark:border-[#60A5FA]/12 flex flex-wrap items-center justify-between gap-3 bg-[#F5F7FC] dark:bg-[#0E172A]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-bold tracking-[0.06em] text-[#1E3A8A] dark:text-[#60A5FA] uppercase">
              Calculator Workspace
            </span>
            {showCurrencySelector && (
              <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                <span className="sr-only">Currency</span>
                <select
                  aria-label="Select currency"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="rounded-lg bg-white dark:bg-[#111C31] border border-[#1E293B]/15 dark:border-[#60A5FA]/25 px-2.5 py-1.5 text-xs font-bold text-[#1E3A8A] dark:text-[#E2E8F0] focus:outline-none focus:ring-2 focus:ring-[#1E3A8A]/25"
                >
                  {CURRENCY_LIST.map((c) => (
                    <option key={c.code} value={c.code}>
                      {c.code} ({c.symbol.trim()})
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {hasFxAmount && showCurrencySelector && (
              <button
                type="button"
                onClick={() => setShowFx((prev) => !prev)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-colors whitespace-nowrap ${
                  showFx
                    ? 'bg-[#1E3A8A] text-white border-[#1E3A8A]'
                    : 'bg-white dark:bg-[#111C31] border-[#1E293B]/12 dark:border-[#60A5FA]/20 text-[#1E293B] dark:text-[#E2E8F0] hover:border-[#1E3A8A]/40'
                }`}
              >
                <ArrowLeftRight className="w-3.5 h-3.5" aria-hidden="true" />
                Manual FX
              </button>
            )}
            {copySummaryText && (
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#111C31] border border-[#1E293B]/12 dark:border-[#60A5FA]/20 text-[#1E293B] dark:text-[#E2E8F0] hover:border-[#1E3A8A]/40 dark:hover:border-[#D4A017]/50 transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#15803D] dark:text-[#4ADE80]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#1E3A8A] dark:text-[#60A5FA]" />
                    Copy Result
                  </>
                )}
              </button>
            )}
            {downloadFileName && downloadContent && (
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#111C31] border border-[#1E293B]/12 dark:border-[#60A5FA]/20 text-[#1E293B] dark:text-[#E2E8F0] hover:border-[#1E3A8A]/40 dark:hover:border-[#D4A017]/50 transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-[#1E3A8A] dark:text-[#60A5FA]" />
                Download Report
              </button>
            )}
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-white dark:bg-[#111C31] border border-[#1E293B]/12 dark:border-[#60A5FA]/20 text-[#475569] dark:text-[#94A3B8] hover:text-[#1E293B] dark:hover:text-white hover:border-[#1E293B]/30 transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Optional Manual Exchange Rate Helper */}
        {showFx && hasFxAmount && showCurrencySelector && (
          <div className="px-5 sm:px-7 py-4 bg-[#EEF2FF] dark:bg-[#16233B] border-b border-[#1E3A8A]/15 dark:border-[#60A5FA]/20 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <span className="font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                Convert {formatCurrency(convertibleAmount!, currency)} to:
              </span>
              <select
                aria-label="Target currency for manual conversion"
                value={targetCurrency}
                onChange={(e) => setTargetCurrency(e.target.value as CurrencyCode)}
                className="rounded-lg bg-white dark:bg-[#0B1220] border border-[#1E3A8A]/20 px-2.5 py-1.5 text-xs font-bold text-[#1E293B] dark:text-[#E2E8F0]"
              >
                {CURRENCY_LIST.map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.code}
                  </option>
                ))}
              </select>
              <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#475569] dark:text-[#CBD5E1]">
                <span>1 {currency} =</span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={manualFxRate}
                  onChange={(e) => setManualFxRate(e.target.value)}
                  className="w-24 rounded-lg bg-white dark:bg-[#0B1220] border border-[#1E3A8A]/20 px-2 py-1 text-xs font-numeric text-[#1E293B] dark:text-[#E2E8F0]"
                />
                <span>{targetCurrency}</span>
              </label>
            </div>
            <div className="text-right">
              <div className="font-numeric text-sm font-bold text-[#1E3A8A] dark:text-[#D4A017]">
                {formatCurrency(convertibleAmount! * fxRate, targetCurrency)}
              </div>
              <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                Manual rate entered by you (no live FX feed)
              </div>
            </div>
          </div>
        )}

        {validationError && (
          <div
            role="alert"
            className="mx-5 sm:mx-7 mt-5 px-4 py-3 rounded-xl bg-amber-50 dark:bg-amber-950/40 border border-amber-300/60 dark:border-amber-700/50 text-amber-900 dark:text-amber-200 text-sm flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Two-column calculator grid */}
        <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-7 space-y-5">{inputsPanel}</div>
          <div className="lg:col-span-5 space-y-4">{resultsPanel}</div>
        </div>

        {disclaimer && (
          <div className="px-5 sm:px-7 py-3.5 bg-[#F5F7FC] dark:bg-[#0E172A] border-t border-[#1E293B]/8 dark:border-[#60A5FA]/12 text-xs leading-relaxed text-[#475569] dark:text-[#94A3B8]">
            {disclaimer}
          </div>
        )}
      </div>

      {extraContent}
    </div>
  );
}

interface FieldWrapperProps {
  id: string;
  label: string;
  hint?: string;
  children: ReactNode;
}

export function FieldWrapper({ id, label, hint, children }: FieldWrapperProps) {
  return (
    <div className="space-y-1.5">
      <div className="flex items-baseline justify-between gap-2">
        <label
          htmlFor={id}
          className="block text-sm font-semibold text-[#1E293B] dark:text-[#E2E8F0]"
        >
          {label}
        </label>
        {hint && (
          <span className="text-xs text-[#64748B] dark:text-[#94A3B8] text-right">{hint}</span>
        )}
      </div>
      {children}
    </div>
  );
}

export const INPUT_CLASS =
  'w-full rounded-xl bg-[#F5F7FC] dark:bg-[#0B1220] border border-[#1E293B]/15 dark:border-[#60A5FA]/25 px-3.5 py-2.5 text-sm font-numeric text-[#1E293B] dark:text-[#F1F5F9] placeholder:text-[#64748B] focus:outline-none focus:border-[#1E3A8A] dark:focus:border-[#60A5FA] focus:ring-2 focus:ring-[#1E3A8A]/15 dark:focus:ring-[#60A5FA]/20 transition-colors';

export const SELECT_CLASS =
  'w-full rounded-xl bg-[#F5F7FC] dark:bg-[#0B1220] border border-[#1E293B]/15 dark:border-[#60A5FA]/25 px-3.5 py-2.5 text-sm font-medium text-[#1E293B] dark:text-[#F1F5F9] focus:outline-none focus:border-[#1E3A8A] dark:focus:border-[#60A5FA] focus:ring-2 focus:ring-[#1E3A8A]/15 dark:focus:ring-[#60A5FA]/20 transition-colors';

export function ResultCardPrimary({
  label,
  value,
  subtext,
  accent = 'blue',
}: {
  label: string;
  value: string;
  subtext?: string;
  accent?: 'blue' | 'green';
}) {
  const bgClass =
    accent === 'green'
      ? 'bg-[#15803D] dark:bg-[#14532D] border-[#4ADE80]/30'
      : 'bg-[#1E3A8A] dark:bg-[#172554] border-[#D4A017]/35';

  return (
    <div className={`rounded-2xl p-5 text-white border ${bgClass}`}>
      <div className="text-xs font-semibold tracking-[0.05em] text-[#FDE68A] uppercase mb-1.5">
        {label}
      </div>
      <div className="text-2xl sm:text-3xl font-bold font-numeric tracking-tight break-words">
        {value}
      </div>
      {subtext && (
        <div className="mt-2 text-xs text-blue-100/90 leading-relaxed">{subtext}</div>
      )}
    </div>
  );
}

export function ResultMetricRow({
  label,
  value,
  emphasize = false,
}: {
  label: string;
  value: string;
  emphasize?: boolean;
}) {
  return (
    <div className="flex items-center justify-between gap-3 py-2.5 border-b last:border-b-0 border-[#1E293B]/8 dark:border-[#60A5FA]/12">
      <span className="text-sm text-[#475569] dark:text-[#94A3B8]">{label}</span>
      <span
        className={`text-sm font-numeric text-right ${
          emphasize
            ? 'font-bold text-[#1E3A8A] dark:text-[#D4A017]'
            : 'font-semibold text-[#1E293B] dark:text-[#F1F5F9]'
        }`}
      >
        {value}
      </span>
    </div>
  );
}
