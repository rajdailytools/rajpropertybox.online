import { useRef, useState, type ReactNode } from 'react';
import {
  AlertCircle,
  ArrowLeftRight,
  Calculator,
  Check,
  Copy,
  Download,
  RotateCcw,
  Share2,
} from 'lucide-react';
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
  const [shared, setShared] = useState(false);
  const [calcPulse, setCalcPulse] = useState(false);
  const [showFx, setShowFx] = useState(false);
  const [targetCurrency, setTargetCurrency] = useState<CurrencyCode>(
    currency === 'USD' ? 'EUR' : 'USD'
  );
  const [manualFxRate, setManualFxRate] = useState('1');
  const resultsRef = useRef<HTMLDivElement>(null);

  const handleCopy = async () => {
    if (!copySummaryText) return;
    const ok = await copyToClipboard(copySummaryText);
    if (ok) {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleShare = async () => {
    const shareUrl = window.location.href;
    const shareText = copySummaryText ?? document.title;
    try {
      if (navigator.share) {
        await navigator.share({ title: document.title, text: shareText, url: shareUrl });
        return;
      }
    } catch {
      // User cancelled or share unsupported — fall back to clipboard copy
    }
    const ok = await copyToClipboard(`${shareText}\n${shareUrl}`);
    if (ok) {
      setShared(true);
      window.setTimeout(() => setShared(false), 2200);
    }
  };

  const handleCalculateClick = () => {
    setCalcPulse(true);
    window.setTimeout(() => setCalcPulse(false), 750);
    if (window.innerWidth < 1024 && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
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
      <div className="rounded-3xl rpb-glass overflow-hidden border border-[#00B8FF]/28 dark:border-[#00B8FF]/30 shadow-[0_14px_40px_rgba(2,8,23,0.45)]">
        {/* Toolbar row */}
        <div className="px-5 sm:px-7 py-4 border-b border-slate-200/80 dark:border-[#00B8FF]/20 flex flex-wrap items-center justify-between gap-3 bg-slate-100/75 dark:bg-[#040D22]/90">
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-xs font-extrabold tracking-[0.08em] text-[#0284C7] dark:text-[#00F5D4] uppercase">
              Calculator Workspace
            </span>
            {showCurrencySelector && (
              <label className="inline-flex items-center gap-1.5 text-xs font-semibold">
                <span className="sr-only">Currency</span>
                <select
                  aria-label="Select currency"
                  value={currency}
                  onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                  className="rounded-xl bg-white dark:bg-[#071B3D] border border-slate-300 dark:border-[#00B8FF]/35 px-2.5 py-1.5 text-xs font-bold text-[#0F172A] dark:text-[#FFD000] focus:outline-none focus:ring-2 focus:ring-[#00B8FF]/40"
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
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-colors whitespace-nowrap ${
                  showFx
                    ? 'bg-[#00B8FF] text-[#020817] border-[#00B8FF]'
                    : 'bg-white dark:bg-[#071B3D] border-slate-300 dark:border-[#00B8FF]/30 text-[#0F172A] dark:text-white hover:border-[#00B8FF]'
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
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#071B3D] border border-slate-300 dark:border-[#00B8FF]/30 text-[#0F172A] dark:text-white hover:border-[#00F5D4] transition-colors whitespace-nowrap"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-[#00D68F]" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-[#00B8FF]" />
                    Copy Result
                  </>
                )}
              </button>
            )}
            <button
              type="button"
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#071B3D] border border-slate-300 dark:border-[#8B35FF]/40 text-[#0F172A] dark:text-white hover:border-[#F000D8] transition-colors whitespace-nowrap"
            >
              {shared ? (
                <>
                  <Check className="w-3.5 h-3.5 text-[#00D68F]" />
                  Link Copied
                </>
              ) : (
                <>
                  <Share2 className="w-3.5 h-3.5 text-[#8B35FF] dark:text-[#C084FC]" />
                  Share
                </>
              )}
            </button>
            {downloadFileName && downloadContent && (
              <button
                type="button"
                onClick={handleDownload}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#071B3D] border border-slate-300 dark:border-[#00B8FF]/30 text-[#0F172A] dark:text-white hover:border-[#FFD000] transition-colors whitespace-nowrap"
              >
                <Download className="w-3.5 h-3.5 text-[#00B8FF]" />
                Report
              </button>
            )}
            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold bg-white dark:bg-[#071B3D] border border-slate-300 dark:border-white/15 text-slate-600 dark:text-slate-300 hover:text-[#0F172A] dark:hover:text-white transition-colors whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              Reset
            </button>
          </div>
        </div>

        {/* Optional Manual FX Helper */}
        {showFx && hasFxAmount && showCurrencySelector && (
          <div className="px-5 sm:px-7 py-4 bg-[#00B8FF]/10 border-b border-[#00B8FF]/25 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm">
              <span className="font-bold text-[#0284C7] dark:text-[#00F5D4]">
                Convert {formatCurrency(convertibleAmount!, currency)} to:
              </span>
              <select
                aria-label="Target currency for manual conversion"
                value={targetCurrency}
                onChange={(e) => setTargetCurrency(e.target.value as CurrencyCode)}
                className="rounded-lg bg-white dark:bg-[#020817] border border-[#00B8FF]/35 px-2.5 py-1.5 text-xs font-bold text-[#0F172A] dark:text-white"
              >
                {CURRENCY_LIST.map((c) => (
                  <option key={c.code} value={c.code}>{c.code}</option>
                ))}
              </select>
              <label className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 dark:text-slate-200">
                <span>1 {currency} =</span>
                <input
                  type="number"
                  min="0"
                  step="any"
                  value={manualFxRate}
                  onChange={(e) => setManualFxRate(e.target.value)}
                  className="w-24 rounded-lg bg-white dark:bg-[#020817] border border-[#00B8FF]/35 px-2 py-1 text-xs font-numeric text-[#0F172A] dark:text-white"
                />
                <span>{targetCurrency}</span>
              </label>
            </div>
            <div className="text-right">
              <div className="font-numeric text-sm font-extrabold text-[#B45309] dark:text-[#FFD000]">
                {formatCurrency(convertibleAmount! * fxRate, targetCurrency)}
              </div>
              <div className="text-[11px] text-slate-600 dark:text-slate-400">
                Manual rate entered by you (no live FX feed)
              </div>
            </div>
          </div>
        )}

        {validationError && (
          <div
            role="alert"
            className="mx-5 sm:mx-7 mt-5 px-4 py-3 rounded-xl bg-amber-500/15 border border-[#FFD000]/55 text-amber-900 dark:text-[#FFE066] text-sm flex items-start gap-2.5"
          >
            <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" aria-hidden="true" />
            <span>{validationError}</span>
          </div>
        )}

        {/* Two-column calculator grid */}
        <div className="p-5 sm:p-7 grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          <div className="lg:col-span-7 space-y-5">
            {inputsPanel}
            <div className="pt-2 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCalculateClick}
                className="rpb-btn-gold inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold transition-all whitespace-nowrap cursor-pointer"
              >
                <Calculator className="w-4 h-4" aria-hidden="true" />
                Calculate Estimate
              </button>
              <button
                type="button"
                onClick={onReset}
                className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full text-sm font-semibold border border-slate-300 dark:border-white/20 text-slate-700 dark:text-slate-200 hover:border-[#00B8FF] transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                Reset Inputs
              </button>
            </div>
          </div>

          <div
            ref={resultsRef}
            className={`lg:col-span-5 space-y-4 rounded-2xl transition-all duration-300 ${
              calcPulse ? 'ring-2 ring-[#FFD000] shadow-[0_0_28px_rgba(255,208,0,0.45)]' : ''
            }`}
          >
            {resultsPanel}
          </div>
        </div>

        {disclaimer && (
          <div className="px-5 sm:px-7 py-3.5 bg-slate-100/80 dark:bg-[#040D22]/90 border-t border-slate-200/80 dark:border-[#00B8FF]/18 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
            <strong className="text-[#B45309] dark:text-[#FFD000]">Estimate Notice: </strong>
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
        <label htmlFor={id} className="block text-sm font-semibold text-[#0F172A] dark:text-white">
          {label}
        </label>
        {hint && (
          <span className="text-xs text-slate-500 dark:text-slate-400 text-right">{hint}</span>
        )}
      </div>
      {children}
    </div>
  );
}

export const INPUT_CLASS =
  'w-full rounded-xl bg-white dark:bg-[#030A1B] border border-slate-300 dark:border-[#00B8FF]/30 px-3.5 py-2.5 text-sm font-numeric text-[#0F172A] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#00B8FF] focus:ring-2 focus:ring-[#00B8FF]/25 transition-colors';

export const SELECT_CLASS =
  'w-full rounded-xl bg-white dark:bg-[#030A1B] border border-slate-300 dark:border-[#00B8FF]/30 px-3.5 py-2.5 text-sm font-medium text-[#0F172A] dark:text-white focus:outline-none focus:border-[#00B8FF] focus:ring-2 focus:ring-[#00B8FF]/25 transition-colors';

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
      ? 'bg-gradient-to-br from-[#064E3B] via-[#065F46] to-[#022C22] border-[#00F5D4]/45 shadow-[0_10px_28px_rgba(0,214,143,0.28)]'
      : 'bg-gradient-to-br from-[#0D2E6E] via-[#1E1B4B] to-[#020817] border-[#00B8FF]/50 shadow-[0_10px_28px_rgba(0,184,255,0.28)]';

  return (
    <div className={`rounded-2xl p-5 text-white border ${bgClass}`}>
      <div className="text-[11px] font-extrabold tracking-[0.08em] text-[#FFD000] uppercase mb-1.5">
        {label}
      </div>
      <div className="text-2xl sm:text-3xl font-extrabold font-numeric tracking-tight break-words">
        {value}
      </div>
      {subtext && (
        <div className="mt-2 text-xs text-cyan-100/90 leading-relaxed">{subtext}</div>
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
    <div className="flex items-center justify-between gap-3 py-2.5 border-b last:border-b-0 border-slate-200/70 dark:border-white/10">
      <span className="text-sm text-slate-600 dark:text-slate-300">{label}</span>
      <span
        className={`text-sm font-numeric text-right ${
          emphasize
            ? 'font-extrabold text-[#0284C7] dark:text-[#FFD000]'
            : 'font-semibold text-[#0F172A] dark:text-white'
        }`}
      >
        {value}
      </span>
    </div>
  );
}
